"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataAppEmbed = void 0;
const types_1 = require("../types");
const errors_1 = require("../errors");
const utils_1 = require("../utils");
const logger_1 = require("../utils/logger");
const spotter_utils_1 = require("./spotter-utils");
const ts_embed_1 = require("./ts-embed");
/**
 * Embed a single ThoughtSpot App by its ID.
 *
 * The App fills its container element: `fullHeight` is not supported. Apps
 * must be turned on for the ThoughtSpot instance.
 *
 * The header above the App shows the App's name and a **More** menu with
 * **Present**. Hide or disable **Present** (`Action.Present`), and actions
 * in the rest of the App such as the Spotter chat button and a tile's query
 * details, with `hiddenActions`, `disabledActions` (with
 * `disabledActionReason`) and `visibleActions`. Hide the whole header with
 * `hideDataAppHeader`, and set the name it shows with
 * `HostEvent.UpdateDataAppName`.
 * @version SDK: 1.55.0 | ThoughtSpot Cloud: 26.12.0.cl
 * @group Embed components
 * @example
 * ```js
 * const embed = new DataAppEmbed('#tsEmbed', {
 *   dataAppId: '<app-id>',
 * });
 * embed.render();
 * ```
 * @example
 * ```js
 * // Configure the App header
 * const embed = new DataAppEmbed('#tsEmbed', {
 *   dataAppId: '<app-id>',
 *   disabledActions: [Action.Present],
 *   disabledActionReason: 'Presenting is turned off for your account',
 * });
 * embed.render();
 *
 * // Show another name in the header. The App is not renamed.
 * embed.trigger(HostEvent.UpdateDataAppName, { name: 'Regional sales' });
 * ```
 */
class DataAppEmbed extends ts_embed_1.TsEmbed {
    constructor(container, viewConfig) {
        let config = {
            embedComponentType: 'dataApp',
            ...viewConfig,
        };
        // Not in the view config type, but a JS caller can still pass it.
        if (config.fullHeight) {
            logger_1.logger.warn('DataAppEmbed does not support fullHeight; it is ignored.');
            config = { ...config, fullHeight: false };
        }
        // Runtime filters and parameters go in the init message only: a URL
        // would leave them in the browser history and the server logs.
        config = {
            ...config,
            excludeRuntimeFiltersfromURL: true,
            excludeRuntimeParametersfromURL: true,
        };
        super(container, config);
    }
    /**
     * The URL of the App page, on the blink-v2 shell.
     */
    getIframeSrc() {
        const path = this.getDataAppPath(this.viewConfig.dataAppId);
        return `${this.getRootIframeSrc()}/${path}${this.getThoughtSpotPostUrlParams()}`;
    }
    /**
     * Host event validation errors always reach `EmbedEvent.Error`: the App
     * has no host events v1 behaviour to keep.
     */
    shouldSkipEvent(eventType, data) {
        return false;
    }
    // Serialized as AppEmbed does, so action lists reach the App page as JSON.
    getEmbedParams() {
        return (0, utils_1.getQueryParamString)(this.getUrlQueryParamsObject(), true);
    }
    getEmbedParamsObject() {
        const params = this.getBaseQueryParams();
        (0, utils_1.setParamIfDefined)(params, types_1.Param.HideDataAppHeader, this.viewConfig.hideDataAppHeader, true);
        (0, utils_1.setParamIfDefined)(params, types_1.Param.SpotterExperienceVersion, this.viewConfig.spotterExperienceVersion);
        (0, utils_1.setParamIfDefined)(params, types_1.Param.ShowSpotterLimitations, this.viewConfig.showSpotterLimitations, true);
        return params;
    }
    // Starter prompt text goes in the init message, never in the URL.
    async getAppInitData() {
        const defaultAppInitData = await super.getAppInitData();
        return (0, spotter_utils_1.withEmbedParams)(defaultAppInitData, (0, spotter_utils_1.buildStarterPromptsAppInitData)(this.viewConfig));
    }
    getDataAppPath(dataAppId) {
        return `embed/insights/apps/${encodeURIComponent(dataAppId)}`;
    }
    reportMissingDataAppId() {
        this.handleError({
            errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
            message: errors_1.ERROR_MESSAGE.DATA_APP_ID_MISSING,
            code: types_1.EmbedErrorCodes.DATA_APP_ID_MISSING,
            severity: types_1.EmbedErrorSeverity.SEV1,
            error: errors_1.ERROR_MESSAGE.DATA_APP_ID_MISSING,
        });
    }
    async render() {
        if (!this.viewConfig.dataAppId) {
            this.reportMissingDataAppId();
            return this;
        }
        await super.render();
        await this.renderIFrame(this.getIframeSrc());
        return this;
    }
    /**
     * Opens another App in this embed, without reloading the frame.
     *
     * Like `navigateToLiveboard()`, this changes only the App: the runtime
     * filters and runtime parameters stay as they are.
     * @param dataAppId - ID of the App to open.
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 26.12.0.cl
     * @example
     * ```js
     * dataAppEmbed.navigateToDataApp('<app-id>');
     * ```
     */
    async navigateToDataApp(dataAppId) {
        if (!dataAppId) {
            this.reportMissingDataAppId();
            return;
        }
        this.viewConfig.dataAppId = dataAppId;
        if (this.isRendered) {
            // Not awaited: the App page never answers Navigate.
            this.trigger(types_1.HostEvent.Navigate, this.getDataAppPath(dataAppId))
                .catch((error) => logger_1.logger.warn('Could not navigate to the App', error));
        }
        else if (this.getPreRenderConfig().id) {
            this.preRender(true);
        }
        else {
            await this.render();
        }
    }
    beforePrerenderVisible() {
        super.beforePrerenderVisible();
        this.executeAfterEmbedContainerLoaded(async () => {
            // Wait for this config's filters and parameters, so the App opens
            // under them.
            await this.preRenderParamsApplied;
            this.navigateToDataApp(this.viewConfig.dataAppId);
        });
    }
}
exports.DataAppEmbed = DataAppEmbed;
//# sourceMappingURL=data-app.js.map