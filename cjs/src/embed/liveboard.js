"use strict";
/**
 * Copyright (c) 2022
 *
 * Embed a ThoughtSpot Liveboard or visualization
 * https://developers.thoughtspot.com/docs/embed-liveboard
 * https://developers.thoughtspot.com/docs/embed-a-viz
 * @summary Liveboard & visualization embed
 * @author Ayon Ghosh <ayon.ghosh@thoughtspot.com>
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.PinboardEmbed = exports.LiveboardEmbed = void 0;
const tslib_1 = require("tslib");
const isEqualWith_1 = tslib_1.__importDefault(require("lodash/isEqualWith"));
const preview_service_1 = require("../utils/graphql/preview-service");
const errors_1 = require("../errors");
const types_1 = require("../types");
const full_height_1 = require("../full-height");
const utils_1 = require("../utils");
const ts_embed_1 = require("./ts-embed");
const global_styles_1 = require("../utils/global-styles");
const logger_1 = require("../utils/logger");
const spotter_utils_1 = require("./spotter-utils");
const spotter_viz_utils_1 = require("./spotter-viz-utils");
const liveboard_override_utils_1 = require("./liveboard-override-utils");
// Home unmounts the liveboard container, which is how its state gets cleared.
// The settle window gives the container time to do it before we ask for the
// liveboard back.
const HOME_ROUTE = 'home';
const HOME_SETTLE_MS = 200;
/**
 * Embed a ThoughtSpot Liveboard or visualization. When rendered it already
 * waits for the authentication to complete, so you need not wait for
 * `AuthStatus.SUCCESS`.
 * @group Embed components
 * @example
 * ```js
 * import { .. } from '@thoughtspot/visual-embed-sdk';
 * init({ ... });
 * const embed = new LiveboardEmbed("#container", {
 *   liveboardId: <your-id-here>,
 * // .. other params here.
 * })
 * ```
 */
/**
 * A shallow copy without the keys whose value is `undefined`, so a key that was
 * assigned `undefined` compares equal to one that was never set.
 */
const definedEntries = (config = {}) => Object.fromEntries(Object.entries(config).filter(([, value]) => value !== undefined));
class LiveboardEmbed extends ts_embed_1.V1Embed {
    constructor(domSelector, viewConfig) {
        viewConfig.embedComponentType = 'LiveboardEmbed';
        super(domSelector, viewConfig);
        /**
         * @hidden
         * Internal state to track the current liveboard id.
         * This is used to navigate to the correct liveboard when the prerender is visible.
         */
        this.currentLiveboardState = {
            liveboardId: this.viewConfig.liveboardId,
            vizId: this.viewConfig.vizId,
            activeTabId: this.viewConfig.activeTabId,
            personalizedViewId: this.viewConfig.personalizedViewId,
        };
        if (this.viewConfig.fullHeight === true) {
            if (this.viewConfig.vizId) {
                logger_1.logger.warn('Full height is currently only supported for Liveboard embeds.'
                    + 'Using full height with vizId might lead to unexpected behavior.');
            }
            this.fullHeightController = new full_height_1.FullHeightController(this.viewConfig, {
                getIframe: () => this.iFrame,
                setFrameHeight: (height) => this.setIFrameHeight(height),
                on: (eventType, callback) => {
                    this.on(eventType, callback);
                },
                trigger: (hostEvent, data) => {
                    this.trigger(hostEvent, data);
                },
            });
        }
    }
    async getAppInitData() {
        const defaultAppInitData = await super.getAppInitData();
        const spotterInitData = (0, spotter_utils_1.withEmbedParams)(defaultAppInitData, {
            ...(0, spotter_viz_utils_1.buildSpotterVizAppInitData)(this.viewConfig),
            ...(0, spotter_utils_1.buildStarterPromptsAppInitData)(this.viewConfig),
            ...(0, spotter_utils_1.buildOpenPageViaSpotterAppInitData)(this.viewConfig),
        });
        return (0, liveboard_override_utils_1.buildLiveboardOverrideAppInitData)(spotterInitData, this.viewConfig);
    }
    /**
     * Construct a map of params to be passed on to the
     * embedded Liveboard or visualization.
     */
    getEmbedParams() {
        const params = this.getUrlQueryParamsObject();
        const queryParams = (0, utils_1.getQueryParamString)(params, true);
        return queryParams;
    }
    getEmbedParamsObject() {
        var _a;
        let params = {};
        params = this.getBaseQueryParams(params);
        const { enableVizTransformations, visibleVizs, liveboardV2, vizId, hideTabPanel, activeTabId, hideLiveboardHeader, showLiveboardDescription, showLiveboardTitle, isLiveboardHeaderSticky = true, isLiveboardCompactHeaderEnabled, showLiveboardVerifiedBadge = true, showLiveboardReverifyBanner = true, hideIrrelevantChipsInLiveboardTabs, showMaskedFilterChip = false, isLiveboardMasterpiecesEnabled, newChartsLibrary, isEnhancedFilterInteractivityEnabled, enableAskSage, enable2ColumnLayout, isLiveboardAlwaysOn12ColLayout, dataPanelV2 = true, updatedSpotterExperience, enableCustomColumnGroups = false, oAuthPollingInterval, isForceRedirect, dataSourceId, coverAndFilterOptionInPDF, isLiveboardStylingAndGroupingEnabled, liveboardGutter, isPNGInScheduledEmailsEnabled = false, isLiveboardXLSXCSVDownloadEnabled, isLiveboardAuthorMenuEnabled, isGranularXLSXCSVSchedulesEnabled, showSpotterLimitations, isCentralizedLiveboardFilterUXEnabled, isScopedLiveboardFilteringEnabled, isPersonalizedViewsSharingEnabled, isLiveboardAdHocSharingEnabled, isProgrammaticFilterParameterUpdateEnabled, isLinkParametersEnabled, updatedSpotterChatPrompt, showSpotterRadiance, enableStopAnswerGenerationEmbed, spotterChatConfig, isThisPeriodInDateFiltersEnabled, isContinuousLiveboardPDFEnabled, enableLiveboardDataCache, spotterExperienceVersion, } = this.viewConfig;
        const preventLiveboardFilterRemoval = this.viewConfig.preventLiveboardFilterRemoval
            || this.viewConfig.preventPinboardFilterRemoval;
        (_a = this.fullHeightController) === null || _a === void 0 ? void 0 : _a.addQueryParams(params);
        if (enableVizTransformations !== undefined) {
            params[types_1.Param.EnableVizTransformations] = enableVizTransformations.toString();
        }
        if (preventLiveboardFilterRemoval) {
            params[types_1.Param.preventLiveboardFilterRemoval] = true;
        }
        if (!(0, utils_1.isUndefined)(updatedSpotterChatPrompt)) {
            params[types_1.Param.UpdatedSpotterChatPrompt] = !!updatedSpotterChatPrompt;
        }
        if (!(0, utils_1.isUndefined)(showSpotterRadiance)) {
            params[types_1.Param.ShowSpotterRadiance] = !!showSpotterRadiance;
        }
        if (!(0, utils_1.isUndefined)(enableStopAnswerGenerationEmbed)) {
            params[types_1.Param.EnableStopAnswerGenerationEmbed] = !!enableStopAnswerGenerationEmbed;
        }
        if (visibleVizs) {
            params[types_1.Param.visibleVizs] = visibleVizs;
        }
        params[types_1.Param.livedBoardEmbed] = true;
        if (vizId) {
            params[types_1.Param.vizEmbed] = true;
        }
        if (liveboardV2 !== undefined) {
            params[types_1.Param.LiveboardV2Enabled] = liveboardV2;
        }
        if (enable2ColumnLayout !== undefined) {
            params[types_1.Param.Enable2ColumnLayout] = enable2ColumnLayout;
        }
        if (isLiveboardAlwaysOn12ColLayout !== undefined) {
            params[types_1.Param.IsLiveboardAlwaysOn12ColLayout] = isLiveboardAlwaysOn12ColLayout;
        }
        if (hideTabPanel) {
            params[types_1.Param.HideTabPanel] = hideTabPanel;
        }
        if (hideLiveboardHeader) {
            params[types_1.Param.HideLiveboardHeader] = hideLiveboardHeader;
        }
        if (showLiveboardDescription) {
            params[types_1.Param.ShowLiveboardDescription] = showLiveboardDescription;
        }
        if (showLiveboardTitle) {
            params[types_1.Param.ShowLiveboardTitle] = showLiveboardTitle;
        }
        if (enableAskSage) {
            params[types_1.Param.enableAskSage] = enableAskSage;
        }
        if (oAuthPollingInterval !== undefined) {
            params[types_1.Param.OauthPollingInterval] = oAuthPollingInterval;
        }
        if (isForceRedirect) {
            params[types_1.Param.IsForceRedirect] = isForceRedirect;
        }
        if (dataSourceId !== undefined) {
            params[types_1.Param.DataSourceId] = dataSourceId;
        }
        if (isLiveboardStylingAndGroupingEnabled !== undefined) {
            params[types_1.Param.IsLiveboardStylingAndGroupingEnabled] = isLiveboardStylingAndGroupingEnabled;
        }
        if (spotterExperienceVersion !== undefined) {
            params[types_1.Param.SpotterExperienceVersion] = spotterExperienceVersion;
        }
        if (liveboardGutter !== undefined) {
            params[types_1.Param.LiveboardGutter] = liveboardGutter;
        }
        if (isPNGInScheduledEmailsEnabled !== undefined) {
            params[types_1.Param.isPNGInScheduledEmailsEnabled] = isPNGInScheduledEmailsEnabled;
        }
        if (isLiveboardXLSXCSVDownloadEnabled !== undefined) {
            params[types_1.Param.isLiveboardXLSXCSVDownloadEnabled] = isLiveboardXLSXCSVDownloadEnabled;
        }
        if (isLiveboardAuthorMenuEnabled !== undefined) {
            params[types_1.Param.isLiveboardAuthorMenuEnabled] = isLiveboardAuthorMenuEnabled;
        }
        if (isGranularXLSXCSVSchedulesEnabled !== undefined) {
            params[types_1.Param.isGranularXLSXCSVSchedulesEnabled] = isGranularXLSXCSVSchedulesEnabled;
        }
        if (showSpotterLimitations !== undefined) {
            params[types_1.Param.ShowSpotterLimitations] = showSpotterLimitations;
        }
        if (!(0, utils_1.isUndefined)(updatedSpotterExperience)) {
            params[types_1.Param.UpdatedSpotterExperience] = !!updatedSpotterExperience;
        }
        // Handle spotterChatConfig params
        if (spotterChatConfig) {
            const { hideToolResponseCardBranding, toolResponseCardBrandingLabel, spotterFileUploadEnabled, spotterFileUploadFileTypes, enableStarterPrompts, openSpotterOnLiveboardByDefault, hideChatHeaderAvatar, } = spotterChatConfig;
            (0, utils_1.setParamIfDefined)(params, types_1.Param.HideToolResponseCardBranding, hideToolResponseCardBranding, true);
            (0, utils_1.setParamIfDefined)(params, types_1.Param.ToolResponseCardBrandingLabel, toolResponseCardBrandingLabel);
            if (spotterFileUploadEnabled !== undefined) {
                params[types_1.Param.SpotterFileUploadEnabled] = spotterFileUploadEnabled;
            }
            if (enableStarterPrompts !== undefined) {
                params[types_1.Param.IsStarterPromptsEnabled] = enableStarterPrompts;
            }
            if (openSpotterOnLiveboardByDefault !== undefined) {
                params[types_1.Param.OpenSpotterOnLiveboardByDefault] = openSpotterOnLiveboardByDefault;
            }
            if (hideChatHeaderAvatar !== undefined) {
                params[types_1.Param.HideChatHeaderAvatar] = hideChatHeaderAvatar;
            }
            if (spotterFileUploadFileTypes !== undefined) {
                params[types_1.Param.SpotterFileUploadFileTypes] = JSON.stringify(spotterFileUploadFileTypes);
            }
        }
        if (isLinkParametersEnabled !== undefined) {
            params[types_1.Param.isLinkParametersEnabled] = isLinkParametersEnabled;
        }
        if (isCentralizedLiveboardFilterUXEnabled !== undefined) {
            params[types_1.Param.isCentralizedLiveboardFilterUXEnabled] = isCentralizedLiveboardFilterUXEnabled;
        }
        if (isScopedLiveboardFilteringEnabled !== undefined) {
            params[types_1.Param.isScopedLiveboardFilteringEnabled] = isScopedLiveboardFilteringEnabled;
        }
        if (isPersonalizedViewsSharingEnabled !== undefined) {
            params[types_1.Param.IsPersonalizedViewsSharingEnabled] = isPersonalizedViewsSharingEnabled;
        }
        if (isLiveboardAdHocSharingEnabled !== undefined) {
            params[types_1.Param.IsLiveboardAdHocSharingEnabled] = isLiveboardAdHocSharingEnabled;
        }
        if (isProgrammaticFilterParameterUpdateEnabled !== undefined) {
            params[types_1.Param.IsProgrammaticFilterParameterUpdateEnabled] = isProgrammaticFilterParameterUpdateEnabled;
        }
        if (isThisPeriodInDateFiltersEnabled !== undefined) {
            params[types_1.Param.IsThisPeriodInDateFiltersEnabled] = isThisPeriodInDateFiltersEnabled;
        }
        if (isContinuousLiveboardPDFEnabled !== undefined) {
            params[types_1.Param.IsWYSIWYGLiveboardPDFEnabled] = isContinuousLiveboardPDFEnabled;
        }
        if (enableLiveboardDataCache !== undefined) {
            params[types_1.Param.EnableLiveboardDataCache] = enableLiveboardDataCache;
        }
        if (newChartsLibrary !== undefined) {
            params[types_1.Param.EnableNewChartLibrary] = newChartsLibrary;
        }
        params[types_1.Param.LiveboardHeaderSticky] = isLiveboardHeaderSticky;
        if (!(0, utils_1.isUndefined)(isLiveboardCompactHeaderEnabled)) {
            params[types_1.Param.LiveboardHeaderV2] = isLiveboardCompactHeaderEnabled;
        }
        params[types_1.Param.ShowLiveboardVerifiedBadge] = showLiveboardVerifiedBadge;
        params[types_1.Param.ShowLiveboardReverifyBanner] = showLiveboardReverifyBanner;
        if (!(0, utils_1.isUndefined)(hideIrrelevantChipsInLiveboardTabs)) {
            params[types_1.Param.HideIrrelevantFiltersInTab] = hideIrrelevantChipsInLiveboardTabs;
        }
        params[types_1.Param.ShowMaskedFilterChip] = showMaskedFilterChip;
        if (!(0, utils_1.isUndefined)(isLiveboardMasterpiecesEnabled)) {
            params[types_1.Param.IsLiveboardMasterpiecesEnabled] = isLiveboardMasterpiecesEnabled;
        }
        if (!(0, utils_1.isUndefined)(isEnhancedFilterInteractivityEnabled)) {
            params[types_1.Param.IsEnhancedFilterInteractivityEnabled] =
                isEnhancedFilterInteractivityEnabled;
        }
        params[types_1.Param.DataPanelV2Enabled] = dataPanelV2;
        params[types_1.Param.EnableCustomColumnGroups] = enableCustomColumnGroups;
        if (!(0, utils_1.isUndefined)(coverAndFilterOptionInPDF)) {
            params[types_1.Param.CoverAndFilterOptionInPDF] = coverAndFilterOptionInPDF;
        }
        const queryParams = (0, utils_1.getQueryParamString)(params, true);
        return params;
    }
    getIframeSuffixSrc(liveboardId, vizId, activeTabId, personalizedViewId, shareId) {
        // Extract view from liveboardId if passed along with it (legacy
        // approach)
        // View must be appended as query param at the end, not
        // embedded in path
        let liveboardGuid = liveboardId;
        let legacyViewId;
        if (liveboardId === null || liveboardId === void 0 ? void 0 : liveboardId.includes('?')) {
            const [id, query] = liveboardId.split('?');
            liveboardGuid = id;
            const params = new URLSearchParams(query);
            legacyViewId = params.get('view') || undefined;
        }
        // personalizedViewId takes precedence over legacyViewId (when passed
        // as part of liveboardId)
        const effectiveViewId = personalizedViewId || legacyViewId;
        let suffix = `/embed/viz/${liveboardGuid}`;
        if (activeTabId) {
            suffix = `${suffix}/tab/${activeTabId}`;
        }
        if (vizId) {
            suffix = `${suffix}/${vizId}`;
        }
        const additionalParams = {};
        if (effectiveViewId) {
            additionalParams.view = effectiveViewId;
        }
        // A shareable link carries the state of a whole Liveboard, so it is
        // not sent for a single visualization. `share_id` is the app's own
        // URL key for it.
        if (shareId && !vizId) {
            additionalParams.share_id = shareId;
        }
        const tsPostHashParams = this.getThoughtSpotPostUrlParams(additionalParams);
        suffix = `${suffix}${tsPostHashParams}`;
        return suffix;
    }
    /**
     * Construct the URL of the embedded ThoughtSpot Liveboard or visualization
     * to be loaded within the iFrame.
     */
    getIFrameSrc() {
        var _a;
        const { vizId, activeTabId, personalizedViewId, shareId, } = this.viewConfig;
        const liveboardId = (_a = this.viewConfig.liveboardId) !== null && _a !== void 0 ? _a : this.viewConfig.pinboardId;
        if (!liveboardId) {
            this.handleError({
                errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
                message: errors_1.ERROR_MESSAGE.LIVEBOARD_VIZ_ID_VALIDATION,
                code: types_1.EmbedErrorCodes.LIVEBOARD_ID_MISSING,
                severity: types_1.EmbedErrorSeverity.SEV1,
                error: errors_1.ERROR_MESSAGE.LIVEBOARD_VIZ_ID_VALIDATION,
            });
        }
        return `${this.getRootIframeSrc()}${this.getIframeSuffixSrc(liveboardId, vizId, activeTabId, personalizedViewId, shareId)}`;
    }
    setActiveTab(data) {
        var _a;
        if (!this.viewConfig.vizId) {
            // iFrame.src is stale after navigateToLiveboard; use viewConfig.
            const liveboardId = (_a = this.viewConfig.liveboardId) !== null && _a !== void 0 ? _a : this.viewConfig.pinboardId;
            if (!liveboardId) {
                logger_1.logger.warn('SetActiveTab called before a Liveboard is loaded');
                return;
            }
            const path = this.getIframeSuffixSrc(liveboardId, undefined, data.tabId, this.viewConfig.personalizedViewId);
            super.trigger(types_1.HostEvent.Navigate, path.substring(1));
        }
    }
    async showPreviewLoader() {
        if (!this.viewConfig.showPreviewLoader || !this.viewConfig.vizId) {
            return;
        }
        try {
            const preview = await (0, preview_service_1.getPreview)(this.thoughtSpotHost, this.viewConfig.vizId, this.viewConfig.liveboardId);
            if (!preview.vizContent) {
                return;
            }
            (0, global_styles_1.addPreviewStylesIfNotPresent)();
            const previewDiv = document.createElement('div');
            previewDiv.className = 'ts-viz-preview-loader';
            // vizContent is a stored, client-supplied snapshot that is rendered
            // in the embedding page's own origin (outside the ThoughtSpot
            // iframe). Injecting it raw is an XSS sink — event handlers/scripts
            // in the snapshot would run in the embedder's origin. Sanitize it
            // before injecting (SCAL-344913 / OFFSEC-1120).
            //
            // DOMPurify is loaded on demand so its ~8kB (gzipped) only ships to
            // consumers that opt into the preview loader, keeping it out of the
            // main bundle for everyone else.
            const { default: DOMPurify } = await Promise.resolve().then(() => tslib_1.__importStar(require('dompurify')));
            previewDiv.innerHTML = DOMPurify.sanitize(preview.vizContent);
            this.hostElement.appendChild(previewDiv);
            this.hostElement.style.position = 'relative';
            this.on(types_1.EmbedEvent.Data, () => {
                previewDiv.remove();
            });
        }
        catch (error) {
            console.error('Error fetching preview', error);
        }
    }
    beforePrerenderVisible() {
        super.beforePrerenderVisible();
        // Captured before showPreRender() hands the wrapper over to this
        // instance. React builds a new instance per mount, so an equal config
        // is a hide/show, not a hand-over: there is nothing stale to clear.
        const previous = this.getPreRenderObj();
        const previousRoute = this.isSameEmbedConfig(previous)
            ? undefined
            : previous === null || previous === void 0 ? void 0 : previous.currentLiveboardState;
        this.executeAfterEmbedContainerLoaded(async () => {
            // Without this the params callback suspends on its await and
            // Navigate goes out first, so the container loads with the previous
            // config's filters.
            await this.preRenderParamsApplied;
            if (this.isAlreadyOnSameRoute(previousRoute)) {
                // Navigate to the route we are already on is a no-op, so the
                // liveboard keeps its state. Home unmounts the container, which
                // clears it.
                this.trigger(types_1.HostEvent.Navigate, HOME_ROUTE)
                    .catch((error) => logger_1.logger.warn('Could not route via home', error));
                // Not awaited above: the container never acks Navigate, so
                // that promise only settles on the 30s trigger timeout.
                await new Promise((resolve) => {
                    setTimeout(resolve, HOME_SETTLE_MS);
                });
            }
            this.navigateToLiveboard(this.viewConfig.liveboardId, this.viewConfig.vizId, this.viewConfig.activeTabId, this.viewConfig.personalizedViewId, this.viewConfig.shareId);
            this.currentLiveboardState = {
                liveboardId: this.viewConfig.liveboardId,
                vizId: this.viewConfig.vizId,
                activeTabId: this.viewConfig.activeTabId,
                personalizedViewId: this.viewConfig.personalizedViewId,
            };
        });
    }
    // definedEntries drops undefined-valued keys: a shown instance carries
    // vizId/activeTabId/etc as undefined, so a raw isEqual never matches again.
    // Functions compare equal, since React passes a fresh closure per render.
    isSameEmbedConfig(previous) {
        if (!previous)
            return false;
        if (previous === this)
            return true;
        return (0, isEqualWith_1.default)(definedEntries(previous.viewConfig), definedEntries(this.viewConfig), (a, b) => (typeof a === 'function' && typeof b === 'function' ? true : undefined));
    }
    // The whole route, not just the liveboard id: the path is built from the
    // viz, tab and view too, so a same-liveboard show onto another tab is a
    // real navigation.
    isAlreadyOnSameRoute(previousRoute) {
        if (!(previousRoute === null || previousRoute === void 0 ? void 0 : previousRoute.liveboardId))
            return false;
        const { liveboardId, vizId, activeTabId, personalizedViewId, shareId, } = this.viewConfig;
        // A share id is applied only when its Liveboard loads, so any route on
        // that Liveboard has to be left first. It is not sent with a vizId.
        if (shareId && !vizId)
            return previousRoute.liveboardId === liveboardId;
        return previousRoute.liveboardId === liveboardId
            && previousRoute.vizId === vizId
            && previousRoute.activeTabId === activeTabId
            && previousRoute.personalizedViewId === personalizedViewId;
    }
    async handleRenderForPrerender() {
        if ((0, utils_1.isUndefined)(this.viewConfig.liveboardId)) {
            return this.prerenderGeneric();
        }
        return super.handleRenderForPrerender();
    }
    /**
     * Triggers an event to the embedded app
     * Payload typing follows {@link TsEmbed.trigger}: unknown fields fail to compile
     * from SDK 1.52.0; strict contract checks land in SDK 1.54.0.
     * @param {HostEvent} messageType The event type
     * @param {TriggerData} data The payload, typed against the event's contract
     * @returns A promise that resolves with the response from the embedded app
     */
    trigger(messageType, 
    // Mirror TsEmbed.trigger: contract shape is the contextual type and
    // unknown fields on object literals are flagged. Strict in SDK 1.54.0.
    data = {}, context) {
        const dataWithVizId = data;
        if (messageType === types_1.HostEvent.SetActiveTab) {
            this.setActiveTab(data);
            return Promise.resolve(null);
        }
        const embeddedVizId = this.viewConfig.vizId;
        if (typeof dataWithVizId === 'object' && embeddedVizId) {
            // A single-viz embed shows only its own viz, so any other vizId
            // cannot be served: fail here rather than act on the embedded viz.
            // Not handleError: it sets isError, which blocks a later render().
            if (dataWithVizId.vizId && dataWithVizId.vizId !== embeddedVizId) {
                const message = errors_1.ERROR_MESSAGE.VIZ_ID_NOT_IN_EMBED;
                const errorDetails = {
                    errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
                    message,
                    code: types_1.EmbedErrorCodes.HOST_EVENT_VALIDATION,
                    severity: types_1.EmbedErrorSeverity.SEV3,
                    error: `${message} Received "${dataWithVizId.vizId}", embedded "${embeddedVizId}".`,
                };
                this.executeCallbacks(types_1.EmbedEvent.Error, errorDetails);
                logger_1.logger.warn(errorDetails);
                return Promise.reject(new Error(message));
            }
            dataWithVizId.vizId = embeddedVizId;
        }
        return super.trigger(messageType, dataWithVizId, context);
    }
    /**
     * Destroys the ThoughtSpot embed, and remove any nodes from the DOM.
     * @version SDK: 1.39.0 | ThoughtSpot: 10.10.0.cl
     */
    destroy() {
        var _a;
        super.destroy();
        (_a = this.fullHeightController) === null || _a === void 0 ? void 0 : _a.destroy();
    }
    postRender() {
        var _a;
        (_a = this.fullHeightController) === null || _a === void 0 ? void 0 : _a.onRender();
    }
    /**
     * Render an embedded ThoughtSpot Liveboard or visualization
     * @param renderOptions An object specifying the Liveboard ID,
     * visualization ID and the runtime filters.
     */
    async render() {
        await super.render();
        const src = this.getIFrameSrc();
        await this.renderV1Embed(src);
        this.showPreviewLoader();
        this.postRender();
        return this;
    }
    navigateToLiveboard(liveboardId, vizId, activeTabId, personalizedViewId, shareId) {
        const path = this.getIframeSuffixSrc(liveboardId, vizId, activeTabId, personalizedViewId, shareId);
        this.viewConfig.liveboardId = liveboardId;
        this.viewConfig.activeTabId = activeTabId;
        this.viewConfig.vizId = vizId;
        this.viewConfig.personalizedViewId = personalizedViewId;
        this.viewConfig.shareId = shareId;
        if (this.isRendered) {
            this.trigger(types_1.HostEvent.Navigate, path.substring(1));
        }
        else if (this.getPreRenderConfig().id) {
            this.preRender(true);
        }
        else {
            this.render();
        }
    }
    /**
     * Returns the full url of the Liveboard/visualization which can be used to open
     * this Liveboard inside the full ThoughtSpot application in a new tab.
     * @returns url string
     */
    getLiveboardUrl() {
        let url = `${this.thoughtSpotHost}/#/pinboard/${this.viewConfig.liveboardId}`;
        if (this.viewConfig.activeTabId) {
            url = `${url}/tab/${this.viewConfig.activeTabId}`;
        }
        if (this.viewConfig.vizId) {
            url = `${url}/${this.viewConfig.vizId}`;
        }
        if (this.viewConfig.personalizedViewId) {
            url = `${url}?view=${this.viewConfig.personalizedViewId}`;
        }
        return url;
    }
}
exports.LiveboardEmbed = LiveboardEmbed;
/**
 * @hidden
 */
class PinboardEmbed extends LiveboardEmbed {
}
exports.PinboardEmbed = PinboardEmbed;
//# sourceMappingURL=liveboard.js.map