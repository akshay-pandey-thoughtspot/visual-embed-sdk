"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpotterExperienceVersion = exports.buildSpotterUsageLimitAppInitData = exports.buildSpotterAnalystAppInitData = exports.buildOpenPageViaSpotterAppInitData = exports.buildStarterPromptsAppInitData = exports.buildSpotterShareConversationAppInitData = exports.buildSpotterSidebarAppInitData = exports.withEmbedParams = exports.resolveEnablePastConversationsSidebar = void 0;
const tslib_1 = require("tslib");
const isEmpty_1 = tslib_1.__importDefault(require("lodash/isEmpty"));
const types_1 = require("../types");
const utils_1 = require("../utils");
const errors_1 = require("../errors");
/**
 * Resolves enablePastConversationsSidebar with
 * spotterSidebarConfig taking precedence over the
 * standalone flag.
 */
const resolveEnablePastConversationsSidebar = (params) => (params.spotterSidebarConfigValue !== undefined
    ? params.spotterSidebarConfigValue
    : params.standaloneValue);
exports.resolveEnablePastConversationsSidebar = resolveEnablePastConversationsSidebar;
// Omits the key when empty, keeping APP_INIT as-is for embeds that set none.
function withEmbedParams(initData, embedParams) {
    if ((0, isEmpty_1.default)(embedParams))
        return initData;
    return {
        ...initData,
        embedParams: {
            ...(initData.embedParams || {}),
            ...embedParams,
        },
    };
}
exports.withEmbedParams = withEmbedParams;
function buildSpotterSidebarAppInitData(viewConfig, handleError) {
    const { spotterSidebarConfig, enablePastConversationsSidebar, visualOverrides } = viewConfig;
    const resolvedEnablePastConversations = (0, exports.resolveEnablePastConversationsSidebar)({
        spotterSidebarConfigValue: spotterSidebarConfig === null || spotterSidebarConfig === void 0 ? void 0 : spotterSidebarConfig.enablePastConversationsSidebar,
        standaloneValue: enablePastConversationsSidebar,
    });
    const visualOverridesParams = visualOverrides !== undefined
        ? { visualOverridesParams: visualOverrides }
        : {};
    const hasConfig = spotterSidebarConfig || resolvedEnablePastConversations !== undefined;
    if (!hasConfig)
        return visualOverridesParams;
    // The app reads enableSpotterInstructionAndMoreSettings from the top level
    // of embedParams, so lift it out of the sidebar config.
    const { enableSpotterInstructionAndMoreSettings, ...sidebarConfigRest } = spotterSidebarConfig || {};
    const resolvedSidebarConfig = {
        ...sidebarConfigRest,
        ...(resolvedEnablePastConversations !== undefined && {
            enablePastConversationsSidebar: resolvedEnablePastConversations,
        }),
    };
    if (resolvedSidebarConfig.spotterDocumentationUrl !== undefined) {
        const [isValid, validationError] = (0, utils_1.validateHttpUrl)(resolvedSidebarConfig.spotterDocumentationUrl);
        if (!isValid) {
            handleError({
                errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
                message: errors_1.ERROR_MESSAGE.INVALID_SPOTTER_DOCUMENTATION_URL,
                code: types_1.EmbedErrorCodes.INVALID_URL,
                error: (validationError === null || validationError === void 0 ? void 0 : validationError.message) || errors_1.ERROR_MESSAGE.INVALID_SPOTTER_DOCUMENTATION_URL,
            });
            delete resolvedSidebarConfig.spotterDocumentationUrl;
        }
    }
    return {
        spotterSidebarConfig: resolvedSidebarConfig,
        ...(enableSpotterInstructionAndMoreSettings !== undefined
            ? { enableSpotterInstructionAndMoreSettings }
            : {}),
        ...visualOverridesParams,
    };
}
exports.buildSpotterSidebarAppInitData = buildSpotterSidebarAppInitData;
function buildSpotterShareConversationAppInitData(viewConfig) {
    const { spotterShareConversationConfig } = viewConfig;
    return spotterShareConversationConfig ? { spotterShareConversationConfig } : {};
}
exports.buildSpotterShareConversationAppInitData = buildSpotterShareConversationAppInitData;
function buildStarterPromptsAppInitData(viewConfig) {
    var _a;
    const starterPrompts = (_a = viewConfig.spotterChatConfig) === null || _a === void 0 ? void 0 : _a.starterPrompts;
    return starterPrompts ? { starterPrompts } : {};
}
exports.buildStarterPromptsAppInitData = buildStarterPromptsAppInitData;
function buildOpenPageViaSpotterAppInitData(viewConfig) {
    var _a;
    const openPageViaSpotter = (_a = viewConfig.spotterChatConfig) === null || _a === void 0 ? void 0 : _a.openPageViaSpotter;
    return openPageViaSpotter !== undefined ? { openPageViaSpotter } : {};
}
exports.buildOpenPageViaSpotterAppInitData = buildOpenPageViaSpotterAppInitData;
function buildSpotterAnalystAppInitData(viewConfig) {
    const { spotterAnalystConfig } = viewConfig;
    return (spotterAnalystConfig === null || spotterAnalystConfig === void 0 ? void 0 : spotterAnalystConfig.analystId) ? { spotterAnalystConfig } : {};
}
exports.buildSpotterAnalystAppInitData = buildSpotterAnalystAppInitData;
function buildSpotterUsageLimitAppInitData(viewConfig) {
    const { spotterUsageLimitConfig } = viewConfig;
    return (0, isEmpty_1.default)(spotterUsageLimitConfig) ? {} : { spotterUsageLimitConfig };
}
exports.buildSpotterUsageLimitAppInitData = buildSpotterUsageLimitAppInitData;
/**
 * The Spotter experience version to load in the embedded view.
 * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.11.0.cl
 * @group Embed components
 */
var SpotterExperienceVersion;
(function (SpotterExperienceVersion) {
    /**
     * The Spotter experience version introduced in ThoughtSpot 26.11.
     */
    SpotterExperienceVersion["SPOTTER_2026_11"] = "spotter_2026_11";
})(SpotterExperienceVersion = exports.SpotterExperienceVersion || (exports.SpotterExperienceVersion = {}));
//# sourceMappingURL=spotter-utils.js.map