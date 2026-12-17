"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const types_1 = require("../types");
const errors_1 = require("../errors");
const actions_1 = require("./actions");
const logger_1 = require("./logger");
describe('getDisabledActionReasonParam', () => {
    let warnSpy;
    beforeEach(() => {
        warnSpy = jest.spyOn(logger_1.logger, 'warn').mockImplementation(() => { });
    });
    afterEach(() => {
        warnSpy.mockRestore();
    });
    test('returns a string reason unchanged', () => {
        expect((0, actions_1.getDisabledActionReasonParam)('Action denied')).toBe('Action denied');
        expect(warnSpy).not.toHaveBeenCalled();
    });
    test('returns undefined when the reason is unset or an empty string', () => {
        expect((0, actions_1.getDisabledActionReasonParam)(undefined)).toBeUndefined();
        expect((0, actions_1.getDisabledActionReasonParam)('')).toBeUndefined();
        expect(warnSpy).not.toHaveBeenCalled();
    });
    test('returns a full map as an object', () => {
        const reason = {
            [types_1.Action.Download]: 'Downloads require a Pro license',
            [types_1.Action.Save]: 'You have read-only access',
        };
        expect((0, actions_1.getDisabledActionReasonParam)(reason)).toEqual(reason);
        expect(warnSpy).not.toHaveBeenCalled();
    });
    test('keeps GENERIC_REASON alongside a partial map', () => {
        const reason = {
            [types_1.Action.Download]: 'Downloads require a Pro license',
            GENERIC_REASON: 'Not available for your account',
        };
        expect((0, actions_1.getDisabledActionReasonParam)(reason)).toEqual(reason);
    });
    test('sends a partial map without GENERIC_REASON as is', () => {
        const reason = { [types_1.Action.Download]: 'Downloads require a Pro license' };
        expect((0, actions_1.getDisabledActionReasonParam)(reason)).toEqual(reason);
        expect(warnSpy).not.toHaveBeenCalled();
    });
    test('sends a map with only GENERIC_REASON', () => {
        const reason = { GENERIC_REASON: 'Not available for your account' };
        expect((0, actions_1.getDisabledActionReasonParam)(reason)).toEqual(reason);
    });
    test('treats an empty map the same as an unset reason', () => {
        expect((0, actions_1.getDisabledActionReasonParam)({})).toBeUndefined();
        expect(warnSpy).not.toHaveBeenCalled();
    });
    test('ignores unknown keys with a warning and keeps the valid ones', () => {
        const reason = {
            [types_1.Action.Save]: 'You have read-only access',
            notAnAction: 'dropped',
        };
        expect((0, actions_1.getDisabledActionReasonParam)(reason)).toEqual({
            [types_1.Action.Save]: 'You have read-only access',
        });
        expect(warnSpy).toHaveBeenCalledWith(errors_1.DISABLED_ACTION_REASON_WARNING.UNKNOWN_KEY('notAnAction'));
    });
    test('does not accept prototype keys', () => {
        const reason = JSON.parse('{"__proto__":"x","constructor":"y"}');
        expect((0, actions_1.getDisabledActionReasonParam)(reason)).toBeUndefined();
        expect(warnSpy).toHaveBeenCalledWith(errors_1.DISABLED_ACTION_REASON_WARNING.UNKNOWN_KEY('__proto__'));
        expect(warnSpy).toHaveBeenCalledWith(errors_1.DISABLED_ACTION_REASON_WARNING.UNKNOWN_KEY('constructor'));
    });
    test('ignores non-string values with a warning', () => {
        const reason = {
            [types_1.Action.Save]: 42,
            [types_1.Action.Download]: 'Downloads require a Pro license',
        };
        expect((0, actions_1.getDisabledActionReasonParam)(reason)).toEqual({
            [types_1.Action.Download]: 'Downloads require a Pro license',
        });
        expect(warnSpy).toHaveBeenCalledWith(errors_1.DISABLED_ACTION_REASON_WARNING.NON_STRING_REASON(types_1.Action.Save));
    });
    test('drops empty-string values without a warning', () => {
        const reason = { [types_1.Action.Save]: '' };
        expect((0, actions_1.getDisabledActionReasonParam)(reason)).toBeUndefined();
        expect(warnSpy).not.toHaveBeenCalled();
    });
    test.each([
        ['array', ['Action denied']],
        ['number', 42],
        ['boolean', true],
        ['map', new Map([[types_1.Action.Save, 'Read-only']])],
        ['date', new Date()],
    ])('ignores a %s with a warning', (_type, value) => {
        expect((0, actions_1.getDisabledActionReasonParam)(value)).toBeUndefined();
        expect(warnSpy).toHaveBeenCalledWith(errors_1.DISABLED_ACTION_REASON_WARNING.INVALID_TYPE);
    });
});
//# sourceMappingURL=actions.spec.js.map