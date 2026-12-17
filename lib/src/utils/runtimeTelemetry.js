import { RuntimeFilterOp, } from '../types';
import { ApplicabilityLevel } from '../contracts/ui-passthrough-contracts';
import { getCustomisations } from '../utils';
// Membership is checked, not just the key: a bare key allowlist would upload an
// arbitrary customer string sitting under `operator` verbatim.
const isEnumMember = (enumObject, value) => typeof value === 'string' && Object.values(enumObject).includes(value);
const uniqueEnumMembers = (enumObject, values) => Array.from(new Set(values.filter((v) => isEnumMember(enumObject, v))));
export const describeRuntimeFilters = (runtimeFilters) => ({
    count: runtimeFilters.length,
    operators: uniqueEnumMembers(RuntimeFilterOp, runtimeFilters.map((filter) => filter === null || filter === void 0 ? void 0 : filter.operator)),
});
export const describeRuntimeParameters = (runtimeParameters) => ({
    count: runtimeParameters.length,
    applicabilityLevels: uniqueEnumMembers(ApplicabilityLevel, runtimeParameters.map((parameter) => { var _a; return (_a = parameter === null || parameter === void 0 ? void 0 : parameter.applicability) === null || _a === void 0 ? void 0 : _a.level; })),
});
// Column names, parameter names and operands are customer data and must never
// reach Mixpanel; an unrecognized shape is dropped rather than forwarded.
export const summarizeRuntimeDataForTelemetry = (viewConfig) => {
    const { runtimeFilters, runtimeParameters, ...rest } = viewConfig !== null && viewConfig !== void 0 ? viewConfig : {};
    const telemetryProps = { ...rest };
    if (Array.isArray(runtimeFilters)) {
        telemetryProps.runtimeFilters = describeRuntimeFilters(runtimeFilters);
    }
    if (Array.isArray(runtimeParameters)) {
        telemetryProps.runtimeParameters = describeRuntimeParameters(runtimeParameters);
    }
    return telemetryProps;
};
const withoutQuery = (url) => (typeof url === 'string' ? url.split(/[?#]/)[0] : undefined);
// Keys only, as values are customer data; file URLs drop the query (tokens).
export const summarizeCustomizationsForTelemetry = (embedConfig, viewConfig) => {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const { style, content } = getCustomisations(embedConfig !== null && embedConfig !== void 0 ? embedConfig : {}, viewConfig !== null && viewConfig !== void 0 ? viewConfig : {});
    return {
        cssVariableKeys: Object.keys((_b = (_a = style === null || style === void 0 ? void 0 : style.customCSS) === null || _a === void 0 ? void 0 : _a.variables) !== null && _b !== void 0 ? _b : {}),
        cssRuleKeys: Object.keys((_d = (_c = style === null || style === void 0 ? void 0 : style.customCSS) === null || _c === void 0 ? void 0 : _c.rules_UNSTABLE) !== null && _d !== void 0 ? _d : {}),
        stringKeys: Object.keys((_e = content === null || content === void 0 ? void 0 : content.strings) !== null && _e !== void 0 ? _e : {}),
        stringIDKeys: Object.keys((_f = content === null || content === void 0 ? void 0 : content.stringIDs) !== null && _f !== void 0 ? _f : {}),
        customCSSUrl: withoutQuery(style === null || style === void 0 ? void 0 : style.customCSSUrl),
        stringIDsUrl: withoutQuery(content === null || content === void 0 ? void 0 : content.stringIDsUrl),
        iconSpriteUrl: withoutQuery(((_g = viewConfig === null || viewConfig === void 0 ? void 0 : viewConfig.customizations) === null || _g === void 0 ? void 0 : _g.iconSpriteUrl)
            || ((_h = embedConfig === null || embedConfig === void 0 ? void 0 : embedConfig.customizations) === null || _h === void 0 ? void 0 : _h.iconSpriteUrl)),
    };
};
//# sourceMappingURL=runtimeTelemetry.js.map