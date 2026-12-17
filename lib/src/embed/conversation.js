import { Param } from '../types';
import { TsEmbed } from './ts-embed';
import { buildSpotterSidebarAppInitData, buildSpotterShareConversationAppInitData, buildStarterPromptsAppInitData, buildSpotterAnalystAppInitData, buildSpotterUsageLimitAppInitData, SpotterExperienceVersion, withEmbedParams, } from './spotter-utils';
import { getQueryParamString, getFilterQuery, getRuntimeParameters, setParamIfDefined } from '../utils';
/**
 * The query mode Spotter uses when answering a question.
 * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
 */
export var SpotterQueryMode;
(function (SpotterQueryMode) {
    SpotterQueryMode["FAST_SEARCH"] = "fastSearch";
    SpotterQueryMode["RESEARCH"] = "research";
})(SpotterQueryMode || (SpotterQueryMode = {}));
/**
 * When the Spotter usage counter is shown, set through
 * {@link SpotterUsageLimitConfig.usageCounterDisplayMode}.
 * @group Embed components
 * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.11.0.cl
 */
export var SpotterUsageCounterDisplayMode;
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
})(SpotterUsageCounterDisplayMode || (SpotterUsageCounterDisplayMode = {}));
/**
 * Usage-limit status reported in the {@link EmbedEvent.SpotterUsageLimitUpgrade}
 * payload.
 * @group Embed components
 * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.11.0.cl
 */
export var SpotterUsageLimitStatus;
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
})(SpotterUsageLimitStatus || (SpotterUsageLimitStatus = {}));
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
export class SpotterEmbed extends TsEmbed {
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
        return withEmbedParams(defaultAppInitData, {
            ...buildSpotterSidebarAppInitData(this.viewConfig, this.handleError.bind(this)),
            ...buildSpotterShareConversationAppInitData(this.viewConfig),
            ...buildStarterPromptsAppInitData(this.viewConfig),
            ...buildSpotterAnalystAppInitData(this.viewConfig),
            ...buildSpotterUsageLimitAppInitData(this.viewConfig),
        });
    }
    getEmbedParamsObject() {
        const { searchOptions, disableSourceSelection, hideSourceSelection, dataPanelV2, updatedSpotterExperience, showSpotterLimitations, hideSampleQuestions, runtimeFilters, excludeRuntimeFiltersfromURL, runtimeParameters, excludeRuntimeParametersfromURL, updatedSpotterChatPrompt, showSpotterRadiance, defaultQueryMode, enableStopAnswerGenerationEmbed, spotterChatConfig, } = this.viewConfig;
        const queryParams = this.getBaseQueryParams();
        queryParams[Param.SpotterEnabled] = true;
        // Boolean params
        setParamIfDefined(queryParams, Param.DisableSourceSelection, disableSourceSelection, true);
        setParamIfDefined(queryParams, Param.HideSourceSelection, hideSourceSelection, true);
        setParamIfDefined(queryParams, Param.DataPanelV2Enabled, dataPanelV2, true);
        setParamIfDefined(queryParams, Param.ShowSpotterLimitations, showSpotterLimitations, true);
        setParamIfDefined(queryParams, Param.HideSampleQuestions, hideSampleQuestions, true);
        setParamIfDefined(queryParams, Param.UpdatedSpotterChatPrompt, updatedSpotterChatPrompt, true);
        setParamIfDefined(queryParams, Param.ShowSpotterRadiance, showSpotterRadiance, true);
        setParamIfDefined(queryParams, Param.DefaultQueryMode, defaultQueryMode);
        setParamIfDefined(queryParams, Param.EnableStopAnswerGenerationEmbed, enableStopAnswerGenerationEmbed, true);
        // Handle spotterChatConfig params
        if (spotterChatConfig) {
            const { hideToolResponseCardBranding, toolResponseCardBrandingLabel, spotterFileUploadEnabled, spotterFileUploadFileTypes, enableStarterPrompts, hideChatHeaderAvatar, } = spotterChatConfig;
            setParamIfDefined(queryParams, Param.HideToolResponseCardBranding, hideToolResponseCardBranding, true);
            setParamIfDefined(queryParams, Param.ToolResponseCardBrandingLabel, toolResponseCardBrandingLabel);
            setParamIfDefined(queryParams, Param.SpotterFileUploadEnabled, spotterFileUploadEnabled, true);
            setParamIfDefined(queryParams, Param.IsStarterPromptsEnabled, enableStarterPrompts, true);
            setParamIfDefined(queryParams, Param.HideChatHeaderAvatar, hideChatHeaderAvatar, true);
            if (spotterFileUploadFileTypes !== undefined) {
                queryParams[Param.SpotterFileUploadFileTypes] = JSON.stringify(spotterFileUploadFileTypes);
            }
        }
        setParamIfDefined(queryParams, Param.UpdatedSpotterExperience, updatedSpotterExperience, true);
        setParamIfDefined(queryParams, Param.SpotterExperienceVersion, this.viewConfig.spotterExperienceVersion);
        return queryParams;
    }
    getIframeSrc() {
        const { worksheetId, searchOptions, runtimeFilters, excludeRuntimeFiltersfromURL, runtimeParameters, excludeRuntimeParametersfromURL, sharedConversationId, dataSources, spotterExperienceVersion, conversationId, spotterAnalystConfig, } = this.viewConfig;
        const isUpdatedSpotterExperience = spotterExperienceVersion === SpotterExperienceVersion.SPOTTER_2026_11;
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
        const queryParamsString = getQueryParamString(queryParams, true);
        if (queryParamsString) {
            query = `?${queryParamsString}`;
        }
        const filterQuery = getFilterQuery(runtimeFilters || []);
        if (filterQuery && !excludeRuntimeFiltersfromURL) {
            query += `&${filterQuery}`;
        }
        const parameterQuery = getRuntimeParameters(runtimeParameters || []);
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
export class ConversationEmbed extends SpotterEmbed {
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
//# sourceMappingURL=conversation.js.map