import isEmpty from 'lodash/isEmpty';
import { ErrorDetailsTypes, EmbedErrorCodes } from '../types';
import { validateHttpUrl } from '../utils';
import { ERROR_MESSAGE } from '../errors';
/**
 * Resolves enablePastConversationsSidebar with
 * spotterSidebarConfig taking precedence over the
 * standalone flag.
 */
export const resolveEnablePastConversationsSidebar = (params) => (params.spotterSidebarConfigValue !== undefined
    ? params.spotterSidebarConfigValue
    : params.standaloneValue);
// Omits the key when empty, keeping APP_INIT as-is for embeds that set none.
export function withEmbedParams(initData, embedParams) {
    if (isEmpty(embedParams))
        return initData;
    return {
        ...initData,
        embedParams: {
            ...(initData.embedParams || {}),
            ...embedParams,
        },
    };
}
export function buildSpotterSidebarAppInitData(viewConfig, handleError) {
    const { spotterSidebarConfig, enablePastConversationsSidebar, visualOverrides } = viewConfig;
    const resolvedEnablePastConversations = resolveEnablePastConversationsSidebar({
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
        const [isValid, validationError] = validateHttpUrl(resolvedSidebarConfig.spotterDocumentationUrl);
        if (!isValid) {
            handleError({
                errorType: ErrorDetailsTypes.VALIDATION_ERROR,
                message: ERROR_MESSAGE.INVALID_SPOTTER_DOCUMENTATION_URL,
                code: EmbedErrorCodes.INVALID_URL,
                error: (validationError === null || validationError === void 0 ? void 0 : validationError.message) || ERROR_MESSAGE.INVALID_SPOTTER_DOCUMENTATION_URL,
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
export function buildSpotterShareConversationAppInitData(viewConfig) {
    const { spotterShareConversationConfig } = viewConfig;
    return spotterShareConversationConfig ? { spotterShareConversationConfig } : {};
}
export function buildStarterPromptsAppInitData(viewConfig) {
    var _a;
    const starterPrompts = (_a = viewConfig.spotterChatConfig) === null || _a === void 0 ? void 0 : _a.starterPrompts;
    return starterPrompts ? { starterPrompts } : {};
}
export function buildOpenPageViaSpotterAppInitData(viewConfig) {
    var _a;
    const openPageViaSpotter = (_a = viewConfig.spotterChatConfig) === null || _a === void 0 ? void 0 : _a.openPageViaSpotter;
    return openPageViaSpotter !== undefined ? { openPageViaSpotter } : {};
}
export function buildSpotterAnalystAppInitData(viewConfig) {
    const { spotterAnalystConfig } = viewConfig;
    return (spotterAnalystConfig === null || spotterAnalystConfig === void 0 ? void 0 : spotterAnalystConfig.analystId) ? { spotterAnalystConfig } : {};
}
export function buildSpotterUsageLimitAppInitData(viewConfig) {
    const { spotterUsageLimitConfig } = viewConfig;
    return isEmpty(spotterUsageLimitConfig) ? {} : { spotterUsageLimitConfig };
}
/**
 * The Spotter experience version to load in the embedded view.
 * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.11.0.cl
 * @group Embed components
 */
export var SpotterExperienceVersion;
(function (SpotterExperienceVersion) {
    /**
     * The Spotter experience version introduced in ThoughtSpot 26.11.
     */
    SpotterExperienceVersion["SPOTTER_2026_11"] = "spotter_2026_11";
})(SpotterExperienceVersion || (SpotterExperienceVersion = {}));
//# sourceMappingURL=spotter-utils.js.map