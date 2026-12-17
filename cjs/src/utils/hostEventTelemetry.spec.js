"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const hostEventTelemetry_1 = require("./hostEventTelemetry");
const types_1 = require("../types");
const ui_passthrough_contracts_1 = require("../contracts/ui-passthrough-contracts");
const sdk_version_1 = require("./sdk-version");
describe('describeParams', () => {
    test('dumps each parameter as its type, never its value', () => {
        expect((0, hostEventTelemetry_1.describeParams)({
            newVizName: 'Quarterly revenue',
            rowCount: 10,
            runRuntimeFilters: true,
            tabId: null,
            columns: ['Region', 'Revenue'],
            points: [{ x: 1 }, null, 7],
            empty: [],
        })).toEqual({
            newVizName: 'string',
            rowCount: 'number',
            runRuntimeFilters: 'boolean',
            tabId: 'null',
            columns: ['string', 'string'],
            points: [{ x: 'number' }, 'null', 'number'],
            empty: [],
        });
    });
    test('describes nested objects all the way down', () => {
        expect((0, hostEventTelemetry_1.describeParams)({
            filter: {
                column: 'Region',
                applicability: { level: ui_passthrough_contracts_1.ApplicabilityLevel.Tab, targetId: 'tab-1' },
            },
        })).toEqual({
            filter: {
                column: 'string',
                applicability: { level: 'TAB', targetId: 'string' },
            },
        });
    });
    test('caps how many element types it reports for a long array', () => {
        const values = Array.from({ length: hostEventTelemetry_1.MAX_ARRAY_TYPES + 5 }, (_v, i) => `value-${i}`);
        expect((0, hostEventTelemetry_1.describeParams)({ values }).values).toHaveLength(hostEventTelemetry_1.MAX_ARRAY_TYPES);
    });
    test('keeps the member of an enum parameter, by either spelling', () => {
        expect((0, hostEventTelemetry_1.describeParams)({ operator: types_1.RuntimeFilterOp.EQ })).toEqual({ operator: 'EQ' });
        expect((0, hostEventTelemetry_1.describeParams)({ oper: types_1.RuntimeFilterOp.IN })).toEqual({ oper: 'IN' });
    });
    test('falls back to the type when an enum parameter holds something else', () => {
        expect((0, hostEventTelemetry_1.describeParams)({ operator: 'Total Sales > 500' })).toEqual({ operator: 'string' });
    });
    test('reads the parameters of an array payload from its first element', () => {
        expect((0, hostEventTelemetry_1.describeParams)([
            { columnName: 'Region', operator: types_1.RuntimeFilterOp.EQ, values: ['west'] },
        ])).toEqual({
            columnName: 'string',
            operator: 'EQ',
            values: ['string'],
        });
    });
    test('reports a bigint parameter as its type instead of losing the payload', () => {
        expect((0, hostEventTelemetry_1.describeParams)([
            {
                columnName: 'Revenue',
                operator: types_1.RuntimeFilterOp.EQ,
                values: [BigInt(10), 'west'],
            },
        ])).toEqual({
            columnName: 'string',
            operator: 'EQ',
            values: ['bigint', 'string'],
        });
    });
    test('reports nothing for a payload it cannot serialise', () => {
        const circular = { vizId: 'd0a1' };
        circular.self = circular;
        expect((0, hostEventTelemetry_1.describeParams)(circular)).toEqual({});
        const loop = ['west'];
        loop.push(loop);
        expect((0, hostEventTelemetry_1.describeParams)({ values: loop })).toEqual({});
        const throwing = {
            get vizId() {
                throw new Error('nope');
            },
        };
        expect((0, hostEventTelemetry_1.describeParams)(throwing)).toEqual({});
    });
    test('drops a function or undefined parameter instead of choking on it', () => {
        expect((0, hostEventTelemetry_1.describeParams)({
            vizId: 'd0a1',
            callback: () => undefined,
            missing: undefined,
            handlers: [() => undefined, 'x'],
        })).toEqual({
            vizId: 'string',
            handlers: ['null', 'string'],
        });
    });
    test('reports nothing for a payload with no parameters', () => {
        [undefined, null, {}, [], 'answer-guid', 42].forEach((payload) => {
            expect((0, hostEventTelemetry_1.describeParams)(payload)).toEqual({});
        });
    });
    test('never reports a payload value', () => {
        const serialized = JSON.stringify((0, hostEventTelemetry_1.describeParams)({
            name: 'Quarterly revenue',
            token: 'secret-token-abc',
            columns: ['Region'],
        }));
        ['Quarterly revenue', 'secret-token-abc', 'Region'].forEach((secret) => {
            expect(serialized).not.toContain(secret);
        });
    });
});
describe('getHostEventTelemetryProps', () => {
    test('reports the host event, context, embed component and SDK version', () => {
        expect((0, hostEventTelemetry_1.getHostEventTelemetryProps)({
            hostEvent: types_1.HostEvent.Pin,
            payload: { vizId: 'd0a1' },
            context: types_1.ContextType.Liveboard,
            embedComponentType: 'LiveboardEmbed',
        })).toEqual({
            hostEvent: types_1.HostEvent.Pin,
            contextType: types_1.ContextType.Liveboard,
            embedComponentType: 'LiveboardEmbed',
            sdkVersion: sdk_version_1.version,
            params: { vizId: 'string' },
            paramKeys: ['vizId'],
        });
    });
    test('falls back when context and embed component are unknown', () => {
        expect((0, hostEventTelemetry_1.getHostEventTelemetryProps)({ hostEvent: types_1.HostEvent.Reload })).toEqual(expect.objectContaining({
            contextType: 'none',
            embedComponentType: 'unknown',
            params: {},
            paramKeys: [],
        }));
    });
});
//# sourceMappingURL=hostEventTelemetry.spec.js.map