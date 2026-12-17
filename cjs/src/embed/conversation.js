"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConversationEmbed = exports.SpotterEmbed = exports.SpotterUsageLimitStatus = exports.SpotterUsageCounterDisplayMode = exports.SpotterQueryMode = void 0;
const types_1 = require("../types");
const ts_embed_1 = require("./ts-embed");
const spotter_utils_1 = require("./spotter-utils");
const utils_1 = require("../utils");
/**
 * The query mode Spotter uses when answering a question.
 * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
 */
var SpotterQueryMode;
(function (SpotterQueryMode) {
    SpotterQueryMode["FAST_SEARCH"] = "fastSearch";
    SpotterQueryMode["RESEARCH"] = "research";
})(SpotterQueryMode = exports.SpotterQueryMode || (exports.SpotterQueryMode = {}));
/**
 * When the Spotter usage counter is shown, set through
 * {@link SpotterUsageLimitConfig.usageCounterDisplayMode}.
 * @group Embed components
 * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.11.0.cl
 */
var SpotterUsageCounterDisplayMode;
(function (SpotterUsageCounterDisplayMode) {
    /**
     * Always show the usage counter.
     */
    SpotterUsageCounterDisplayMode["AlwaysVisible"] = "alwaysVisible";
    /**
     * Never show the usage counter.
     */
    SpotterUsageCounterDisplayMode["AlwaysHidden"] = "alwaysHidden";
    /**
     * Show the usage counter once usage reaches the warning threshold.
     */
    SpotterUsageCounterDisplayMode["VisibleAfterWarning"] = "visibleAfterWarning";
    /**
     * Show the usage counter once usage reaches the limit.
     */
    SpotterUsageCounterDisplayMode["VisibleAfterLimit"] = "visibleAfterLimit";
})(SpotterUsageCounterDisplayMode = exports.SpotterUsageCounterDisplayMode || (exports.SpotterUsageCounterDisplayMode = {}));
/**
 * Usage-limit status reported in the {@link EmbedEvent.SpotterUsageLimitUpgrade}
 * payload.
 * @group Embed components
 * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.11.0.cl
 */
var SpotterUsageLimitStatus;
(function (SpotterUsageLimitStatus) {
    /**
     * Usage is below the warning threshold.
     */
    SpotterUsageLimitStatus["WithinLimit"] = "withinLimit";
    /**
     * Usage has reached the warning threshold but not the limit.
     */
    SpotterUsageLimitStatus["AlmostReached"] = "almostReached";
    /**
     * Usage has reached the limit, so new questions are blocked.
     */
    SpotterUsageLimitStatus["LimitReached"] = "limitReached";
})(SpotterUsageLimitStatus = exports.SpotterUsageLimitStatus || (exports.SpotterUsageLimitStatus = {}));
/**
 * Embed ThoughtSpot AI Conversation.
 * @version SDK: 1.37.0 | ThoughtSpot: 10.9.0.cl
 * @group Embed components
 * @example
 * ```js
 * const conversation = new SpotterEmbed('#tsEmbed', {
 *   worksheetId: 'worksheetId',
 *   searchOptions: {
 *     searchQuery: 'searchQuery',
 *   },
 * });
 * conversation.render();
 * ```
 */
class SpotterEmbed extends ts_embed_1.TsEmbed {
    constructor(container, viewConfig) {
        viewConfig = {
            embedComponentType: 'conversation',
            excludeRuntimeFiltersfromURL: true,
            excludeRuntimeParametersfromURL: true,
            ...viewConfig,
        };
        super(container, viewConfig);
        this.viewConfig = viewConfig;
    }
    /**
     * Extends the default APP_INIT payload with `embedParams.spotterSidebarConfig`
     * so the conv-assist app can read sidebar configuration on initialisation.
     *
     * Precedence for `enablePastConversationsSidebar`:
     * `spotterSidebarConfig.enablePastConversationsSidebar` wins over the
     * deprecated top-level `enablePastConversationsSidebar` flag; if the former
     * is absent the latter is used as a fallback.
     *
     * An invalid `spotterDocumentationUrl` triggers a validation error and is
     * excluded from the payload rather than forwarded to the app.
     */
    async getAppInitData() {
        const defaultAppInitData = await super.getAppInitData();
        return (0, spotter_utils_1.withEmbedParams)(defaultAppInitData, {
            ...(0, spotter_utils_1.buildSpotterSidebarAppInitData)(this.viewConfig, this.handleError.bind(this)),
            ...(0, spotter_utils_1.buildSpotterShareConversationAppInitData)(this.viewConfig),
            ...(0, spotter_utils_1.buildStarterPromptsAppInitData)(this.viewConfig),
            ...(0, spotter_utils_1.buildSpotterAnalystAppInitData)(this.viewConfig),
            ...(0, spotter_utils_1.buildSpotterUsageLimitAppInitData)(this.viewConfig),
        });
    }
    getEmbedParamsObject() {
        const { searchOptions, disableSourceSelection, hideSourceSelection, dataPanelV2, updatedSpotterExperience, showSpotterLimitations, hideSampleQuestions, runtimeFilters, excludeRuntimeFiltersfromURL, runtimeParameters, excludeRuntimeParametersfromURL, updatedSpotterChatPrompt, showSpotterRadiance, defaultQueryMode, enableStopAnswerGenerationEmbed, spotterChatConfig, } = this.viewConfig;
        const queryParams = this.getBaseQueryParams();
        queryParams[types_1.Param.SpotterEnabled] = true;
        // Boolean params
        (0, utils_1.setParamIfDefined)(queryParams, types_1.Param.DisableSourceSelection, disableSourceSelection, true);
        (0, utils_1.setParamIfDefined)(queryParams, types_1.Param.HideSourceSelection, hideSourceSelection, true);
        (0, utils_1.setParamIfDefined)(queryParams, types_1.Param.DataPanelV2Enabled, dataPanelV2, true);
        (0, utils_1.setParamIfDefined)(queryParams, types_1.Param.ShowSpotterLimitations, showSpotterLimitations, true);
        (0, utils_1.setParamIfDefined)(queryParams, types_1.Param.HideSampleQuestions, hideSampleQuestions, true);
        (0, utils_1.setParamIfDefined)(queryParams, types_1.Param.UpdatedSpotterChatPrompt, updatedSpotterChatPrompt, true);
        (0, utils_1.setParamIfDefined)(queryParams, types_1.Param.ShowSpotterRadiance, showSpotterRadiance, true);
        (0, utils_1.setParamIfDefined)(queryParams, types_1.Param.DefaultQueryMode, defaultQueryMode);
        (0, utils_1.setParamIfDefined)(queryParams, types_1.Param.EnableStopAnswerGenerationEmbed, enableStopAnswerGenerationEmbed, true);
        // Handle spotterChatConfig params
        if (spotterChatConfig) {
            const { hideToolResponseCardBranding, toolResponseCardBrandingLabel, spotterFileUploadEnabled, spotterFileUploadFileTypes, enableStarterPrompts, hideChatHeaderAvatar, } = spotterChatConfig;
            (0, utils_1.setParamIfDefined)(queryParams, types_1.Param.HideToolResponseCardBranding, hideToolResponseCardBranding, true);
            (0, utils_1.setParamIfDefined)(queryParams, types_1.Param.ToolResponseCardBrandingLabel, toolResponseCardBrandingLabel);
            (0, utils_1.setParamIfDefined)(queryParams, types_1.Param.SpotterFileUploadEnabled, spotterFileUploadEnabled, true);
            (0, utils_1.setParamIfDefined)(queryParams, types_1.Param.IsStarterPromptsEnabled, enableStarterPrompts, true);
            (0, utils_1.setParamIfDefined)(queryParams, types_1.Param.HideChatHeaderAvatar, hideChatHeaderAvatar, true);
            if (spotterFileUploadFileTypes !== undefined) {
                queryParams[types_1.Param.SpotterFileUploadFileTypes] = JSON.stringify(spotterFileUploadFileTypes);
            }
        }
        (0, utils_1.setParamIfDefined)(queryParams, types_1.Param.UpdatedSpotterExperience, updatedSpotterExperience, true);
        (0, utils_1.setParamIfDefined)(queryParams, types_1.Param.SpotterExperienceVersion, this.viewConfig.spotterExperienceVersion);
        return queryParams;
    }
    getIframeSrc() {
        const { worksheetId, searchOptions, runtimeFilters, excludeRuntimeFiltersfromURL, runtimeParameters, excludeRuntimeParametersfromURL, sharedConversationId, dataSources, spotterExperienceVersion, conversationId, spotterAnalystConfig, } = this.viewConfig;
        const isUpdatedSpotterExperience = spotterExperienceVersion === spotter_utils_1.SpotterExperienceVersion.SPOTTER_2026_11;
        const analystId = spotterAnalystConfig === null || spotterAnalystConfig === void 0 ? void 0 : spotterAnalystConfig.analystId;
        // Deep-link into the read-only shared-conversation reader view when a
        // shared conversation id is supplied (e.g. a recipient landing from a
        // host-configured CONVERSATION_URL share link); otherwise the normal
        // Spotter conversation surface.
        let path = sharedConversationId
            ? `insights/conv-assist/s/${encodeURIComponent(sharedConversationId)}`
            : 'insights/conv-assist';
        if (isUpdatedSpotterExperience) {
            path = path.replace('insights/conv-assist', 'insights/spotter');
        }
        const queryParams = this.getUrlQueryParamsObject();
        let query = '';
        const queryParamsString = (0, utils_1.getQueryParamString)(queryParams, true);
        if (queryParamsString) {
            query = `?${queryParamsString}`;
        }
        const filterQuery = (0, utils_1.getFilterQuery)(runtimeFilters || []);
        if (filterQuery && !excludeRuntimeFiltersfromURL) {
            query += `&${filterQuery}`;
        }
        const parameterQuery = (0, utils_1.getRuntimeParameters)(runtimeParameters || []);
        if (parameterQuery && !excludeRuntimeParametersfromURL) {
            query += `&${parameterQuery}`;
        }
        const tsPostHashParams = this.getThoughtSpotPostUrlParams({
            ...(conversationId && analystId
                && { [isUpdatedSpotterExperience ? 'analystId' : 'spotId']: analystId }),
            ...(conversationId && { conversationId }),
            ...(!(Array.isArray(dataSources) && dataSources.length > 0) && worksheetId
                && { worksheet: worksheetId }),
            ...((searchOptions === null || searchOptions === void 0 ? void 0 : searchOptions.searchQuery) && { query: searchOptions.searchQuery }),
            ...(Array.isArray(dataSources)
                && dataSources.length > 0
                && { dataSources: JSON.stringify(dataSources) }),
        });
        return `${this.getEmbedBasePath(query)}/embed/${path}${tsPostHashParams}`;
    }
    async render() {
        await super.render();
        const src = this.getIframeSrc();
        await this.renderIFrame(src);
        return this;
    }
}
exports.SpotterEmbed = SpotterEmbed;
/**
 * Embed ThoughtSpot AI Conversation.
 * Use {@link SpotterEmbed} instead
 * @version SDK: 1.37.0 | ThoughtSpot: 10.9.0.cl
 * @deprecated from SDK: 1.39.0 | ThoughtSpot: 10.10.0.cl
 * @group Embed components
 * @example
 * ```js
 * const conversation = new SpotterEmbed('#tsEmbed', {
 *   worksheetId: 'worksheetId',
 *   searchOptions: {
 *     searchQuery: 'searchQuery',
 *   },
 * });
 * conversation.render();
 * ```
 */
class ConversationEmbed extends SpotterEmbed {
    constructor(container, viewConfig) {
        viewConfig = {
            embedComponentType: 'conversation',
            excludeRuntimeFiltersfromURL: true,
            excludeRuntimeParametersfromURL: true,
            ...viewConfig,
        };
        super(container, viewConfig);
        this.viewConfig = viewConfig;
    }
}
exports.ConversationEmbed = ConversationEmbed;
//# sourceMappingURL=conversation.js.map