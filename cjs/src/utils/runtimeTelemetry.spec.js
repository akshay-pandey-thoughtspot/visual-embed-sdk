"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const runtimeTelemetry_1 = require("./runtimeTelemetry");
const types_1 = require("../types");
const ui_passthrough_contracts_1 = require("../contracts/ui-passthrough-contracts");
const customerFilters = [
    {
        columnName: 'Patient SSN',
        operator: types_1.RuntimeFilterOp.EQ,
        values: ['123-45-6789'],
    },
    {
        columnName: 'Revenue',
        operator: types_1.RuntimeFilterOp.BW,
        values: [1000, 5000],
    },
];
const customerParameters = [
    {
        name: 'Sales Region',
        value: 'EMEA',
        applicability: { level: ui_passthrough_contracts_1.ApplicabilityLevel.Tab, targetId: 'tab-guid' },
    },
];
describe('describeRuntimeFilters', () => {
    test('reports the count and the operators used', () => {
        expect((0, runtimeTelemetry_1.describeRuntimeFilters)(customerFilters)).toEqual({
            count: 2,
            operators: ['EQ', 'BW'],
        });
    });
    test('de-duplicates repeated operators', () => {
        const filters = [
            { columnName: 'a', operator: types_1.RuntimeFilterOp.EQ, values: ['x'] },
            { columnName: 'b', operator: types_1.RuntimeFilterOp.EQ, values: ['y'] },
        ];
        expect((0, runtimeTelemetry_1.describeRuntimeFilters)(filters).operators).toEqual(['EQ']);
    });
    test('drops an operator that is not a RuntimeFilterOp member', () => {
        const filters = [
            { columnName: 'a', operator: 'a-customer-value', values: ['x'] },
        ];
        expect((0, runtimeTelemetry_1.describeRuntimeFilters)(filters)).toEqual({ count: 1, operators: [] });
    });
    test('tolerates a filter with no operator', () => {
        expect((0, runtimeTelemetry_1.describeRuntimeFilters)([undefined, {}])).toEqual({
            count: 2,
            operators: [],
        });
    });
    test('reports an empty list', () => {
        expect((0, runtimeTelemetry_1.describeRuntimeFilters)([])).toEqual({ count: 0, operators: [] });
    });
});
describe('describeRuntimeParameters', () => {
    test('reports the count and the applicability levels used', () => {
        expect((0, runtimeTelemetry_1.describeRuntimeParameters)(customerParameters)).toEqual({
            count: 1,
            applicabilityLevels: ['TAB'],
        });
    });
    test('reports no level when the parameter has no applicability', () => {
        expect((0, runtimeTelemetry_1.describeRuntimeParameters)([{ name: 'Region', value: 'EMEA' }])).toEqual({
            count: 1,
            applicabilityLevels: [],
        });
    });
    test('drops a level that is not an ApplicabilityLevel member', () => {
        const parameters = [
            { name: 'Region', value: 'EMEA', applicability: { level: 'EVERYWHERE' } },
        ];
        expect((0, runtimeTelemetry_1.describeRuntimeParameters)(parameters).applicabilityLevels).toEqual([]);
    });
});
describe('summarizeRuntimeDataForTelemetry', () => {
    test('never returns a column name, a parameter name or an operand', () => {
        const props = (0, runtimeTelemetry_1.summarizeRuntimeDataForTelemetry)({
            liveboardId: 'lb-guid',
            runtimeFilters: customerFilters,
            runtimeParameters: customerParameters,
        });
        const serialised = JSON.stringify(props);
        ['Patient SSN', '123-45-6789', 'Revenue', '1000', '5000', 'Sales Region', 'EMEA', 'tab-guid'].forEach((customerValue) => {
            expect(serialised).not.toContain(customerValue);
        });
    });
    test('replaces both arrays with their summaries', () => {
        expect((0, runtimeTelemetry_1.summarizeRuntimeDataForTelemetry)({
            runtimeFilters: customerFilters,
            runtimeParameters: customerParameters,
        })).toEqual({
            runtimeFilters: { count: 2, operators: ['EQ', 'BW'] },
            runtimeParameters: { count: 1, applicabilityLevels: ['TAB'] },
        });
    });
    test('leaves every other view config property untouched', () => {
        expect((0, runtimeTelemetry_1.summarizeRuntimeDataForTelemetry)({
            liveboardId: 'lb-guid',
            fullHeight: true,
            hiddenActions: ['download'],
        })).toEqual({
            liveboardId: 'lb-guid',
            fullHeight: true,
            hiddenActions: ['download'],
        });
    });
    test('omits the keys entirely when they are absent', () => {
        const props = (0, runtimeTelemetry_1.summarizeRuntimeDataForTelemetry)({ liveboardId: 'lb-guid' });
        expect(props).not.toHaveProperty('runtimeFilters');
        expect(props).not.toHaveProperty('runtimeParameters');
    });
    test('drops a non-array value rather than passing it through', () => {
        const props = (0, runtimeTelemetry_1.summarizeRuntimeDataForTelemetry)({
            runtimeFilters: { columnName: 'Patient SSN' },
            runtimeParameters: 'Sales Region',
        });
        expect(props).not.toHaveProperty('runtimeFilters');
        expect(props).not.toHaveProperty('runtimeParameters');
    });
    test('tolerates an undefined view config', () => {
        expect((0, runtimeTelemetry_1.summarizeRuntimeDataForTelemetry)(undefined)).toEqual({});
    });
});
describe('summarizeCustomizationsForTelemetry', () => {
    const embedConfig = {
        thoughtSpotHost: 'tshost',
        authType: types_1.AuthType.None,
        customizations: {
            style: {
                customCSSUrl: 'https://cdn.example.com/theme.css?token=secret',
                customCSS: {
                    variables: { '--ts-var-root-background': '#f6f6f6' },
                    rules_UNSTABLE: { '.header': { color: 'red' } },
                },
            },
            content: {
                strings: { Liveboards: 'Dashboards' },
                stringIDs: { 'liveboard.title': 'Report' },
                stringIDsUrl: 'https://cdn.example.com/strings.json#v2',
            },
            iconSpriteUrl: 'https://cdn.example.com/icons.svg',
        },
    };
    test('reports only the keys and the file URLs without their query', () => {
        const props = (0, runtimeTelemetry_1.summarizeCustomizationsForTelemetry)(embedConfig, {});
        expect(props).toEqual({
            cssVariableKeys: ['--ts-var-root-background'],
            cssRuleKeys: ['.header'],
            stringKeys: ['Liveboards'],
            stringIDKeys: ['liveboard.title'],
            customCSSUrl: 'https://cdn.example.com/theme.css',
            stringIDsUrl: 'https://cdn.example.com/strings.json',
            iconSpriteUrl: 'https://cdn.example.com/icons.svg',
        });
        const serialized = JSON.stringify(props);
        ['#f6f6f6', 'red', 'Dashboards', 'Report', 'secret'].forEach((value) => {
            expect(serialized).not.toContain(value);
        });
    });
    test('summarizes the customizations merged with the embed view config', () => {
        const props = (0, runtimeTelemetry_1.summarizeCustomizationsForTelemetry)(embedConfig, {
            customizations: {
                style: { customCSS: { variables: { '--ts-var-button-border-radius': '8px' } } },
                iconSpriteUrl: 'https://cdn.example.com/embed-icons.svg?v=3',
            },
        });
        expect(props.cssVariableKeys).toEqual(['--ts-var-button-border-radius']);
        expect(props.cssRuleKeys).toEqual(['.header']);
        expect(props.stringKeys).toEqual(['Liveboards']);
        expect(props.customCSSUrl).toBe('https://cdn.example.com/theme.css');
        expect(props.iconSpriteUrl).toBe('https://cdn.example.com/embed-icons.svg');
    });
    test('accepts the menu separator variable under its documented and its deprecated name', () => {
        // Both spellings type-check: the documented one is new (SCAL-355692),
        // the misspelled one stays for hosts that followed the old sample CSS.
        const variables = {
            '--ts-var-menu-separator-background': '#d9d9d9',
            '--ts-var-menu-seperator-background': '#d9d9d9',
        };
        const props = (0, runtimeTelemetry_1.summarizeCustomizationsForTelemetry)(embedConfig, {
            customizations: { style: { customCSS: { variables } } },
        });
        expect(props.cssVariableKeys).toEqual([
            '--ts-var-menu-separator-background',
            '--ts-var-menu-seperator-background',
        ]);
    });
    test('reports empty keys and no file URLs when nothing is customized', () => {
        expect((0, runtimeTelemetry_1.summarizeCustomizationsForTelemetry)(undefined, {})).toEqual({
            cssVariableKeys: [],
            cssRuleKeys: [],
            stringKeys: [],
            stringIDKeys: [],
            customCSSUrl: undefined,
            stringIDsUrl: undefined,
            iconSpriteUrl: undefined,
        });
    });
});
//# sourceMappingURL=runtimeTelemetry.spec.js.map