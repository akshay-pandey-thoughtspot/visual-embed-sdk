"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const liveboard_override_utils_1 = require("./liveboard-override-utils");
describe('buildLiveboardOverrideAppInitData', () => {
    const base = { type: 'APP_INIT' };
    const liveboardOverride = {
        dataSourceOverride: [{
                dataSourceIdentifier: 'model-guid',
                filterQuery: [{ tabName: 'Sales', groupName: 'Region', filterQueryToken: 'color = red' }],
                parameterQuery: [{ parameterQueryToken: 'discount = 10' }],
            }],
    };
    it('returns initData unchanged when liveboardOverride is not provided', () => {
        const result = (0, liveboard_override_utils_1.buildLiveboardOverrideAppInitData)(base, {});
        expect(result).toBe(base);
    });
    it('returns initData unchanged when dataSourceOverride is empty', () => {
        const result = (0, liveboard_override_utils_1.buildLiveboardOverrideAppInitData)(base, {
            liveboardOverride: { dataSourceOverride: [] },
        });
        expect(result).toBe(base);
    });
    it('nests liveboardOverride under embedParams.liveboardOverride', () => {
        var _a;
        const result = (0, liveboard_override_utils_1.buildLiveboardOverrideAppInitData)(base, { liveboardOverride });
        expect((_a = result.embedParams) === null || _a === void 0 ? void 0 : _a.liveboardOverride).toEqual(liveboardOverride);
    });
    it('preserves existing embedParams keys', () => {
        const spotterVizConfig = { brandName: 'MyBrand' };
        const result = (0, liveboard_override_utils_1.buildLiveboardOverrideAppInitData)({ ...base, embedParams: { spotterVizConfig } }, { liveboardOverride });
        expect(result.embedParams).toEqual({ spotterVizConfig, liveboardOverride });
    });
});
describe('buildLiveboardOverridesAppInitData', () => {
    const base = { type: 'APP_INIT' };
    const overrideFor = (dataSourceIdentifier) => ({
        dataSourceOverride: [{
                dataSourceIdentifier,
                filterQuery: [{ filterQueryToken: 'color = red' }],
            }],
    });
    it('returns initData unchanged when liveboardOverrides is not provided', () => {
        expect((0, liveboard_override_utils_1.buildLiveboardOverridesAppInitData)(base, undefined)).toBe(base);
    });
    it('returns initData unchanged for an empty map', () => {
        expect((0, liveboard_override_utils_1.buildLiveboardOverridesAppInitData)(base, {})).toBe(base);
    });
    it('returns initData unchanged when every entry is empty', () => {
        const result = (0, liveboard_override_utils_1.buildLiveboardOverridesAppInitData)(base, {
            'lb-1': { dataSourceOverride: [] },
            'lb-2': {},
        });
        expect(result).toBe(base);
    });
    it('nests the map under embedParams.liveboardOverrides', () => {
        var _a;
        const liveboardOverrides = { 'lb-1': overrideFor('DS1'), 'lb-2': overrideFor('DS2') };
        const result = (0, liveboard_override_utils_1.buildLiveboardOverridesAppInitData)(base, liveboardOverrides);
        expect((_a = result.embedParams) === null || _a === void 0 ? void 0 : _a.liveboardOverrides).toEqual(liveboardOverrides);
    });
    it('drops entries with no data source overrides', () => {
        var _a;
        const result = (0, liveboard_override_utils_1.buildLiveboardOverridesAppInitData)(base, {
            'lb-1': overrideFor('DS1'),
            'lb-2': { dataSourceOverride: [] },
        });
        expect((_a = result.embedParams) === null || _a === void 0 ? void 0 : _a.liveboardOverrides).toEqual({ 'lb-1': overrideFor('DS1') });
    });
    it('preserves existing embedParams keys', () => {
        const liveboardOverride = overrideFor('SINGLE');
        const result = (0, liveboard_override_utils_1.buildLiveboardOverridesAppInitData)({ ...base, embedParams: { liveboardOverride } }, { 'lb-1': overrideFor('DS1') });
        expect(result.embedParams).toEqual({
            liveboardOverride,
            liveboardOverrides: { 'lb-1': overrideFor('DS1') },
        });
    });
});
//# sourceMappingURL=liveboard-override-utils.spec.js.map