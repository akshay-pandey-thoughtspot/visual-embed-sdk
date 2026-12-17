"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildLiveboardOverridesAppInitData = exports.buildLiveboardOverrideAppInitData = void 0;
function buildLiveboardOverrideAppInitData(initData, viewConfig) {
    var _a;
    const { liveboardOverride } = viewConfig;
    // ThoughtSpot ignores an override with no data source entries; skip it.
    if (!((_a = liveboardOverride === null || liveboardOverride === void 0 ? void 0 : liveboardOverride.dataSourceOverride) === null || _a === void 0 ? void 0 : _a.length))
        return initData;
    return {
        ...initData,
        embedParams: {
            ...(initData.embedParams || {}),
            liveboardOverride,
        },
    };
}
exports.buildLiveboardOverrideAppInitData = buildLiveboardOverrideAppInitData;
function buildLiveboardOverridesAppInitData(initData, liveboardOverrides) {
    // ThoughtSpot ignores an override with no data source entries; drop them.
    // Never send an empty map: ThoughtSpot reads one as "no override for any
    // Liveboard", which would also hide the single liveboardOverride.
    const entries = Object.entries(liveboardOverrides || {})
        .filter(([, override]) => { var _a; return (_a = override === null || override === void 0 ? void 0 : override.dataSourceOverride) === null || _a === void 0 ? void 0 : _a.length; });
    if (!entries.length)
        return initData;
    return {
        ...initData,
        embedParams: {
            ...(initData.embedParams || {}),
            liveboardOverrides: Object.fromEntries(entries),
        },
    };
}
exports.buildLiveboardOverridesAppInitData = buildLiveboardOverridesAppInitData;
//# sourceMappingURL=liveboard-override-utils.js.map