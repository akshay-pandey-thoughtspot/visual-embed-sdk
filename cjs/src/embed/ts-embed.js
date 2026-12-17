"use strict";
/**
 * Copyright (c) 2022
 *
 * Base classes
 * @summary Base classes
 * @author Ayon Ghosh <ayon.ghosh@thoughtspot.com>
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.V1Embed = exports.TsEmbed = exports.APP_INIT_PARAMS = exports.BOOTSTRAP_URL_PARAMS = exports.THOUGHTSPOT_PARAM_PREFIX = void 0;
const tslib_1 = require("tslib");
const isEmpty_1 = tslib_1.__importDefault(require("lodash/isEmpty"));
const isObject_1 = tslib_1.__importDefault(require("lodash/isObject"));
const isPlainObject_1 = tslib_1.__importDefault(require("lodash/isPlainObject"));
const forEach_1 = tslib_1.__importDefault(require("lodash/forEach"));
const ui_passthrough_contracts_1 = require("../contracts/ui-passthrough-contracts");
const iframe_transport_1 = require("../utils/transport/iframe-transport");
const logger_1 = require("../utils/logger");
const authToken_1 = require("../authToken");
const answerService_1 = require("../utils/graphql/answerService/answerService");
const utils_1 = require("../utils");
const custom_actions_1 = require("../utils/custom-actions");
const actions_1 = require("../utils/actions");
const config_1 = require("../config");
const types_1 = require("../types");
const mixpanel_service_1 = require("../mixpanel-service");
const runtimeTelemetry_1 = require("../utils/runtimeTelemetry");
const providedConfig_1 = require("../utils/providedConfig");
const hostEventTelemetry_1 = require("../utils/hostEventTelemetry");
const processData_1 = require("../utils/processData");
const sdk_version_1 = require("../utils/sdk-version");
const base_1 = require("./base");
const auth_1 = require("../auth");
const embedConfig_1 = require("./embedConfig");
const errors_1 = require("../errors");
const pre_render_1 = require("../pre-render");
const sessionInfoService_1 = require("../utils/sessionInfoService");
const host_event_client_1 = require("./hostEventClient/host-event-client");
const api_intercept_1 = require("../api-intercept");
/**
 * Global prefix for all ThoughtSpot postHash Params.
 */
exports.THOUGHTSPOT_PARAM_PREFIX = 'ts-';
const TS_EMBED_ID = '_thoughtspot-embed';
// The container applies UpdateEmbedParams through React state, so a delivered
// post is not the same as the params being in effect.
const UPDATE_EMBED_PARAMS_SETTLE_MS = 200;
// The container ignores runtimeFilterParams/runtimeParameterParams unless
// truthy, so null or '' leaves the previous embed's values in place. '&' is
// truthy and parses to {}.
const NO_RUNTIME_PARAMS = '&';
/**
 * Params kept on the iframe `src` when `excludeConfigFromURL` is set. The rest
 * are sent in the APP_INIT payload.
 * @internal
 */
exports.BOOTSTRAP_URL_PARAMS = new Set([
    // Marks the app as embedded.
    types_1.Param.EmbedApp,
    // The host page URL, used to validate the postMessage origin.
    types_1.Param.HostAppUrl,
    // The SDK version.
    types_1.Param.Version,
    // The authentication type set in init.
    types_1.Param.AuthType,
    // Whether the app signs the user in automatically.
    types_1.Param.AutoLogin,
    // Stops the app from redirecting to its login page.
    types_1.Param.DisableLoginRedirect,
    // Forces the SAML redirect for EmbeddedSSO.
    types_1.Param.ForceSAMLAutoRedirect,
    // Set for cookieless trusted authentication.
    types_1.Param.cookieless,
    // Lets the app use the pre-fetched auth info.
    types_1.Param.preAuthCache,
    // Tells the app the SDK sends the embed context on iframe load.
    types_1.Param.EmbedContext,
    // Blocks access to the full app outside the embed.
    types_1.Param.blockNonEmbedFullAppAccess,
    // The org to load, which the auth info depends on.
    types_1.Param.OverrideOrgId,
    // The host window height when the iframe loads.
    types_1.Param.ViewPortHeight,
    // The host window width when the iframe loads.
    types_1.Param.ViewPortWidth,
    // The app's client log level.
    types_1.Param.ClientLogLevel,
    // Lets the app override the native console.
    types_1.Param.OverrideNativeConsole,
    // An extra Pendo tracking key.
    types_1.Param.PendoTrackingKey,
    // The locale for number formatting.
    types_1.Param.NumberFormatLocale,
    // The locale for date formatting.
    types_1.Param.DateFormatLocale,
    // The currency format.
    types_1.Param.CurrencyFormat,
    // The UI language.
    types_1.Param.Locale,
    // Turns on dark mode.
    types_1.Param.IsDarkMode,
    // Turns on the radiant theme that dark mode needs.
    types_1.Param.RadiantThemeEnabled,
    // Marks a SearchEmbed or SearchBarEmbed.
    types_1.Param.searchEmbed,
    // Marks a LiveboardEmbed.
    types_1.Param.livedBoardEmbed,
    // Marks a SpotterAgentEmbed.
    types_1.Param.isSpotterAgentEmbed,
    // Marks a SpotterEmbed.
    types_1.Param.SpotterEnabled,
    // Marks an AppEmbed.
    types_1.Param.IsFullAppEmbed,
    // Legacy flag for the onBeforeGetVizData API intercept.
    types_1.Param.IsOnBeforeGetVizDataInterceptEnabled,
    // Lets the host override links in the app.
    types_1.Param.LinkOverride,
    // Turns on version 2 of the link overrides.
    types_1.Param.EnableLinkOverridesV2,
    // Stops links from opening in a new tab.
    types_1.Param.DisableRedirectionLinksInNewTab,
    // Uses replaceState instead of pushState for app navigation.
    types_1.Param.OverrideHistoryState,
    // Shows search results as a table.
    types_1.Param.ForceTable,
    // The URL of the custom string IDs file.
    types_1.Param.StringIDsUrl,
    // The data sources that search opens with.
    types_1.Param.DataSources,
    // Exposes translation IDs in the app.
    types_1.Param.ExposeTranslationIDs,
    // The URL of the custom icon sprite.
    types_1.Param.IconSpriteUrl,
    // The tag that filters the metadata lists in an AppEmbed.
    types_1.Param.Tag,
    // Set when a Liveboard embed shows a single visualization (vizId).
    types_1.Param.vizEmbed,
    // Whether search opens with the last-selected data sources.
    types_1.Param.UseLastSelectedDataSource,
    // The query mode Spotter opens in.
    types_1.Param.DefaultQueryMode,
    // The initial search query. Omitted with excludeSearchTokenStringFromURL.
    types_1.Param.searchTokenString,
    // Turns Apps on in the embed. The app reads it at boot, for its routes.
    types_1.Param.EnableDataApps,
]);
/**
 * Params sent in the APP_INIT payload instead of the iframe `src`, even without
 * `excludeConfigFromURL`. Each param maps to a check on its value: when the check
 * passes, the value goes in APP_INIT; otherwise it stays on the `src`. Add a param
 * here with its own check to keep it off the URL.
 * @internal
 */
exports.APP_INIT_PARAMS = new Map([
    // A per-action map can hold a reason for every action, which is
    // too long for a URL. The string form stays on the `src`.
    [types_1.Param.DisableActionReason, isPlainObject_1.default],
]);
/**
 * The event id map from v2 event names to v1 event id
 * v1 events are the classic embed events implemented in Blink v1
 * We cannot rename v1 event types to maintain backward compatibility
 * @internal
 */
const V1EventMap = {};
/**
 * Base class for embedding v2 experience
 * Note: the v2 version of ThoughtSpot Blink is built on the new stack:
 * React+GraphQL
 */
class TsEmbed {
    /**
     * Setter for the iframe element
     * @param {HTMLIFrameElement} iFrame HTMLIFrameElement
     */
    setIframeElement(iFrame) {
        this.iFrame = iFrame;
        this.hostEventClient.setIframeElement(iFrame);
    }
    constructor(domSelector, viewConfig) {
        /**
         * The key to store the embed instance in the DOM node
         */
        this.embedNodeKey = '__tsEmbed';
        this.embedContainerLoadedKey = '__tsEmbedContainerLoaded';
        this.isAppInitialized = false;
        this.initDataParams = {};
        /**
         * Should we encode URL Query Params using base64 encoding which ThoughtSpot
         * will generate for embedding. This provides additional security to
         * ThoughtSpot clusters against Cross site scripting attacks.
         * @default false
         */
        this.shouldEncodeUrlQueryParams = false;
        this.defaultHiddenActions = [types_1.Action.ReportError];
        /**
         * Owns the pre-render DOM and layout: wrapper, child, container,
         * placeholder and the listeners that keep them aligned. This class keeps
         * the lifecycle (telemetry, events, hand-over) and delegates layout here.
         * Every host callback is read lazily, because subclasses can replace
         * `viewConfig` after this initializer runs.
         */
        this.preRenderController = new pre_render_1.PreRenderController({
            getConfig: () => this.getPreRenderConfig(),
            getHostElement: () => this.hostElement,
            getFrameParams: () => this.viewConfig.frameParams,
            isFullHeight: () => !!this.viewConfig.fullHeight,
            getPlaceholder: () => this.getPreRenderPlaceHolderElement(),
            getOwner: () => { var _a; return (_a = this.getPreRenderObj()) === null || _a === void 0 ? void 0 : _a.preRenderController; },
            syncStyle: () => this.syncPreRenderStyle(),
            getEmbed: () => this,
            getEmbedNodeKey: () => this.embedNodeKey,
            getContainerLoadedKey: () => this.embedContainerLoadedKey,
            getIframe: () => this.iFrame,
            setIframeElement: (iFrame) => this.setIframeElement(iFrame),
            markRendered: () => {
                this.isRendered = true;
            },
            showPreRender: () => {
                this.showPreRender();
            },
            hidePreRender: () => this.hidePreRender(),
        });
        /**
         * Handler for fullscreen change events
         */
        this.fullscreenChangeHandler = null;
        this.subscribedListeners = {};
        this.messageEventListener = (event) => {
            const eventType = this.getEventType(event);
            const eventPort = this.getEventPort(event);
            const eventData = this.formatEventData(event, eventType);
            if ((0, iframe_transport_1.isMessageFromIframe)(event, this.iFrame, this.thoughtSpotHost)) {
                const processedEventData = (0, processData_1.processEventData)(eventType, eventData, this.thoughtSpotHost, this.getEmbedRootElement());
                if (eventType === types_1.EmbedEvent.ApiIntercept) {
                    this.handleApiInterceptEvent({ eventData, eventPort });
                    return;
                }
                this.executeCallbacks(eventType, processedEventData, eventPort);
            }
        };
        /**
         * Send Custom style as part of payload of APP_INIT
         * @param _
         * @param responder
         */
        this.appInitCb = async (_, responder) => {
            try {
                const appInitData = this.withInitDataParams(await this.getAppInitData());
                this.isAppInitialized = true;
                responder({
                    type: types_1.EmbedEvent.APP_INIT,
                    data: appInitData,
                });
            }
            catch (e) {
                logger_1.logger.error(`AppInit failed, Error : ${e === null || e === void 0 ? void 0 : e.message}`);
            }
        };
        /**
         * Sends the raw `init()` config and the raw view config together, with
         * top-level auth information removed.
         * @param _
         * @param responder
         */
        this.getEmbedConfigCb = (_, responder) => {
            var _a;
            responder({
                type: types_1.EmbedEvent.GetEmbedConfig,
                data: {
                    initConfig: (_a = (0, providedConfig_1.getProvidedInitConfig)()) !== null && _a !== void 0 ? _a : {},
                    viewConfig: this.providedViewConfig,
                },
            });
        };
        /**
         * Replies to {@link EmbedEvent.GetEmbedContext} with the embed context.
         * @param _
         * @param responder
         */
        this.getEmbedContextCb = async (_, responder) => {
            responder({
                type: types_1.EmbedEvent.GetEmbedContext,
                data: await this.getEmbedContextData(),
            });
        };
        this.handleAuthFailure = (error) => {
            logger_1.logger.error(`${errors_1.ERROR_MESSAGE.INVALID_TOKEN_ERROR} Error : ${error === null || error === void 0 ? void 0 : error.message}`);
            (0, processData_1.processAuthFailure)(error, this.getEmbedRootElement());
        };
        /**
         * Refresh the auth token if the autoLogin is true and the authType is TrustedAuthTokenCookieless
         * @param _
         * @param responder
         */
        this.tokenRefresh = async (_, responder) => {
            try {
                await this.refreshAuthTokenForCookieless(responder, types_1.EmbedEvent.RefreshAuthToken, true);
            }
            catch (e) {
                this.handleAuthFailure(e);
            }
        };
        /**
         * Sends updated auth token to the iFrame to avoid user logout
         * @param _
         * @param responder
         */
        this.updateAuthToken = async (_, responder) => {
            const { authType, autoLogin: autoLoginConfig } = this.embedConfig;
            // Default autoLogin: true for cookieless if undefined/null, otherwise
            // false
            const autoLogin = autoLoginConfig !== null && autoLoginConfig !== void 0 ? autoLoginConfig : authType === types_1.AuthType.TrustedAuthTokenCookieless;
            try {
                await this.refreshAuthTokenForCookieless(responder, types_1.EmbedEvent.AuthExpire, false);
            }
            catch (e) {
                this.handleAuthFailure(e);
            }
            if (autoLogin && authType !== types_1.AuthType.TrustedAuthTokenCookieless) {
                (0, base_1.handleAuth)();
            }
            (0, base_1.notifyAuthFailure)(auth_1.AuthFailureType.EXPIRY);
        };
        /**
         * Auto Login and send updated authToken to the iFrame to avoid user session logout
         * @param _
         * @param responder
         */
        this.idleSessionTimeout = (_, responder) => {
            (0, base_1.handleAuth)()
                .then(async () => {
                let authToken = '';
                try {
                    authToken = await (0, authToken_1.getAuthenticationToken)(this.embedConfig);
                    responder({
                        type: types_1.EmbedEvent.IdleSessionTimeout,
                        data: { authToken },
                    });
                }
                catch (e) {
                    this.handleAuthFailure(e);
                }
            })
                .catch((e) => {
                logger_1.logger.error(`Auto Login failed, Error : ${e === null || e === void 0 ? void 0 : e.message}`);
            });
            (0, base_1.notifyAuthFailure)(auth_1.AuthFailureType.IDLE_SESSION_TIMEOUT);
        };
        /**
         * Register APP_INIT event and sendback init payload
         */
        this.registerAppInit = () => {
            this.on(types_1.EmbedEvent.APP_INIT, this.appInitCb, { start: false }, true);
            this.on(types_1.EmbedEvent.GetEmbedConfig, this.getEmbedConfigCb, { start: false }, true);
            this.on(types_1.EmbedEvent.GetEmbedContext, this.getEmbedContextCb, { start: false }, true);
            this.on(types_1.EmbedEvent.AuthExpire, this.updateAuthToken, { start: false }, true);
            this.on(types_1.EmbedEvent.IdleSessionTimeout, this.idleSessionTimeout, { start: false }, true);
            const embedListenerReadyHandler = this.createEmbedContainerHandler(types_1.EmbedEvent.EmbedListenerReady);
            this.on(types_1.EmbedEvent.EmbedListenerReady, embedListenerReadyHandler, { start: false }, true);
            const authInitHandler = this.createEmbedContainerHandler(types_1.EmbedEvent.AuthInit);
            this.on(types_1.EmbedEvent.AuthInit, authInitHandler, { start: false }, true);
            this.on(types_1.EmbedEvent.RefreshAuthToken, this.tokenRefresh, { start: false }, true);
        };
        /**
         * We can process the customer given payload before sending it to the embed port
         * Embed event handler -> responder -> createEmbedEventResponder -> send response
         * @param eventPort The event port for a specific MessageChannel
         * @param eventType The event type
         * @returns
         */
        this.createEmbedEventResponder = (eventPort, eventType) => {
            const getPayloadToSend = (payload) => {
                if (eventType === types_1.EmbedEvent.OnBeforeGetVizDataIntercept) {
                    return (0, api_intercept_1.processLegacyInterceptResponse)(payload);
                }
                if (eventType === types_1.EmbedEvent.ApiIntercept) {
                    return (0, api_intercept_1.processApiInterceptResponse)(payload);
                }
                return payload;
            };
            return (payload) => {
                const payloadToSend = getPayloadToSend(payload);
                this.triggerEventOnPort(eventPort, payloadToSend);
            };
        };
        /**
         * @hidden
         * Internal state to track if the embed container is loaded.
         * This is used to trigger events after the embed container is loaded.
         */
        this.isEmbedContainerLoaded = false;
        /**
         * @hidden
         * Internal state to track the callbacks to be executed after the embed container
         * is loaded.
         * This is used to trigger events after the embed container is loaded.
         */
        this.embedContainerReadyCallbacks = [];
        this.createEmbedContainerHandler = (source) => () => {
            const processEmbedContainerReady = () => {
                logger_1.logger.debug('processEmbedContainerReady');
                this.markEmbedContainerLoaded();
                this.executeEmbedContainerReadyCallbacks();
            };
            if (source === types_1.EmbedEvent.AuthInit) {
                const AUTH_INIT_FALLBACK_DELAY = 1000;
                // Wait for 1 second to ensure the embed container is loaded
                // This is a workaround to ensure the embed container is loaded
                // this is needed until all clusters have EmbedListenerReady
                // event
                setTimeout(processEmbedContainerReady, AUTH_INIT_FALLBACK_DELAY);
            }
            else if (source === types_1.EmbedEvent.EmbedListenerReady) {
                processEmbedContainerReady();
            }
        };
        // Subclasses that navigate the pre-render on show must await this before
        // triggering Navigate. Resolves even on failure, so navigation is never
        // blocked.
        this.preRenderParamsApplied = Promise.resolve();
        this.hostElement = (0, utils_1.getDOMNode)(domSelector);
        this.eventHandlerMap = new Map();
        this.isError = false;
        this.providedViewConfig = (0, providedConfig_1.sanitizeProvidedConfig)(viewConfig);
        this.viewConfig = {
            excludeRuntimeFiltersfromURL: true,
            excludeRuntimeParametersfromURL: true,
            ...viewConfig,
        };
        this.registerAppInit();
        (0, mixpanel_service_1.uploadMixpanelEvent)(mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_EMBED_CREATE, (0, runtimeTelemetry_1.summarizeRuntimeDataForTelemetry)(viewConfig));
        const embedConfig = (0, embedConfig_1.getEmbedConfig)();
        if (embedConfig) {
            this.embedConfig = embedConfig;
            this.thoughtSpotHost = (0, config_1.getThoughtSpotHost)(embedConfig);
            this.thoughtSpotV2Base = (0, config_1.getV2BasePath)(embedConfig);
        }
        this.hostEventClient = new host_event_client_1.HostEventClient(this.iFrame);
        this.shouldWaitForRenderPromise = !(0, base_1.getIsInitCompleted)();
        const afterInit = () => {
            // Prefer the config captured at construction time; fall back to
            // getEmbedConfig() for the case where init()
            // hadn't been called yet.
            this.embedConfig = embedConfig !== null && embedConfig !== void 0 ? embedConfig : (0, embedConfig_1.getEmbedConfig)();
            if (!this.embedConfig) {
                logger_1.logger.error('embedConfig unavailable in afterInit; init() may not have completed');
                return;
            }
            if (!this.embedConfig.authTriggerContainer && !this.embedConfig.useEventForSAMLPopup) {
                this.embedConfig.authTriggerContainer = domSelector;
            }
            this.thoughtSpotHost = (0, config_1.getThoughtSpotHost)(this.embedConfig);
            this.thoughtSpotV2Base = (0, config_1.getV2BasePath)(this.embedConfig);
            this.shouldEncodeUrlQueryParams = this.embedConfig.shouldEncodeUrlQueryParams;
        };
        if (!this.shouldWaitForRenderPromise) {
            afterInit();
        }
        else {
            this.isReadyForRenderPromise = (0, base_1.getInitPromise)()
                .then(afterInit)
                .catch((err) => {
                logger_1.logger.error('SDK init failed before embed could be configured', err);
                this.throwInitError();
            })
                .finally(() => {
                this.shouldWaitForRenderPromise = false;
            });
        }
    }
    /**
     * Throws error encountered during initialization.
     */
    throwInitError() {
        this.handleError({
            errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
            message: errors_1.ERROR_MESSAGE.INIT_SDK_REQUIRED,
            code: types_1.EmbedErrorCodes.INIT_ERROR,
            severity: types_1.EmbedErrorSeverity.SEV1,
            error: errors_1.ERROR_MESSAGE.INIT_SDK_REQUIRED,
        });
    }
    /**
     * Handles errors within the SDK
     * @param error The error message or object
     * @param errorDetails The error details
     */
    handleError(errorDetails) {
        this.isError = true;
        this.executeCallbacks(types_1.EmbedEvent.Error, {
            severity: types_1.EmbedErrorSeverity.SEV3,
            ...errorDetails,
        });
        // Log error
        logger_1.logger.error(errorDetails);
    }
    /**
     * Extracts the type field from the event payload
     * @param event The window message event
     */
    getEmbedRootElement() {
        return this.preRenderController.getRootElement(this.hostElement);
    }
    getEventType(event) {
        var _a, _b;
        return ((_a = event.data) === null || _a === void 0 ? void 0 : _a.type) || ((_b = event.data) === null || _b === void 0 ? void 0 : _b.__type);
    }
    /**
     * Extracts the port field from the event payload
     * @param event  The window message event
     * @returns
     */
    getEventPort(event) {
        if (event.ports.length && event.ports[0]) {
            return event.ports[0];
        }
        return null;
    }
    /**
     * Checks if preauth cache is enabled
     * from the view config and embed config
     * @returns boolean
     */
    isPreAuthCacheEnabled() {
        // Disable preauth cache when:
        // 1. overrideOrgId is present since:
        //    - cached auth info would be for wrong org
        //    - info call response changes for each different overrideOrgId
        // 2. disablePreauthCache is explicitly set to true
        // 3. FullAppEmbed has primary navbar visible since:
        //    - primary navbar requires fresh auth state for navigation
        //    - cached auth may not reflect current user permissions
        const isDisabled = this.viewConfig.overrideOrgId !== undefined ||
            this.embedConfig.disablePreauthCache === true ||
            this.isFullAppEmbedWithVisiblePrimaryNavbar();
        return !isDisabled;
    }
    /**
     * Whether the SDK sends {@link HostEvent.EmbedContext} on iframe load and
     * sets the `embedContext` URL flag, so the app knows to wait for it.
     * On unless `disableEmbedContext` is set in the embed config.
     * @returns boolean
     */
    isEmbedContextEnabled() {
        var _a;
        return ((_a = this.embedConfig) === null || _a === void 0 ? void 0 : _a.disableEmbedContext) !== true;
    }
    /**
     * Sends {@link HostEvent.EmbedContext} to the app. A plain postMessage,
     * not {@link TsEmbed.trigger}: nothing replies to it, and the developer
     * did not send it, so it is not reported as a host event.
     */
    sendEmbedContext() {
        this.getEmbedContextData()
            .then((data) => {
            if (!this.iFrame)
                return;
            (0, iframe_transport_1.postMessageToIframe)(this.iFrame, { type: types_1.HostEvent.EmbedContext, data }, this.thoughtSpotHost);
        })
            .catch((e) => {
            logger_1.logger.error(`EmbedContext: failed to send, Error : ${e === null || e === void 0 ? void 0 : e.message}`);
        });
    }
    /**
     * Checks if current embed is FullAppEmbed with visible primary navbar
     * @returns boolean
     */
    isFullAppEmbedWithVisiblePrimaryNavbar() {
        const appViewConfig = this.viewConfig;
        // Check if this is a FullAppEmbed (AppEmbed)
        // showPrimaryNavbar defaults to true if not explicitly set to false
        return (appViewConfig.embedComponentType === 'AppEmbed' &&
            appViewConfig.showPrimaryNavbar === true);
    }
    /**
     * fix for ts7.sep.cl
     * will be removed for ts7.oct.cl
     * @param event
     * @param eventType
     * @hidden
     */
    formatEventData(event, eventType) {
        const eventData = {
            ...event.data,
            type: eventType,
        };
        if (!eventData.data) {
            eventData.data = event.data.payload;
        }
        return eventData;
    }
    /**
     * Subscribe to network events (online/offline) that should
     * work regardless of auth status
     */
    subscribeToNetworkEvents() {
        this.unsubscribeToNetworkEvents();
        const onlineEventListener = (e) => {
            this.trigger(types_1.HostEvent.Reload);
        };
        window.addEventListener('online', onlineEventListener);
        const offlineEventListener = (e) => {
            const errorDetails = {
                errorType: types_1.ErrorDetailsTypes.NETWORK,
                message: errors_1.ERROR_MESSAGE.OFFLINE_WARNING,
                code: types_1.EmbedErrorCodes.NETWORK_ERROR,
                severity: types_1.EmbedErrorSeverity.SEV2,
                offlineWarning: errors_1.ERROR_MESSAGE.OFFLINE_WARNING,
            };
            this.executeCallbacks(types_1.EmbedEvent.Error, errorDetails);
            logger_1.logger.warn(errorDetails);
        };
        window.addEventListener('offline', offlineEventListener);
        this.subscribedListeners.online = onlineEventListener;
        this.subscribedListeners.offline = offlineEventListener;
    }
    handleApiInterceptEvent({ eventData, eventPort, }) {
        const executeEvent = (_eventType, data) => {
            this.executeCallbacks(_eventType, data, eventPort);
        };
        const getUnsavedAnswerTml = async (props) => {
            var _a, _b;
            const response = await this.triggerUIPassThrough(ui_passthrough_contracts_1.UIPassthroughEvent.GetUnsavedAnswerTML, props);
            return (_b = (_a = response.filter((item) => item.value)) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.value;
        };
        (0, api_intercept_1.handleInterceptEvent)({
            eventData,
            executeEvent,
            viewConfig: this.viewConfig,
            getUnsavedAnswerTml,
        });
    }
    /**
     * Subscribe to message events that depend on successful iframe setup
     */
    subscribeToMessageEvents() {
        this.unsubscribeToMessageEvents();
        window.addEventListener('message', this.messageEventListener);
        this.subscribedListeners.message = this.messageEventListener;
    }
    /**
     * Adds event listeners for both network and message events.
     * This maintains backward compatibility with the existing method.
     * Adds a global event listener to window for "message" events.
     * ThoughtSpot detects if a particular event is targeted to this
     * embed instance through an identifier contained in the payload,
     * and executes the registered callbacks accordingly.
     */
    subscribeToEvents() {
        this.subscribeToNetworkEvents();
        this.subscribeToMessageEvents();
    }
    unsubscribeToNetworkEvents() {
        if (this.subscribedListeners.online) {
            window.removeEventListener('online', this.subscribedListeners.online);
            delete this.subscribedListeners.online;
        }
        if (this.subscribedListeners.offline) {
            window.removeEventListener('offline', this.subscribedListeners.offline);
            delete this.subscribedListeners.offline;
        }
    }
    unsubscribeToMessageEvents() {
        if (this.subscribedListeners.message) {
            window.removeEventListener('message', this.subscribedListeners.message);
            delete this.subscribedListeners.message;
        }
    }
    unsubscribeToEvents() {
        Object.keys(this.subscribedListeners).forEach((key) => {
            window.removeEventListener(key, this.subscribedListeners[key]);
        });
    }
    async getAuthTokenForCookielessInit() {
        let authToken = '';
        if (this.embedConfig.authType !== types_1.AuthType.TrustedAuthTokenCookieless)
            return authToken;
        try {
            authToken = await (0, authToken_1.getAuthenticationToken)(this.embedConfig);
        }
        catch (e) {
            (0, processData_1.processAuthFailure)(e, this.getEmbedRootElement());
            throw e;
        }
        return authToken;
    }
    async getDefaultAppInitData() {
        var _a, _b, _c;
        const authToken = await this.getAuthTokenForCookielessInit();
        const customActionsResult = (0, custom_actions_1.getCustomActions)([
            ...(this.viewConfig.customActions || []),
            ...(this.embedConfig.customActions || []),
        ]);
        if (customActionsResult.errors.length > 0) {
            this.handleError({
                errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
                message: customActionsResult.errors,
                code: types_1.EmbedErrorCodes.CUSTOM_ACTION_VALIDATION,
                error: {
                    type: types_1.EmbedErrorCodes.CUSTOM_ACTION_VALIDATION,
                    message: customActionsResult.errors,
                },
            });
        }
        const baseInitData = {
            customisations: (0, utils_1.getCustomisations)(this.embedConfig, this.viewConfig),
            authToken,
            runtimeFilterParams: this.viewConfig.excludeRuntimeFiltersfromURL
                ? (0, utils_1.getRuntimeFilters)(this.viewConfig.runtimeFilters)
                : null,
            runtimeParameterParams: this.viewConfig.excludeRuntimeParametersfromURL
                ? (0, utils_1.getRuntimeParameters)(this.viewConfig.runtimeParameters || [])
                : null,
            hiddenHomepageModules: this.viewConfig.hiddenHomepageModules || [],
            reorderedHomepageModules: this.viewConfig.reorderedHomepageModules || [],
            hostConfig: this.embedConfig.hostConfig,
            hiddenHomeLeftNavItems: ((_a = this.viewConfig) === null || _a === void 0 ? void 0 : _a.hiddenHomeLeftNavItems)
                ? (_b = this.viewConfig) === null || _b === void 0 ? void 0 : _b.hiddenHomeLeftNavItems
                : [],
            customVariablesForThirdPartyTools: this.embedConfig.customVariablesForThirdPartyTools || {},
            hiddenListColumns: this.viewConfig.hiddenListColumns || [],
            customActions: customActionsResult.actions,
            embedExpiryInAuthToken: (_c = this.viewConfig.refreshAuthTokenOnNearExpiry) !== null && _c !== void 0 ? _c : true,
            ...(0, api_intercept_1.getInterceptInitData)(this.viewConfig),
            ...(0, utils_1.getHostEventsConfig)(this.viewConfig),
        };
        return baseInitData;
    }
    async getAppInitData() {
        return this.getDefaultAppInitData();
    }
    withInitDataParams(appInitData) {
        if ((0, isEmpty_1.default)(this.initDataParams)) {
            return appInitData;
        }
        return {
            ...appInitData,
            embedParams: {
                ...this.initDataParams,
                ...(appInitData.embedParams || {}),
            },
        };
    }
    /**
     * Builds the embed context: the raw `init()` config and the raw view
     * config, with top-level auth information removed, plus the auth token.
     * For `AuthType.TrustedAuthTokenCookieless`, `authToken` is the current
     * auth token; for other auth types it is an empty string. If getting the
     * token fails, the error is logged and `authToken` is an empty string.
     * @returns The payload for {@link EmbedEvent.GetEmbedContext} and
     * {@link HostEvent.EmbedContext}.
     */
    async getEmbedContextData() {
        var _a, _b;
        let authToken = '';
        if (((_a = this.embedConfig) === null || _a === void 0 ? void 0 : _a.authType) === types_1.AuthType.TrustedAuthTokenCookieless) {
            try {
                authToken = await (0, authToken_1.getAuthenticationToken)(this.embedConfig);
            }
            catch (e) {
                logger_1.logger.error(`EmbedContext: failed to get auth token, Error : ${e === null || e === void 0 ? void 0 : e.message}`);
            }
        }
        return {
            initConfig: (_b = (0, providedConfig_1.getProvidedInitConfig)()) !== null && _b !== void 0 ? _b : {},
            viewConfig: this.providedViewConfig,
            authToken,
        };
    }
    /**
     * Helper method to refresh/update auth token for TrustedAuthTokenCookieless auth type
     * @param responder - Function to send response back
     * @param eventType - The embed event type to send
     * @param forceRefresh - Whether to force refresh the token
     * @returns Promise that resolves if token was refreshed, rejects otherwise
     */
    async refreshAuthTokenForCookieless(responder, eventType, forceRefresh = false) {
        const { authType, autoLogin } = this.embedConfig;
        const isAutoLoginTrue = autoLogin !== null && autoLogin !== void 0 ? autoLogin : authType === types_1.AuthType.TrustedAuthTokenCookieless;
        if (isAutoLoginTrue && authType === types_1.AuthType.TrustedAuthTokenCookieless) {
            const authToken = await (0, authToken_1.getAuthenticationToken)(this.embedConfig, forceRefresh);
            responder({
                type: eventType,
                data: { authToken },
            });
        }
    }
    /**
     * Constructs the base URL string to load the ThoughtSpot app.
     * @param query
     */
    getEmbedBasePath(query) {
        let queryString = query.startsWith('?') ? query : `?${query}`;
        if (this.shouldEncodeUrlQueryParams) {
            queryString = `?base64UrlEncodedFlags=${(0, utils_1.getEncodedQueryParamsString)(queryString.substr(1))}`;
        }
        const basePath = [this.thoughtSpotHost, this.thoughtSpotV2Base, queryString]
            .filter((x) => x.length > 0)
            .join('/');
        return `${basePath}#`;
    }
    async getUpdateEmbedParamsObject() {
        var _a, _b;
        const queryParams = this.getEmbedParamsObject();
        // Values are URL-serialized (e.g. dataSources as '["guid"]'); parse
        // them back so the event payload matches a URL load (SCAL-334713).
        Object.keys(queryParams).forEach((key) => {
            queryParams[key] = (0, utils_1.deserializeParam)(queryParams[key]);
        });
        const { embedParams, ...appInitData } = await this.getAppInitData();
        return {
            ...this.viewConfig,
            ...queryParams,
            ...appInitData,
            // The app reads these top-level, as it flattens APP_INIT's copy.
            ...embedParams,
            // A show cycle has no URL to carry these, so the payload always
            // states them — including "none", which is the case that leaks the
            // previous filters.
            runtimeFilterParams: (0, utils_1.getFilterQuery)((_a = this.viewConfig.runtimeFilters) !== null && _a !== void 0 ? _a : []) || NO_RUNTIME_PARAMS,
            runtimeParameterParams: (0, utils_1.getRuntimeParameters)((_b = this.viewConfig.runtimeParameters) !== null && _b !== void 0 ? _b : [])
                || NO_RUNTIME_PARAMS,
        };
    }
    /**
     * Common query params set for all the embed modes.
     * @param queryParams
     * @returns queryParams
     */
    getBaseQueryParams(queryParams = {}) {
        var _a, _b, _c, _d, _e;
        let hostAppUrl = ((_a = window === null || window === void 0 ? void 0 : window.location) === null || _a === void 0 ? void 0 : _a.host) || '';
        // The below check is needed because TS Cloud firewall, blocks
        // localhost/127.0.0.1 in any url param.
        if (hostAppUrl.includes('localhost') || hostAppUrl.includes('127.0.0.1')) {
            hostAppUrl = 'local-host';
        }
        const blockNonEmbedFullAppAccess = (_b = this.embedConfig.blockNonEmbedFullAppAccess) !== null && _b !== void 0 ? _b : true;
        queryParams[types_1.Param.EmbedApp] = true;
        queryParams[types_1.Param.HostAppUrl] = encodeURIComponent(hostAppUrl);
        queryParams[types_1.Param.ViewPortHeight] = window.innerHeight;
        queryParams[types_1.Param.ViewPortWidth] = window.innerWidth;
        queryParams[types_1.Param.Version] = sdk_version_1.version;
        queryParams[types_1.Param.AuthType] = this.embedConfig.authType;
        queryParams[types_1.Param.blockNonEmbedFullAppAccess] = blockNonEmbedFullAppAccess;
        queryParams[types_1.Param.AutoLogin] = this.embedConfig.autoLogin;
        if (this.embedConfig.disableLoginRedirect === true || this.embedConfig.autoLogin === true) {
            queryParams[types_1.Param.DisableLoginRedirect] = true;
        }
        if (this.embedConfig.authType === types_1.AuthType.EmbeddedSSO) {
            queryParams[types_1.Param.ForceSAMLAutoRedirect] = true;
        }
        if (this.embedConfig.authType === types_1.AuthType.TrustedAuthTokenCookieless) {
            queryParams[types_1.Param.cookieless] = true;
        }
        if (this.embedConfig.pendoTrackingKey) {
            queryParams[types_1.Param.PendoTrackingKey] = this.embedConfig.pendoTrackingKey;
        }
        if (this.embedConfig.numberFormatLocale) {
            queryParams[types_1.Param.NumberFormatLocale] = this.embedConfig.numberFormatLocale;
        }
        if (this.embedConfig.dateFormatLocale) {
            queryParams[types_1.Param.DateFormatLocale] = this.embedConfig.dateFormatLocale;
        }
        if (this.embedConfig.currencyFormat) {
            queryParams[types_1.Param.CurrencyFormat] = this.embedConfig.currencyFormat;
        }
        // The view config wins over init, so an embed can opt out of a dark
        // mode set in `init`. `??` and not `||`, so that an explicit `false`
        // overrides an init-level `true`.
        const isDarkMode = (_c = this.viewConfig.isDarkMode) !== null && _c !== void 0 ? _c : this.embedConfig.isDarkMode;
        (0, utils_1.setParamIfDefined)(queryParams, types_1.Param.IsDarkMode, isDarkMode, true);
        // The app's dark mode lives in its radiant theme, so turn that on too.
        if (isDarkMode) {
            queryParams[types_1.Param.RadiantThemeEnabled] = true;
        }
        const { disabledActions, disabledActionReason, hiddenActions, visibleActions, hiddenTabs, visibleTabs, showAlerts, additionalFlags: additionalFlagsFromView, locale, customizations, contextMenuTrigger, linkOverride, enableLinkOverridesV2, insertInToSlide, disableRedirectionLinksInNewTab, overrideOrgId, overrideHistoryState, exposeTranslationIDs, primaryAction, } = this.viewConfig;
        const { additionalFlags: additionalFlagsFromInit } = this.embedConfig;
        const additionalFlags = {
            ...additionalFlagsFromInit,
            ...additionalFlagsFromView,
        };
        if (Array.isArray(visibleActions) && Array.isArray(hiddenActions)) {
            this.handleError({
                errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
                message: errors_1.ERROR_MESSAGE.CONFLICTING_ACTIONS_CONFIG,
                code: types_1.EmbedErrorCodes.CONFLICTING_ACTIONS_CONFIG,
                error: errors_1.ERROR_MESSAGE.CONFLICTING_ACTIONS_CONFIG,
            });
            return queryParams;
        }
        if (Array.isArray(visibleTabs) && Array.isArray(hiddenTabs)) {
            this.handleError({
                errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
                message: errors_1.ERROR_MESSAGE.CONFLICTING_TABS_CONFIG,
                code: types_1.EmbedErrorCodes.CONFLICTING_TABS_CONFIG,
                error: errors_1.ERROR_MESSAGE.CONFLICTING_TABS_CONFIG,
            });
            return queryParams;
        }
        if (primaryAction) {
            queryParams[types_1.Param.PrimaryAction] = primaryAction;
        }
        if (disabledActions === null || disabledActions === void 0 ? void 0 : disabledActions.length) {
            queryParams[types_1.Param.DisableActions] = disabledActions;
        }
        (0, utils_1.setParamIfDefined)(queryParams, types_1.Param.DisableActionReason, (0, actions_1.getDisabledActionReasonParam)(disabledActionReason));
        if (exposeTranslationIDs) {
            queryParams[types_1.Param.ExposeTranslationIDs] = exposeTranslationIDs;
        }
        queryParams[types_1.Param.HideActions] = [...this.defaultHiddenActions, ...(hiddenActions !== null && hiddenActions !== void 0 ? hiddenActions : [])];
        if (Array.isArray(visibleActions)) {
            queryParams[types_1.Param.VisibleActions] = visibleActions;
        }
        if (Array.isArray(hiddenTabs)) {
            queryParams[types_1.Param.HiddenTabs] = hiddenTabs;
        }
        if (Array.isArray(visibleTabs)) {
            queryParams[types_1.Param.VisibleTabs] = visibleTabs;
        }
        /**
         * Default behavior for context menu will be left-click
         *  from version 9.2.0.cl the user have an option to override context
         *  menu click
         */
        if (contextMenuTrigger === types_1.ContextMenuTriggerOptions.LEFT_CLICK) {
            queryParams[types_1.Param.ContextMenuTrigger] = 'left';
        }
        else if (contextMenuTrigger === types_1.ContextMenuTriggerOptions.RIGHT_CLICK) {
            queryParams[types_1.Param.ContextMenuTrigger] = 'right';
        }
        else if (contextMenuTrigger === types_1.ContextMenuTriggerOptions.BOTH_CLICKS) {
            queryParams[types_1.Param.ContextMenuTrigger] = 'both';
        }
        const embedCustomizations = this.embedConfig.customizations;
        const spriteUrl = (customizations === null || customizations === void 0 ? void 0 : customizations.iconSpriteUrl) || (embedCustomizations === null || embedCustomizations === void 0 ? void 0 : embedCustomizations.iconSpriteUrl);
        if (spriteUrl) {
            queryParams[types_1.Param.IconSpriteUrl] = spriteUrl.replace('https://', '');
        }
        const stringIDsUrl = ((_d = customizations === null || customizations === void 0 ? void 0 : customizations.content) === null || _d === void 0 ? void 0 : _d.stringIDsUrl) || ((_e = embedCustomizations === null || embedCustomizations === void 0 ? void 0 : embedCustomizations.content) === null || _e === void 0 ? void 0 : _e.stringIDsUrl);
        if (stringIDsUrl) {
            queryParams[types_1.Param.StringIDsUrl] = stringIDsUrl;
        }
        if (showAlerts !== undefined) {
            queryParams[types_1.Param.ShowAlerts] = showAlerts;
        }
        if (locale !== undefined) {
            queryParams[types_1.Param.Locale] = locale;
        }
        if (!disableRedirectionLinksInNewTab && (enableLinkOverridesV2 || linkOverride)) {
            queryParams[types_1.Param.EnableLinkOverridesV2] = true;
            queryParams[types_1.Param.LinkOverride] = true;
        }
        if (insertInToSlide) {
            queryParams[types_1.Param.ShowInsertToSlide] = insertInToSlide;
        }
        if (disableRedirectionLinksInNewTab) {
            queryParams[types_1.Param.DisableRedirectionLinksInNewTab] = disableRedirectionLinksInNewTab;
        }
        if (overrideOrgId !== undefined) {
            queryParams[types_1.Param.OverrideOrgId] = overrideOrgId;
        }
        if (overrideHistoryState !== undefined) {
            queryParams[types_1.Param.OverrideHistoryState] = overrideHistoryState;
        }
        if (this.isPreAuthCacheEnabled()) {
            queryParams[types_1.Param.preAuthCache] = true;
        }
        if (this.isEmbedContextEnabled()) {
            queryParams[types_1.Param.EmbedContext] = true;
        }
        queryParams[types_1.Param.OverrideNativeConsole] = true;
        queryParams[types_1.Param.ClientLogLevel] = this.embedConfig.logLevel;
        if ((0, isObject_1.default)(additionalFlags) && !(0, isEmpty_1.default)(additionalFlags)) {
            Object.assign(queryParams, additionalFlags);
        }
        // Do not add any flags below this, as we want additional flags to
        // override other flags
        return queryParams;
    }
    /**
     * Constructs the base URL string to load v1 of the ThoughtSpot app.
     * This is used for embedding Liveboards, visualizations, and full application.
     * @param queryString The query string to append to the URL.
     * @param isAppEmbed A Boolean parameter to specify if you are embedding
     * the full application.
     */
    getV1EmbedBasePath(queryString) {
        const queryParams = this.shouldEncodeUrlQueryParams
            ? `?base64UrlEncodedFlags=${(0, utils_1.getEncodedQueryParamsString)(queryString)}`
            : `?${queryString}`;
        const host = this.thoughtSpotHost;
        const path = `${host}/${queryParams}#`;
        return path;
    }
    getEmbedParams() {
        const queryParams = this.getUrlQueryParamsObject();
        return (0, utils_1.getQueryParamString)(queryParams);
    }
    getEmbedParamsObject() {
        const params = this.getBaseQueryParams();
        return params;
    }
    getUrlQueryParamsObject() {
        const queryParams = this.getEmbedParamsObject();
        const isConfigExcluded = this.isConfigExcludedFromUrl();
        const urlParams = {};
        const excludedParams = {};
        (0, forEach_1.default)(queryParams, (value, key) => {
            var _a, _b;
            const isAppInitParam = (_b = (_a = exports.APP_INIT_PARAMS.get(key)) === null || _a === void 0 ? void 0 : _a(value)) !== null && _b !== void 0 ? _b : false;
            if (isAppInitParam || (isConfigExcluded && !exports.BOOTSTRAP_URL_PARAMS.has(key))) {
                excludedParams[key] = (0, utils_1.deserializeParam)(value);
            }
            else {
                urlParams[key] = value;
            }
        });
        this.initDataParams = excludedParams;
        return urlParams;
    }
    getRootIframeSrc() {
        const query = this.getEmbedParams();
        return this.getEmbedBasePath(query);
    }
    createIframeEl(frameSrc) {
        const iFrame = document.createElement('iframe');
        iFrame.src = frameSrc;
        iFrame.id = TS_EMBED_ID;
        iFrame.setAttribute('data-ts-iframe', 'true');
        // according to screenfull.js documentation
        // allowFullscreen, webkitallowfullscreen and mozallowfullscreen must be
        // true
        iFrame.allowFullscreen = true;
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        iFrame.webkitallowfullscreen = true;
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        iFrame.mozallowfullscreen = true;
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        iFrame.allow = 'clipboard-read; clipboard-write; fullscreen; local-network-access;';
        const frameParams = this.viewConfig.frameParams;
        const { height: frameHeight, width: frameWidth, ...restParams } = frameParams || {};
        const width = (0, utils_1.getCssDimension)(frameWidth || config_1.DEFAULT_EMBED_WIDTH);
        const height = (0, utils_1.getCssDimension)(frameHeight || config_1.DEFAULT_EMBED_HEIGHT);
        (0, utils_1.setAttributes)(iFrame, restParams);
        iFrame.style.width = `${width}`;
        iFrame.style.height = `${height}`;
        // Set minimum height to the frame so that,
        // scaling down on the fullheight doesn't make it too small.
        iFrame.style.minHeight = `${height}`;
        iFrame.style.border = '0';
        iFrame.name = 'ThoughtSpot Embedded Analytics';
        return iFrame;
    }
    getPreRenderConfig() {
        return (0, pre_render_1.resolvePreRenderConfig)(this.viewConfig);
    }
    /**
     * Returns true if this embed instance is configured for pre-rendering.
     */
    isPreRenderEmbed() {
        return this.preRenderController.isEnabled();
    }
    handleInsertionIntoDOM(child) {
        if (this.isPreRenderEmbed()) {
            this.preRenderController.insertIntoDOM(child);
        }
        else {
            this.insertIntoDOM(child);
        }
        if (this.insertedDomEl instanceof Node) {
            this.insertedDomEl[this.embedNodeKey] = this;
        }
        this.preRenderController.takeOver();
    }
    /**
     * Renders the embedded ThoughtSpot app in an iframe and sets up
     * event listeners.
     * @param url - The URL of the embedded ThoughtSpot app.
     */
    async renderIFrame(url) {
        if (this.isError) {
            return null;
        }
        if (!this.thoughtSpotHost) {
            this.throwInitError();
        }
        if (url.length > config_1.URL_MAX_LENGTH) {
            // warn: The URL is too long
        }
        return (0, base_1.renderInQueue)((nextInQueue) => {
            var _a;
            const initTimestamp = Date.now();
            this.executeCallbacks(types_1.EmbedEvent.Init, {
                data: {
                    timestamp: initTimestamp,
                },
                type: types_1.EmbedEvent.Init,
            });
            (0, mixpanel_service_1.uploadMixpanelEvent)(mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_RENDER_START);
            // Always subscribe to network events, regardless of auth status
            this.subscribeToNetworkEvents();
            return (_a = (0, base_1.getAuthPromise)()) === null || _a === void 0 ? void 0 : _a.then((isLoggedIn) => {
                if (!isLoggedIn) {
                    this.handleInsertionIntoDOM(this.embedConfig.loginFailedMessage);
                    this.handleError({
                        errorType: types_1.ErrorDetailsTypes.API,
                        message: errors_1.ERROR_MESSAGE.LOGIN_FAILED,
                        code: types_1.EmbedErrorCodes.LOGIN_FAILED,
                        severity: types_1.EmbedErrorSeverity.SEV1,
                        error: errors_1.ERROR_MESSAGE.LOGIN_FAILED,
                    });
                    nextInQueue();
                    return;
                }
                this.setIframeElement(this.iFrame || this.createIframeEl(url));
                this.iFrame.addEventListener('load', () => {
                    nextInQueue();
                    const loadTimestamp = Date.now();
                    this.executeCallbacks(types_1.EmbedEvent.Load, {
                        data: {
                            timestamp: loadTimestamp,
                        },
                        type: types_1.EmbedEvent.Load,
                    });
                    (0, mixpanel_service_1.uploadMixpanelEvent)(mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_RENDER_COMPLETE, {
                        elWidth: this.iFrame.clientWidth,
                        elHeight: this.iFrame.clientHeight,
                        timeTookToLoad: loadTimestamp - initTimestamp,
                    });
                    // Send the embed context so the app does not
                    // have to ask for it.
                    if (this.isEmbedContextEnabled()) {
                        this.sendEmbedContext();
                    }
                    // Send info event  if preauth cache is enabled
                    if (this.isPreAuthCacheEnabled()) {
                        (0, sessionInfoService_1.getPreauthInfo)().then((data) => {
                            if (data === null || data === void 0 ? void 0 : data.info) {
                                this.trigger(types_1.HostEvent.InfoSuccess, data);
                            }
                        });
                    }
                    // Setup fullscreen change handler after iframe is
                    // loaded and ready
                    this.setupFullscreenChangeHandler();
                });
                this.iFrame.addEventListener('error', () => {
                    nextInQueue();
                });
                this.handleInsertionIntoDOM(this.iFrame);
                const prefetchIframe = document.querySelectorAll('.prefetchIframe');
                if (prefetchIframe.length) {
                    prefetchIframe.forEach((el) => {
                        el.remove();
                    });
                }
                // Subscribe to message events only after successful
                // auth and iframe setup
                this.subscribeToMessageEvents();
            }).catch((error) => {
                nextInQueue();
                (0, mixpanel_service_1.uploadMixpanelEvent)(mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_RENDER_FAILED, {
                    error: JSON.stringify(error),
                });
                this.handleInsertionIntoDOM(this.embedConfig.loginFailedMessage);
                this.handleError({
                    errorType: types_1.ErrorDetailsTypes.API,
                    message: error.message || errors_1.ERROR_MESSAGE.LOGIN_FAILED,
                    code: types_1.EmbedErrorCodes.LOGIN_FAILED,
                    severity: types_1.EmbedErrorSeverity.SEV1,
                    error: error,
                });
            });
        });
    }
    insertIntoDOM(child) {
        var _a;
        if (this.viewConfig.insertAsSibling) {
            if (typeof child === 'string') {
                const div = document.createElement('div');
                div.innerHTML = child;
                div.id = TS_EMBED_ID;
                child = div;
            }
            if (((_a = this.hostElement.nextElementSibling) === null || _a === void 0 ? void 0 : _a.id) === TS_EMBED_ID) {
                this.hostElement.nextElementSibling.remove();
            }
            this.hostElement.parentElement.insertBefore(child, this.hostElement.nextSibling);
            this.insertedDomEl = child;
        }
        else if (typeof child === 'string') {
            this.hostElement.innerHTML = child;
            this.insertedDomEl = this.hostElement.children[0];
        }
        else {
            this.hostElement.innerHTML = '';
            this.hostElement.appendChild(child);
            this.insertedDomEl = child;
        }
    }
    /**
     * Sets the height of the iframe
     * @param height The height in pixels
     */
    setIFrameHeight(height) {
        const next = (0, utils_1.getCssDimension)(height);
        if (this.preRenderController.applyHeight(next)) {
            return;
        }
        // normal (non-preRender) mode: size the iframe directly
        this.iFrame.style.height = next;
    }
    shouldSkipEvent(eventType, data) {
        var _a, _b, _c;
        const errorType = (_a = data === null || data === void 0 ? void 0 : data.errorType) !== null && _a !== void 0 ? _a : (_b = data === null || data === void 0 ? void 0 : data.data) === null || _b === void 0 ? void 0 : _b.code;
        if (eventType === types_1.EmbedEvent.Error &&
            errorType === types_1.EmbedErrorCodes.HOST_EVENT_VALIDATION &&
            (!(0, utils_1.getHostEventsConfig)(this.viewConfig).useHostEventsV2 ||
                (0, utils_1.getHostEventsConfig)(this.viewConfig).shouldBypassPayloadValidation)) {
            logger_1.logger.warn(`Host Event Validation failed: ${(_c = data === null || data === void 0 ? void 0 : data.data) === null || _c === void 0 ? void 0 : _c.message}`);
            return true;
        }
        return false;
    }
    /**
     * Executes all registered event handlers for a particular event type
     * @param eventType The event type
     * @param data The payload invoked with the event handler
     * @param eventPort The event Port for a specific MessageChannel
     */
    executeCallbacks(eventType, data, eventPort) {
        if (this.shouldSkipEvent(eventType, data))
            return;
        const eventHandlers = this.eventHandlerMap.get(eventType) || [];
        const allHandlers = this.eventHandlerMap.get(types_1.EmbedEvent.ALL) || [];
        const callbacks = [...eventHandlers, ...allHandlers];
        const dataStatus = (data === null || data === void 0 ? void 0 : data.status) || utils_1.embedEventStatus.END;
        callbacks.forEach((callbackObj) => {
            if (
            // When start status is true it trigger only start releated
            // payload
            (callbackObj.options.start && dataStatus === utils_1.embedEventStatus.START) ||
                // When start status is false it trigger only end releated
                // payload
                (!callbackObj.options.start && dataStatus === utils_1.embedEventStatus.END)) {
                const responder = this.createEmbedEventResponder(eventPort, eventType);
                callbackObj.callback(data, responder);
            }
        });
    }
    /**
     * Returns the ThoughtSpot hostname or IP address.
     */
    getThoughtSpotHost() {
        return this.thoughtSpotHost;
    }
    /**
     * Gets the v1 event type (if applicable) for the EmbedEvent type
     * @param eventType The v2 event type
     * @returns The corresponding v1 event type if one exists
     * or else the v2 event type itself
     */
    getCompatibleEventType(eventType) {
        return V1EventMap[eventType] || eventType;
    }
    /**
     * Registers an event listener to trigger an alert when the ThoughtSpot app
     * sends an event of a particular message type to the host application.
     * @param messageType The message type
     * @param callback A callback as a function
     * @param options The message options
     * @param isSelf
     * @param isRegisteredBySDK
     * @example
     * ```js
     * tsEmbed.on(EmbedEvent.Error, (data) => {
     *   console.error(data);
     * });
     * ```
     * @example
     * ```js
     * tsEmbed.on(EmbedEvent.Save, (data) => {
     *   console.log("Answer save clicked", data);
     * }, {
     *   start: true // This will trigger the callback on start of save
     * });
     * ```
     */
    on(messageType, callback, options = { start: false }, isRegisteredBySDK = false) {
        (0, mixpanel_service_1.uploadMixpanelEvent)(`${mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_ON}-${messageType}`, {
            isRegisteredBySDK,
        });
        if (this.isRendered) {
            logger_1.logger.warn('Please register event handlers before calling render');
        }
        const callbacks = this.eventHandlerMap.get(messageType) || [];
        callbacks.push({ options, callback });
        this.eventHandlerMap.set(messageType, callbacks);
        return this;
    }
    /**
     * Removes an event listener for a particular event type.
     * @param messageType The message type
     * @param callback The callback to remove
     * @example
     * ```js
     * const errorHandler = (data) => { console.error(data); };
     * tsEmbed.on(EmbedEvent.Error, errorHandler);
     * tsEmbed.off(EmbedEvent.Error, errorHandler);
     * ```
     */
    off(messageType, callback) {
        const callbacks = this.eventHandlerMap.get(messageType) || [];
        const index = callbacks.findIndex((cb) => cb.callback === callback);
        if (index > -1) {
            callbacks.splice(index, 1);
        }
        return this;
    }
    /**
     * Triggers an event on specific Port registered against
     * for the EmbedEvent
     * @param eventType The message type
     * @param data The payload to send
     * @param eventPort
     * @param payload
     */
    triggerEventOnPort(eventPort, payload) {
        if (eventPort) {
            try {
                eventPort.postMessage({
                    type: payload.type,
                    data: payload.data,
                });
            }
            catch (e) {
                eventPort.postMessage({ error: e });
                logger_1.logger.log(e);
            }
        }
        else {
            logger_1.logger.log('Event Port is not defined');
        }
    }
    getPreRenderObj() {
        return this.preRenderController.getOwnerEmbed();
    }
    markEmbedContainerLoaded() {
        this.isEmbedContainerLoaded = true;
        this.preRenderController.markContainerLoaded();
    }
    checkEmbedContainerLoaded() {
        if (this.isEmbedContainerLoaded)
            return true;
        if (this.preRenderController.isContainerLoaded()) {
            this.isEmbedContainerLoaded = true;
            return true;
        }
        // Older builds stamped the flag on the instance, not the wrapper.
        const preRenderObj = this.getPreRenderObj();
        if (preRenderObj && preRenderObj.isEmbedContainerLoaded) {
            this.isEmbedContainerLoaded = true;
        }
        return this.isEmbedContainerLoaded;
    }
    executeEmbedContainerReadyCallbacks() {
        logger_1.logger.debug('executePendingEvents', this.embedContainerReadyCallbacks);
        this.embedContainerReadyCallbacks.forEach((callback) => {
            callback === null || callback === void 0 ? void 0 : callback();
        });
        this.embedContainerReadyCallbacks = [];
    }
    /**
     * Executes a callback after the embed container is loaded.
     * @param callback The callback to execute
     */
    executeAfterEmbedContainerLoaded(callback) {
        if (this.checkEmbedContainerLoaded()) {
            callback === null || callback === void 0 ? void 0 : callback();
        }
        else {
            logger_1.logger.debug('pushing callback to embedContainerReadyCallbacks', callback);
            this.embedContainerReadyCallbacks.push(callback);
        }
    }
    /**
     * Triggers an event to the embedded app
     *
     * Payload typing: from SDK 1.52.0 (ThoughtSpot Cloud 26.9.0.cl), unknown fields
     * on a known event's payload fail to compile. From SDK 1.54.0 (26.11.0.cl) the
     * payload is checked strictly against the event contract — update call sites now.
     * @param {HostEvent} messageType The event type
     * @param {TriggerData} data The payload, typed against the event's contract
     * @param {ContextType} context Optional context type to specify the context from which the event is triggered.
     * Use ContextType.Search for search answer context, ContextType.Answer for answer/explore context,
     * ContextType.Liveboard for liveboard context, or ContextType.Spotter for spotter context.
     * Available from SDK version 1.45.2 | ThoughtSpot: 26.3.0.cl
     * @returns A promise that resolves with the response from the embedded app
     * @example
     * ```js
     * // Trigger Pin event with context (SDK: 1.45.2+)
     * import { HostEvent, ContextType } from '@thoughtspot/visual-embed-sdk';
     * embed.trigger(HostEvent.Pin, {
     *   vizId: "123",
     *   liveboardId: "456"
     * }, ContextType.Search);
     * ```
     * @version SDK: 1.45.2 | ThoughtSpot: 26.3.0.cl (for context parameter)
     */
    async trigger(messageType, 
    // Contract shape is the contextual type: payload fields autocomplete
    // and unknown fields on object literals are flagged. Strict checks
    // land in SDK 1.54.0 — see TriggerData.
    data = {}, context) {
        var _a;
        (0, hostEventTelemetry_1.reportHostEvent)({
            hostEvent: messageType,
            payload: data,
            context,
            embedComponentType: (_a = this.viewConfig) === null || _a === void 0 ? void 0 : _a.embedComponentType,
        });
        if (!this.isRendered) {
            this.handleError({
                errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
                message: errors_1.ERROR_MESSAGE.RENDER_BEFORE_EVENTS_REQUIRED,
                code: types_1.EmbedErrorCodes.RENDER_NOT_CALLED,
                error: errors_1.ERROR_MESSAGE.RENDER_BEFORE_EVENTS_REQUIRED,
            });
            return null;
        }
        if (!messageType) {
            this.handleError({
                errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
                message: errors_1.ERROR_MESSAGE.HOST_EVENT_TYPE_UNDEFINED,
                code: types_1.EmbedErrorCodes.HOST_EVENT_TYPE_UNDEFINED,
                error: errors_1.ERROR_MESSAGE.HOST_EVENT_TYPE_UNDEFINED,
            });
            return null;
        }
        // Check if iframe exists before triggering -
        // this prevents the error when auth fails
        if (!this.iFrame) {
            logger_1.logger.debug(`Cannot trigger ${messageType} - iframe not available (likely due to auth failure)`);
            return null;
        }
        // send an empty object, this is needed for liveboard default handlers
        return this.hostEventClient.triggerHostEvent(messageType, data, context).catch((err) => {
            var _a;
            if (err === null || err === void 0 ? void 0 : err.isValidationError) {
                const errorDetails = (_a = err.embedErrorDetails) !== null && _a !== void 0 ? _a : {
                    errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
                    message: err.message || errors_1.ERROR_MESSAGE.UPDATEFILTERS_INVALID_PAYLOAD,
                    code: types_1.EmbedErrorCodes.UPDATEFILTERS_INVALID_PAYLOAD,
                    error: err.message,
                };
                this.handleError(errorDetails);
            }
            throw err;
        });
    }
    /**
     * Triggers an event to the embedded app, skipping the UI flow.
     * @param {UIPassthroughEvent} apiName - The name of the API to be triggered.
     * @param {UIPassthroughRequest} parameters - The parameters to be passed to the API.
     * @returns {Promise<UIPassthroughRequest>} - A promise that resolves with the response
     * from the embedded app.
     */
    async triggerUIPassThrough(apiName, parameters) {
        const response = this.hostEventClient.triggerUIPassthroughApi(apiName, parameters);
        return response;
    }
    /**
     * Marks the ThoughtSpot object to have been rendered
     * Needs to be overridden by subclasses to do the actual
     * rendering of the iframe.
     * @param args
     */
    async render() {
        var _a, _b, _c;
        (0, mixpanel_service_1.uploadMixpanelEvent)(mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_RENDER_CALLED, {
            embedComponentType: this.viewConfig.embedComponentType,
        });
        (0, mixpanel_service_1.uploadMixpanelEvent)(mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_INIT_ACTIONS, {
            embedComponentType: this.viewConfig.embedComponentType,
            hiddenActions: (_a = this.viewConfig.hiddenActions) !== null && _a !== void 0 ? _a : [],
            visibleActions: (_b = this.viewConfig.visibleActions) !== null && _b !== void 0 ? _b : [],
            disabledActions: (_c = this.viewConfig.disabledActions) !== null && _c !== void 0 ? _c : [],
        });
        (0, mixpanel_service_1.uploadMixpanelEvent)(mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_CUSTOMIZATIONS, {
            embedComponentType: this.viewConfig.embedComponentType,
            ...(0, runtimeTelemetry_1.summarizeCustomizationsForTelemetry)(this.embedConfig, this.viewConfig),
        });
        if (!(0, base_1.getIsInitCalled)()) {
            logger_1.logger.error(errors_1.ERROR_MESSAGE.RENDER_CALLED_BEFORE_INIT);
        }
        if (this.shouldWaitForRenderPromise)
            await this.isReadyForRenderPromise;
        this.isRendered = true;
        return this;
    }
    getIframeSrc() {
        return '';
    }
    handleRenderForPrerender() {
        return this.render();
    }
    /**
     * Context object for the embedded component.
     * @returns {ContextObject} The current context object containing the page type and object ids.
     * @example
     * ```js
     * const context = await embed.getCurrentContext();
     * console.log(context);
     *
     * // Example output
     * {
     *   stack: [
     *     {
     *       name: 'Liveboard',
     *       type: ContextType.Liveboard,
     *       objectIds: {
     *         liveboardId: '123',
     *       },
     *     },
     *   ],
     *   currentContext: {
     *     name: 'Liveboard',
     *     type: ContextType.Liveboard,
     *     objectIds: {
     *       liveboardId: '123',
     *     },
     *   },
     * }
     * ```
     * @version SDK: 1.45.2 | ThoughtSpot: 26.3.0.cl
     */
    async getCurrentContext() {
        return new Promise((resolve) => {
            this.executeAfterEmbedContainerLoaded(async () => {
                const context = await this.trigger(types_1.HostEvent.GetPageContext, {});
                resolve(context);
            });
        });
    }
    /**
     * Generates the event name for a "Subscribed" embed event.
     *
     * This helper appends the "Subscribed" suffix to a given host or action event,
     * allowing you to listen for subscription lifecycle events in a consistent format.
     *
     * @param eventName - The host or action event to generate the subscribed event name for.
     * @returns The formatted event name (e.g., "Save Subscribed").
     *
     * @version SDK: 1.47.2 | ThoughtSpot: 26.3.0.cl
     */
    subscribedEvent(eventName) {
        return `${eventName} ${types_1.EmbedEvent.Subscribed}`;
    }
    /**
     * Creates the preRender shell
     * @param showPreRenderByDefault - Show the preRender after render, hidden by default
     */
    async preRender(showPreRenderByDefault = false, replaceExistingPreRender = false) {
        (0, mixpanel_service_1.uploadMixpanelEvent)(mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_PRE_RENDER, {
            showPreRenderByDefault,
            replaceExistingPreRender,
        });
        if (!this.getPreRenderConfig().id) {
            logger_1.logger.error(errors_1.ERROR_MESSAGE.PRERENDER_ID_MISSING);
            return this;
        }
        this.preRenderController.markPreRendering(showPreRenderByDefault);
        const isAlreadyRendered = this.preRenderController.connect();
        if (isAlreadyRendered && !replaceExistingPreRender) {
            if (showPreRenderByDefault) {
                this.showPreRender();
            }
            return this;
        }
        return this.handleRenderForPrerender();
    }
    /**
     * Get the Post Url Params for THOUGHTSPOT from the current
     * host app URL.
     * THOUGHTSPOT URL params starts with a prefix "ts-"
     * @version SDK: 1.14.0 | ThoughtSpot: 8.4.0.cl, 8.4.1-sw
     */
    getThoughtSpotPostUrlParams(additionalParams = {}) {
        const urlHash = window.location.hash;
        const queryParams = window.location.search;
        const postHashParams = urlHash.split('?');
        const postURLParams = postHashParams[postHashParams.length - 1];
        const queryParamsObj = new URLSearchParams(queryParams);
        const postURLParamsObj = new URLSearchParams(postURLParams);
        const params = new URLSearchParams();
        const addKeyValuePairCb = (value, key) => {
            if (key.startsWith(exports.THOUGHTSPOT_PARAM_PREFIX)) {
                params.append(key, value);
            }
        };
        queryParamsObj.forEach(addKeyValuePairCb);
        postURLParamsObj.forEach(addKeyValuePairCb);
        Object.entries(additionalParams).forEach(([k, v]) => params.append(k, v));
        let tsParams = params.toString();
        tsParams = tsParams ? `?${tsParams}` : '';
        return tsParams;
    }
    /**
     * Destroys the ThoughtSpot embed, and remove any nodes from the DOM.
     * @version SDK: 1.19.1 | ThoughtSpot: *
     */
    destroy() {
        var _a, _b;
        try {
            this.removeFullscreenChangeHandler();
            this.unsubscribeToEvents();
            this.preRenderController.destroy();
            if (!this.isRendered) {
                return;
            }
            if (!(0, embedConfig_1.getEmbedConfig)().waitForCleanupOnDestroy) {
                this.trigger(types_1.HostEvent.DestroyEmbed);
                (_b = (_a = this.insertedDomEl) === null || _a === void 0 ? void 0 : _a.parentNode) === null || _b === void 0 ? void 0 : _b.removeChild(this.insertedDomEl);
            }
            else {
                const cleanupTimeout = (0, embedConfig_1.getEmbedConfig)().cleanupTimeout;
                Promise.race([
                    this.trigger(types_1.HostEvent.DestroyEmbed),
                    new Promise((resolve) => setTimeout(resolve, cleanupTimeout)),
                ])
                    .catch((e) => {
                    logger_1.logger.log('Error destroying TS Embed', e);
                })
                    .finally(() => {
                    var _a, _b;
                    try {
                        (_b = (_a = this.insertedDomEl) === null || _a === void 0 ? void 0 : _a.parentNode) === null || _b === void 0 ? void 0 : _b.removeChild(this.insertedDomEl);
                    }
                    catch (e) {
                        logger_1.logger.log('Error removing DOM element on destroy', e);
                    }
                });
            }
        }
        catch (e) {
            logger_1.logger.log('Error destroying TS Embed', e);
        }
    }
    getUnderlyingFrameElement() {
        return this.iFrame;
    }
    /**
     * Prerenders a generic instance of the TS component.
     * This means without the path but with the flags already applied.
     * This is useful for prerendering the component in the background.
     * @version SDK: 1.22.0
     * @returns
     */
    async prerenderGeneric() {
        if (!(0, base_1.getIsInitCalled)()) {
            logger_1.logger.error(errors_1.ERROR_MESSAGE.RENDER_CALLED_BEFORE_INIT);
        }
        if (this.shouldWaitForRenderPromise)
            await this.isReadyForRenderPromise;
        const prerenderFrameSrc = this.getRootIframeSrc();
        this.isRendered = true;
        return this.renderIFrame(prerenderFrameSrc);
    }
    isConfigExcludedFromUrl() {
        var _a, _b, _c;
        const flag = (_b = (_a = this.viewConfig.additionalFlags) === null || _a === void 0 ? void 0 : _a.excludeConfigFromURL) !== null && _b !== void 0 ? _b : (_c = this.embedConfig.additionalFlags) === null || _c === void 0 ? void 0 : _c.excludeConfigFromURL;
        return flag === true || flag === 'true';
    }
    async triggerUpdateEmbedParams() {
        try {
            const params = await this.getUpdateEmbedParamsObject();
            this.trigger(types_1.HostEvent.UpdateEmbedParams, params);
        }
        catch (error) {
            logger_1.logger.error(errors_1.ERROR_MESSAGE.UPDATE_PARAMS_FAILED, error);
            this.handleError({
                errorType: types_1.ErrorDetailsTypes.API,
                message: (error === null || error === void 0 ? void 0 : error.message) || errors_1.ERROR_MESSAGE.UPDATE_PARAMS_FAILED,
                code: types_1.EmbedErrorCodes.UPDATE_PARAMS_FAILED,
                error: (error === null || error === void 0 ? void 0 : error.message) || error,
            });
        }
    }
    beforePrerenderVisible() {
        // We can ignore this as its a bit expensive and the newer customers
        // have moved on to UpdateEmbedParams supported clusters
        // this.validatePreRenderViewConfig(this.viewConfig); removed in #517
        logger_1.logger.debug('triggering UpdateEmbedParams', this.viewConfig);
        // Created synchronously: a queued navigation needs something to await
        // whether the container is already loaded or not.
        this.preRenderParamsApplied = new Promise((resolve) => {
            this.executeAfterEmbedContainerLoaded(async () => {
                try {
                    await this.triggerUpdateEmbedParams();
                }
                finally {
                    setTimeout(resolve, UPDATE_EMBED_PARAMS_SETTLE_MS);
                }
            });
        });
    }
    /**
     * Displays the pre-rendered component inside the host element.
     * If the component has not been pre-rendered yet, it initiates rendering first.
     * Inserts a placeholder element into the host and positions the pre-render
     * wrapper to overlay it.
     */
    async showPreRender() {
        (0, mixpanel_service_1.uploadMixpanelEvent)(mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_SHOW_PRE_RENDER, {
            preRenderId: this.getPreRenderConfig().id,
            embedComponentType: this.viewConfig.embedComponentType,
        });
        if (this.shouldWaitForRenderPromise)
            await this.isReadyForRenderPromise;
        if (!this.getPreRenderConfig().id) {
            logger_1.logger.error(errors_1.ERROR_MESSAGE.PRERENDER_ID_MISSING);
            return this;
        }
        if (!this.preRenderController.isConnected()) {
            // this will call showPreRender down the line
            return this.preRender(true);
        }
        this.isRendered = true;
        this.beforePrerenderVisible();
        const placeholder = this.preRenderController.insertPlaceholder();
        if (placeholder) {
            this.insertedDomEl = placeholder;
            this.preRenderController.trackPlaceholder();
        }
        this.preRenderController.reveal();
        this.subscribeToEvents();
        // Setup fullscreen change handler for prerendered components
        if (this.iFrame) {
            this.setupFullscreenChangeHandler();
        }
        // Last, so everything above still sees the instance being taken over
        // from.
        this.preRenderController.takeOver();
        return this;
    }
    getPreRenderPlaceHolderElement() {
        return this.insertedDomEl;
    }
    /**
     * Synchronizes the style properties of the PreRender component with the embedding
     * element. This function adjusts the position, width, and height of the PreRender
     * component
     * to match the dimensions and position of the embedding element.
     * @throws {Error} Throws an error if the embedding element (passed as domSelector)
     * is not defined or not found.
     */
    syncPreRenderStyle() {
        this.preRenderController.syncStyle();
    }
    /**
     * Hides the PreRender component if it is available.
     * If the component is not preRendered, it issues a warning.
     */
    hidePreRender() {
        (0, mixpanel_service_1.uploadMixpanelEvent)(mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_HIDE_PRE_RENDER, {
            preRenderId: this.getPreRenderConfig().id,
            embedComponentType: this.viewConfig.embedComponentType,
        });
        logger_1.logger.debug('HidePreRender Called');
        if (!this.preRenderController.isConnected()) {
            // if the embed component is not preRendered , nothing to hide
            logger_1.logger.warn('PreRender should be called before hiding it using hidePreRender.');
            return;
        }
        this.preRenderController.conceal();
        this.unsubscribeToEvents();
    }
    /**
     * Retrieves unique HTML element IDs for PreRender-related elements.
     * These IDs are constructed based on the provided 'preRenderId' from 'viewConfig'.
     * @returns {object} An object containing the IDs for the PreRender elements.
     * @property {string} wrapper - The HTML element ID for the PreRender wrapper.
     * @property {string} child - The HTML element ID for the PreRender child.
     */
    getPreRenderIds() {
        return this.preRenderController.getIds();
    }
    /**
     * Returns the answerService which can be used to make arbitrary graphql calls on top
     * session.
     * @param vizId [Optional] to get for a specific viz in case of a Liveboard.
     * @version SDK: 1.25.0 | ThoughtSpot: 9.10.0
     */
    async getAnswerService(vizId) {
        const { session } = await this.trigger(types_1.HostEvent.GetAnswerSession, vizId ? { vizId } : {});
        return new answerService_1.AnswerService(session, null, this.embedConfig.thoughtSpotHost);
    }
    /**
     * Set up fullscreen change detection to automatically trigger ExitPresentMode
     * when user exits fullscreen mode
     */
    setupFullscreenChangeHandler() {
        var _a;
        const embedConfig = (0, embedConfig_1.getEmbedConfig)();
        const disableFullscreenPresentation = (_a = embedConfig === null || embedConfig === void 0 ? void 0 : embedConfig.disableFullscreenPresentation) !== null && _a !== void 0 ? _a : true;
        if (disableFullscreenPresentation) {
            return;
        }
        if (this.fullscreenChangeHandler) {
            document.removeEventListener('fullscreenchange', this.fullscreenChangeHandler);
        }
        this.fullscreenChangeHandler = () => {
            const isFullscreen = !!document.fullscreenElement;
            if (!isFullscreen) {
                logger_1.logger.info('Exited fullscreen mode - triggering ExitPresentMode');
                // Only trigger if iframe is available and contentWindow is
                // accessible
                if (this.iFrame && this.iFrame.contentWindow) {
                    this.trigger(types_1.HostEvent.ExitPresentMode);
                }
                else {
                    logger_1.logger.debug('Skipping ExitPresentMode - iframe contentWindow not available');
                }
            }
        };
        document.addEventListener('fullscreenchange', this.fullscreenChangeHandler);
    }
    /**
     * Remove fullscreen change handler
     */
    removeFullscreenChangeHandler() {
        if (this.fullscreenChangeHandler) {
            document.removeEventListener('fullscreenchange', this.fullscreenChangeHandler);
            this.fullscreenChangeHandler = null;
        }
    }
}
exports.TsEmbed = TsEmbed;
/**
 * Base class for embedding v1 experience
 * Note: The v1 version of ThoughtSpot Blink works on the AngularJS stack
 * which is currently under migration to v2
 * @inheritdoc
 */
class V1Embed extends TsEmbed {
    constructor(domSelector, viewConfig) {
        super(domSelector, viewConfig);
        /**
         * Only for testing purposes.
         * @hidden
         */
        this.test__executeCallbacks = this.executeCallbacks;
        this.viewConfig = {
            excludeRuntimeFiltersfromURL: true,
            excludeRuntimeParametersfromURL: true,
            ...viewConfig,
        };
    }
    /**
     * Render the app in an iframe and set up event handlers
     * @param iframeSrc
     */
    renderV1Embed(iframeSrc) {
        return this.renderIFrame(iframeSrc);
    }
    getRootIframeSrc() {
        const queryParams = this.getEmbedParams();
        let queryString = queryParams;
        if (!this.viewConfig.excludeRuntimeParametersfromURL) {
            const runtimeParameters = this.viewConfig.runtimeParameters;
            const parameterQuery = (0, utils_1.getRuntimeParameters)(runtimeParameters || []);
            queryString = [parameterQuery, queryParams].filter(Boolean).join('&');
        }
        if (!this.viewConfig.excludeRuntimeFiltersfromURL) {
            const runtimeFilters = this.viewConfig.runtimeFilters;
            const filterQuery = (0, utils_1.getFilterQuery)(runtimeFilters || []);
            queryString = [filterQuery, queryString].filter(Boolean).join('&');
        }
        return this.viewConfig.enableV2Shell_experimental
            ? this.getEmbedBasePath(queryString)
            : this.getV1EmbedBasePath(queryString);
    }
    /**
     * @inheritdoc
     * @example
     * ```js
     * tsEmbed.on(EmbedEvent.Error, (data) => {
     *   console.error(data);
     * });
     * ```
     * @example
     * ```js
     * tsEmbed.on(EmbedEvent.Save, (data) => {
     *   console.log("Answer save clicked", data);
     * }, {
     *   start: true // This will trigger the callback on start of save
     * });
     * ```
     */
    on(messageType, callback, options = { start: false }) {
        // Mirror the base TsEmbed.on generic signature so the enriched
        // EmbedEventPayload (e.g. CustomAction's answerService) flows through
        // the override too, and the class hierarchy stays assignable.
        const eventType = this.getCompatibleEventType(messageType);
        return super.on(eventType, callback, options);
    }
}
exports.V1Embed = V1Embed;
//# sourceMappingURL=ts-embed.js.map