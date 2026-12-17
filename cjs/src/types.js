"use strict";
/**
 * Copyright (c) 2023
 *
 * TypeScript type definitions for ThoughtSpot Visual Embed SDK
 * @summary Type definitions for Embed SDK
 * @author Ayon Ghosh <ayon.ghosh@thoughtspot.com>
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.TableContentDensity = exports.TableTheme = exports.LegendPosition = exports.ConditionalFormattingComparisonType = exports.BackgroundFormatType = exports.ConditionalFormattingOperator = exports.DataLabelFilterOperator = exports.InterceptedApiType = exports.ContextType = exports.EmbedErrorSeverity = exports.EmbedErrorCodes = exports.ErrorDetailsTypes = exports.LogLevel = exports.CustomActionTarget = exports.CustomActionsPosition = exports.ContextMenuTriggerOptions = exports.PrefetchFeatures = exports.Action = exports.Param = exports.DataSourceVisualMode = exports.HostEvent = exports.EmbedEvent = exports.ListPageColumns = exports.HomepageModule = exports.RuntimeFilterOp = exports.HomeLeftNavItem = exports.AuthType = void 0;
/**
 * The authentication mechanism for allowing access to
 * the embedded app
 * @group Authentication / Init
 */
var AuthType;
(function (AuthType) {
    /**
     * No authentication on the SDK. Pass-through to the embedded App. Alias for
     * `Passthrough`.
     * @example
     * ```js
     * init({
     *   // ...
     *   authType: AuthType.None,
     *  });
     * ```
     */
    AuthType["None"] = "None";
    /**
     * Passthrough SSO to the embedded application within the iframe. Requires least
     * configuration, but may not be supported by all IDPs. This will behave like `None`
     * if SSO is not configured on ThoughtSpot.
     *
     * To use this:
     * Your SAML or OpenID provider must allow iframe redirects.
     * For example, if you are using Okta as IdP, you can enable iframe embedding.
     * @version SDK: 1.15.0 | ThoughtSpot: 8.8.0.cl
     * @example
     * ```js
     * init({
     *   // ...
     *   authType: AuthType.EmbeddedSSO,
     *  });
     * ```
     */
    AuthType["EmbeddedSSO"] = "EmbeddedSSO";
    /**
     * SSO using SAML, Use {@link SAMLRedirect} instead
     * @deprecated This option is deprecated.
     * @hidden
     */
    AuthType["SSO"] = "SSO_SAML";
    /**
     * SSO using SAML, Use {@link SAMLRedirect} instead
     * @deprecated This option is deprecated.
     * @hidden
     */
    // eslint-disable-next-line @typescript-eslint/no-duplicate-enum-values
    AuthType["SAML"] = "SSO_SAML";
    /**
     * SSO using SAML
     * Makes the host application redirect to the SAML IdP. Use this
     * if your IdP does not allow itself to be embedded.
     *
     * This redirects the host application to the SAML IdP. The host application
     * will be redirected back to the ThoughtSpot app after authentication.
     * @example
     * ```js
     * init({
     *   // ...
     *   authType: AuthType.SAMLRedirect,
     *  });
     * ```
     *
     * This opens the SAML IdP in a popup window. The popup is triggered
     * when the user clicks the trigger button. The popup window will be
     * closed automatically after authentication.
     * @example
     * ```js
     * init({
     *   // ...
     *   authType: AuthType.SAMLRedirect,
     *   authTriggerText: 'Login with SAML',
     *   authTriggerContainer: '#tsEmbed',
     *   inPopup: true,
     * });
     * ```
     *
     * Can also use the event to trigger the popup flow. Works the same
     * as the above example.
     * @example
     * ```js
     * const authEE = init({
     *  // ...
     *  authType: AuthType.SAMLRedirect,
     *  inPopup: true,
     * });
     *
     * someButtonOnYourPage.addEventListener('click', () => {
     *  authEE.emit(AuthEvent.TRIGGER_SSO_POPUP);
     * });
     * ```
     */
    // eslint-disable-next-line @typescript-eslint/no-duplicate-enum-values
    AuthType["SAMLRedirect"] = "SSO_SAML";
    /**
     * SSO using OIDC
     * SSO using OIDC, Use {@link OIDCRedirect} instead
     * @deprecated This option is deprecated.
     * @hidden
     */
    AuthType["OIDC"] = "SSO_OIDC";
    /**
     * SSO using OIDC
     * Will make the host application redirect to the OIDC IdP.
     * See code samples in {@link SAMLRedirect}.
     */
    // eslint-disable-next-line @typescript-eslint/no-duplicate-enum-values
    AuthType["OIDCRedirect"] = "SSO_OIDC";
    /**
     * Trusted authentication server
     * Use {@link TrustedAuth} instead
     * @deprecated This option is deprecated.
     * @hidden
     */
    AuthType["AuthServer"] = "AuthServer";
    /**
     * Trusted authentication server. Use your own authentication server
     * which returns a bearer token, generated using the `secret_key` obtained
     * from ThoughtSpot.
     * @example
     * ```js
     * init({
     *  // ...
     *  authType: AuthType.TrustedAuthToken,
     *  getAuthToken: () => {
     *    return fetch('https://my-backend.app/ts-token')
     *      .then((response) => response.json())
     *      .then((data) => data.token);
     *  }
     * });
     * ```
     */
    // eslint-disable-next-line @typescript-eslint/no-duplicate-enum-values
    AuthType["TrustedAuthToken"] = "AuthServer";
    /**
     * Trusted authentication server Cookieless, Use your own authentication
     * server which returns a bearer token, generated using the `secret_key`
     * obtained from ThoughtSpot. This uses a cookieless authentication
     * approach, recommended to bypass the third-party cookie-blocking restriction
     * implemented by some browsers.
     * @version SDK: 1.22.0 | ThoughtSpot: 9.3.0.cl, 9.5.1.sw
     * @example
     * ```js
     * init({
     *  // ...
     *  authType: AuthType.TrustedAuthTokenCookieless,
     *  getAuthToken: () => {
     *    return fetch('https://my-backend.app/ts-token')
     *      .then((response) => response.json())
     *      .then((data) => data.token);
     *  }
     * });
     * ```
     */
    AuthType["TrustedAuthTokenCookieless"] = "AuthServerCookieless";
    /**
     * Use the ThoughtSpot login API to authenticate to the cluster directly.
     *
     * Warning: This feature is primarily intended for developer testing. It is
     * strongly advised not to use this authentication method in production.
     */
    AuthType["Basic"] = "Basic";
})(AuthType = exports.AuthType || (exports.AuthType = {}));
/**
 *
 * **Note**: The classic (V1) and Modular (V2) home page experiences are
 * deprecated. This attribute applies to V3 (ModularWithStylingChanges) and
 * V4 (Focused) home page experiences.
 *
 */
var HomeLeftNavItem;
(function (HomeLeftNavItem) {
    /**
     * The *Search data* option in
     * the *Insights* left navigation panel.
     * @version SDK: 1.28.0 | ThoughtSpot: 9.12.5.cl
     */
    HomeLeftNavItem["SearchData"] = "search-data";
    /**
     * The *Home* menu option in
     * the *Insights* left navigation panel.
     * @version SDK: 1.28.0 | ThoughtSpot: 9.12.5.cl
     */
    HomeLeftNavItem["Home"] = "insights-home";
    /**
     * The *Liveboards* menu option in
     * the *Insights* left navigation panel.
     * @version SDK: 1.28.0 | ThoughtSpot: 9.12.5.cl
     */
    HomeLeftNavItem["Liveboards"] = "liveboards";
    /**
     * The *Answers* menu option in
     * the *Insights* left navigation panel.
     * @version SDK: 1.28.0 | ThoughtSpot: 9.12.5.cl
     */
    HomeLeftNavItem["Answers"] = "answers";
    /**
     * The *Monitor subscriptions* menu option in
     * the *Insights* left navigation panel.
     * @version SDK: 1.28.0 | ThoughtSpot: 9.12.5.cl
     */
    HomeLeftNavItem["MonitorSubscription"] = "monitor-alerts";
    /**
     * The *SpotIQ analysis* menu option in
     * the *Insights* left navigation panel.
     * @version SDK: 1.28.0 | ThoughtSpot: 9.12.5.cl
     */
    HomeLeftNavItem["SpotIQAnalysis"] = "spotiq-analysis";
    /**
     * The *Liveboard schedules* menu option in
     * the *Insights* left navigation panel.
     * @version SDK: 1.34.0 | ThoughtSpot: 10.3.0.cl
     */
    HomeLeftNavItem["LiveboardSchedules"] = "liveboard-schedules";
    /**
     * The create option in the *Insights*
     * left navigation panel.
     * Available in the V3 navigation experience.
     * @version SDK: 1.40.0 | ThoughtSpot: 10.11.0.cl
     */
    HomeLeftNavItem["Create"] = "create";
    /**
     * The *Spotter* menu option in the *Insights*
     * left navigation panel.
     * Available in the V3 navigation experience.
     * @version SDK: 1.40.0 | ThoughtSpot: 10.11.0.cl
     */
    HomeLeftNavItem["Spotter"] = "spotter";
    /**
     * The *Favorites* section in the *Insights*
     * left navigation panel.
     * Available in the V3 navigation experience.
     * @version SDK: 1.41.0 | ThoughtSpot: 10.12.0.cl
     */
    HomeLeftNavItem["Favorites"] = "favorites";
    /**
     * The *Collections* menu option in
     * the *Insights* left navigation panel.
     * Shown when collections are enabled on the cluster.
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    HomeLeftNavItem["Collections"] = "collections";
})(HomeLeftNavItem = exports.HomeLeftNavItem || (exports.HomeLeftNavItem = {}));
/**
 * A map of the supported runtime filter operations
 */
var RuntimeFilterOp;
(function (RuntimeFilterOp) {
    /**
     * Equals
     */
    RuntimeFilterOp["EQ"] = "EQ";
    /**
     * Does not equal
     */
    RuntimeFilterOp["NE"] = "NE";
    /**
     * Less than
     */
    RuntimeFilterOp["LT"] = "LT";
    /**
     * Less than or equal to
     */
    RuntimeFilterOp["LE"] = "LE";
    /**
     * Greater than
     */
    RuntimeFilterOp["GT"] = "GT";
    /**
     * Greater than or equal to
     */
    RuntimeFilterOp["GE"] = "GE";
    /**
     * Contains
     */
    RuntimeFilterOp["CONTAINS"] = "CONTAINS";
    /**
     * Begins with
     */
    RuntimeFilterOp["BEGINS_WITH"] = "BEGINS_WITH";
    /**
     * Ends with
     */
    RuntimeFilterOp["ENDS_WITH"] = "ENDS_WITH";
    /**
     * Between, inclusive of higher value
     */
    RuntimeFilterOp["BW_INC_MAX"] = "BW_INC_MAX";
    /**
     * Between, inclusive of lower value
     */
    RuntimeFilterOp["BW_INC_MIN"] = "BW_INC_MIN";
    /**
     * Between, inclusive of both higher and lower value
     */
    RuntimeFilterOp["BW_INC"] = "BW_INC";
    /**
     * Between, non-inclusive
     */
    RuntimeFilterOp["BW"] = "BW";
    /**
     * Is included in this list of values
     */
    RuntimeFilterOp["IN"] = "IN";
    /**
     * Is not included in this list of values
     */
    RuntimeFilterOp["NOT_IN"] = "NOT_IN";
})(RuntimeFilterOp = exports.RuntimeFilterOp || (exports.RuntimeFilterOp = {}));
/**
 * Home page modules that can be hidden
 * via `hiddenHomepageModules` and reordered via
 * `reorderedHomepageModules`.
 *
 * **Note**: The classic (V1) and Modular (V2) home page experiences are
 * deprecated. These modules apply to V3 (ModularWithStylingChanges) and
 * V4 (Focused) home page experiences.
 * @version SDK: 1.28.0 | ThoughtSpot: 9.12.5.cl, 10.1.0.sw
 */
var HomepageModule;
(function (HomepageModule) {
    /**
     * Search bar
     */
    HomepageModule["Search"] = "SEARCH";
    /**
     * KPI watchlist module
     */
    HomepageModule["Watchlist"] = "WATCHLIST";
    /**
     * Favorite module
     */
    HomepageModule["Favorite"] = "FAVORITE";
    /**
     * List of answers and Liveboards
     */
    HomepageModule["MyLibrary"] = "MY_LIBRARY";
    /**
     * Trending list
     */
    HomepageModule["Trending"] = "TRENDING";
    /**
     * Learning videos
     */
    HomepageModule["Learning"] = "LEARNING";
})(HomepageModule = exports.HomepageModule || (exports.HomepageModule = {}));
/**
 * List page columns that can be hidden.
 * **Note**: This option is applicable to full app embedding only.
 * @version SDK: 1.38.0 | ThoughtSpot: 10.9.0.cl
 */
var ListPageColumns;
(function (ListPageColumns) {
    /**
     * Favorites
     */
    ListPageColumns["Favorites"] = "FAVOURITE";
    /**
     * Favourite Use {@link ListPageColumns.Favorites} instead.
     * @deprecated This option is deprecated.
     */
    ListPageColumns["Favourite"] = "FAVOURITE";
    /**
     * Tags
     */
    ListPageColumns["Tags"] = "TAGS";
    /**
     * Author
     */
    ListPageColumns["Author"] = "AUTHOR";
    /**
     * Last viewed/Last modified
     */
    ListPageColumns["DateSort"] = "DATE_SORT";
    /**
     * Share
     */
    ListPageColumns["Share"] = "SHARE";
    /**
     * Verified badge/column
     */
    ListPageColumns["Verified"] = "VERIFIED";
})(ListPageColumns = exports.ListPageColumns || (exports.ListPageColumns = {}));
/**
 * Event types emitted by the embedded ThoughtSpot application.
 *
 * To add an event listener use the corresponding
 * {@link LiveboardEmbed.on} or {@link AppEmbed.on} or {@link SearchEmbed.on} method.
 *  @example
 * ```js
 * import { EmbedEvent } from '@thoughtspot/visual-embed-sdk';
 * // Or
 * // const { EmbedEvent } = window.tsembed;
 *
 * // create the liveboard embed.
 *
 * liveboardEmbed.on(EmbedEvent.Drilldown, (drilldown) => {
 *   console.log('Drilldown event', drilldown);
 * }));
 * ```
 *
 * If you are using React components for embedding, you can register to any
 * events from the `EmbedEvent` list by using the `on<EventName>` convention.
 * For example,`onAlert`, `onCopyToClipboard` and so on.
 *  @example
 * ```js
 * // ...
 * const MyComponent = ({ dataSources }) => {
 *      const onLoad = () => {
 *      console.log(EmbedEvent.Load, {});
 *      };
 *
 *      return (
 *          <SearchEmbed
 *              dataSources={dataSources}
 *              onLoad = {logEvent("Load")}
 *          />
 *     );
 * };
 * ```
 * @group Events
 */
var EmbedEvent;
(function (EmbedEvent) {
    /**
     * Emitted when rendering has initialized.
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.Init, showLoader)
     *  //show a loader
     * function showLoader() {
     * document.getElementById("loader");
     * }
     * ```
     * @returns timestamp - The timestamp when the event was generated.
     */
    EmbedEvent["Init"] = "init";
    /**
     * Emitted when authentication has either succeeded or failed.
     * @version SDK: 1.1.0 | ThoughtSpot: ts7.may.cl, 8.4.1.sw
     * @example
     * ```js
     * appEmbed.on(EmbedEvent.AuthInit, payload => {
     *    console.log('AuthInit', payload);
     * })
     * ```
     * @returns isLoggedIn - A Boolean specifying whether authentication was successful.
     * Payload: {@link AuthInitPayload}.
     */
    EmbedEvent["AuthInit"] = "authInit";
    /**
     * Emitted when the embed object container has loaded.
     * @returns timestamp - The timestamp when the event was generated.
     * @version SDK: 1.1.0 | ThoughtSpot: ts7.may.cl, 8.4.1.sw
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.Load, hideLoader)
     *    //hide loader
     * function hideLoader() {
     *   document.getElementById("loader");
     * }
     * ```
     */
    EmbedEvent["Load"] = "load";
    /**
     * Emitted when data pertaining to an Answer, Liveboard or Spotter
     * visualization is received.
     * The event payload includes the raw data of the object.
     * Payload: {@link DataEventPayload}.
     * @return data -  Answer of Liveboard data
     * @version SDK: 1.1.0 | ThoughtSpot: ts7.may.cl, 8.4.1.sw
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.Data, payload => {
     *    console.log('data', payload);
     * })
     * ```
     * @important
     */
    EmbedEvent["Data"] = "data";
    /**
     * Emitted when the search query has been updated by the user.
     * Payload: {@link QueryChangedPayload} or a string.
     * @version SDK: 1.4.0 | ThoughtSpot: ts7.sep.cl, 8.4.1.sw
     * @example
     * ```js
     * searchEmbed.on(EmbedEvent.QueryChanged, payload => console.log('data', payload))
     * ```
     */
    EmbedEvent["QueryChanged"] = "queryChanged";
    /**
     * Emitted when a drill-down operation has been performed.
     * @version SDK: 1.1.0 | ThoughtSpot: ts7.may.cl, 8.4.1.sw
     * @returns additionalFilters - Any additional filters applied
     * @returns drillDownColumns - The columns on which drill down was performed
     * @returns nonFilteredColumns - The columns that were not filtered
     * @example
     * ```js
     * searchEmbed.on(EmbedEvent.Drilldown, {
     *    points: {
     *        clickedPoint,
     *        selectedPoints: selectedPoint
     *    },
     *    autoDrillDown: true,
     * })
     * ```
     * In this example, `VizPointDoubleClick` event is used for
     * triggering the `DrillDown` event when an area or specific
     * data point on a table or chart is double-clicked.
     * @example
     * ```js
     * searchEmbed.on(EmbedEvent.VizPointDoubleClick, (payload) => {
     *   console.log(payload);
     *   const clickedPoint = payload.data.clickedPoint;
     *   const selectedPoint = payload.data.selectedPoints;
     *   console.log('>>> called', clickedPoint);
     *   embed.trigger(HostEvent.DrillDown, {
     *      points: {
     *      clickedPoint,
     *          selectedPoints: selectedPoint
     *     },
     *   autoDrillDown: true,
     *     })
     * })
     * ```
     * Payload: {@link DrilldownPayload}.
     */
    EmbedEvent["Drilldown"] = "drillDown";
    /**
     * Emitted when one or more data sources have been selected.
     * @returns dataSourceIds - the list of data sources
     * @version SDK: 1.1.0 | ThoughtSpot: ts7.may.cl, 8.4.1.sw
     * @example
     * ```js
     * searchEmbed.on(EmbedEvent.DataSourceSelected, payload => {
     *    console.log('DataSourceSelected', payload);
     * })
     * ```
     * Payload: {@link DataSourceSelectedPayload} or string[].
     */
    EmbedEvent["DataSourceSelected"] = "dataSourceSelected";
    /**
     * Emitted when one or more data columns have been selected.
     * @returns columnIds - the list of columns
     * @version SDK: 1.10.0 | ThoughtSpot: 8.2.0.cl, 8.4.1.sw
     * @example
     * ```js
     * appEmbed.on(EmbedEvent.AddRemoveColumns, payload => {
     *   console.log('AddRemoveColumns', payload);
     * })
     * ```
     * Payload: string[].
     */
    EmbedEvent["AddRemoveColumns"] = "addRemoveColumns";
    /**
     * Emitted when a custom action has been triggered.
     * @returns actionId - ID of the custom action
     * @returns payload {@link CustomActionPayload} - Response payload with the
     * Answer or Liveboard data
     * @version SDK: 1.1.0 | ThoughtSpot: ts7.may.cl, 8.4.1.sw
     * @example
     * ```js
     * appEmbed.on(EmbedEvent.CustomAction, payload => {
     *     const data = payload.data;
     *     if (data.id === 'insert Custom Action ID here') {
     *         console.log('Custom Action event:', data.embedAnswerData);
     *     }
     * })
     * ```
     * Payload: {@link CustomActionPayload} (on() enriches it to {@link
     * CustomActionEventPayload}).
     */
    EmbedEvent["CustomAction"] = "customAction";
    /**
     * Emitted when a user double clicks on a visualization.
     * @return ContextMenuInputPoints - Data point that is double-clicked
     * @version SDK: 1.5.0 | ThoughtSpot: ts7.oct.cl, 7.2.1
     * @example
     * ```js
     * LiveboardEmbed.on(EmbedEvent.VizPointDoubleClick, payload => {
     *      console.log('VizPointDoubleClick', payload);
     * })
     * ```
     * Payload: {@link VizInteractionPayload}.
     */
    EmbedEvent["VizPointDoubleClick"] = "vizPointDoubleClick";
    /**
     * Emitted when a user clicks on a visualization in a Liveboard or Search
     * result.
     * @return viz, clickedPoint - metadata about the point that is clicked
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @important
     * @example
     * ```js
     * embed.on(EmbedEvent.VizPointClick, ({data}) => {
     *   console.log(
     *    data.vizId, // viz id
     *    data.clickedPoint.selectedAttributes[0].value,
     *    data.clickedPoint.selectedAttributes[0].column.name,
     *    data.clickedPoint.selectedMeasures[0].value,
     *    data.clickedPoint.selectedMeasures[0].column.name,
     *   )
     * });
     * ```
     * Payload: {@link VizInteractionPayload}.
     */
    EmbedEvent["VizPointClick"] = "vizPointClick";
    /**
     * Emitted when an error occurs in the embedded component.
     *
     * **Important:** This event fires for many reasons — including internal
     * validation warnings (e.g. `HOST_EVENT_VALIDATION`), configuration issues,
     * and transient errors that ThoughtSpot already handles gracefully inside the
     * iframe. **Do not call `embed.destroy()` or unmount the embed component on
     * every error.** Doing so will tear down the iframe and abort all in-flight
     * requests, causing the embed to fail entirely.
     *
     * Only treat the following codes as unrecoverable:
     * - `INIT_ERROR` — SDK was not initialised before render
     * - `LOGIN_FAILED` — authentication could not be completed
     *
     * All other error codes should be logged and inspected, not acted upon
     * destructively.
     *
     * **Note:** There is currently no dedicated event for a true unrecoverable
     * crash. A future `EmbedEvent.FatalError` event is planned to give customers
     * a clean signal for when the embed cannot recover and needs to be torn down.
     *
     * Error types include:
     * `API` - API call failure.
     * `FULLSCREEN` - Error when presenting a Liveboard in full screen mode.
     * `VALIDATION_ERROR` - Internal host event or configuration validation warning.
     *
     * For more information, see https://developers.thoughtspot.com/docs/events-app-integration#errorType
     *
     * **In `DataAppEmbed`**, a refused `UpdateRuntimeFilters`,
     * `UpdateParameters`, or `UpdateDataAppControls` call is emitted with
     * `{ dataAppId, errorType, code, message, error: { message } }`:
     * - `errorType` is `VALIDATION_ERROR` when ThoughtSpot refuses the call,
     *   or `API` when the App refuses it.
     * - `code` names the host event: `UPDATE_RUNTIME_FILTERS_VALIDATION`,
     *   `UPDATE_PARAMETERS_VALIDATION` or `UPDATE_DATA_APP_CONTROLS_VALIDATION`.
     * @returns error - An error object or message
     * @version SDK: 1.1.0 | ThoughtSpot: ts7.may.cl, 8.4.1.sw
     * @example
     * ```js
     * // Recommended pattern — only destroy on truly fatal errors
     * embed.on(EmbedEvent.Error, (error) => {
     *   const FATAL_CODES = ['INIT_ERROR', 'LOGIN_FAILED'];
     *   if (FATAL_CODES.includes(error.data?.code)) {
     *     embed.destroy();
     *     return;
     *   }
     *   // Log all other errors — do not destroy
     *   console.warn('Embed error (non-fatal):', error);
     * });
     * ```
     * @example
     * ```js
     * // API error
     * SearchEmbed.on(EmbedEvent.Error, (error) => {
     *   console.log(error);
     *   // { errorType: "API", message: '...', code: '...' }
     * });
     * ```
     * Payload: {@link EmbedErrorPayload} or a string.
     */
    EmbedEvent["Error"] = "Error";
    /**
     * Emitted when the embedded object has sent an alert.
     * @returns alert - An alert object
     * @version SDK: 1.1.0 | ThoughtSpot: ts7.may.cl, 8.4.1.sw
     * @example
     * ```js
     * searchEmbed.on(EmbedEvent.Alert)
     * ```
     */
    EmbedEvent["Alert"] = "alert";
    /**
     * Emitted when the ThoughtSpot authentication session has expired.
     * @version SDK: 1.4.0 | ThoughtSpot: ts7.sep.cl, 8.4.1.sw
     * @example
     * ```js
     * appEmbed.on(EmbedEvent.AuthExpire, showAuthExpired)
     * //show auth expired banner
     * function showAuthExpired() {
     *    document.getElementById("authExpiredBanner");
     * }
     * ```
     */
    EmbedEvent["AuthExpire"] = "ThoughtspotAuthExpired";
    /**
     * ThoughtSpot failed to validate the auth session.
     * @hidden
     */
    EmbedEvent["AuthFailure"] = "ThoughtspotAuthFailure";
    /**
     * ThoughtSpot failed to re validate the auth session.
     * @hidden
     */
    EmbedEvent["IdleSessionTimeout"] = "IdleSessionTimeout";
    /**
     * ThoughtSpot failed to validate the auth session.
     * @hidden
     */
    EmbedEvent["AuthLogout"] = "ThoughtspotAuthLogout";
    /**
     * The height of the embedded Liveboard or visualization has been computed.
     * @returns data - The height of the embedded Liveboard or visualization
     * @hidden
     */
    EmbedEvent["EmbedHeight"] = "EMBED_HEIGHT";
    /**
     * The center of visible iframe viewport is calculated.
     * @returns data - The center of the visible Iframe viewport.
     * @hidden
     * Payload: none.
     */
    EmbedEvent["EmbedIframeCenter"] = "EmbedIframeCenter";
    /**
     * Emitted when the **Get Data** action is initiated.
     * Applicable to `SearchBarEmbed` only.
     * @version SDK: 1.19.0 | ThoughtSpot: 9.0.0.cl, 9.0.1.sw
     * @example
     * ```js
     * searchbarEmbed.on(EmbedEvent.GetDataClick)
     *  .then(data => {
     *  console.log('Answer Data:', data);
     * })
     * ```
     */
    EmbedEvent["GetDataClick"] = "getDataClick";
    /**
     * Emitted when a route change is detected.
     * @version SDK: 1.7.0 | ThoughtSpot: 8.0.0.cl, 8.4.1.sw
     * @example
     * ```js
     * searchEmbed.on(EmbedEvent.RouteChange, payload =>
     *    console.log('data', payload))
     * ```
     */
    EmbedEvent["RouteChange"] = "ROUTE_CHANGE";
    /**
     * The v1 event type for Data
     * @hidden
     */
    EmbedEvent["V1Data"] = "exportVizDataToParent";
    /**
     * Emitted when the embed does not have cookie access. This happens
     * when third-party cookies are blocked by Safari or other
     * web browsers. `NoCookieAccess` can trigger.
     * @example
     * ```js
     * appEmbed.on(EmbedEvent.NoCookieAccess)
     * ```
     * @version SDK: 1.1.0 | ThoughtSpot: ts7.may.cl, 7.2.1.sw
     */
    EmbedEvent["NoCookieAccess"] = "noCookieAccess";
    /**
     * Emitted when SAML is complete
     * @private
     * @hidden
     */
    EmbedEvent["SAMLComplete"] = "samlComplete";
    /**
     * Emitted when any modal is opened in the app
     * @version SDK: 1.6.0 | ThoughtSpot: ts8.nov.cl, 8.4.1.sw
     * @example
     * ```js
     * appEmbed.on(EmbedEvent.DialogOpen, payload => {
     *    console.log('dialog open', payload);
     *  })
     * ```
     * Payload: none.
     */
    EmbedEvent["DialogOpen"] = "dialog-open";
    /**
     * Emitted when any modal is closed in the app
     * @version SDK: 1.6.0 | ThoughtSpot: ts8.nov.cl, 8.4.1.sw
     * @example
     * ```js
     * appEmbed.on(EmbedEvent.DialogClose, payload => {
     *     console.log('dialog close', payload);
     * })
     * ```
     * Payload: none.
     */
    EmbedEvent["DialogClose"] = "dialog-close";
    /**
     * Emitted when the Liveboard shell loads.
     * You can use this event as a hook to trigger
     * other events on the rendered Liveboard.
     *
     * From SDK: 1.56.0 | ThoughtSpot Cloud: 27.1.0.cl, the payload contains basic
     * data about the rendered Liveboard. In earlier versions, the payload is empty.
     * Make sure that a field is present before you use it.
     * Payload: {@link LiveboardRenderedData}.
     *
     * @version SDK: 1.9.1 | ThoughtSpot: 8.1.0.cl, 8.4.1.sw
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.LiveboardRendered, payload => {
           console.log('Liveboard is rendered', payload);
       })
     * ```
     * The following example shows how to trigger
     * `SetVisibleVizs` event using LiveboardRendered embed event:
     * @example
     * ```js
     * const embedRef = useEmbedRef();
     * const onLiveboardRendered = () => {
     * embed.trigger(HostEvent.SetVisibleVizs, ['viz1', 'viz2']);
     * };
     * ```
     */
    EmbedEvent["LiveboardRendered"] = "PinboardRendered";
    /**
     * Emitted when the header of a Liveboard has loaded.
     * The Liveboard header loads before the visualizations,
     * so you can use this event to show early content or
     * trigger actions without waiting for the full
     * Liveboard to render.
     * @version SDK: 1.56.0 | ThoughtSpot Cloud: 27.1.0.cl
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.LiveboardHeaderLoaded,
     *     payload => {
     *         console.log('Liveboard header is loaded',
     *             payload);
     *     })
     * ```
     * Payload: {@link LiveboardHeaderLoadedPayload}.
     */
    EmbedEvent["LiveboardHeaderLoaded"] = "LiveboardHeaderLoaded";
    /**
     * Emitted when the top users (recent viewers) of a
     * Liveboard have been loaded. The payload contains the
     * list of users who have recently viewed the Liveboard.
     * @version SDK: 1.56.0 | ThoughtSpot Cloud: 27.1.0.cl
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.LiveboardTopUsersLoaded,
     *     payload => {
     *         console.log('Top users loaded',
     *             payload);
     *     })
     * ```
     * Payload: {@link LiveboardTopUsersLoadedPayload}.
     */
    EmbedEvent["LiveboardTopUsersLoaded"] = "LiveboardTopUsersLoaded";
    /**
     * Emitted when the embedded App's frame has rendered.
     * You can use this event as a hook to hide your own loading indicator.
     *
     * This event does not wait for the App's tiles or their data to load.
     * Payload: {@link DataAppRenderedData}.
     *
     * Supported embed types: `DataAppEmbed`
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 26.12.0.cl
     * @example
     * ```js
     * const embed = new DataAppEmbed('#tsEmbed', {
     *    dataAppId: '<app-id>',
     * });
     * embed.on(EmbedEvent.DataAppRendered, payload => {
     *    console.log('App is rendered', payload.data.dataAppId);
     * });
     * embed.render();
     * ```
     */
    EmbedEvent["DataAppRendered"] = "DataAppRendered";
    /**
     * Emitted when the App in `DataAppEmbed` is open: its frame has been
     * drawn and its session on ThoughtSpot has started. From here on, the App
     * accepts host events that change it; calls to `UpdateRuntimeFilters`,
     * `UpdateParameters`, and `UpdateDataAppControls` are refused until then.
     *
     * It comes again for every new session of the App, for example after a
     * reload or a retry. It does not wait for the App's tiles or their data.
     * Payload: {@link DataAppReadyData}.
     *
     * Supported embed types: `DataAppEmbed`
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 26.12.0.cl
     * @example
     * ```js
     * const embed = new DataAppEmbed('#tsEmbed', {
     *    dataAppId: '<app-id>',
     * });
     * embed.on(EmbedEvent.DataAppReady, payload => {
     *    console.log('App is ready', payload.data.dataAppId);
     * });
     * embed.render();
     * ```
     */
    EmbedEvent["DataAppReady"] = "DataAppReady";
    /**
     * Emitted when the App in `DataAppEmbed` has taken
     * `HostEvent.UpdateRuntimeFilters`. It carries every runtime filter now in
     * force, not only the ones just sent: filters merge by column.
     *
     * It comes for every update the App takes, even when nothing changed. The
     * filters the App opens with raise no event.
     * Payload: {@link DataAppRuntimeFiltersChangedPayload}.
     *
     * Supported embed types: `DataAppEmbed`
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 26.12.0.cl
     * @example
     * ```js
     * embed.on(EmbedEvent.DataAppRuntimeFiltersChanged, (payload) => {
     *    console.log(payload.data.runtimeFilters);
     * });
     * ```
     */
    EmbedEvent["DataAppRuntimeFiltersChanged"] = "DataAppRuntimeFiltersChanged";
    /**
     * Emitted when the App in `DataAppEmbed` has taken
     * `HostEvent.UpdateParameters`. It carries every runtime parameter now in
     * force, not only the ones just sent: parameters merge by name.
     *
     * It comes for every update the App takes, even when nothing changed. The
     * parameters the App opens with raise no event.
     * Payload: {@link DataAppRuntimeParametersChangedPayload}.
     *
     * Supported embed types: `DataAppEmbed`
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 26.12.0.cl
     * @example
     * ```js
     * embed.on(EmbedEvent.DataAppRuntimeParametersChanged, (payload) => {
     *    console.log(payload.data.runtimeParameters);
     * });
     * ```
     */
    EmbedEvent["DataAppRuntimeParametersChanged"] = "DataAppRuntimeParametersChanged";
    /**
     * Emitted when the App in `DataAppEmbed` has taken a change to its
     * controls: one sent with `HostEvent.UpdateDataAppControls`, or one the
     * viewer made in the App. It carries every control's value now, not only
     * the ones that changed.
     * Payload: {@link DataAppControlsChangedPayload}.
     *
     * Supported embed types: `DataAppEmbed`
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 26.12.0.cl
     * @example
     * ```js
     * embed.on(EmbedEvent.DataAppControlsChanged, (payload) => {
     *    payload.data.controls.forEach(({ id, value }) => console.log(id, value));
     * });
     * ```
     */
    EmbedEvent["DataAppControlsChanged"] = "DataAppControlsChanged";
    /**
     * Emits all events.
     * @version SDK: 1.10.0 | ThoughtSpot: 8.2.0.cl, 8.4.1.sw
     * @example
     * ```js
     * appEmbed.on(EmbedEvent.ALL, payload => {
     *  console.log('Embed Events', payload)
     * })
     * ```
     */
    EmbedEvent["ALL"] = "*";
    /**
     * Emitted when an Answer is saved in the app.
     * Use start:true to subscribe to when save is initiated, or end:true to subscribe to when save is completed. Default is end:true.
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @example
     * ```js
     * //Emit when action starts
     *  searchEmbed.on(EmbedEvent.Save, payload => {
     *    console.log('Save', payload)
     *  }, {
     *    start: true
     * })
     * //emit when action ends
     * searchEmbed.on(EmbedEvent.Save, payload => {
     *    console.log('Save', payload)
     * })
     * ```
     * Payload: {@link SaveEventPayload}.
     */
    EmbedEvent["Save"] = "save";
    /**
     * Emitted when the download action is triggered on an Answer.
     *
     * **Note**: This event is deprecated in v1.21.0.
     * To fire an event when a download action is initiated on a chart or table,
     * use `EmbedEvent.DownloadAsPng`, `EmbedEvent.DownloadAsPdf`,
     * `EmbedEvent.DownloadAsCsv`, or `EmbedEvent.DownloadAsXlsx`
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.Download, {
     * vizId: '730496d6-6903-4601-937e-2c691821af3c'
     * })
     * ```
     * Payload: {@link VizScope}.
     */
    EmbedEvent["Download"] = "download";
    /**
     * Emitted when the download action is triggered on an Answer.
     * Payload varies by context: {@link VizScopedRequest} (Search, Answer,
     * Liveboard), {@link RequiredVizRequest} (Spotter, vizId required). trigger()
     * accepts the union now; per-context enforced next release.
     *  Use start:true to subscribe to when download is initiated, or end:true to
     *  subscribe to when download is completed. Default is end:true.
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl, 9.4.0.sw
     * @example
     * ```js
     * //emit when action starts
     * searchEmbed.on(EmbedEvent.DownloadAsPng, payload => {
     *   console.log('download PNG', payload)}, {start: true })
     * //emit when action ends
     * searchEmbed.on(EmbedEvent.DownloadAsPng, payload => {
     *   console.log('download PNG', payload)})
     * ```
     * Payload: {@link DownloadEventPayload}.
     */
    EmbedEvent["DownloadAsPng"] = "downloadAsPng";
    /**
     * Emitted when the Download as PDF action is triggered on an Answer
     * Payload varies by context: {@link VizScopedRequest} (Search, Answer; plus
     * liveboardId on Liveboard), {@link RequiredVizRequest} (Spotter). trigger()
     * accepts the union now; per-context enforced next release.
     *  Use start:true to subscribe to when download as PDF is initiated, or end:true to
     *  subscribe to when download as PDF is completed. Default is end:true.
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @example
     * ```js
     * //emit when action starts
     * searchEmbed.on(EmbedEvent.DownloadAsPdf, payload => {
     *   console.log('download PDF', payload)}, {start: true })
     * //emit when action ends
     * searchEmbed.on(EmbedEvent.DownloadAsPdf, payload => {
     *   console.log('download PDF', payload)})
     * ```
     * Payload: {@link DownloadEventPayload}.
     */
    EmbedEvent["DownloadAsPdf"] = "downloadAsPdf";
    /**
     * Emitted when the Download as CSV action is triggered on an Answer.
     * Payload varies by context: {@link VizScopedRequest} (Search, Answer,
     * Liveboard), {@link RequiredVizRequest} (Spotter, vizId required). trigger()
     * accepts the union now; per-context enforced next release.
     *  Use start:true to subscribe to when download as CSV is initiated, or end:true to
     *  subscribe to when download as CSV is completed. Default is end:true.
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @example
     * ```js
     * //emit when action starts
     * searchEmbed.on(EmbedEvent.DownloadAsCsv, payload => {
     *   console.log('download CSV', payload)}, {start: true })
     * //emit when action ends
     * searchEmbed.on(EmbedEvent.DownloadAsCsv, payload => {
     *    console.log('download CSV', payload)})
     * ```
     * Payload: {@link DownloadEventPayload}.
     */
    EmbedEvent["DownloadAsCsv"] = "downloadAsCsv";
    /**
     * Emitted when the Download as XLSX action is triggered on an Answer.
     * Payload varies by context: {@link VizScopedRequest} (Search, Answer,
     * Liveboard), {@link RequiredVizRequest} (Spotter, vizId required). trigger()
     * accepts the union now; per-context enforced next release.
     *  Use start:true to subscribe to when download as XLSX is initiated, or end:true to
     *  subscribe to when download as XLSX is completed. Default is end:true.
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @example
     * ```js
     * //emit when action starts
     * searchEmbed.on(EmbedEvent.DownloadAsXlsx, payload => {
     *   console.log('download Xlsx', payload)}, { start: true })
     * //emit when action ends
     * searchEmbed.on(EmbedEvent.DownloadAsXlsx, payload => {
     *   console.log('download Xlsx', payload)})
     * ```
     * Payload: {@link DownloadEventPayload}.
     */
    EmbedEvent["DownloadAsXlsx"] = "downloadAsXlsx";
    /**
     * Emitted when the Download Liveboard as Continuous PDF action is triggered
     * on a Liveboard.
     * @version SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.DownloadLiveboardAsContinuousPDF, payload => {
     *   console.log('download liveboard as continuous PDF', payload)})
     * ```
     * Payload: {@link LiveboardScope}.
     */
    EmbedEvent["DownloadLiveboardAsContinuousPDF"] = "downloadLiveboardAsContinuousPDF";
    /**
     * Emitted when an Answer is deleted in the app
     *  Use start:true to subscribe to when delete is initiated, or end:true to subscribe
     *  to when delete is completed. Default is end:true.
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @example
     * ```js
     * //emit when action starts
     * appEmbed.on(EmbedEvent.AnswerDelete, payload => {
     *    console.log('delete answer', payload)}, {start: true })
     * //trigger when action is completed
     * appEmbed.on(EmbedEvent.AnswerDelete, payload => {
     *    console.log('delete answer', payload)})
     * ```
     * Payload: {@link AnswerScope}.
     */
    EmbedEvent["AnswerDelete"] = "answerDelete";
    /**
     * Emitted when the AI Highlights action is triggered on a Liveboard
     * @version SDK: 1.44.0 | ThoughtSpot: 10.15.0.cl
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.AIHighlights, (payload) => {
     *   console.log('AI Highlights', payload);
     * })
     * ```
     * Payload: {@link LiveboardScope}.
     */
    EmbedEvent["AIHighlights"] = "AIHighlights";
    /**
     * Emitted when a user initiates the Pin action to
     *  add an Answer to a Liveboard.
     *  Use start:true to subscribe to when pin is initiated, or end:true to subscribe to
     *  when pin is completed. Default is end:true.
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @example
     * ```js
     * //emit when action starts
     * searchEmbed.on(EmbedEvent.Pin, payload => {
     *    console.log('pin', payload)
     * }, {
     * start: true
     * })
     * //emit when action ends
     * searchEmbed.on(EmbedEvent.Pin, payload => {
     *    console.log('pin', payload)
     * })
     * ```
     * Payload: {@link PinEventPayload}.
     */
    EmbedEvent["Pin"] = "pin";
    /**
     * Emitted when SpotIQ analysis is triggered
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @example
     * ```js
     * //emit when action starts
     * searchEmbed.on(EmbedEvent.SpotIQAnalyze, payload => {
     *   console.log('SpotIQAnalyze', payload)
     * }, {
     * start: true
     * })
     * //emit when action ends
     * searchEmbed.on(EmbedEvent.SpotIQAnalyze, payload => {
     *   console.log('SpotIQ analyze', payload)
     * })
     * ```
     * Payload: {@link AnswerScope}.
     */
    EmbedEvent["SpotIQAnalyze"] = "spotIQAnalyze";
    /**
     * Emitted when a user shares an object with another user or group
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @example
     * ```js
     * //emit when action starts
     * searchEmbed.on(EmbedEvent.Share, payload => {
     *    console.log('Share', payload)
     * }, {
     * start: true
     * })
     * //emit when action ends
     * searchEmbed.on(EmbedEvent.Share, payload => {
     *   console.log('Share', payload)
     * })
     * ```
     */
    EmbedEvent["Share"] = "share";
    /**
     * Emitted when a user clicks the **Include** action to include a specific value or
     * data on a chart or table.
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @example
     * ```js
     * appEmbed.on(EmbedEvent.DrillInclude, payload => {
     *    console.log('Drill include', payload);
     * })
     * ```
     */
    EmbedEvent["DrillInclude"] = "context-menu-item-include";
    /**
     * Emitted when a user clicks the **Exclude** action to exclude a specific value or
     * data on a chart or table
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @example
     * ```js
     * appEmbed.on(EmbedEvent.DrillExclude, payload => {
     *     console.log('Drill exclude', payload);
     * })
     * ```
     */
    EmbedEvent["DrillExclude"] = "context-menu-item-exclude";
    /**
     * Emitted when a column value is copied in the embedded app.
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @example
     * ```js
     * searchEmbed.on(EmbedEvent.CopyToClipboard, payload => {
     *    console.log('copy to clipboard', payload);
     * })
     * ```
     * Payload: {@link CopyToClipboardPayload}.
     */
    EmbedEvent["CopyToClipboard"] = "context-menu-item-copy-to-clipboard";
    /**
     * Emitted when a user clicks the **Update TML** action on
     * embedded Liveboard.
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.UpdateTML)
     * })
     * ```
     * Payload: {@link TmlEventPayload}.
     */
    EmbedEvent["UpdateTML"] = "updateTSL";
    /**
     * Emitted when a user clicks the **Edit TML** action
     * on an embedded Liveboard.
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @example
     * ```js
     * appEmbed.on(EmbedEvent.EditTML, payload => {
     *    console.log('Edit TML', payload);
     * })
     * ```
     * Payload: {@link TmlEventPayload}.
     */
    EmbedEvent["EditTML"] = "editTSL";
    /**
     * Emitted when the **Export TML** action is triggered on an
     * an embedded object in the app
     *  Use start:true to subscribe to when export is initiated, or end:true to subscribe
     *  to when export is completed. Default is end:true.
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @example
     * ```js
     * //emit when action starts
     * searchEmbed.on(EmbedEvent.ExportTML, payload => {
     *     console.log('Export TML', payload)}, { start: true })
     * //emit when action ends
     * searchEmbed.on(EmbedEvent.ExportTML, payload => {
     *     console.log('Export TML', payload)})
     * ```
     * Payload: {@link TmlEventPayload}.
     */
    EmbedEvent["ExportTML"] = "exportTSL";
    /**
     * Emitted when an Answer is saved as a View.
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @example
     * ```js
     * appEmbed.on(EmbedEvent.SaveAsView, payload => {
     *    console.log('View', payload);
     * })
     * ```
     */
    EmbedEvent["SaveAsView"] = "saveAsView";
    /**
     * Emitted when the user creates a copy of an Answer.
     *  Use start:true to subscribe to when copy and edit is initiated, or end:true to
     *  subscribe to when copy and edit is completed. Default is end:true.
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @example
     * ```js
     * //emit when action starts
     * appEmbed.on(EmbedEvent.CopyAEdit, payload => {
     *    console.log('Copy and edit', payload)}, {start: true })
     * //emit when action ends
     * appEmbed.on(EmbedEvent.CopyAEdit, payload => {
     *    console.log('Copy and edit', payload)})
     * ```
     */
    EmbedEvent["CopyAEdit"] = "copyAEdit";
    /**
     * Emitted when a user clicks *Show underlying data* on an Answer.
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.ShowUnderlyingData, payload => {
     *    console.log('show data', payload);
     * })
     * ```
     * Payload: {@link AnswerScope}.
     */
    EmbedEvent["ShowUnderlyingData"] = "showUnderlyingData";
    /**
     * Emitted when an Answer is switched to a chart or table view.
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @example
     * ```js
     * searchEmbed.on(EmbedEvent.AnswerChartSwitcher, payload => {
     *    console.log('switch view', payload);
     * })
     * ```
     * Payload: {@link AnswerChartSwitcherPayload}.
     */
    EmbedEvent["AnswerChartSwitcher"] = "answerChartSwitcher";
    /**
     * Internal event to communicate the initial settings back to the ThoughtSpot app
     * @hidden
     */
    EmbedEvent["APP_INIT"] = "appInit";
    /**
     * Internal event the ThoughtSpot app sends to request the embed's
     * context. The SDK responds with `{ initConfig, viewConfig, authToken }`:
     * the config passed to `init()` and the view config passed to the embed
     * constructor, both as the developer wrote them, before defaults are
     * merged in. The top-level auth keys (`authType`, `username`, `password`,
     * `authToken`, `getAuthToken`) are removed from both configs. `authToken`
     * is the current auth token for `AuthType.TrustedAuthTokenCookieless`,
     * and an empty string for every other auth type.
     * @hidden
     */
    EmbedEvent["GetEmbedContext"] = "getEmbedContext";
    /**
     * Internal event the ThoughtSpot app sends to request the config the
     * embed was created with. The SDK responds with
     * `{ initConfig, viewConfig }`: the config passed to `init()` and the
     * view config passed to the embed constructor, both as the developer wrote
     * them, before defaults are merged in. The top-level auth keys
     * (`authType`, `username`, `password`, `authToken`, `getAuthToken`) are
     * removed.
     * @hidden
     */
    EmbedEvent["GetEmbedConfig"] = "getEmbedConfig";
    /**
     * Internal event to clear the cached info
     * @hidden
     */
    EmbedEvent["CLEAR_INFO_CACHE"] = "clearInfoCache";
    /**
     * Emitted when a user clicks **Show Liveboard details** on a Liveboard
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.LiveboardInfo, payload => {
     *    console.log('Liveboard details', payload);
     * })
     * ```
     * Payload: {@link LiveboardScope}.
     */
    EmbedEvent["LiveboardInfo"] = "pinboardInfo";
    /**
     * Emitted when a user clicks on the Favorite icon on a Liveboard
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.AddToFavorites, payload => {
     *    console.log('favorites', payload);
     * })
     * ```
     * Payload: {@link FavoritePayload}.
     */
    EmbedEvent["AddToFavorites"] = "addToFavorites";
    /**
     * Emitted when a user clicks **Schedule** on a Liveboard
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.Schedule, payload => {
     *    console.log('Liveboard schedule', payload);
     * })
     * ```
     * Payload: {@link LiveboardScope}.
     */
    EmbedEvent["Schedule"] = "subscription";
    /**
     * Emitted when a user clicks **Edit** on a Liveboard or visualization
     * Payload varies by context: {@link VizScopedRequest} (Liveboard),
     * {@link RequiredVizRequest} (Spotter, vizId required). trigger() accepts the
     * union now; per-context enforced next release.
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.Edit, payload => {
     *    console.log('Liveboard edit', payload);
     * })
     * ```
     * Payload: {@link LiveboardVizScope}.
     */
    EmbedEvent["Edit"] = "edit";
    /**
     * Emitted when a user clicks **Edit** on a Liveboard.
     *
     * Fired alongside {@link EmbedEvent.Edit} for backward compatibility;
     * listen to this instead of `Edit` to target the Liveboard surface only.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.EditLiveboard, payload => {
     *    console.log('Liveboard edit', payload);
     * })
     * ```
     */
    EmbedEvent["EditLiveboard"] = "editLiveboard";
    /**
     * Emitted when a user clicks **Edit** on a visualization inside a
     * Liveboard.
     *
     * Fired alongside {@link EmbedEvent.Edit} for backward compatibility;
     * listen to this instead of `Edit` to target the visualization surface
     * only.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.EditVisualization, payload => {
     *    console.log('visualization edit', payload);
     * })
     * ```
     */
    EmbedEvent["EditVisualization"] = "editVisualization";
    /**
     * Emitted when a user clicks *Make a copy* on a Liveboard
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.MakeACopy, payload => {
     *    console.log('Copy', payload);
     * })
     * ```
     * Payload: {@link MakeACopyPayload}.
     */
    EmbedEvent["MakeACopy"] = "makeACopy";
    /**
     * Emitted when a user clicks **Present** on a Liveboard or visualization
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.Present)
     * ```
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.Present, {
     *   vizId: '730496d6-6903-4601-937e-2c691821af3c'})
     * })
     * ```
     * Payload: {@link LiveboardVizScope}.
     */
    EmbedEvent["Present"] = "present";
    /**
     * Emitted when a user clicks **Delete** on a visualization
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.Delete,
     *   {vizId: '730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * Payload: {@link LiveboardScope}.
     */
    EmbedEvent["Delete"] = "delete";
    /**
     * Emitted when a user clicks Manage schedules on a Liveboard
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.SchedulesList)
     * ```
     * Payload: {@link LiveboardScope}.
     */
    EmbedEvent["SchedulesList"] = "schedule-list";
    /**
     * Emitted when a user clicks **Cancel** in edit mode on a Liveboard
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.Cancel)
     * ```
     * Payload: {@link LiveboardScope}.
     */
    EmbedEvent["Cancel"] = "cancel";
    /**
     * Emitted when a user clicks **Explore** on a visualization
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.Explore,  {
     *   vizId: '730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * Payload: {@link LiveboardVizScope}.
     */
    EmbedEvent["Explore"] = "explore";
    /**
     * Emitted when a user clicks **Copy link** action on a visualization.
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.CopyLink, {
     *   vizId: '730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * Payload: {@link CopyLinkPayload}.
     */
    EmbedEvent["CopyLink"] = "embedDocument";
    /**
     * Emitted when a user interacts with cross filters on a
     * visualization or Liveboard.
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl, 9.5.0.sw
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.CrossFilterChanged, {
     *    vizId: '730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * Payload: {@link CrossFilterChangedPayload}.
     */
    EmbedEvent["CrossFilterChanged"] = "cross-filter-changed";
    /**
     * Emitted when a user right clicks on a visualization (chart or table)
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl, 9.5.0.sw
     * @example
     * ```js
     * LiveboardEmbed.on(EmbedEvent.VizPointRightClick, payload => {
     *    console.log('VizPointClick', payload)
     * })
     * ```
     * Payload: {@link VizInteractionPayload}.
     */
    EmbedEvent["VizPointRightClick"] = "vizPointRightClick";
    /**
     * Emitted when a user clicks **Insert to slide** on a visualization
     * @hidden
     */
    EmbedEvent["InsertIntoSlide"] = "insertInToSlide";
    /**
     * Emitted when a user changes any filter on a Liveboard.
     * Returns filter type and name, column name and ID, and runtime
     * filter details.
     * The payload includes an optional `applicability` attribute indicating the
     * scope of the changed filter. It contains a `level` (`LIVEBOARD`,
     * `TAB`, or `GROUP`) and, when `level` is `TAB` or `GROUP`, a
     * `targetId` with the GUID of the target. At `LIVEBOARD` level there
     * is no `targetId`, since the filter applies to the whole Liveboard.
     * The `applicability` attribute is available from SDK: 1.53.0 |
     * ThoughtSpot: 26.10.0.cl.
     * @example
     *
     * ```js
     * LiveboardEmbed.on(EmbedEvent.FilterChanged, (payload) => {
     *    console.log('payload', payload);
     *    // payload.data optionally includes applicability: { level, targetId }
     * })
     * ```
     * @version SDK: 1.23.0 | ThoughtSpot: 9.4.0.cl, 9.5.0.sw
     * Payload: {@link FilterChangedPayload}.
     */
    EmbedEvent["FilterChanged"] = "filterChanged";
    /**
     * Emitted when a user updates a connection on the **Data** page
     * @version SDK: 1.27.0 | ThoughtSpot: 9.8.0.cl, 9.8.0.sw
     */
    EmbedEvent["UpdateConnection"] = "updateConnection";
    /**
     * Emitted when a user updates a connection on the **Data** page
     * @version SDK: 1.27.0 | ThoughtSpot: 9.8.0.cl, 9.8.0.sw
     */
    EmbedEvent["CreateConnection"] = "createConnection";
    /**
     * Emitted when name, status (private or public) or filter values of a
     * Personalised view is updated.
     * This event is deprecated. Use {@link EmbedEvent.UpdatePersonalizedView} instead.
     * @returns viewName: string
     * @returns viewId: string
     * @returns liveboardId: string
     * @returns isPublic: boolean
     * @version SDK: 1.26.0 | ThoughtSpot: 9.7.0.cl, 9.8.0.sw
     * @deprecated SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     * Payload: {@link PersonalisedViewPayload}.
     */
    EmbedEvent["UpdatePersonalisedView"] = "updatePersonalisedView";
    /**
     * Emitted when name, status (private or public) or filter values of a
     * Personalized view is updated.
     * @returns viewName: string
     * @returns viewId: string
     * @returns liveboardId: string
     * @returns isPublic: boolean
     * @version SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     */
    EmbedEvent["UpdatePersonalizedView"] = "updatePersonalisedView";
    /**
     * Emitted when a Personalised view is saved.
     * This event is deprecated. Use {@link EmbedEvent.SavePersonalizedView} instead.
     * @returns viewName: string
     * @returns viewId: string
     * @returns liveboardId: string
     * @returns isPublic: boolean
     * @version SDK: 1.26.0 | ThoughtSpot: 9.7.0.cl, 9.8.0.sw
     * @deprecated SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     * Payload: {@link PersonalisedViewPayload}.
     */
    EmbedEvent["SavePersonalisedView"] = "savePersonalisedView";
    /**
     * Emitted when a Personalized view is saved.
     * @returns viewName: string
     * @returns viewId: string
     * @returns liveboardId: string
     * @returns isPublic: boolean
     * @version SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     */
    EmbedEvent["SavePersonalizedView"] = "savePersonalisedView";
    /**
     * Emitted when a Liveboard is reset.
     * @returns viewName: string
     * @returns viewId: string
     * @returns liveboardId: string
     * @returns isPublic: boolean
     * @version SDK: 1.26.0 | ThoughtSpot: 9.7.0.cl, 9.8.0.sw
     */
    EmbedEvent["ResetLiveboard"] = "resetLiveboard";
    /**
     * Emitted when a PersonalisedView is deleted.
     * This event is deprecated. Use {@link EmbedEvent.DeletePersonalizedView} instead.
     * @returns views: string[]
     * @returns liveboardId: string
     * @version SDK: 1.26.0 | ThoughtSpot: 9.7.0.cl, 9.8.0.sw
     * @deprecated SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     */
    EmbedEvent["DeletePersonalisedView"] = "deletePersonalisedView";
    /**
     * Emitted when a PersonalizedView is deleted.
     * @returns views: string[]
     * @returns liveboardId: string
     * @version SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     */
    EmbedEvent["DeletePersonalizedView"] = "deletePersonalisedView";
    /**
     * Emitted when a user selects a different Personalized View or
     * resets to the original/default view on a Liveboard.
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.ChangePersonalizedView, (data) => {
     *   console.log(data.viewName);    // 'Q4 Revenue' or 'Original View'
     *   console.log(data.viewId);      // '2a021a12-...' or null (default)
     *   console.log(data.liveboardId); // 'abc123...'
     *   console.log(data.isPublic);    // true | false
     *   console.log(data.warning?.code); // 'PERSONALIZED_VIEW_DUPLICATE_NAME' or undefined
     * })
     * ```
     * @returns viewName: string - Name of the selected view,
     *   or 'Original View' when reset to default.
     * @returns viewId: string | null - GUID of the selected view,
     *   or null when reset to default.
     * @returns liveboardId: string
     * @returns isPublic: boolean
     * @returns warning?: object - `code` ({@link EmbedErrorCodes}) and
     *   `message`. Sent only when {@link HostEvent.SelectPersonalizedView}
     *   matched more than one view by `viewName`; the view still changes.
     *   From ThoughtSpot Cloud 27.2.0.cl.
     * @version SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     */
    EmbedEvent["ChangePersonalizedView"] = "changePersonalisedView";
    /**
     * Emitted when a user shares a Personalized View with users or groups,
     * from the **Manage views** dialog or while saving the view. It is emitted
     * only when the share gives at least one user or group access, not when it
     * only removes people.
     * Payload: {@link SharePersonalizedViewPayload}.
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.SharePersonalizedView, (payload) => {
     *   console.log(payload.data.viewId);          // '2a021a12-...'
     *   console.log(payload.data.recipientsAdded); // GUIDs given access
     *   console.log(payload.data.previous);        // undefined for a new view
     * })
     * ```
     * @version SDK: 1.54.1 | ThoughtSpot Cloud: 26.11.0.cl
     */
    EmbedEvent["SharePersonalizedView"] = "sharePersonalizedView";
    /**
     * Emitted when a user copies a link to a Liveboard with
     * **Include my current changes in this link** checked in the share dialog,
     * and the link carries those changes: the filter and Parameter values and
     * other changes the user has made in view mode. Use it to store or
     * forward the link, or to record the `shareId`.
     *
     * It is emitted once the changes are saved, even if the user has closed
     * the dialog by then. It is not emitted for a plain link, when nothing
     * differs from the saved Liveboard or the changes could not be saved, and
     * {@link HostEvent.CreateShareableLink} does not emit it.
     *
     * The `link` is your own link to the Liveboard where you have set one up
     * under **Develop** > **Links**, with the `tab_id`, `view_id` and
     * `share_id` query parameters where its format has the
     * `{ts-query-params}` slot; otherwise it is the ThoughtSpot link. Pass
     * them to `LiveboardEmbed` as `activeTabId`, `personalizedViewId` and
     * `shareId` to open the link in your page. `tabId` and `viewId` are the
     * tab and Personalized View the link opens on, and are empty when there
     * is none. Requires shareable Liveboard links
     * (`isLiveboardAdHocSharingEnabled`).
     *
     * Supported embed types: `AppEmbed`, `LiveboardEmbed`
     * Payload: {@link ShareableLinkCreatedPayload}.
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.ShareableLinkCreated, (payload) => {
     *   console.log(payload.data.liveboardId);
     *   console.log(payload.data.shareId);
     *   console.log(payload.data.tabId);
     *   console.log(payload.data.viewId);
     *   console.log(payload.data.link);
     * })
     * ```
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 27.2.0.cl
     */
    EmbedEvent["ShareableLinkCreated"] = "shareableLinkCreated";
    /**
     * Emitted when a user creates a Worksheet.
     * @version SDK: 1.27.0 | ThoughtSpot: 9.8.0.cl, 9.8.0.sw
     */
    EmbedEvent["CreateWorksheet"] = "createWorksheet";
    /**
     * Emitted when the *Ask Sage* is initialized.
     * @returns viewName: string
     * @returns viewId: string
     * @returns liveboardId: string
     * @returns isPublic: boolean
     * @version SDK: 1.29.0 | ThoughtSpot Cloud: 9.12.0.cl
     */
    EmbedEvent["AskSageInit"] = "AskSageInit";
    /**
     * Emitted when a Liveboard or visualization is renamed.
     * @version SDK: 1.28.0 | ThoughtSpot: 9.10.5.cl, 10.1.0.sw
     * Payload: {@link RenamePayload}.
     */
    EmbedEvent["Rename"] = "rename";
    /**
     *
     * This event allows developers to intercept search execution
     * and implement logic that decides whether Search Data should return
     * data or block the search operation.
     *
     * **Prerequisite**: Set`isOnBeforeGetVizDataInterceptEnabled` to `true`
     * to ensure that `EmbedEvent.OnBeforeGetVizDataIntercept` is emitted
     * when the embedding application user tries to run a search query.
     *
     * This framework applies only to `AppEmbed` and `SearchEmbed`.
     * @param - Includes the following parameters:
     * - `payload`: The payload received from the embed related to the Data API call.
     * - `responder`: Contains elements that let developers define whether ThoughtSpot
     *   will run or block the search operation, and if blocked, which error message to
     *   provide.
     * - `execute` - When `execute` returns `true`, the search is run.
     * When `execute` returns `false`, the search is not executed.
     * - `error` - Developers can customize the user-facing error message when `execute`
     * is `false` by using the `error` parameters in `responder`.
     * - `errorText` - The error message text shown to the user.
     * @version SDK: 1.29.0 | ThoughtSpot: 10.3.0.cl
     * @example
     *
     * This example blocks search operation and returns a custom error message:
     * ```js
     * embed.on(EmbedEvent.OnBeforeGetVizDataIntercept, (payload, responder) => {
     *   responder({
     *     data: {
     *       execute: false,
     *       error: {
     *         // Provide a custom error message to explain why the search did not run.
     *         errorText: 'This search query cannot be run. Please contact your administrator for more details.',
     *       },
     *     },
     *   });
     * })
     * ```
     * @example
     *
     * This example allows the search operation to run
     * unless the query contains both `sales` and `county`,
     * and returns a custom error message if the query is rejected:
     * ```js
     * embed.on(EmbedEvent.OnBeforeGetVizDataIntercept, (payload, responder) => {
     *   // Record the search query submitted by the end user.
     *   const query = payload.data.data.answer.search_query;
     *
     *   responder({
     *     data: {
     *       // Returns true as long as the query does not include both `sales` and `county`.
     *       execute: !(query.includes('sales') && query.includes('county')),
     *       error: {
     *         // Provide a custom error message when the query is blocked by your logic.
     *         errorText:
     *           "You can't use this query: "
     *           + query
     *           + ". The 'sales' measure can never be used at the 'county' level. "
     *           + "Please try another measure or remove 'county' from your search.",
     *       },
     *     },
     *   });
     * })
     * ```
     */
    EmbedEvent["OnBeforeGetVizDataIntercept"] = "onBeforeGetVizDataIntercept";
    /**
     * Emitted when parameter changes in an Answer
     * or Liveboard.
     * The payload includes an optional `applicability` attribute indicating the
     * scope of the changed parameter. It contains a `level` (`LIVEBOARD`,
     * `TAB`, or `GROUP`) and, when `level` is `TAB` or `GROUP`, a
     * `targetId` with the GUID of the target. At `LIVEBOARD` level there
     * is no `targetId`, since the parameter applies to the whole Liveboard.
     * The `applicability` attribute is available from SDK: 1.53.0 |
     * ThoughtSpot: 26.10.0.cl.
     * ```js
     * liveboardEmbed.on(EmbedEvent.ParameterChanged, (payload) => {
     *     console.log('payload', payload);
     *     // payload.data optionally includes applicability: { level, targetId }
     * })
     * ```
     * @version SDK: 1.29.0 | ThoughtSpot: 10.3.0.cl
     * Payload: {@link ParameterChangedPayload}.
     */
    EmbedEvent["ParameterChanged"] = "parameterChanged";
    /**
     * Emitted when a table visualization is rendered in
     * the ThoughtSpot embedded app.
     *
     * You can also use this event as a hook to trigger host events
     * such as `HostEvent.TransformTableVizData` on the table visualization.
     * The event payload contains the data used in the rendered table.
     * You can extract the relevant data from the payload
     * stored in `payload.data.data.columnDataLite`.
     *
     * `columnDataLite` is a multidimensional array that contains
     * data values for each column, which was used in the query to
     * generate the table visualization. To find and modify specific cell data,
     * you can either loop through the array or directly access a cell if
     * you know its position and data index.
     *
     * In the following code sample, the first cell in the first column
     * (`columnDataLite[0].dataValue[0]`) is set to `new fob`.
     * Note that any changes made to the data in the payload will only update the
     * visual presentation and do not affect the underlying data.
     * To persist data value modifications after a reload or during chart
     * interactions such as drill down, ensure that the modified
     * payload in the `columnDataLite` is passed on to
     * `HostEvent.TransformTableVizData` and trigger an update to
     * the table visualization.
     *
     * If the Row-Level Security (RLS) rules are applied on the
     * Model, exercise caution when changing column
     * or table cell values to maintain data security.
     *
     * @example
     * ```js
     * searchEmbed.on(EmbedEvent.TableVizRendered, (payload) => {
     *      console.log(payload);
     *      const columnDataLite = payload.data.data.columnDataLite;
     *      columnDataLite[0].dataValue[0]="new fob";
     *      console.log('>>> new Data', columnDataLite);
     *      searchEmbed.trigger(HostEvent.TransformTableVizData, columnDataLite);
     * })
     * ```
     * @version SDK: 1.37.0 | ThoughtSpot: 10.8.0.cl
     * Payload: {@link TableVizRenderedPayload}.
     */
    EmbedEvent["TableVizRendered"] = "TableVizRendered";
    /**
     * Emitted when the liveboard is created from pin modal or Liveboard list page.
     * You can use this event as a hook to trigger
     * other events on liveboard creation.
     *
     * ```js
     * liveboardEmbed.on(EmbedEvent.CreateLiveboard, (payload) => {
     *     console.log('payload', payload);
     * })
     * ```
     * @version SDK: 1.37.0 | ThoughtSpot: 10.8.0.cl
     */
    EmbedEvent["CreateLiveboard"] = "createLiveboard";
    /**
     * Emitted when a user creates a Model.
     * @version SDK: 1.37.0 | ThoughtSpot: 10.8.0.cl
     */
    EmbedEvent["CreateModel"] = "createModel";
    /**
     * @hidden
     * Emitted when a user exits present mode.
     * @version SDK: 1.40.0 | ThoughtSpot: 10.11.0.cl
     * Payload: {@link ExitPresentModePayload}.
     */
    EmbedEvent["ExitPresentMode"] = "exitPresentMode";
    /**
     * Emitted when a user requests the full height lazy load data.
     * @version SDK: 1.39.0 | ThoughtSpot: 10.10.0.cl
     * @hidden
     * Payload: none.
     */
    EmbedEvent["RequestVisibleEmbedCoordinates"] = "requestVisibleEmbedCoordinates";
    /**
     * Emitted when Spotter response is text data
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterData, (payload) => {
     *     console.log('payload', payload);
     * })
     * ```
     * @version SDK: 1.39.0 | ThoughtSpot: 10.10.0.cl
     */
    EmbedEvent["SpotterData"] = "SpotterData";
    /**
     * Emitted when user opens up the data source preview modal in Spotter embed.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.PreviewSpotterData, (payload) => {
     *     console.log('payload', payload);
     * })
     * ```
     * @version SDK: 1.39.0 | ThoughtSpot: 10.10.0.cl
     */
    EmbedEvent["PreviewSpotterData"] = "PreviewSpotterData";
    /**
     * Emitted when user opens up the Add to Coaching modal on any visualization in Spotter Embed.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.AddToCoaching, (payload) => {
     *     console.log('payload', payload);
     * })
     * ```
     * @version SDK: 1.45.0 | ThoughtSpot: 26.2.0.cl
     * Payload: {@link VizScope}.
     */
    EmbedEvent["AddToCoaching"] = "addToCoaching";
    /**
     * Emitted when user opens up the data model instructions modal in Spotter embed.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.DataModelInstructions, (payload) => {
     *     console.log('payload', payload);
     * })
     * ```
     * @version SDK: 1.46.0 | ThoughtSpot: 26.3.0.cl
     */
    EmbedEvent["DataModelInstructions"] = "DataModelInstructions";
    /**
     * Emitted when the Spotter query is triggered in Spotter embed.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterQueryTriggered, (payload) => {
     *     console.log('payload', payload);
     * })
     * ```
     * @version SDK: 1.39.0 | ThoughtSpot: 10.10.0.cl
     */
    EmbedEvent["SpotterQueryTriggered"] = "SpotterQueryTriggered";
    /**
     * Emitted when the last Spotter query is edited in Spotter embed.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.LastPromptEdited, (payload) => {
     *     console.log('payload', payload);
     * })
     * ```
     * @version SDK: 1.39.0 | ThoughtSpot: 10.10.0.cl
     */
    EmbedEvent["LastPromptEdited"] = "LastPromptEdited";
    /**
     * Emitted when the last Spotter query is deleted in Spotter embed.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.LastPromptDeleted, (payload) => {
     *     console.log('payload', payload);
     * })
     * ```
     * @version SDK: 1.39.0 | ThoughtSpot: 10.10.0.cl
     */
    EmbedEvent["LastPromptDeleted"] = "LastPromptDeleted";
    /**
     * Emitted when the conversation is reset in Spotter embed.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.ResetSpotterConversation, (payload) => {
     *     console.log('payload', payload);
     * })
     * ```
     * @version SDK: 1.39.0 | ThoughtSpot: 10.10.0.cl
     */
    EmbedEvent["ResetSpotterConversation"] = "ResetSpotterConversation";
    /**
     * Emitted when the *Spotter* is initialized.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterInit, (payload) => {
     *     console.log('payload', payload);
     * })
     * ```
     * @version SDK: 1.41.0 | ThoughtSpot: 10.12.0.cl
     */
    EmbedEvent["SpotterInit"] = "spotterInit";
    /**
     * Emitted when a *Spotter* conversation has been successfully created.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterLoadComplete, (payload) => {
     *     console.log('payload', payload);
     * })
     * ```
     * @version SDK: 1.44.0 | ThoughtSpot: 26.2.0.cl
     */
    EmbedEvent["SpotterLoadComplete"] = "spotterLoadComplete";
    /**
     * @hidden
     * Triggers when the embed listener is ready to receive events.
     * This is used to trigger events after the embed container is loaded.
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.EmbedListenerReady, () => {
     *     console.log('EmbedListenerReady');
     * })
     * ```
     * Payload: none.
     */
    EmbedEvent["EmbedListenerReady"] = "EmbedListenerReady";
    /**
     * Emitted when the organization is switched.
     * @example
     * ```js
     * appEmbed.on(EmbedEvent.OrgSwitched, (payload) => {
     *     console.log('payload', payload);
     * })
     * ```
     * @version SDK: 1.41.0 | ThoughtSpot: 10.12.0.cl
     */
    EmbedEvent["OrgSwitched"] = "orgSwitched";
    /**
     * Emitted before the embedded ThoughtSpot app sends a network request whose
     * fully resolved URL matches one of the `interceptUrls` in the view config.
     * The request is held until you call `responder`, which decides whether the
     * real request goes out or a response you supply is used in its place.
     *
     * Setting `interceptUrls` is what enables this; there is no separate enable
     * flag. If `responder` is not called within `interceptTimeout` (30000 ms by
     * default) the request fails and `EmbedEvent.Error` is emitted.
     *
     * The payload is `{ input, init, urlType }`, where `input` is the request
     * URL and `init` is the `fetch` init object, with `init.body` parsed into an
     * object when it is valid JSON. `urlType` is the matching
     * `InterceptedApiType`; it is `InterceptedApiType.ALL` for any URL outside
     * the recognized API groups.
     *
     * Interception wraps the outermost layer of `fetch`, so `init` holds the
     * request as the application composed it, before ThoughtSpot attaches its
     * authentication headers. Those headers, and any token refresh and retry,
     * are applied afterwards and only when you pass `execute: true`. Only
     * requests made through `fetch` are intercepted.
     *
     * Pass `execute: true` to let the original request proceed untouched, in
     * which case any `response` you supply alongside it is ignored. With
     * `execute: false` the request is never sent, and your `response.body` is
     * returned to the app as JSON, defaulting to status 200 and a
     * `Content-Type: application/json` header.
     *
     * Supported on all embed types.
     *
     * @example
     *
     * ```js
     * embed.on(EmbedEvent.ApiIntercept, (payload, responder) => {
     *     console.log('payload', payload);
     *     responder({
     *         data: {
     *             execute: false,
     *             error: {
     *                 errorText: 'Error Occurred',
     *             }
     *         }
     *     })
     * })
     * ```
     *
     * ```js
     * // We can also send a response for the intercepted api
     * embed.on(EmbedEvent.ApiIntercept, (payload, responder) => {
     *     console.log('payload', payload);
     *     responder({
     *         data: {
     *             execute: false,
     *             response: {
     *                body: {
     *                    data: {
     *                       // Some api response
     *                    },
     *                }
     *             }
     *         }
     *     })
     * })
     *
     * // here embed will use the response from the responder as the response for the api
     * ```
     *
     * ```js
     * // We can also send error in response for the intercepted api
     * embed.on(EmbedEvent.ApiIntercept, (payload, responder) => {
     *     console.log('payload', payload);
     *     responder({
     *         data: {
     *             execute: false,
     *             response: {
     *                body: {
     *                    errors: [{
     *                      title: 'Error Occurred',
     *                      description: 'Error Description',
     *                      isUserError: true,
     *                    }],
     *                    data: {},
     *                },
     *             }
     *         }
     *     })
     * })
     * ```
     * @version SDK: 1.43.0 | ThoughtSpot: 10.15.0.cl
     */
    EmbedEvent["ApiIntercept"] = "ApiIntercept";
    /**
     * Emitted when a Spotter conversation is renamed.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterConversationRenamed, (payload) => {
     *     console.log('Conversation renamed', payload);
     *     // payload: { convId: string, oldTitle: string, newTitle: string }
     * })
     * ```
     * @version SDK: 1.46.0 | ThoughtSpot: 26.3.0.cl
     */
    EmbedEvent["SpotterConversationRenamed"] = "spotterConversationRenamed";
    /**
     * Emitted when a Spotter conversation is deleted.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterConversationDeleted, (payload) => {
     *     console.log('Conversation deleted', payload);
     *     // payload: { convId: string, title: string }
     * })
     * ```
     * @version SDK: 1.46.0 | ThoughtSpot: 26.3.0.cl
     */
    EmbedEvent["SpotterConversationDeleted"] = "spotterConversationDeleted";
    /**
     * Emitted when the header Share button is clicked. Fires `Start` then `End`
     * to bracket the interaction. App→host counterpart of the
     * `ShareSpotterConversation` host event (user-driven vs programmatic open).
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterShareConversationButtonHeaderClicked, (payload) => {
     *     // payload: { convId: string }
     * })
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    EmbedEvent["SpotterShareConversationButtonHeaderClicked"] = "spotterShareConversationButtonHeaderClicked";
    /**
     * Emitted when the sidebar Share item is clicked. Fires `Start` then `End`
     * to bracket the interaction.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterShareConversationMenuItemSidebarClicked, (payload) => {
     *     // payload: { convId: string }
     * })
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    EmbedEvent["SpotterShareConversationMenuItemSidebarClicked"] = "spotterShareConversationMenuItemSidebarClicked";
    /**
     * Emitted when the user clicks the upgrade button in the Spotter usage
     * limit counter or banner. Requires `spotterUsageLimitConfig.isEnabled`.
     * The host is expected to run its own upgrade flow, then trigger
     * {@link HostEvent.SpotterRefreshUsageLimit} so Spotter picks up the new
     * limits.
     *
     * `usageCount` is the total number of questions the user has asked across
     * all sessions, not just the current one.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterUsageLimitUpgrade, (payload) => {
     *     // payload.data: { usageCount: number, usageLimit: number,
     *     //                 status: 'withinLimit' | 'almostReached' | 'limitReached' }
     * })
     * ```
     * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.11.0.cl
     */
    EmbedEvent["SpotterUsageLimitUpgrade"] = "spotterUsageLimitUpgrade";
    /**
     * Emitted when a Spotter conversation is shared (recipients added, or a new
     * share created). The host builds its own link from shareId/convId + its
     * configured CONVERSATION_URL — no link string is sent. Distinct from
     * `SpotterShareModalConfirmButtonClicked`, which fires at click time before
     * the save resolves.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterConversationShared, (payload) => {
     *     // payload: { convId: string, shareId: string,
     *     //            recipientsAdded: string[], recipientsRemoved: string[] }
     * })
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    EmbedEvent["SpotterConversationShared"] = "spotterConversationShared";
    /**
     * Emitted when access to a shared Spotter conversation is revoked
     * (recipients removed). `fullyRevoked` is true when the last sharee is removed
     * and the share is deleted entirely.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterConversationShareRevoked, (payload) => {
     *     // payload: { convId: string, shareId: string,
     *     //            recipientsRemoved: string[], fullyRevoked: boolean }
     * })
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    EmbedEvent["SpotterConversationShareRevoked"] = "spotterConversationShareRevoked";
    /**
     * Emitted when a recipient opens a shared Spotter conversation (read-only
     * view). No shareId available viewer-side.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterSharedConversationViewed, (payload) => {
     *     // payload: { convId: string, sourceConvId: string }
     *     // convId = resolved snapshot conv id; sourceConvId = the shared URL id
     * })
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    EmbedEvent["SpotterSharedConversationViewed"] = "spotterSharedConversationViewed";
    /**
     * Emitted when the user toggles the share-modal "include new messages since
     * last shared version" checkbox.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterShareIncludeNewMessagesCheckboxToggled, (payload) => {
     *     // payload: { convId: string, includeNewMessages: boolean }
     * })
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    EmbedEvent["SpotterShareIncludeNewMessagesCheckboxToggled"] = "spotterShareIncludeNewMessagesCheckboxToggled";
    /**
     * Emitted when the user dismisses the stale-snapshot info banner via its
     * cross (distinct from the include-new-messages checkbox toggle).
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterShareStaleInfoBannerDismissed, (payload) => {
     *     // payload: { convId: string }
     * })
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    EmbedEvent["SpotterShareStaleInfoBannerDismissed"] = "spotterShareStaleInfoBannerDismissed";
    /**
     * Emitted when the modal Share (confirm) button is clicked — fires at click
     * time, before the save resolves. Distinct from the `SpotterConversationShared`
     * / `SpotterConversationShareRevoked` result events.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterShareModalConfirmButtonClicked, (payload) => {
     *     // payload: { convId: string }
     * })
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    EmbedEvent["SpotterShareModalConfirmButtonClicked"] = "spotterShareModalConfirmButtonClicked";
    /**
     * Emitted when the share modal is dismissed via the Cancel button.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterShareModalCancelButtonClicked, (payload) => {
     *     // payload: { convId: string }
     * })
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    EmbedEvent["SpotterShareModalCancelButtonClicked"] = "spotterShareModalCancelButtonClicked";
    /**
     * Emitted when a recipient leaves the read-only shared view via the Exit
     * button.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterSharedConversationExitButtonClicked, (payload) => {
     *     // payload: { convId: string }
     * })
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    EmbedEvent["SpotterSharedConversationExitButtonClicked"] = "spotterSharedConversationExitButtonClicked";
    /**
     * Emitted when a Spotter conversation is pinned.
     * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.10.0.cl
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterConversationPinned, (payload) => {
     *     console.log('Conversation pinned', payload);
     *     // payload: { conversationId: string, pinnedAt: string (ISO 8601) }
     * })
     * ```
     */
    EmbedEvent["SpotterConversationPinned"] = "spotterConversationPinned";
    /**
     * Emitted when a Spotter conversation is unpinned.
     * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.10.0.cl
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterConversationUnpinned, (payload) => {
     *     console.log('Conversation unpinned', payload);
     *     // payload: { conversationId: string, unpinnedAt: string (ISO 8601) }
     * })
     * ```
     */
    EmbedEvent["SpotterConversationUnpinned"] = "spotterConversationUnpinned";
    /**
     * Emitted when a Spotter conversation is selected/clicked.
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterConversationSelected, (payload) => {
     *     console.log('Conversation selected', payload);
     *     // payload: { convId: string, title: string, worksheetId: string }
     * })
     * ```
     * @version SDK: 1.46.0 | ThoughtSpot: 26.3.0.cl
     */
    EmbedEvent["SpotterConversationSelected"] = "spotterConversationSelected";
    /**
     * Emitted when the Spotter agent finishes streaming/rendering a response.
     * Includes the conversation and message identifiers so the host app can
     * fetch the full conversation history via the REST API if needed.
     *
     * The payload data has the shape `{ convId: string, messageId: string }`.
     *
     * Works with SpotterEmbed as well as AppEmbed (when Spotter is reached
     * inside the full application).
     * @example
     * ```js
     * spotterEmbed.on(EmbedEvent.SpotterResponseComplete, (payload) => {
     *     console.log('Spotter response complete', payload);
     * })
     * ```
     * @example
     * ```js
     * appEmbed.on(EmbedEvent.SpotterResponseComplete, (payload) => {
     *     console.log('Spotter response complete', payload);
     * })
     * ```
     * @version SDK: 1.51.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    EmbedEvent["SpotterResponseComplete"] = "spotterResponseComplete";
    /**
     * @hidden
     * Emitted when the auth token is about to get expired and needs to be refreshed.
     * @example
     * ```js
     * embed.on(EmbedEvent.RefreshAuthToken, (payload) => {
     *     console.log('payload', payload);
     * })
     * ```
     * @version SDK: 1.45.2 | ThoughtSpot: 26.3.0.cl
     */
    EmbedEvent["RefreshAuthToken"] = "RefreshAuthToken";
    /**
     * Emitted whenever the page context changes, returning the current context
     * along with the navigation stack.
     * @example
     * ```js
     * embed.on(EmbedEvent.EmbedPageContextChanged, (payload) => {
     *     console.log('payload', payload);
     * })
     * ```
     * @version SDK: 1.47.2 | ThoughtSpot: 26.3.0.cl
     */
    EmbedEvent["EmbedPageContextChanged"] = "EmbedPageContextChanged";
    /**
     * Emitted, as a special embed event, whenever any host event is
     * subscribed.
     *
     * You can listen to this event when you need to dispatch a host event during load or
     * render, particularly in situations where timing issues may occur.
     *
     * @example
     * ```js
     * embed.on(`${HostEvent.Save} Subscribed`, () => {
     *     // make action
     * });
     * ```
     *
     * @example
     * ```js
     * embed.on(subscribedEvent(HostEvent.Save), () => {
     *     // make action
     * });
     * ```
     * @version SDK: 1.48.0 | ThoughtSpot: 26.4.0.cl
     */
    EmbedEvent["Subscribed"] = "Subscribed";
    /**
     * Emitted when a user clicks the **Send Test Email** button in the
     * Liveboard schedule modal. Requires `isSendNowLiveboardSchedulingEnabled`
     * to be enabled.
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.SendTestScheduleEmail, (payload) => {
     *     console.log('Send test email', payload);
     *     // payload: { liveboardId: string, sendToSelf: boolean }
     * })
     * ```
     * @version SDK: 1.48.0 | ThoughtSpot Cloud: 26.5.0.cl
     * Payload: {@link TestScheduleEmailPayload}.
     */
    EmbedEvent["SendTestScheduleEmail"] = "sendTestScheduleEmail";
    /**
     * Emitted when the SpotterViz panel mounts in embed mode.
     * @version SDK: 1.50.0 | ThoughtSpot Cloud: 26.7.0.cl
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.SpotterVizInit, (payload) => {
     *     console.log('SpotterViz initialized', payload);
     *     // payload: { liveboardId: string }
     * })
     * ```
     */
    EmbedEvent["SpotterVizInit"] = "SpotterVizInit";
    /**
     * Emitted when the user submits a prompt in the SpotterViz panel.
     * @version SDK: 1.50.0 | ThoughtSpot Cloud: 26.7.0.cl
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.SpotterVizQueryTriggered, (payload) => {
     *     console.log('SpotterViz query triggered', payload);
     *     // payload: { query: string, sessionId: string }
     * })
     * ```
     */
    EmbedEvent["SpotterVizQueryTriggered"] = "SpotterVizQueryTriggered";
    /**
     * Emitted when the SpotterViz agent finishes responding.
     * @version SDK: 1.50.0 | ThoughtSpot Cloud: 26.7.0.cl
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.SpotterVizResponseComplete, (payload) => {
     *     console.log('SpotterViz response complete', payload);
     *     // payload: { sessionId: string, messageId: string }
     * })
     * ```
     */
    EmbedEvent["SpotterVizResponseComplete"] = "SpotterVizResponseComplete";
    /**
     * Emitted when a checkpoint is created in the SpotterViz panel.
     * @version SDK: 1.50.0 | ThoughtSpot Cloud: 26.7.0.cl
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.SpotterVizCheckpointCreated, (payload) => {
     *     console.log('SpotterViz checkpoint created', payload);
     *     // payload: { checkpointId: string, source: string, label: string }
     * })
     * ```
     */
    EmbedEvent["SpotterVizCheckpointCreated"] = "SpotterVizCheckpointCreated";
    /**
     * Emitted when a checkpoint is restored in the SpotterViz panel.
     * @version SDK: 1.50.0 | ThoughtSpot Cloud: 26.7.0.cl
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.SpotterVizCheckpointRestored, (payload) => {
     *     console.log('SpotterViz checkpoint restored', payload);
     *     // payload: { checkpointId: string, newGenNumber: number }
     * })
     * ```
     */
    EmbedEvent["SpotterVizCheckpointRestored"] = "SpotterVizCheckpointRestored";
    /**
     * Emitted when an error occurs in the SpotterViz panel.
     * @version SDK: 1.50.0 | ThoughtSpot Cloud: 26.7.0.cl
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.SpotterVizError, (payload) => {
     *     console.log('SpotterViz error', payload);
     * })
     * ```
     */
    EmbedEvent["SpotterVizError"] = "SpotterVizError";
    /**
     * Emitted when the SpotterViz panel is closed.
     * @version SDK: 1.50.0 | ThoughtSpot Cloud: 26.7.0.cl
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.SpotterVizClosed, (payload) => {
     *     console.log('SpotterViz panel closed', payload);
     * })
     * ```
     */
    EmbedEvent["SpotterVizClosed"] = "SpotterVizClosed";
    /**
     * Emitted when a user clicks the **Refresh** button in the
     * Liveboard header. Requires `enableLiveboardDataCache`
     * to be enabled.
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.RefreshLiveboardBrowserCache, (payload) => {
     *     console.log('Liveboard browser cache refreshed', payload);
     *     // payload: { liveboardId: string }
     * })
     * ```
     * @version SDK: 1.49.0 | ThoughtSpot Cloud: 26.6.0.cl
     */
    EmbedEvent["RefreshLiveboardBrowserCache"] = "refreshLiveboardBrowserCache";
    /**
     * Emitted when the user clicks inside a tile of the App open in
     * `DataAppEmbed`. The tile's own click behavior, such as a cross-filter
     * or a drill, runs as usual.
     *
     * Only tiles that the App wraps in a tile component send tile events;
     * Apps built before tile support send none.
     *
     * Payload: {@link DataAppTilePayload}.
     *
     * Supported embed types: `DataAppEmbed`
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 26.12.0.cl
     * @example
     * ```js
     * dataAppEmbed.on(EmbedEvent.TileClick, (payload) => {
     *     console.log('Tile clicked', payload.data.tileId);
     * });
     * ```
     */
    EmbedEvent["TileClick"] = "TileClick";
    /**
     * Emitted when a tile of the App open in `DataAppEmbed` has its data and
     * paints it. Sent once per tile per load, and again when a refresh, a
     * filter change or an input change runs the tile again.
     *
     * Payload: {@link DataAppTilePayload}.
     *
     * Supported embed types: `DataAppEmbed`
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 26.12.0.cl
     * @example
     * ```js
     * dataAppEmbed.on(EmbedEvent.TileLoad, (payload) => {
     *     console.log('Tile loaded', payload.data.tileId);
     * });
     * ```
     */
    EmbedEvent["TileLoad"] = "TileLoad";
    /**
     * Emitted when the data of a tile in the App open in `DataAppEmbed`
     * fails to load. Sent once per tile: a failed step that feeds three tiles
     * sends three events. `thoughtspotSources` and `connectors` name what the
     * failing step reads, and are empty when nothing is named.
     *
     * Payload: {@link DataAppTileErrorPayload}.
     *
     * Supported embed types: `DataAppEmbed`
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 26.12.0.cl
     * @example
     * ```js
     * dataAppEmbed.on(EmbedEvent.TileError, (payload) => {
     *     const { tileId, errorCode, connectors } = payload.data;
     *     console.warn('Tile failed', tileId, errorCode, connectors);
     * });
     * ```
     */
    EmbedEvent["TileError"] = "TileError";
})(EmbedEvent = exports.EmbedEvent || (exports.EmbedEvent = {}));
/**
 * Event types that can be triggered by the host application
 * to the embedded ThoughtSpot app.
 *
 * To trigger an event use the corresponding
 * {@link LiveboardEmbed.trigger} or {@link AppEmbed.trigger} or {@link
 * SearchEmbed.trigger} method.
 * @example
 * ```js
 * import { HostEvent } from '@thoughtspot/visual-embed-sdk';
 * // Or
 * // const { HostEvent } = window.tsembed;
 *
 * // create the liveboard embed.
 *
 * liveboardEmbed.trigger(HostEvent.UpdateRuntimeFilters, [
 *   { columnName: 'state', operator: RuntimeFilterOp.EQ, values: ["california"]}
 * ]);
 * ```
 * @example
 * If using React components to embed, use the format shown in this example:
 *
 * ```js
 *  const selectVizs = () => {
 *      embedRef.current.trigger(HostEvent.SetVisibleVizs, [
 *         "715e4613-c891-4884-be44-aa8d13701c06",
 *         "3f84d633-e325-44b2-be25-c6650e5a49cf"
 *      ]);
 *    };
 * ```
 *
 *
 * You can also attach an Embed event to a Host event to trigger
 * a specific action as shown in this example:
 * @example
 * ```js
 *  const EmbeddedComponent = () => {
 *       const embedRef = useRef(null); // import { useRef } from react
 *       const onLiveboardRendered = () => {
 *          embedRef.current.trigger(HostEvent.SetVisibleVizs, ['viz1', 'viz2']);
 *      };
 *
 *      return (
 *          <LiveboardEmbed
 *              ref={embedRef}
 *              liveboardId="<liveboard-guid>"
 *              onLiveboardRendered={onLiveboardRendered}
 *          />
 *      );
 *  }
 * ```
 *
 * **Context Parameter (SDK: 1.45.2+)**
 *
 * Starting from SDK version 1.45.2 | ThoughtSpot: 26.3.0.cl, you can optionally pass a
 * `ContextType` as the third parameter to the `trigger` method to specify the context
 * from which the event is triggered. This helps ThoughtSpot understand the current page
 * context (Search, Answer, Liveboard, or Spotter) for better event handling.
 *
 * @example
 * ```js
 * import { HostEvent, ContextType } from '@thoughtspot/visual-embed-sdk';
 *
 * // Trigger Pin event with Search context
 * appEmbed.trigger(HostEvent.Pin, {
 *     vizId: "123",
 *     liveboardId: "456"
 * }, ContextType.Search);
 * ```
 *
 * @group Events
 */
var HostEvent;
(function (HostEvent) {
    /**
     * Triggers a search operation with the search tokens specified in
     * the search query string.
     * Supported in `AppEmbed` and `SearchEmbed` deployments.
     * Includes the following properties:
     * Payload: {@link SearchRequest}.
     * @param - Includes the following keys:
     * - `searchQuery`: Query string with search tokens.
     * - `dataSources`: Data source GUID to search on.
     *   Although an array, only a single source is supported.
     * - `execute`: Executes search and updates the existing query.
     * @example
     * ```js
     * searchEmbed.trigger(HostEvent.Search, {
         searchQuery: "[sales] by [item type]",
         dataSources: ["cd252e5c-b552-49a8-821d-3eadaa049cca"],
         execute: true
       });
     * ```
     * @example
     * ```js
     * // Trigger search from search context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.Search, {
     *     searchQuery: "[revenue] by [region]",
     *     dataSources: ["cd252e5c-b552-49a8-821d-3eadaa049cca"],
     *     execute: true
     * }, ContextType.Search);
     * ```
     */
    HostEvent["Search"] = "search";
    /**
     * Drill down on certain points of the specified column.
     * Payload: {@link DrillDownRequest}; in Liveboard context vizId is required
     * ({@link RequiredVizRequest}). trigger() accepts the union now; per-context
     * enforced next release.
     * Includes the following properties:
     * @param - Includes the following keys:
     * - `points`: An object containing `selectedPoints` and/or `clickedPoint`
     *   to drill to. For example, `{ selectedPoints: [] }`.
     * - `columnGuid`: Optional. GUID of the column to drill by. If not provided,
     *   it will auto drill by the configured column.
     * - `autoDrillDown`: Optional. If `true`, the drill down will be done automatically
     *   on the most popular column.
     * - `vizId` (TS >= 9.8.0): Optional. The GUID of the visualization to drill in case
     *   of a Liveboard. In Spotter embed, `vizId` refers to the Answer ID and is
     *   **required**.
     * @example
     * ```js
     * searchEmbed.on(EmbedEvent.VizPointDoubleClick, (payload) => {
     *       console.log(payload);
     *       const clickedPoint = payload.data.clickedPoint;
     *       const selectedPoint = payload.data.selectedPoints;
     *       console.log('>>> called', clickedPoint);
     *       searchEmbed.trigger(HostEvent.DrillDown, {
     *             points: {
     *                  clickedPoint,
     *                  selectedPoints: selectedPoint
     *             },
     *             autoDrillDown: true,
     *       });
     * })
     * ```
     * @example
     * ```js
     *  // Works with TS 9.8.0 and above
     *
     *  liveboardEmbed.on(EmbedEvent.VizPointDoubleClick, (payload) => {
     *    console.log(payload);
     *    const clickedPoint = payload.data.clickedPoint;
     *    const selectedPoint = payload.data.selectedPoints;
     *    console.log('>>> called', clickedPoint);
     *    liveboardEmbed.trigger(HostEvent.DrillDown, {
     *      points: {
     *        clickedPoint,
     *        selectedPoints: selectedPoint
     *      },
     *      columnGuid: "<guid of the column to drill>",
     *      vizId: payload.data.vizId
     *    });
     *  })
     * ```
     * @example
     * ```js
     * // Drill down from answer context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.DrillDown, {
     *     points: { clickedPoint, selectedPoints },
     *     autoDrillDown: true
     * }, ContextType.Answer);
     * ```
     * @example
     * ```js
     * // Drill down from search context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * searchEmbed.trigger(HostEvent.DrillDown, {
     *     points: { clickedPoint, selectedPoints },
     *     columnGuid: "column-guid"
     * }, ContextType.Search);
     * ```
     * @version SDK: 1.5.0 | ThoughtSpot: ts7.oct.cl, 7.2.1
     */
    HostEvent["DrillDown"] = "triggerDrillDown";
    /**
     * Apply filters
     * @hidden
     */
    HostEvent["Filter"] = "filter";
    /**
     * Reload the Answer or visualization
     * @hidden
     */
    HostEvent["Reload"] = "reload";
    /**
     * Get iframe URL for the current embed view.
     * Payload: none.
     * Response: {@link GetIframeUrlResponse}.
     * @example
     * ```js
     * const url = embed.trigger(HostEvent.GetIframeUrl);
     * console.log("iFrameURL",url);
     * ```
     * @example
     * ```js
     * // Get iframe URL from specific context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * const url = await appEmbed.trigger(HostEvent.GetIframeUrl, {}, ContextType.Answer);
     * console.log("iFrameURL", url);
     * ```
     * @returns iframeUrl - The URL currently loaded in the embedded iframe.
     * @version SDK: 1.35.0 | ThoughtSpot: 10.4.0.cl
     */
    HostEvent["GetIframeUrl"] = "GetIframeUrl";
    /**
     * Display specific visualizations on a Liveboard.
     * Payload: `string[]`.
     * @param - An array of GUIDs of the visualization to show. The visualization IDs not passed
     *  in this parameter will be hidden.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.SetVisibleVizs, [
     *  '730496d6-6903-4601-937e-2c691821af3c',
     *  'd547ec54-2a37-4516-a222-2b06719af726'])
     * ```
     * @example
     * ```js
     * // Set visible vizs from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.SetVisibleVizs, [
     *     '730496d6-6903-4601-937e-2c691821af3c',
     *     'd547ec54-2a37-4516-a222-2b06719af726'
     * ], ContextType.Liveboard);
     * ```
     * @version SDK: 1.6.0 | ThoughtSpot: ts8.nov.cl, 8.4.1.sw
     */
    HostEvent["SetVisibleVizs"] = "SetPinboardVisibleVizs";
    /**
     * Set a Liveboard tab as an active tab.
     * Payload: {@link SetActiveTabRequest}.
     * @param - tabId - string of id of Tab to show
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.SetActiveTab,{
     *  tabId:'730496d6-6903-4601-937e-2c691821af3c'
     * })
     * ```
     * @example
     * ```js
     * // Set active tab from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.SetActiveTab, {
     *     tabId: '730496d6-6903-4601-937e-2c691821af3c'
     * }, ContextType.Liveboard);
     * ```
     * @version SDK: 1.24.0 | ThoughtSpot: 9.5.0.cl, 9.5.1-sw
     */
    HostEvent["SetActiveTab"] = "SetActiveTab";
    /**
     * Updates the runtime filters applied on a Liveboard. The filter
     * attributes passed with this event are appended to the existing runtime
     * filters applied on a Liveboard.
     *
     * **Note**: `HostEvent.UpdateRuntimeFilters` is supported in `LiveboardEmbed`,
     * `AppEmbed` and `DataAppEmbed` only. In full application embedding, this event
     * updates the runtime filters applied on the Liveboard and saved Answer objects.
     *
     * **In `DataAppEmbed`** (SDK: %NEXT_SDK_VERSION% | ThoughtSpot Cloud: 26.12.0.cl),
     * it updates the runtime filters of every ThoughtSpot data step of the
     * open App, and the App's tiles load again; the values the viewer picked
     * in the App are kept. Filters merge by column: nothing can be removed
     * from an open App.
     * - `trigger()` resolves with `{ success: true }` once ThoughtSpot sends
     *   the filters on to the App.
     * - Otherwise it resolves with `{ success: false, errorType, code, message }`,
     *   with the `code` `UPDATE_RUNTIME_FILTERS_VALIDATION`, and does not
     *   reject (for example, when the list is empty, no filter has a column name,
     *   or no App session is open yet). Send it after {@link EmbedEvent.DataAppReady}.
     * - When the App takes them, {@link EmbedEvent.DataAppRuntimeFiltersChanged}
     *   carries every filter now in force.
     * - When the App refuses them, {@link EmbedEvent.Error} is emitted with the
     *   `errorType` `API`.
     *
     * Payload: {@link RuntimeFilter}[].
     * @param - Array of {@link RuntimeFilter} objects. Each item includes:
     * - `columnName`: Name of the column to filter on.
     * - `operator`: {@link RuntimeFilterOp} to apply. For more information, see
     *   link:https://developers.thoughtspot.com/docs/runtime-filters#rtOperator[Developer Documentation].
     * - `values`: List of operands. Some operators such as EQ and LE allow a single
     *   value, whereas BW and IN accept multiple values.
     *
     * **Note**: Updating runtime filters resets the ThoughtSpot
     * object to its original state and applies new filter conditions.
     * Any user changes (like drilling into a visualization)
     * will be cleared, restoring the original visualization
     * with the updated filters.
     *

     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.UpdateRuntimeFilters, [
     *   {columnName: "state",operator: RuntimeFilterOp.EQ,values: ["michigan"]},
     *   {columnName: "item type",operator: RuntimeFilterOp.EQ,values: ["Jackets"]}
     * ])
     * ```
     * @example
     * ```js
     * // Update runtime filters from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.UpdateRuntimeFilters, [
     *     {columnName: "region", operator: RuntimeFilterOp.EQ, values: ["west"]},
     *     {columnName: "product", operator: RuntimeFilterOp.IN, values: ["shoes", "boots"]}
     * ], ContextType.Liveboard);
     * ```
     * @version SDK: 1.9.0 | ThoughtSpot: 8.1.0.cl, 8.4.1.sw
     * @important
     */
    HostEvent["UpdateRuntimeFilters"] = "UpdateRuntimeFilters";
    /**
     * Navigate to a specific page in the embedded ThoughtSpot application.
     * This is the same as calling `appEmbed.navigateToPage(path, true)`.
     *
     * Accepts either a plain value or an object with `path`
     * and an optional `replace` flag.
     *
     * Payload: `string` | `number` | {@link NavigateRequest}.
     * @param data - A string path, a numeric history delta, or an object
     *   `{ path: string | number, replace?: boolean }`.
     *   - `path` — the route to navigate to, or a history delta such as `1`
     *     or `-1` (calls `window.history.go()`).
     *   - `replace` — when `true`, replaces the current history entry instead
     *     of pushing a new one (uses `window.location.replace`).
     *
     * @example
     * ```js
     * // Preferred: use navigateToPage directly
     * appEmbed.navigateToPage(-1);
     *
     * // Numeric delta — go back one step
     * appEmbed.trigger(HostEvent.Navigate, -1);
     *
     * // String path — push a new history entry
     * appEmbed.trigger(HostEvent.Navigate, 'home');
     *
     * // Object format — replace current history entry
     * appEmbed.trigger(HostEvent.Navigate, { path: 'home', replace: true }); // SDK: 1.51.0 | ThoughtSpot Cloud: 26.8.0.cl
     * ```
     * @version SDK: 1.12.0 | ThoughtSpot: 8.4.0.cl, 8.4.1.sw
     */
    HostEvent["Navigate"] = "Navigate";
    /**
     * Open the filter panel for a particular column.
     * Works with Search and Liveboard embed.
     * Payload: {@link OpenFilterRequest} (the cross-context superset). The
     * accepted fields vary by context: {@link OpenFilterLiveboardRequest},
     * {@link OpenFilterSpotterRequest}, {@link OpenFilterSearchRequest}.
     * @param - { columnId: string,
     *  name: string,
     *  type: ATTRIBUTE/MEASURE,
     *  dataType: INT64/CHAR/DATE }
     *
     * `applicability` - Optional. Scopes the filter to a specific target,
     * for example, a single Liveboard tab, so the panel for the correct
     * scoped filter is opened. Available from SDK: 1.53.0 |
     * ThoughtSpot: 26.10.0.cl. Includes the following attributes:
     *
     *  - `level`: The scope of the filter: `LIVEBOARD`, `TAB`, or `GROUP`.
     *  - `targetId`: The GUID of the target, for example, the tab GUID.
     *    Required when `level` is `TAB` or `GROUP`. Do not pass it when
     *    `level` is `LIVEBOARD`, since the filter applies to the whole
     *    Liveboard. Omitting `applicability` targets the `LIVEBOARD` level.
     * @example
     * ```js
     * searchEmbed.trigger(HostEvent.OpenFilter,
     *  {column: { columnId: '<column-GUID>', name: 'column name', type: 'ATTRIBUTE', dataType: 'INT64'}})
     * ```
     * @example
     * ```js
     * LiveboardEmbed.trigger(HostEvent.OpenFilter,
     *   { column: {columnId: '<column-GUID>'}})
     * ```
     * @example
     * ```js
     * // Open a filter scoped to a specific Liveboard tab
     * liveboardEmbed.trigger(HostEvent.OpenFilter, {
     *     column: { columnId: '<column-GUID>' },
     *     applicability: { level: 'TAB', targetId: '<tab-GUID>' }
     * });
     * ```
     * @example
     * ```js
     * // Open filter from search context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * searchEmbed.trigger(HostEvent.OpenFilter, {
     *     column: { columnId: '<column-GUID>', name: 'region', type: 'ATTRIBUTE', dataType: 'CHAR'}
     * }, ContextType.Search);
     * ```
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl
     */
    HostEvent["OpenFilter"] = "openFilter";
    /**
     * Open the add-filter modal of a Liveboard, the same dialog that the
     * *Add filter* button in the Liveboard edit header opens, so the host
     * app can start the add-filter flow from its own UI.
     *
     * The Liveboard must be in edit mode; the event is ignored otherwise.
     * Hiding the *Add filter* button with `hiddenActions:
     * [Action.AddFilter]` does not block this event, but disabling it with
     * `disabledActions` does.
     *
     * Unlike {@link HostEvent.OpenFilter}, which opens the panel of an
     * existing filter, this event starts the creation of a new filter.
     * @version SDK: 1.51.1 | ThoughtSpot Cloud: 26.8.0.cl
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.OpenAddFilterModal);
     * ```
     */
    HostEvent["OpenAddFilterModal"] = "openAddFilterModal";
    /**
     * Open the add-parameter panel of a Liveboard, the same panel that the
     * *Add parameter* button in the Liveboard edit header opens.
     * Mirrors {@link HostEvent.OpenAddFilterModal} for parameters.
     *
     * The Liveboard must be in edit mode; the event is ignored otherwise.
     * Hiding the *Add parameter* button with `hiddenActions:
     * [Action.AddParameter]` does not block this event, but disabling it
     * with `disabledActions` does.
     * @version SDK: 1.51.1 | ThoughtSpot Cloud: 26.8.0.cl
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.OpenAddParameterModal);
     * ```
     */
    HostEvent["OpenAddParameterModal"] = "openAddParameterModal";
    /**
     * Add a tab to the Liveboard, the same action as the *Tab* option in the
     * *Add* dropdown in the Liveboard edit header.
     *
     * The Liveboard must be in edit mode; the event is ignored otherwise.
     *
     * @version SDK: 1.56.0 | ThoughtSpot Cloud: 27.1.0.cl
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.OpenAddTabModal);
     * ```
     */
    HostEvent["OpenAddTabModal"] = "openAddTabModal";
    /**
     * Open the parameter panel for a particular parameter on a Liveboard.
     * Mirrors {@link HostEvent.OpenFilter} for parameters.
     * Payload: {@link OpenParameterRequest}.
     * @param - Includes the following keys:
     * - `parameter`: An object identifying the parameter to open, for
     *   example, `{ parameterId: '<parameter-GUID>' }`.
     * - `applicability`: Optional. Scopes the parameter to a specific target,
     *   for example, a single Liveboard tab, so the panel for the correct
     *   scoped parameter is opened. Includes the following attributes:
     *
     *    - `level`: The scope of the parameter: `LIVEBOARD`, `TAB`, or `GROUP`.
     *    - `targetId`: The GUID of the target, for example, the tab GUID.
     *      Required when `level` is `TAB` or `GROUP`. Do not pass it when
     *      `level` is `LIVEBOARD`, since the parameter applies to the whole
     *      Liveboard. Omitting `applicability` targets the `LIVEBOARD` level.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.OpenParameter, {
     *     parameter: { parameterId: '<parameter-GUID>' }
     * });
     * ```
     * @example
     * ```js
     * // Open a parameter scoped to a specific group
     * liveboardEmbed.trigger(HostEvent.OpenParameter, {
     *     parameter: { parameterId: '<parameter-GUID>' },
     *     applicability: { level: 'GROUP', targetId: '<group-GUID>' }
     * });
     * ```
     * @version SDK: 1.53.0 | ThoughtSpot: 26.10.0.cl
     */
    HostEvent["OpenParameter"] = "openParameter";
    /**
     * Add columns to the current search query.
     * Payload: `{ columnIds: string[] }`.
     * @param - { columnIds: string[] }
     * @example
     * ```js
     * searchEmbed.trigger(HostEvent.AddColumns, { columnIds: ['<column-GUID>','<column-GUID>'] })
     * ```
     * @example
     * ```js
     * // Add columns from search context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * searchEmbed.trigger(HostEvent.AddColumns, {
     *     columnIds: ['col-guid-1', 'col-guid-2']
     * }, ContextType.Search);
     * ```
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl
     */
    HostEvent["AddColumns"] = "addColumns";
    /**
     * Remove a column from the current search query.
     * Payload: `{ columnId: string }`.
     * @param - { columnId: string }
     * @example
     * ```js
     * searchEmbed.trigger(HostEvent.RemoveColumn, { columnId: '<column-Guid>' })
     * ```
     * @example
     * ```js
     * // Remove column from search context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * searchEmbed.trigger(HostEvent.RemoveColumn, {
     *     columnId: 'column-guid'
     * }, ContextType.Search);
     * ```
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl
     */
    HostEvent["RemoveColumn"] = "removeColumn";
    /**
     * Get the transient state of a Liveboard as encoded content.
     * This includes unsaved and ad hoc changes such as
     * Liveboard filters, runtime filters applied on visualizations on a
     * Liveboard, and Liveboard layout, changes to visualizations such as
     * sorting, toggling of legends, and data drill down.
     * For more information, see
     * link:https://developers.thoughtspot.com/docs/fetch-data-and-report-apis#transient-lb-content[Liveboard data with unsaved changes].
     * Payload: none.
     * Response: {@link GetExportRequestForCurrentPinboardResponse}.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.getExportRequestForCurrentPinboard).then(
     * data=>console.log(data))
     * ```
     * @returns data - Object with a `v2Content` string: the export request
     * payload for the current Liveboard.
     * @returns type - The passthrough event name,
     * `getExportRequestForCurrentPinboard`.
     * @version SDK: 1.13.0 | ThoughtSpot: 8.5.0.cl, 8.8.1.sw
     */
    HostEvent["getExportRequestForCurrentPinboard"] = "getExportRequestForCurrentPinboard";
    /**
     * Add an Answer or visualization to a Liveboard.
     * If no parameters are defined, the **Pin** action is triggered
     * for the Answer that the user is currently on
     * and a modal opens for Liveboard selection.
     * To add it programmatically without requiring additional user input
     * via the *Pin to Liveboard* modal, define the following parameters:
     *
     * Payload: {@link PinAnswerToLiveboardRequest}.
     * Response: {@link PinAnswerToLiveboardResponse}.
     * @param - Includes the following keys:
     * - `vizId`: GUID of the saved Answer or Spotter visualization ID to pin to a
     * Liveboard.
     *   Optional when pinning a new chart or table generated from a Search query.
     *   **Required** in Spotter Embed.
     * - `liveboardId`: GUID of the Liveboard to pin an Answer. If there is no Liveboard,
     *   specify the `newLiveboardName` parameter to create a new Liveboard.
     * - `tabId`: GUID of the Liveboard tab. Adds the Answer to the Liveboard tab
     *   specified in the code.
     * - `newVizName`: Name string for the Answer or visualization. If defined,
     *   this parameter adds a new visualization object or creates a copy of the
     *   Answer or visualization specified in `vizId`.
     *   Required.
     * - `newLiveboardName`: Name string for the Liveboard.
     *   Creates a new Liveboard object with the specified name.
     * - `newTabName`: Name of the tab. Adds a new tab Liveboard specified
     *   in the code.
     *
     * @example
     * ```js
     * const pinResponse = await appEmbed.trigger(HostEvent.Pin, {
     *     vizId: "123",
     *     newVizName: "Sales by region",
     *     liveboardId: "123",
     *     tabId: "123"
     *  });
     * ```
     * @example
     * ```js
     * const pinResponse = await appEmbed.trigger(HostEvent.Pin, {
     *     newVizName: "Total sales of Jackets",
     *     liveboardId: "123"
     *  });
     * ```
     *
     * @example
     * ```js
     * const pinResponse = await searchEmbed.trigger(HostEvent.Pin, {
     *     newVizName: "Sales by state",
     *     newLiveboardName: "Sales",
     *     newTabName: "Products"
     *  });
     * ```
     * @example
     * ```js
     * appEmbed.trigger(HostEvent.Pin)
     * ```
     * @example
     * ```js

    * // You can use the Data event dispatched on each answer creation to get the vizId and use in Pin host event.
    * let latestSpotterVizId = '';
    * spotterEmbed.on(EmbedEvent.Data, (payload) => {
    *   latestSpotterVizId = payload.data.id;
    * });
    *
    * spotterEmbed.trigger(HostEvent.Pin, { vizId: latestSpotterVizId });
    * ```
     * @example
     * ```js
     * // Using context parameter to specify the context type (SDK: 1.45.2+)
     * // Pin from a search answer context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.Pin, {
     *     vizId: "123",
     *     newVizName: "Sales by region",
     *     liveboardId: "456"
     *  }, ContextType.Search);
     * ```
     * @example
     * ```js
     * // Pin from an answer context (explore modal/page) (SDK: 1.45.2+)
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.Pin, {
     *     vizId: "789",
     *     newVizName: "Revenue trends",
     *     liveboardId: "456"
     *  }, ContextType.Answer);
     * ```
     * @example
     * ```js
     * // Pin from a spotter context (SDK: 1.45.2+)
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.Pin, {
     *     vizId: latestSpotterVizId,
     *     newVizName: "AI-generated insights",
     *     liveboardId: "456"
     *  }, ContextType.Spotter);
     * ```
     *
     * @returns liveboardId - GUID of the Liveboard the Answer was pinned to.
     * @returns tabId - GUID of the tab within that Liveboard.
     * @returns vizId - GUID of the newly created visualization.
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     */
    HostEvent["Pin"] = "pin";
    /**
     * Show the details of an embedded Liveboard, the same as the
     * **Show Liveboard details** action.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.LiveboardInfo)
     *```
     * @example
     * ```js
     * // Show liveboard info from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.LiveboardInfo, {}, ContextType.Liveboard);
     * ```
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     */
    HostEvent["LiveboardInfo"] = "pinboardInfo";
    /**
     * Trigger the **Schedule** action on an embedded Liveboard.
     * Payload: {@link VizScopedRequest}.
     * @example
     * ```js
     *  liveboardEmbed.trigger(HostEvent.Schedule)
     * ```
     * @example
     * ```js
     * // Schedule from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.Schedule, {}, ContextType.Liveboard);
     * ```
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     */
    HostEvent["Schedule"] = "subscription";
    /**
     * Manage the schedules of an embedded Liveboard, the same as the
     * **Manage schedule** action.
     * Payload: {@link VizScopedRequest}.
     * @example
     * ```js
     *  liveboardEmbed.trigger(HostEvent.SchedulesList)
     * ```
     * @example
     * ```js
     * // Manage schedules from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.SchedulesList, {}, ContextType.Liveboard);
     * ```
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     */
    HostEvent["SchedulesList"] = "schedule-list";
    /**
     * Export the TML of an embedded Liveboard or Answer, the same as the
     * **Export TML** action.
     * Payload: {@link VizScopedRequest}.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.ExportTML)
     * ```
     * @example
     * ```js
     * // Export TML from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.ExportTML, {}, ContextType.Liveboard);
     * ```
     * @example
     * ```js
     * // Export TML from search-answer context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.ExportTML, {}, ContextType.Search);
     * ```
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     */
    HostEvent["ExportTML"] = "exportTSL";
    /**
     * Edit the TML of an embedded Liveboard or saved Answers in the full
     * application embedding, the same as the **Edit TML** action.
     * Payload: {@link VizScopedRequest}.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.EditTML)
     * ```
     * @example
     * ```js
     * // Edit TML from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.EditTML, {}, ContextType.Liveboard);
     * ```
     * @example
     * ```js
     * // Edit TML from search-answer context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.EditTML, {}, ContextType.Search);
     * ```
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     */
    HostEvent["EditTML"] = "editTSL";
    /**
     * Update the TML of an embedded Liveboard, the same as the
     * **Update TML** action.
     * Payload: {@link VizScopedRequest}.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.UpdateTML)
     * ```
     * @example
     * ```js
     * // Update TML from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.UpdateTML, {}, ContextType.Liveboard);
     * ```
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     */
    HostEvent["UpdateTML"] = "updateTSL";
    /**
     * Trigger the **Download PDF** action on an embedded Liveboard,
     * visualization or Answer.
     *
     * Payload: {@link VizScopedRequest} plus optional `liveboardId`.
     * @param - `vizId` refers to the Answer ID in Spotter embed and is required in Spotter embed.
     *
     * **NOTE**: The **Download** > **PDF** action is available on
     * visualizations and Answers if the data is in tabular format.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.DownloadAsPdf)
     * ```
     * @example
     * ```js

    * // You can use the Data event dispatched on each answer creation to get the vizId and use in DownloadAsPdf host event.
    * let latestSpotterVizId = '';
    * spotterEmbed.on(EmbedEvent.Data, (payload) => {
    *   latestSpotterVizId = payload.data.id;
    * });
    *
    * spotterEmbed.trigger(HostEvent.DownloadAsPdf, { vizId: latestSpotterVizId });
    * ```
     * @example
     * ```js
     * // Download as PDF from search-answer context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.DownloadAsPdf, {}, ContextType.Search);
     * ```
     * @example
     * ```js
     * // Download as PDF from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.DownloadAsPdf, {}, ContextType.Liveboard);
     * ```
     *
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     */
    HostEvent["DownloadAsPdf"] = "downloadAsPdf";
    /**
     * Trigger the **Download Liveboard as Continuous PDF** action on an
     * embedded Liveboard.
     *
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.DownloadLiveboardAsContinuousPDF)
     * ```
     *
     * @version SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     */
    HostEvent["DownloadLiveboardAsContinuousPDF"] = "downloadLiveboardAsContinuousPDF";
    /**
     * Trigger the **AI Highlights** action on an embedded Liveboard
     *
     * Payload: none.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.AIHighlights)
     * ```
     * @version SDK: 1.44.0 | ThoughtSpot: 10.15.0.cl
     */
    HostEvent["AIHighlights"] = "AIHighlights";
    /**
     * Make a copy of a Liveboard, visualization, or Answer page, the same
     * as the **Make a copy** action.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.MakeACopy)
     * ```
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.MakeACopy, {
     * vizId: '730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * @example
     * ```js
     * vizEmbed.trigger(HostEvent.MakeACopy)
     * ```
     * @example
     * ```js
     * searchEmbed.trigger(HostEvent.MakeACopy)
     * ```
     * @example
     * ```js
     * // You can use the Data event dispatched on each answer creation to get the vizId and use in MakeACopy host event.
     * let latestSpotterVizId = '';
     * spotterEmbed.on(EmbedEvent.Data, (payload) => {
     *   latestSpotterVizId = payload.data.id;
     * });
     *
     * spotterEmbed.trigger(HostEvent.MakeACopy, { vizId: latestSpotterVizId });
     * ```
     * @example
     * ```js
     * // Make a copy from answer context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.MakeACopy, {}, ContextType.Answer);
     * ```
     * @example
     * ```js
     * // Make a copy from search context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.MakeACopy, {}, ContextType.Search);
     * ```
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     */
    HostEvent["MakeACopy"] = "makeACopy";
    /**
     * Trigger the **Delete** action for a Liveboard.
     * Payload varies by context: {@link RequiredVizRequest} (Liveboard, vizId
     * required), {@link VizScopedRequest} (Search). trigger() accepts the union
     * now; per-context enforced next release.
     * @example
     * ```js
     * appEmbed.trigger(HostEvent.Remove)
     * ```
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.Remove)
     * ```
     * @version SDK: 1.37.0 | ThoughtSpot: 10.8.0.cl, 10.10.0.sw
     */
    HostEvent["Remove"] = "delete";
    /**
     * Trigger the **Explore** action on a visualization.
     * Payload: {@link RequiredVizRequest}.
     * @param - an object with `vizId` as a key
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.Explore, {vizId: '730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * @example
     * ```js
     * // Explore from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.Explore, {
     *     vizId: '730496d6-6903-4601-937e-2c691821af3c'
     * }, ContextType.Liveboard);
     * ```
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     */
    HostEvent["Explore"] = "explore";
    /**
     * Create an alert on a KPI chart in a Liveboard or saved Answer, the
     * same as the **Create alert** action.
     * Payload: {@link VizScopedRequest}.
     * @param - an object with `vizId` as a key
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.CreateMonitor, {
     *  vizId: '730496d6-6903-4601-937e-2c691821af3c'
     * })
     * ```
     * @example
     * ```js
     * searchEmbed.trigger(HostEvent.CreateMonitor)
     * ```
     * @example
     * ```js
     * // Create monitor from answer context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.CreateMonitor, {}, ContextType.Answer);
     * ```
     * @example
     * ```js
     * // Create monitor from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.CreateMonitor, {
     *     vizId: '730496d6-6903-4601-937e-2c691821af3c'
     * }, ContextType.Liveboard);
     * ```
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     */
    HostEvent["CreateMonitor"] = "createMonitor";
    /**
     * Manage the alerts on a KPI chart in a visualization or saved Answer,
     * the same as the **Manage alerts** action.
     * Payload: {@link VizScopedRequest}.
     * @param - an object with `vizId` as a key
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.ManageMonitor, {
     *  vizId: '730496d6-6903-4601-937e-2c691821af3c'
     * })
     * ```
     * @example
     * ```js
     * searchEmbed.trigger(HostEvent.ManageMonitor)
     * ```
     * @example
     * ```js
     * vizEmbed.trigger(HostEvent.ManageMonitor)
     * ```
     * @example
     * ```js
     * // Manage monitor from answer context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.ManageMonitor, {}, ContextType.Answer);
     * ```
     * @example
     * ```js
     * // Manage monitor from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.ManageMonitor, {
     *     vizId: '730496d6-6903-4601-937e-2c691821af3c'
     * }, ContextType.Liveboard);
     * ```
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     */
    HostEvent["ManageMonitor"] = "manageMonitor";
    /**
     * Trigger the **Edit** action on a Liveboard or a visualization
     * on a Liveboard.
     *
     * This event is not supported in visualization embed and search embed.
     * Payload: {@link VizScopedRequest}.
     * @param - Object parameter. Includes the following keys:
     * - `vizId`: To trigger the action for a specific visualization in Liveboard embed,
     *   pass in `vizId` as a key. In Spotter embed, `vizId` refers to the Answer ID and
     *   is **required**.
     *
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.Edit)
     * ```
     * ```js
     * liveboardEmbed.trigger(HostEvent.Edit, {vizId:
     * '730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * @example
     * ```js
     * spotterEmbed.trigger(HostEvent.Edit);
     * ```
     * @example
     * ```js
     * // Using context parameter to edit liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.Edit, {}, ContextType.Liveboard);
     * ```
     * @example
     * ```js
     * // Edit from search context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.Edit, {}, ContextType.Search);
     * ```
     * * @example
     * ```js
     * // Edit from spotter context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.Edit, {
     *     vizId: '730496d6-6903-4601-937e-2c691821af3c'
     * }, ContextType.Spotter);
     * ```
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     */
    HostEvent["Edit"] = "edit";
    /**
     * Trigger the **Edit** action on a Liveboard only — does not affect a
     * visualization's edit surface.
     *
     * Behaves like {@link HostEvent.Edit} restricted to the Liveboard
     * surface. Use {@link HostEvent.EditVisualization} to target a
     * visualization instead, or `HostEvent.Edit` to control whichever
     * surface applies contextually (unchanged, existing behavior).
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.EditLiveboard)
     * ```
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 26.11.0.cl
     */
    HostEvent["EditLiveboard"] = "editLiveboard";
    /**
     * Trigger the **Edit** action on a specific visualization inside a
     * Liveboard only — does not affect the Liveboard-level edit surface.
     * @param - Object parameter. Includes the following keys:
     * - `vizId`: **Required.** The visualization to edit.
     *
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.EditVisualization, {vizId:
     * '730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 26.11.0.cl
     */
    HostEvent["EditVisualization"] = "editVisualization";
    /**
     * Exits Liveboard edit mode , equivalent to clicking the
     * *Cancel* button in the Liveboard edit header. The Liveboard returns to
     * view mode and the embedded app emits the {@link EmbedEvent.Cancel} event.
     * @version SDK: 1.55.0 | ThoughtSpot Cloud: 26.12.0.cl
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.ExitEditMode);
     * ```
     */
    HostEvent["ExitEditMode"] = "exitEditMode";
    /**
     * Trigger the **Copy link** action on a Liveboard or visualization
     * Payload: {@link VizScopedRequest}.
     * @param - object - to trigger the action for a
     * specific visualization in Liveboard embed, pass in `vizId` as a key
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.CopyLink)
     * ```
     * ```js
     * liveboardEmbed.trigger(HostEvent.CopyLink, {vizId: '730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * ```js
     * vizEmbed.trigger(HostEvent.CopyLink)
     * ```
     * @example
     * ```js
     * // Copy link from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.CopyLink, {}, ContextType.Liveboard);
     * ```
     * @example
     * ```js
     * // Copy link from liveboard visualization context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.CopyLink, {
     *     vizId: '730496d6-6903-4601-937e-2c691821af3c'
     * }, ContextType.Liveboard);
     * ```
     * @example
     * ```js
     * // Copy link from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.CopyLink, {}, ContextType.Liveboard);
     * ```
     * @example
     * ```js
     * // Copy link from liveboard visualization context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.CopyLink, {
     *     vizId: '730496d6-6903-4601-937e-2c691821af3c'
     * }, ContextType.Liveboard);
     * ```
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     */
    HostEvent["CopyLink"] = "embedDocument";
    /**
     * Trigger the **Present** action on a Liveboard or visualization
     * Payload: {@link VizScopedRequest}.
     * @param - object - to trigger the action for a specific visualization
     *  in Liveboard embed, pass in `vizId` as a key
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.Present)
     * ```
     * ```js
     * liveboardEmbed.trigger(HostEvent.Present, {vizId: '730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * ```js
     * vizEmbed.trigger(HostEvent.Present)
     * ```
     * @example
     * ```js
     * // Present from liveboard visualization context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.Present, {
     *     vizId: '730496d6-6903-4601-937e-2c691821af3c'
     * }, ContextType.Liveboard);
     * ```
     * @example
     * ```js
     * // Present from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.Present, {}, ContextType.Liveboard);
     * ```
     * @example
     * ```js
     * // Present from liveboard visualization context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.Present, {
     *     vizId: '730496d6-6903-4601-937e-2c691821af3c'
     * }, ContextType.Liveboard);
     * ```
     * @example
     * ```js
     * // Present from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.Present, {}, ContextType.Liveboard);
     * ```
     * @version SDK: 1.15.0 | ThoughtSpot: 8.7.0.cl, 8.8.1.sw
     */
    HostEvent["Present"] = "present";
    /**
     * Get TML for the current search.
     * Payload: {@link GetTMLRequest}.
     * Response: `Record<string, any>`.
     * @example
     * ```js
     * searchEmbed.trigger(HostEvent.GetTML).then((tml) => {
     *   console.log(
     *      tml.answer.search_query // TML representation of the search query
     *   );
     * })
     * ```
     * @example
     * ```js
     * // You can use the Data event dispatched on each answer creation to get the vizId and use in GetTML host event.
     * let latestSpotterVizId = '';
     * spotterEmbed.on(EmbedEvent.Data, (payload) => {
     *   latestSpotterVizId = payload.data.id;
     * });
     *
     * spotterEmbed.trigger(HostEvent.GetTML, {
     *   vizId: latestSpotterVizId
     * }).then((tml) => {
     *   console.log(
     *      tml.answer.search_query // TML representation of the search query
     *   );
     * })
     * ```
     * @example
     * ```js
     * // Get TML from search context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.GetTML, {}, ContextType.Search).then((tml) => {
     *   console.log(tml.answer.search_query);
     * });
     * ```
     * @example
     * ```js
     * // Get TML from search-answer context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.GetTML, {}, ContextType.Search).then((tml) => {
     *   console.log(tml.answer);
     * });
     * ```
     * @returns The TML representation of the current Answer, as an object.
     * @version SDK: 1.18.0 | ThoughtSpot: 8.10.0.cl, 9.0.1.sw
     * @important
     */
    HostEvent["GetTML"] = "getTML";
    /**
     * Show the underlying data of a chart or table, the same as the
     * **Show underlying data** action.
     *
     * Payload: {@link VizScopedRequest}.
     * @param - an object with vizId as a key
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.ShowUnderlyingData, {vizId:
     * '730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * ```js
     * vizEmbed.trigger(HostEvent.ShowUnderlyingData)
     * ```
     * ```js
     * searchEmbed.trigger(HostEvent.ShowUnderlyingData)
     * ```
     * @example
     * ```js
     * // Show underlying data from liveboard visualization context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.ShowUnderlyingData, {
     *     vizId: '730496d6-6903-4601-937e-2c691821af3c'
     * }, ContextType.Liveboard);
     * ```
     * @example
     * ```js
     * // Show underlying data from search context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.ShowUnderlyingData, {}, ContextType.Search);
     * ```
     * @version SDK: 1.19.0 | ThoughtSpot: 9.0.0.cl, 9.0.1.sw
     */
    HostEvent["ShowUnderlyingData"] = "showUnderlyingData";
    /**
     * Delete a visualization in an embedded Liveboard, or a chart or table
     * generated from Search, the same as the **Delete** action.
     * Payload: {@link VizScopedRequest}.
     * @param - Liveboard embed takes an object with `vizId` as a key.
     * Can be left empty if embedding Search or visualization.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.Delete, {vizId:
     * '730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * ```js
     * searchEmbed.trigger(HostEvent.Delete)
     * ```
     * @example
     * ```js
     * // Delete from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.Delete, {}, ContextType.Liveboard);
     * ```
     * @example
     * ```js
     * // Delete from search context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.Delete, {}, ContextType.Search);
     * ```
     * @version SDK: 1.19.0 | ThoughtSpot: 9.0.0.cl, 9.0.1.sw
     */
    HostEvent["Delete"] = "onDeleteAnswer";
    /**
     * Analyze a chart or table with SpotIQ, the same as the
     * **SpotIQ analyze** action.
     * Payload: {@link VizScopedRequest}.
     * @param - Liveboard embed takes `vizId` as a
     * key. Can be left undefined when embedding Search or
     * visualization.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.SpotIQAnalyze, {vizId:
     * '730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * ```js
     * vizEmbed.trigger(HostEvent.SpotIQAnalyze)
     * ```
     * ```js
     * searchEmbed.trigger(HostEvent.SpotIQAnalyze)
     * ```
     * @example
     * ```js
     * // SpotIQ analyze from search-answer context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.SpotIQAnalyze, { vizId: '730496d6-6903-4601-937e-2c691821af3c' }, ContextType.Search);
     * ```
     * @example
     * ```js
     * // SpotIQ analyze from search context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.SpotIQAnalyze, {
     *     vizId: '730496d6-6903-4601-937e-2c691821af3c'
     * }, ContextType.Liveboard);
     * ```
     * @version SDK: 1.19.0 | ThoughtSpot: 9.0.0.cl, 9.0.1.sw
     */
    HostEvent["SpotIQAnalyze"] = "spotIQAnalyze";
    /**
     * Trigger the **Download** action on charts in
     * the embedded view.
     * Use {@link HostEvent.DownloadAsPng} instead.
     *
     * @version SDK: 1.19.0 | ThoughtSpot: 9.0.0.cl, 9.0.1.sw
     *
     * @deprecated from SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl ,9.4.1.sw
     * @param - `vizId` refers to the Visualization ID in Spotter embed and is required in Spotter embed.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.Download, {vizId:
     * '730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * ```js
     * embed.trigger(HostEvent.Download)
     * ```
     * ```js
     * // You can use the Data event dispatched on each answer creation to get the vizId and use in Download host event.
     * let latestSpotterVizId = '';
     * spotterEmbed.on(EmbedEvent.Data, (payload) => {
     *   latestSpotterVizId = payload.data.id;
     * });
     *
     * spotterEmbed.trigger(HostEvent.Download, { vizId: latestSpotterVizId });
     * ```
     */
    HostEvent["Download"] = "downloadAsPng";
    /**
     * Download charts in the embedded view as PNG, the same as the
     * **Download** > **PNG** action.
     * Payload: {@link VizScopedRequest}.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.DownloadAsPng,
     * {vizId:'730496d6-6903-4601-937e-2c691821af3c'})
     *
     * vizEmbed.trigger(HostEvent.DownloadAsPng)
     *
     * searchEmbed.trigger(HostEvent.DownloadAsPng)
     *
     * // You can use the Data event dispatched on each answer creation to get the vizId and use in DownloadAsPng host event.
     * let latestSpotterVizId = '';
     * spotterEmbed.on(EmbedEvent.Data, (payload) => {
     *   latestSpotterVizId = payload.data.id;
     * });
     *
     * spotterEmbed.trigger(HostEvent.DownloadAsPng, { vizId: latestSpotterVizId });
     * ```
     * @example
     * ```js
     * // Download as PNG from search-answer context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.DownloadAsPng, {}, ContextType.Search);
     * ```
     *
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl, 9.4.1.sw
     */
    // eslint-disable-next-line @typescript-eslint/no-duplicate-enum-values
    HostEvent["DownloadAsPng"] = "downloadAsPng";
    /**
     * Download tables in the embedded view as CSV, the same as the
     * **Download** > **CSV** action.
     * Payload: {@link VizScopedRequest}.
     * @param - `vizId` refers to the Visualization ID in Spotter embed and is required in Spotter embed.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.DownloadAsCsv, {vizId:
     * '730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * ```js
     * vizEmbed.trigger(HostEvent.DownloadAsCsv)
     * ```
     * ```js
     * searchEmbed.trigger(HostEvent.DownloadAsCsv)
     * ```
     * ```js
     * // You can use the Data event dispatched on each answer creation to get the vizId and use in DownloadAsCsv host event.
     * let latestSpotterVizId = '';
     * spotterEmbed.on(EmbedEvent.Data, (payload) => {
     *   latestSpotterVizId = payload.data.id;
     * });
     *
     * spotterEmbed.trigger(HostEvent.DownloadAsCsv, { vizId: latestSpotterVizId });
     * ```
     * @example
     * ```js
     * // Download as CSV from search-answer context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.DownloadAsCsv, {}, ContextType.Search);
     * ```
     * @example
     * ```js
     * // Download as CSV from search context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * searchEmbed.trigger(HostEvent.DownloadAsCsv, {}, ContextType.Search);
     * ```
     * @version SDK: 1.19.0 | ThoughtSpot: 9.0.0.cl, 9.0.1.sw
     */
    HostEvent["DownloadAsCsv"] = "downloadAsCSV";
    /**
     * Download tables in the embedded view as XLSX, the same as the
     * **Download** > **XLSX** action.
     * Payload: {@link VizScopedRequest}.
     * @param - `vizId` refers to the Visualization ID in Spotter embed and is required in Spotter embed.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.DownloadAsXlsx, {vizId:
     * '730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * ```js
     * vizEmbed.trigger(HostEvent.DownloadAsXlsx)
     * ```
     * ```js
     * searchEmbed.trigger(HostEvent.DownloadAsXlsx)
     * ```
     * ```js
     * // You can use the Data event dispatched on each answer creation to get the vizId and use in DownloadAsXlsx host event.
     * let latestSpotterVizId = '';
     * spotterEmbed.on(EmbedEvent.Data, (payload) => {
     *   latestSpotterVizId = payload.data.id;
     * });
     *
     * spotterEmbed.trigger(HostEvent.DownloadAsXlsx, { vizId: latestSpotterVizId });
     * ```
     * @example
     * ```js
     * // Download as XLSX from answer context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.DownloadAsXlsx, {}, ContextType.Answer);
     * ```
     * @example
     * ```js
     * // Download as XLSX from search context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * searchEmbed.trigger(HostEvent.DownloadAsXlsx, {}, ContextType.Search);
     * ```
     * @version SDK: 1.19.0 | ThoughtSpot: 9.0.0.cl, 9.0.1.sw
     */
    HostEvent["DownloadAsXlsx"] = "downloadAsXLSX";
    /**
     * Trigger the **Share** action on an embedded
     * Liveboard or Answer.
     * Payload: {@link VizScopedRequest}.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.Share)
     * ```
     * ```js
     * searchEmbed.trigger(HostEvent.Share)
     * ```
     * @example
     * ```js
     * // Share from Liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.Share, {}, ContextType.Liveboard);
     * ```
     * @example
     * ```js
     * // Share from search-answer context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.Share, {}, ContextType.Search);
     * ```
     * @version SDK: 1.19.0 | ThoughtSpot: 9.0.0.cl, 9.0.1.sw
     */
    HostEvent["Share"] = "share";
    /**
     * Save the changes to a Liveboard, Answer, or Spotter, the same as the
     * **Save** action.
     *
     * Payload: {@link VizScopedRequest}.
     * @param - `vizId` refers to the Spotter Visualization Id used in Spotter embed.
     * It is required and can be retrieved from the data embed event.
     *
     * @example
     * ```js
     * // Save changes in a Liveboard
     * liveboardEmbed.trigger(HostEvent.Save)
     * ```
     *
     * ```js
     * // Save the current Answer in Search embed
     * searchEmbed.trigger(HostEvent.Save)
     * ```
     *
     * ```js
     * // Save a Visualization in Spotter (requires vizId)
     * spotterEmbed.trigger(HostEvent.Save, {
     *   vizId: "730496d6-6903-4601-937e-2c691821af3c"
     * })
     * ```
     *
     * ```js
     * // How to get the vizId in Spotter?
     *
     * // You can use the Data event dispatched on each answer creation to get the vizId.
     * let latestSpotterVizId = '';
     * spotterEmbed.on(EmbedEvent.Data, (payload) => {
     *   latestSpotterVizId = payload.data.id;
     * });
     *
     * spotterEmbed.trigger(HostEvent.Save, { vizId: latestSpotterVizId });
     * ```
     * @example
     * ```js
     * // Save from answer context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.Save, {}, ContextType.Answer);
     * ```
     * @example
     * ```js
     * // Save from search context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * searchEmbed.trigger(HostEvent.Save, {}, ContextType.Search);
     * ```
     *
     * @version SDK: 1.19.0 | ThoughtSpot: 9.0.0.cl, 9.0.1.sw
     */
    HostEvent["Save"] = "save";
    /**
     * Send data from an Answer or Liveboard visualization to a Google sheet,
     * the same as the **Sync to Sheets** action on an embedded visualization
     * or Answer.
     * Payload: {@link VizScopedRequest}.
     * @param - an object with `vizId` as a key
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.SyncToSheets, {vizId:
     * '730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * ```js
     * vizEmbed.trigger(HostEvent.SyncToSheets)
     * ```
     * @example
     * ```js
     * // Sync to sheets from answer context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.SyncToSheets, {}, ContextType.Answer);
     * ```
     * @example
     * ```js
     * // Sync to sheets from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.SyncToSheets, {
     *     vizId: '730496d6-6903-4601-937e-2c691821af3c'
     * }, ContextType.Liveboard);
     * ```
     * @version SDK: 1.19.0 | ThoughtSpot: 9.0.0.cl, 9.0.1.sw
     */
    HostEvent["SyncToSheets"] = "sync-to-sheets";
    /**
     * Send data from an Answer or Liveboard visualization to third-party apps
     * such as Slack, Salesforce, Microsoft Teams, ServiceNow and so on, the
     * same as the **Sync to Other Apps** action on an embedded visualization
     * or Answer.
     * Payload: {@link VizScopedRequest}.
     * @param - an object with vizId as a key
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.SyncToOtherApps, {vizId:
     * '730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * ```js
     * vizEmbed.trigger(HostEvent.SyncToOtherApps)
     * ```
     * @example
     * ```js
     * // Sync to other apps from answer context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.SyncToOtherApps, {}, ContextType.Answer);
     * ```
     * @example
     * ```js
     * // Sync to other apps from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.SyncToOtherApps, {
     *     vizId: '730496d6-6903-4601-937e-2c691821af3c'
     * }, ContextType.Liveboard);
     * ```
     * @version SDK: 1.19.0 | ThoughtSpot: 9.0.0.cl, 9.0.1.sw
     */
    HostEvent["SyncToOtherApps"] = "sync-to-other-apps";
    /**
     * Let users manage ThoughtSpot Sync pipelines, the same as the
     * **Manage pipelines** action on an embedded visualization or Answer.
     * Payload: {@link VizScopedRequest}.
     * @param - an object with `vizId` as a key
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.ManagePipelines, {vizId:
     * '730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * ```js
     * vizEmbed.trigger(HostEvent.ManagePipelines)
     * ```
     * @example
     * ```js
     * // Manage pipelines from answer context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * appEmbed.trigger(HostEvent.ManagePipelines, {}, ContextType.Answer);
     * ```
     * @example
     * ```js
     * // Manage pipelines from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.ManagePipelines, {
     *     vizId: '730496d6-6903-4601-937e-2c691821af3c'
     * }, ContextType.Liveboard);
     * ```
     * @version SDK: 1.19.0 | ThoughtSpot: 9.0.0.cl, 9.0.1.sw
     */
    HostEvent["ManagePipelines"] = "manage-pipeline";
    /**
     * Reset search operation on the Search or Answer page.
     * Payload: none.
     * @example
     * ```js
     * searchEmbed.trigger(HostEvent.ResetSearch)
     * ```
     * ```js
     * appEmbed.trigger(HostEvent.ResetSearch)
     * ```
     * @example
     * ```js
     * // Reset search from search context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * searchEmbed.trigger(HostEvent.ResetSearch, {}, ContextType.Search);
     * ```
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl, 9.0.1.sw
     */
    HostEvent["ResetSearch"] = "resetSearch";
    /**
     * Get details of filters applied on the Liveboard.
     * Returns arrays containing Liveboard filter and runtime filter elements.
     * Each Liveboard filter includes an optional `applicability` attribute
     * indicating the scope of the filter. It contains a `level`
     * (`LIVEBOARD`, `TAB`, or `GROUP`) and, when `level` is `TAB` or
     * `GROUP`, a `targetId` with the GUID of the target. At `LIVEBOARD`
     * level there is no `targetId`, since the filter applies to the
     * whole Liveboard.
     * The `applicability` attribute is available from SDK: 1.53.0 |
     * ThoughtSpot: 26.10.0.cl.
     * Payload: {@link GetFiltersRequest}.
     * Response: {@link GetFiltersResponse}.
     * @example
     * ```js
     * const data = await liveboardEmbed.trigger(HostEvent.GetFilters);
     *     console.log('data', data);
     * // {
     * //   liveboardFilters: [ ... ],
     * //   runtimeFilters: [
     * //     { columnName: "Region", operator: "IN", values: ["West"] }
     * //   ]
     * // }
     * ```
     * @example
     * ```js
     * // Get filters from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * const data = await liveboardEmbed.trigger(HostEvent.GetFilters, {}, ContextType.Liveboard);
     * console.log('filters', data);
     * ```
     * @returns liveboardFilters - Filters applied on the Liveboard.
     * @returns runtimeFilters - Runtime filters applied on the Liveboard.
     * @version SDK: 1.23.0 | ThoughtSpot: 9.4.0.cl
     */
    HostEvent["GetFilters"] = "getFilters";
    /**
     * Update one or several filters applied on a Liveboard.
     * Payload: {@link UpdateFiltersRequest}.
     * @param - Includes the following keys:
     * - `filter`: A single filter object containing column name, filter operator, and
     * values.
     * - `filters`: Multiple filter objects with column name, filter operator,
     * and values for each.
     *
     * Each filter object must include the following attributes:
     *
     * `columnName` - Name of the column to filter on.
     *
     * `operator`  - Filter operator, for example, EQ, IN, CONTAINS.
     *  For information about the supported filter operators,
     *  see link:https://developers.thoughtspot.com/docs/runtime-filters#rtOperator[Developer Documentation].
     *
     *  Attribute columns filter by a list of values, so the range operators
     *  do not apply to them. On an attribute column, `LT`, `LE`, `GT`, `GE`
     *  and `BW_INC` each resolve to `IN` over the values you pass, and no
     *  error is raised. To filter by range, use a measure or date column.
     *
     * `values` - An array of one or several values. The value definition on the
     *  data type you choose to filter on. For a complete list of supported data types,
     *  see
     *  link:https://developers.thoughtspot.com/docs/runtime-filters#_supported_data_types[Supported
     *  data types].
     *
     * `type`  - To update filters for date time, specify the date format type.
     * For more information and examples, see link:https://developers.thoughtspot.com/docs/embed-liveboard#_date_filters[Date filters].
     *
     * `applicability` - Optional. Scopes the filter to a specific target,
     * for example, a single Liveboard tab. Available from SDK: 1.53.0 |
     * ThoughtSpot: 26.10.0.cl. Includes the following attributes:
     *
     *  - `level`: The scope of the filter: `LIVEBOARD`, `TAB`, or `GROUP`.
     *  - `targetId`: The GUID of the target, for example, the tab GUID.
     *    Required when `level` is `TAB` or `GROUP`. Do not pass it when
     *    `level` is `LIVEBOARD`, since the filter applies to the whole
     *    Liveboard.
     * @example
     * ```js
     *
     * liveboardEmbed.trigger(HostEvent.UpdateFilters, {
     *     filter: {
     *         columnName: "item type",
     *         operator: "IN",
     *         values: ["bags","shirts"]
     *        }
     *    });
     * ```
     * @example
     * ```js
     *
     * liveboardEmbed.trigger(HostEvent.UpdateFilters, {
     *     filter: {
     *         columnName: "date",
     *         operator: "EQ",
     *         values: ["JULY","2023"],
     *         type: "MONTH_YEAR"
     *        }
     *    });
     * ```
     * @example
     *
     * ```js
     * liveboardEmbed.trigger(HostEvent.UpdateFilters, {
     *  filters: [{
     *      columnName: "Item Type",
     *      operator: 'IN',
     *      values: ["bags","shirts"]
     *  },
     *    {
     *      columnName: "Region",
     *      operator: 'IN',
     *      values: ["West","Midwest"]
     *  },
     *    {
     *      columnName: "Date",
     *      operator: 'EQ',
     *      values: ["2023-07-31"],
     *      type: "EXACT_DATE"
     *    }]
     * });
     * ```
     * If there are multiple columns with the same name, consider
     * using `WORKSHEET_NAME::COLUMN_NAME` format.
     *
     * @example
     *
     * ```js
     * liveboardEmbed.trigger(HostEvent.UpdateFilters, {
     *  filters: [{
     *      columnName: "(Sample) Retail - Apparel::city",
     *      operator: 'IN',
     *      values: ["atlanta"]
     *  },
     *  {
     *      columnName: "(Sample) Retail - Apparel::Region",
     *      operator: 'IN',
     *      values: ["West","Midwest"]
     *  }]
     * });
     * ```
     * @example
     * ```js
     * // Update filters from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.UpdateFilters, {
     *     filter: {
     *         columnName: "item type",
     *         operator: "IN",
     *         values: ["shoes", "boots"]
     *     }
     * }, ContextType.Liveboard);
     * ```
     * @example
     * ```js
     * // Scope the filter to a specific Liveboard tab
     * liveboardEmbed.trigger(HostEvent.UpdateFilters, {
     *     filter: {
     *         columnName: "item type",
     *         operator: "IN",
     *         values: ["bags", "shirts"],
     *         applicability: {
     *             level: "TAB",
     *             targetId: "e0836cad-4fdf-42d4-bd97-567a6b2a6058"
     *         }
     *     }
     * });
     * ```
     * Use `columnName` and `operator` - the same spelling as
     * {@link RuntimeFilter}. The older `column` and `oper` spellings are
     * deprecated; they are still accepted, but pass only one spelling of each
     * field, never both. To reapply the filter state captured from
     * {@link EmbedEvent.FilterChanged}, use `convertFilterChangedToUpdateFiltersPayload`
     * to convert its payload into the shape expected here.
     * @version SDK: 1.23.0 | ThoughtSpot: 9.4.0.cl
     */
    HostEvent["UpdateFilters"] = "updateFilters";
    /**
     * Get tab details for the current Liveboard.
     * Payload: none.
     * Response: {@link GetTabsResponse}.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.GetTabs).then((tabDetails) => {
     *   console.log(
     *      tabDetails // TabDetails of current Liveboard
     *   );
     * })
     * ```
     * @example
     * ```js
     * // Get tabs from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.GetTabs, {}, ContextType.Liveboard).then((tabDetails) => {
     *     console.log('tabs', tabDetails);
     * });
     * ```
     * @returns orderedTabIds - Tab GUIDs in the order they appear.
     * @returns numberOfTabs - Total number of tabs on the Liveboard.
     * @returns Tabs - Tab details, each with at least `id` and `name`.
     * @version SDK: 1.26.0 | ThoughtSpot: 9.7.0.cl
     */
    HostEvent["GetTabs"] = "getTabs";
    /**
     * Get group details for the current Liveboard.
     * Mirrors {@link HostEvent.GetTabs} for filter/parameter groups.
     * Payload: none.
     * Response: {@link GetGroupsResponse}.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.GetGroups).then((groupDetails) => {
     *   console.log(
     *      groupDetails // GroupDetails of current Liveboard
     *   );
     * })
     * ```
     * @example
     * ```js
     * // Get groups from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.GetGroups, {}, ContextType.Liveboard).then((groupDetails) => {
     *     console.log('groups', groupDetails);
     * });
     * ```
     * @returns orderedGroupIds - Group GUIDs in the order they appear.
     * @returns numberOfGroups - Total number of groups on the Liveboard.
     * @returns Groups - Group details, each with at least `id` and `name`.
     * @version SDK: 1.53.0 | ThoughtSpot: 26.10.0.cl
     */
    HostEvent["GetGroups"] = "getGroups";
    /**
     * Set the visible tabs on a Liveboard.
     * Payload: `string[]`.
     * @param - an array of ids of tabs to show, the IDs not passed
     *          will be hidden.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.SetVisibleTabs, [
     *  '430496d6-6903-4601-937e-2c691821af3c',
     *  'f547ec54-2a37-4516-a222-2b06719af726'])
     * ```
     * @example
     * ```js
     * // Set visible tabs from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.SetVisibleTabs, [
     *     '430496d6-6903-4601-937e-2c691821af3c',
     *     'f547ec54-2a37-4516-a222-2b06719af726'
     * ], ContextType.Liveboard);
     * ```
     * @version SDK: 1.26.0 | ThoughtSpot: 9.7.0.cl, 9.8.0.sw
     */
    HostEvent["SetVisibleTabs"] = "SetPinboardVisibleTabs";
    /**
     * Set the hidden tabs on a Liveboard.
     * Payload: `string[]`.
     * @param - an array of the IDs of the tabs to hide.
     * The IDs not passed will be shown.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.SetHiddenTabs, [
     *  '630496d6-6903-4601-937e-2c691821af3c',
     *  'i547ec54-2a37-4516-a222-2b06719af726'])
     * ```
     * @example
     * ```js
     * // Set hidden tabs from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.SetHiddenTabs, [
     *     '630496d6-6903-4601-937e-2c691821af3c',
     *     'i547ec54-2a37-4516-a222-2b06719af726'
     * ], ContextType.Liveboard);
     * ```
     * @version SDK: 1.26.0 | ThoughtSpot: 9.7.0.cl, 9.8.0.sw
     */
    HostEvent["SetHiddenTabs"] = "SetPinboardHiddenTabs";
    /**
     * Get the Answer session for a Search or
     * Liveboard visualization.
     *
     * Note: This event is not typically used directly. Instead, use the
     * `getAnswerService()` method on the embed instance to get an AnswerService
     * object that provides a more convenient interface for working with answers.
     *
     * Payload: {@link GetAnswerSessionRequest}.
     * Response: {@link GetAnswerSessionResponse}.
     * @example
     * ```js
     * // Preferred way to get an AnswerService
     * const service = await embed.getAnswerService();
     *
     * // Alternative direct usage (not recommended)
     * const {session} = await embed.trigger(
     *  HostEvent.GetAnswerSession, {
     *      vizId: '123', // For Liveboard Visualization.
     *  })
     * ```
     * @example
     * ```js
     * // Preferred way to get an AnswerService
     * const service = await embed.getAnswerService();
     *
     * // Alternative direct usage (not recommended)
     * const {session} = await embed.trigger( HostEvent.GetAnswerSession )
     * ```
     * @returns session - Session identifier for the Answer, for use with the
     * `AnswerService`.
     * @returns embedAnswerData - Data backing the Answer, when available.
     * @version SDK: 1.26.0 | ThoughtSpot: 9.10.0.cl, 10.1.0.sw
     */
    HostEvent["GetAnswerSession"] = "getAnswerSession";
    /**
     * Trigger the *Ask Sage* action for visualizations
     * Payload: {@link RequiredVizRequest}.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.AskSage,
     * {vizId:'730496d6-6903-4601-937e-2c691821af3c'})
     * ```
     * @version SDK: 1.29.0 | ThoughtSpot Cloud: 9.12.0.cl
     */
    HostEvent["AskSage"] = "AskSage";
    /**
     * Update the cross filter on a Liveboard.
     *
     * Payload: {@link UpdateCrossFilterRequest}.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.UpdateCrossFilter, {
     *      vizId: 'b535c760-8bbe-4e6f-bb26-af56b4129a1e',
     *      conditions: [
     *      { columnName: 'Category', values: ['mfgr#12','mfgr#14'] },
     *      { columnName: 'color', values: ['mint','hot'] },
     *    ],
     * });
     * ```
     * @version SDK: 1.29.0 | ThoughtSpot Cloud: 10.0.0.cl, 10.1.0.sw
     */
    HostEvent["UpdateCrossFilter"] = "UpdateCrossFilter";
    /**
     * Trigger reset action for a personalized Liveboard view.
     * This event is deprecated.
     * Use {@link HostEvent.ResetLiveboardPersonalizedView} instead.
     * Payload: none.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.ResetLiveboardPersonalisedView);
     * ```
     * @version SDK: 1.29.0 | ThoughtSpot Cloud: 10.1.0.cl, 10.1.0.sw
     * @deprecated SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     */
    HostEvent["ResetLiveboardPersonalisedView"] = "ResetLiveboardPersonalisedView";
    /**
     * Reset a personalized Liveboard view.
     *
     * When no view is applied, {@link EmbedEvent.Error} is emitted with the
     * `code` {@link EmbedErrorCodes.PERSONALIZED_VIEW_NOT_ACTIVE}.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.ResetLiveboardPersonalizedView);
     * ```
     * @version SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     */
    HostEvent["ResetLiveboardPersonalizedView"] = "ResetLiveboardPersonalisedView";
    /**
     * Update Parameter values on embedded Answers, Liveboard, and Spotter
     * answer in Edit mode.
     *
     * **In `DataAppEmbed`** (SDK: %NEXT_SDK_VERSION% | ThoughtSpot Cloud: 26.12.0.cl),
     * it sets hidden parameters of the open App, and the App's tiles load
     * again. Parameters merge by name: nothing can be removed from an open
     * App. `applicability` does not apply there.
     * - A parameter with `isVisibleToUser: true` is refused with
     *   {@link EmbedEvent.Error}, one per parameter: it is one of the App's
     *   controls, so set it with {@link HostEvent.UpdateDataAppControls}.
     * - `trigger()` resolves with `{ success: true }` once ThoughtSpot sends
     *   the hidden parameters on to the App.
     * - Otherwise it resolves with `{ success: false, errorType, code, message }`,
     *   with the `code` `UPDATE_PARAMETERS_VALIDATION`, and does not reject
     *   (for example, when there is no hidden parameter with a name and a value,
     *   or no App session is open yet). Send it after {@link EmbedEvent.DataAppReady}.
     * - When the App takes them,
     *   {@link EmbedEvent.DataAppRuntimeParametersChanged} carries every
     *   parameter now in force.
     * - When the App refuses them, {@link EmbedEvent.Error} is emitted with the
     *   `errorType` `API`.
     *
     * Payload: {@link RuntimeParameter}[].
     * @param - Includes the following keys for each item:
     * - `name`: Name of the parameter.
     * - `value`: The value to set for the parameter.
     * - `isVisibleToUser`: Optional. To control the visibility of the parameter chip.
     * - `applicability`: Optional. Scopes the parameter to a specific target,
     * for example, a single Liveboard tab. Available from SDK: 1.53.0 |
     * ThoughtSpot: 26.10.0.cl. Includes the following attributes:
     *
     *    - `level`: The scope of the parameter: `LIVEBOARD`, `TAB`, or `GROUP`.
     *    - `targetId`: The GUID of the target, for example, the tab GUID.
     *      Required when `level` is `TAB` or `GROUP`. Do not pass it when
     *      `level` is `LIVEBOARD`, since the parameter applies to the whole
     *      Liveboard.
     *
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.UpdateParameters, [{
     *   name: "Integer Range Param",
     *   value: 10,
     *   isVisibleToUser: false
     * }])
     * ```
     * @example
     * ```js
     * // Scope the parameter to a specific Liveboard tab
     * liveboardEmbed.trigger(HostEvent.UpdateParameters, [{
     *   name: "Integer Range Param",
     *   value: 10,
     *   applicability: {
     *     level: "TAB",
     *     targetId: "e0836cad-4fdf-42d4-bd97-567a6b2a6058"
     *   }
     * }])
     * ```
     * @example
     * ```js
     * // Update parameters from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.UpdateParameters, [{
     *     name: "Region Param",
     *     value: "West",
     *     isVisibleToUser: true
     * }], ContextType.Liveboard);
     * ```
     * @example
     * ```js
     * // Set a hidden parameter of the App open in DataAppEmbed
     * dataAppEmbed.on(EmbedEvent.DataAppRuntimeParametersChanged, (payload) => {
     *     console.log(payload.data.runtimeParameters);
     * });
     * dataAppEmbed
     *     .trigger(HostEvent.UpdateParameters, [{ name: 'Discount', value: 10 }])
     *     .then((reply) => {
     *         if (!reply.success) console.warn(reply.code, reply.message);
     *     });
     * ```
     * @version SDK: 1.29.0 | ThoughtSpot: 10.1.0.cl, 10.1.0.sw
     */
    HostEvent["UpdateParameters"] = "UpdateParameters";
    /**
     * Get the runtime Parameters.
     * Each parameter includes an optional `applicability` attribute
     * indicating the scope of the parameter. It contains a `level`
     * (`LIVEBOARD`, `TAB`, or `GROUP`) and, when `level` is `TAB` or
     * `GROUP`, a `targetId` with the GUID of the target. At `LIVEBOARD`
     * level there is no `targetId`, since the parameter applies to the
     * whole Liveboard.
     * The `applicability` attribute is available from SDK: 1.53.0 |
     * ThoughtSpot: 26.10.0.cl.
     * Payload: none.
     * Response: {@link GetParametersResponse}.
     * @param - `vizId` refers to the Answer ID in Spotter embed and is required in Spotter embed.
     * ```js
     * liveboardEmbed.trigger(HostEvent.GetParameters).then((parameter) => {
     *  console.log('parameters', parameter);
     * });
     * ```
     * ```js
     * // You can use the Data event dispatched on each answer creation to get the vizId and use in GetParameters host event.
     * let latestSpotterVizId = '';
     * spotterEmbed.on(EmbedEvent.Data, (payload) => {
     *   latestSpotterVizId = payload.data.id;
     * });
     *
     * spotterEmbed.trigger(HostEvent.GetParameters, { vizId: latestSpotterVizId });
     *```
     * @example
     * ```js
     * // Get parameters from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.GetParameters, {},
     * ContextType.Liveboard).then((parameters) => {
     *     console.log('parameters', parameters);
     * });
     * ```
     * @returns parameters - Parameters currently applied on the Liveboard.
     * @version SDK: 1.29.0 | ThoughtSpot: 10.1.0.cl, 10.1.0.sw
     */
    HostEvent["GetParameters"] = "GetParameters";
    /**
     * Triggers an event to update a personalized view of a Liveboard.
     * This event is deprecated. Use {@link HostEvent.SelectPersonalizedView} instead,
     * which additionally accepts a `viewName`, resets to the original view when
     * called with an empty payload, and reports an error when a named view
     * cannot be found.
     * ```js
     * liveboardEmbed.trigger(HostEvent.UpdatePersonalisedView, {viewId: '1234'})
     * ```
     * Payload: {@link PersonalisedViewRequest} (`viewId` only).
     * @example
     * ```js
     * // Update personalized view from liveboard context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * liveboardEmbed.trigger(HostEvent.UpdatePersonalisedView, {
     *     viewId: '1234'
     * }, ContextType.Liveboard);
     * ```
     * @version SDK: 1.36.0 | ThoughtSpot: 10.6.0.cl
     * @deprecated SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     */
    HostEvent["UpdatePersonalisedView"] = "UpdatePersonalisedView";
    /**
     * Triggers an event to update a personalized view of a Liveboard.
     * This event is deprecated. Use {@link HostEvent.SelectPersonalizedView} instead,
     * which additionally accepts a `viewName`, resets to the original view when
     * called with an empty payload, and reports an error when a named view
     * cannot be found.
     * ```js
     * liveboardEmbed.trigger(HostEvent.UpdatePersonalisedView, {viewId: '1234'})
     * ```
     * @version SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     * @deprecated SDK: 1.53.0 | ThoughtSpot: 26.10.0.cl
     */
    HostEvent["UpdatePersonalizedView"] = "UpdatePersonalisedView";
    /**
     * Select a specific Personalized View on a Liveboard without
     * reloading the embed. Pass either a
     * `viewId` (GUID) or `viewName`. If both are provided, `viewId` takes precedence.
     * If neither is provided, the Liveboard resets to the original/default view.
     * When a `viewName` is provided and multiple views share
     * the same name, the first match is selected, and
     * {@link EmbedEvent.ChangePersonalizedView} carries a `warning` with the
     * `code` {@link EmbedErrorCodes.PERSONALIZED_VIEW_DUPLICATE_NAME}.
     *
     * When no view matches, the view doesn't change and
     * {@link EmbedEvent.Error} is emitted with the `code`
     * {@link EmbedErrorCodes.PERSONALIZED_VIEW_NOT_FOUND}, or
     * {@link EmbedErrorCodes.PERSONALIZED_VIEW_NOT_ON_LIVEBOARD} when the
     * `viewId` belongs to another Liveboard.
     * Payload: {@link PersonalisedViewRequest}.
     * @example
     * ```js
     * liveboardEmbed.trigger(
     *   HostEvent.SelectPersonalizedView,
     *   { viewId: '2a021a12-1aed-425d-984b-141ee916ce72' },
     * )
     * ```
     * @example
     * ```js
     * // Select by name
     * liveboardEmbed.trigger(
     *   HostEvent.SelectPersonalizedView,
     *   { viewName: 'Dr Smith Cardiology' },
     * )
     * ```
     * @example
     * ```js
     * // Reset to default view
     * liveboardEmbed.trigger(
     *   HostEvent.SelectPersonalizedView,
     *   {},
     * )
     * ```
     * @version SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     */
    HostEvent["SelectPersonalizedView"] = "SelectPersonalisedView";
    /**
     * Opens the share dialog for a Personalized View, as **Share** in the
     * **Manage views** dialog does, whether or not the embed shows that
     * option. Only the view's author or an admin can share it. Requires
     * Personalized View sharing (`isPersonalizedViewsSharingEnabled`).
     *
     * The promise returned by `trigger` resolves with `{ success: true }` once
     * the dialog opens, and rejects with the reason when it can't open, for
     * example when sharing is off. When the view isn't found or the user can't
     * share it, {@link EmbedEvent.Error} is also emitted, with the `errorType`
     * `PERSONALISED_VIEW_NOT_FOUND` or `PERSONALIZED_VIEW_SHARE_NOT_ALLOWED`.
     * See {@link EmbedErrorCodes} for its `code`; a view on another Liveboard
     * is reported as `PERSONALIZED_VIEW_NOT_ON_LIVEBOARD`.
     * @param - Object parameter. Includes the following keys:
     * - `viewId`: **Required.** GUID of the view to share.
     * Payload: {@link SharePersonalizedViewRequest}.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.SharePersonalizedView, {
     *     viewId: '2a021a12-1aed-425d-984b-141ee916ce72',
     * })
     * ```
     * @version SDK: 1.54.1 | ThoughtSpot Cloud: 26.11.0.cl
     */
    HostEvent["SharePersonalizedView"] = "SharePersonalizedView";
    /**
     * Deletes a Personalized View and saves the change at once, as **Delete**
     * and then **Save** in the **Manage views** dialog do, whether or not the
     * embed shows the **Delete** button. Only the view's author or an admin can
     * delete it. The embed then emits {@link EmbedEvent.DeletePersonalizedView},
     * and if the deleted view was on screen, the Liveboard returns to its
     * original view. Requires Personalized View sharing
     * (`isPersonalizedViewsSharingEnabled`).
     *
     * The promise returned by `trigger` resolves with `{ success: true }` once
     * the view is deleted, and rejects with the reason when it isn't. When the
     * view isn't found or the user can't delete it, {@link EmbedEvent.Error} is
     * also emitted, with the `errorType` `PERSONALISED_VIEW_NOT_FOUND` or
     * `PERSONALIZED_VIEW_DELETE_NOT_ALLOWED`. See {@link EmbedErrorCodes} for
     * its `code`; a view on another Liveboard is reported as
     * `PERSONALIZED_VIEW_NOT_ON_LIVEBOARD`.
     * @param - Object parameter. Includes the following keys:
     * - `viewId`: GUID of the view to delete.
     * - `viewIds`: GUIDs of several views to delete in one go, from
     *   ThoughtSpot Cloud 27.2.0.cl. Either all of them are deleted, or, when
     *   any is not found or not allowed, none is.
     * Pass `viewId` or `viewIds`.
     * Payload: {@link DeletePersonalizedViewRequest}.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.DeletePersonalizedView, {
     *     viewId: '2a021a12-1aed-425d-984b-141ee916ce72',
     * })
     * ```
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.DeletePersonalizedView, {
     *     viewIds: [
     *         '2a021a12-1aed-425d-984b-141ee916ce72',
     *         '7efdc851-5563-4b22-9107-3ef763031071',
     *     ],
     * })
     * ```
     * @version SDK: 1.54.1 | ThoughtSpot Cloud: 26.11.0.cl
     */
    HostEvent["DeletePersonalizedView"] = "DeletePersonalizedView";
    /**
     * Makes a Personalized View public, so everyone who can open the Liveboard
     * can use it, or private, and saves the change at once, as the
     * **Share with everyone** toggle in the **Manage views** dialog does,
     * whether or not the embed shows the toggle. The embed then emits
     * {@link EmbedEvent.UpdatePersonalizedView}.
     *
     * Only the view's author or an admin can change this, and they need edit
     * access to the Liveboard and the privilege to create Liveboards. Requires
     * Personalized View sharing (`isPersonalizedViewsSharingEnabled`), and
     * public Personalized Views allowed on your ThoughtSpot instance.
     *
     * The promise returned by `trigger` resolves with `{ success: true }` once
     * the change is saved, and rejects with the reason when it isn't. When the
     * view isn't found or the user can't change it, {@link EmbedEvent.Error} is
     * also emitted, with the `errorType` `PERSONALISED_VIEW_NOT_FOUND` or
     * `PERSONALIZED_VIEW_SET_PUBLIC_NOT_ALLOWED`. See {@link EmbedErrorCodes}
     * for its `code`; a view on another Liveboard is reported as
     * `PERSONALIZED_VIEW_NOT_ON_LIVEBOARD`.
     * @param - Object parameter. Includes the following keys:
     * - `viewId`: **Required.** GUID of the view.
     * - `isPublic`: **Required.** `true` to make the view public, `false` to
     *   make it private.
     * Payload: {@link SetPersonalizedViewPublicRequest}.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.SetPersonalizedViewPublic, {
     *     viewId: '2a021a12-1aed-425d-984b-141ee916ce72',
     *     isPublic: true,
     * })
     * ```
     * @version SDK: 1.54.1 | ThoughtSpot Cloud: 26.11.0.cl
     */
    HostEvent["SetPersonalizedViewPublic"] = "SetPersonalizedViewPublic";
    /**
     * Saves the Liveboard as it is now, with its filters and parameters, as a
     * new Personalized View, as **Save view** does, whether or not the embed
     * shows that option. The Liveboard then switches to the new view, and the
     * embed emits {@link EmbedEvent.SavePersonalizedView}. Requires
     * Personalized View sharing (`isPersonalizedViewsSharingEnabled`). Not
     * available while the Liveboard is in edit mode or version history.
     *
     * Making the view public needs edit access to the Liveboard, the privilege
     * to create Liveboards, and public Personalized Views allowed on your
     * ThoughtSpot instance. A user can save up to 100 views per Liveboard.
     *
     * The promise returned by `trigger` resolves with
     * `{ success: true, viewId }` once the view is saved, and rejects with the
     * reason when it isn't.
     * @param - Object parameter. Includes the following keys:
     * - `name`: **Required.** Name of the view. View names need not be unique.
     * - `isPublic`: `true` to make the view public. Defaults to `false`.
     * Payload: {@link SavePersonalizedViewRequest}.
     * @example
     * ```js
     * liveboardEmbed
     *     .trigger(HostEvent.SavePersonalizedView, { name: 'Cardiology' })
     *     .then(({ viewId }) => console.log('Saved view', viewId));
     * ```
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 27.2.0.cl
     */
    HostEvent["SavePersonalizedView"] = "SavePersonalizedView";
    /**
     * Renames a Personalized View and saves the change at once, as editing its
     * name in the **Manage views** dialog does, whether or not the embed shows
     * that dialog. Only the view's author or an admin can rename it. Requires
     * Personalized View sharing (`isPersonalizedViewsSharingEnabled`). The
     * embed then emits {@link EmbedEvent.UpdatePersonalizedView}.
     *
     * The promise returned by `trigger` resolves with `{ success: true }` once
     * the view is renamed, and rejects with the reason when it isn't. When the
     * view isn't found or the user can't rename it, {@link EmbedEvent.Error} is
     * also emitted; see {@link EmbedErrorCodes} for its `code`.
     * @param - Object parameter. Includes the following keys:
     * - `viewId`: **Required.** GUID of the view.
     * - `name`: **Required.** New name of the view.
     * Payload: {@link RenamePersonalizedViewRequest}.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.RenamePersonalizedView, {
     *     viewId: '2a021a12-1aed-425d-984b-141ee916ce72',
     *     name: 'Cardiology 2026',
     * })
     * ```
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 27.2.0.cl
     */
    HostEvent["RenamePersonalizedView"] = "RenamePersonalizedView";
    /**
     * Saves what the user sees on the open Liveboard, such as the filter and
     * Parameter values they have changed in view mode, and returns a link
     * that opens the Liveboard with those changes, as **Copy link** with
     * **Include my current changes in this link** checked does. Use it for
     * your own share button: it works whether or not the embed shows
     * **Copy link** or that option. It copies nothing to the clipboard and
     * emits no embed event.
     *
     * The promise returned by `trigger` resolves with
     * `{ shareId, link, tabId, viewId }`. `tabId` and `viewId` are the tab
     * and Personalized View the link opens on, and are empty when there is
     * none. When nothing on the Liveboard differs from its saved state,
     * `shareId`, `tabId` and `viewId` are empty strings and `link` is the
     * plain link to the Liveboard. The `link` is built as for
     * {@link EmbedEvent.ShareableLinkCreated}.
     *
     * The promise rejects with the reason when the link can't be created:
     * shareable Liveboard links are off (`isLiveboardAdHocSharingEnabled`),
     * sharing is disabled on your ThoughtSpot instance, or the Liveboard is in
     * edit mode. When the changes can't be saved, it rejects and
     * {@link EmbedEvent.Error} is also emitted, with the `code`
     * {@link EmbedErrorCodes.SHAREABLE_LINK_CREATE_FAILED}.
     *
     * Supported embed types: `AppEmbed`, `LiveboardEmbed`
     * Response: {@link CreateShareableLinkResponse}.
     * @example
     * ```js
     * const { shareId, link, tabId, viewId } = await liveboardEmbed.trigger(
     *     HostEvent.CreateShareableLink,
     * );
     * ```
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 27.2.0.cl
     */
    HostEvent["CreateShareableLink"] = "CreateShareableLink";
    /**
     * @hidden
     * Notify when info call is completed successfully
     * ```js
     * liveboardEmbed.trigger(HostEvent.InfoSuccess, data);
     * ```
     * @version SDK: 1.36.0 | ThoughtSpot: 10.6.0.cl
     */
    HostEvent["InfoSuccess"] = "InfoSuccess";
    /**
     * @hidden
     * Sends the embed's context to the ThoughtSpot app when the iframe loads,
     * without the app asking for it. The payload is the same as the reply to
     * {@link EmbedEvent.GetEmbedContext}: `{ initConfig, viewConfig, authToken }`.
     * The SDK also sets the `embedContext` URL flag so the app knows to wait
     * for it. Turned off with `disableEmbedContext` in the embed config.
     */
    HostEvent["EmbedContext"] = "EmbedContext";
    /**
     * Save an Answer, the same as the save action.
     * To programmatically save an answer without opening the
     * *Describe your Answer* modal, define the `name` and `description`
     * properties.
     * If no parameters are specified, the save action is
     * triggered with a modal to prompt users to
     * add a name and description for the Answer.
     * Payload: {@link SaveAnswerRequest}.
     * Response: {@link SaveAnswerResponse}.
     * @param - Includes the following keys:
     * - `vizId`: Refers to the Answer ID in Spotter embed and is **required** in Spotter
     * embed.
     * - `name`: Optional. Name string for the Answer.
     * - `description`: Optional. Description text for the Answer.
     * @example
     * ```js
     * const saveAnswerResponse = await searchEmbed.trigger(HostEvent.SaveAnswer, {
     *      name: "Sales by states",
     *      description: "Total sales by states in MidWest"
     *   });
     * ```
     * @example
     * ```js
     * // You can use the Data event dispatched on each answer creation to get the vizId and use in SaveAnswer host event.
     * let latestSpotterVizId = '';
     * spotterEmbed.on(EmbedEvent.Data, (payload) => {
     *   latestSpotterVizId = payload.data.id;
     * });
     *
     * spotterEmbed.trigger(HostEvent.SaveAnswer, { vizId: latestSpotterVizId });
     * ```
     * @example
     * ```js
     * // Using context parameter to save answer from search context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * const saveAnswerResponse = await appEmbed.trigger(HostEvent.SaveAnswer, {
     *      name: "Regional sales analysis",
     *      description: "Sales breakdown by region"
     *   }, ContextType.Search);
     * ```
     * @example
     * ```js
     * // Save answer from answer context (explore modal)
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * const saveAnswerResponse = await appEmbed.trigger(HostEvent.SaveAnswer, {
     *      name: "Modified analysis",
     *      description: "Updated from explore view"
     *   }, ContextType.Answer);
     * ```
     * @example
     * ```js
     * // Save answer from spotter context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * const saveAnswerResponse = await appEmbed.trigger(HostEvent.SaveAnswer, {
     *      vizId: latestSpotterVizId,
     *      name: "AI insights",
     *      description: "Generated from Spotter"
     *   }, ContextType.Spotter);
     * ```
     * @returns answerId - GUID of the saved Answer.
     * @returns saveResponse - Raw response from the save operation.
     * @returns shareResponse - Raw response from the share operation, when the
     * Answer was also made discoverable.
     * @version SDK: 1.36.0 | ThoughtSpot: 10.6.0.cl
     */
    HostEvent["SaveAnswer"] = "saveAnswer";
    /**
     * EmbedApi
     * @hidden
     */
    HostEvent["UIPassthrough"] = "UiPassthrough";
    /**
     * Re-render the table visualization with the updated data.
     * Includes the following properties:
     * @param - `columnDataLite` - an array of object containing the
     * data value modifications retrieved from the `EmbedEvent.TableVizRendered`
     * payload.For example, { columnDataLite: []}`.
     *
     * @example
     * ```js
     * searchEmbed.on(EmbedEvent.TableVizRendered, (payload) => {
     *      console.log(payload);
     *      const columnDataLite = payload.data.data.columnDataLite;
     *      columnDataLite[0].dataValue[0]="new fob";
     *      console.log('>>> new Data', columnDataLite);
     *      searchEmbed.trigger(HostEvent.TransformTableVizData, columnDataLite);
     * })
     * ```
     * @version SDK: 1.37.0 | ThoughtSpot: 10.8.0.cl
     */
    HostEvent["TransformTableVizData"] = "TransformTableVizData";
    /**
     * Triggers a search operation with the search tokens specified in
     * the search query string in spotter embed.
     * Payload: {@link SpotterSearchRequest}.
     * @param - Includes the following keys:
     * - `query`: Text string in Natural Language format.
     * - `executeSearch`: Boolean to execute search and update search query.
     * @example
     * ```js
     * spotterEmbed.trigger(HostEvent.SpotterSearch, {
     *  query: 'revenue per year',
     *  executeSearch: true,
     * })
     * ```
     * @example
     * ```js
     * // Spotter search from spotter context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * spotterEmbed.trigger(HostEvent.SpotterSearch, {
     *     query: 'sales by region',
     *     executeSearch: true
     * }, ContextType.Spotter);
     * ```
     * @version SDK: 1.40.0 | ThoughtSpot: 10.11.0.cl
     */
    HostEvent["SpotterSearch"] = "SpotterSearch";
    /**
     * Edits the last prompt in spotter embed.
     * Payload: `string`.
     * @param - `query`: Text string
     * @example
     * ```js
     * spotterEmbed.trigger(HostEvent.EditLastPrompt, "revenue per year");
     * ```
     * @example
     * ```js
     * // Edit last prompt from spotter context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * spotterEmbed.trigger(HostEvent.EditLastPrompt, "sales by region", ContextType.Spotter);
     * ```
     * @version SDK: 1.40.0 | ThoughtSpot: 10.11.0.cl
     */
    HostEvent["EditLastPrompt"] = "EditLastPrompt";
    /**
     * Opens the data source preview modal in Spotter Embed.
     * Payload: none.
     * @example
     * ```js
     * spotterEmbed.trigger(HostEvent.PreviewSpotterData);
     * ```
     * @example
     * ```js
     * // Preview spotter data from spotter context
     * import { ContextType } from '@thoughtspot/visual-embed-sdk';
     * spotterEmbed.trigger(HostEvent.PreviewSpotterData, {}, ContextType.Spotter);
     * ```
     * @version SDK: 1.40.0 | ThoughtSpot: 10.11.0.cl
     */
    HostEvent["PreviewSpotterData"] = "PreviewSpotterData";
    /**
     * Opens the Add to Coaching modal from a visualization in Spotter Embed.
     * @param - `vizId ` refers to the Visualization ID in Spotter embed and is required.
     * @example
     * ```js
     * spotterEmbed.trigger(HostEvent.AddToCoaching, { vizId: '730496d6-6903-4601-937e-2c691821af3c' });
     *
     * ```
     * @version SDK: 1.45.0 | ThoughtSpot: 26.2.0.cl
     */
    HostEvent["AddToCoaching"] = "addToCoaching";
    /**
     * Toggles the Answer explanation pane of a Spotter answer, as a click on
     * its **View explanation** button does. It opens the pane when the pane is
     * closed or shows another answer, and closes it when it already shows
     * this answer.
     *
     * Available when Answer Verification (`enableAnswerVerification`) is on,
     * on answers that show **View explanation**; with it off, no handler is
     * registered for the event. With `useHostEventsV2: true`, a refused
     * trigger fires `EmbedEvent.Error` with the reason: `vizId` missing or not
     * in the conversation, or {@link Action.SpotterViewExplanation} hidden
     * (`hiddenActions`, or left out of `visibleActions`) or disabled
     * (`disabledActions`).
     * @param - `vizId` is the ID of a Spotter answer in the current
     * conversation, and is required. Read it from the `vizId` field of
     * `EmbedEvent.Data`, or from `currentContext.objectIds.vizIds` returned
     * by `getCurrentContext()`, which lists every answer in the conversation.
     * @example
     * ```js
     * spotterEmbed.trigger(HostEvent.SpotterViewExplanation, {
     *     vizId: '730496d6-6903-4601-937e-2c691821af3c',
     * });
     * ```
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 27.2.0.cl
     */
    HostEvent["SpotterViewExplanation"] = "spotterViewExplanation";
    /**
     * Opens the data model instructions modal in Spotter Embed.
     * @example
     * ```js
     * spotterEmbed.trigger(HostEvent.DataModelInstructions);
     * ```
     * @version SDK: 1.46.0 | ThoughtSpot: 26.3.0.cl
     */
    HostEvent["DataModelInstructions"] = "DataModelInstructions";
    /**
     * Resets the Spotter Embed Conversation.
     * Payload: none.
     * @example
     * ```js
     * spotterEmbed.trigger(HostEvent.ResetSpotterConversation);
     * ```
     * @version SDK: 1.40.0 | ThoughtSpot: 10.11.0.cl
     */
    HostEvent["ResetSpotterConversation"] = "ResetSpotterConversation";
    /**
     * Opens the Spotter share-conversation modal for the given conversation.
     * `conversationId` is **mandatory** — you must pass the id of the
     * conversation to share. Also no-op when sharing is disabled
     * (enableShareConversation off) or when already in the read-only shared view.
     * Payload: {@link ConversationScopedRequest}.
     * @example
     * ```js
     * spotterEmbed.trigger(HostEvent.ShareSpotterConversation, { conversationId: 'abc' });
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    HostEvent["ShareSpotterConversation"] = "ShareSpotterConversation";
    /**
     * Closes the Spotter share-conversation modal. No-op if none is open.
     * Payload: none.
     * @example
     * ```js
     * spotterEmbed.trigger(HostEvent.CloseSpotterShareConversation);
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    HostEvent["CloseSpotterShareConversation"] = "CloseSpotterShareConversation";
    /**
     * Exits the read-only shared-conversation view.
     * Payload: none.
     * @example
     * ```js
     * spotterEmbed.trigger(HostEvent.ExitSpotterSharedConversation);
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    HostEvent["ExitSpotterSharedConversation"] = "ExitSpotterSharedConversation";
    /**
     * Makes Spotter re-read the usage-limit data, for example after the host
     * runs an upgrade flow or changes the user's limits or usage. Requires
     * `spotterUsageLimitConfig.isEnabled`.
     *
     * The payload is optional. Both fields apply only to the current session,
     * so the host must send them again after a reload.
     * - `isUnlimited`: when `true`, hides usage tracking entirely
     * - `isUpgradeButtonVisible`: when `false`, hides the upgrade button,
     *   for hosts that allow upgrading only once. Overrides the initial value
     *   from `spotterUsageLimitConfig.isUpgradeButtonVisible`
     *
     * Payload: {@link SpotterRefreshUsageLimitRequest}.
     * @example
     * ```js
     * spotterEmbed.trigger(HostEvent.SpotterRefreshUsageLimit);
     * spotterEmbed.trigger(HostEvent.SpotterRefreshUsageLimit, {
     *     isUpgradeButtonVisible: false,
     * });
     * ```
     * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.11.0.cl
     */
    HostEvent["SpotterRefreshUsageLimit"] = "SpotterRefreshUsageLimit";
    /**
     * Deletes the last prompt in spotter embed.
     * Payload: none.
     * @example
     * ```js
     * spotterEmbed.trigger(HostEvent.DeleteLastPrompt);
     * ```
     * @version SDK: 1.40.0 | ThoughtSpot: 10.11.0.cl
     */
    HostEvent["DeleteLastPrompt"] = "DeleteLastPrompt";
    /**
     * Toggle the visualization to chart or table view.
     * Payload: {@link RequiredVizRequest}.
     * @param - `vizId ` refers to the Visualization ID in Spotter embed and is required.
     * @example
     * ```js
     * let latestSpotterVizId = '';
     * spotterEmbed.on(EmbedEvent.Data, (payload) => {
     *   latestSpotterVizId = payload.data.id;
     * });
     *
     * spotterEmbed.trigger(HostEvent.AnswerChartSwitcher, { vizId: latestSpotterVizId });
     * ```
     * @version SDK: 1.40.0 | ThoughtSpot: 10.11.0.cl
     */
    HostEvent["AnswerChartSwitcher"] = "answerChartSwitcher";
    /**
     * @hidden
     * Trigger exit from presentation mode when user exits fullscreen.
     * This is automatically triggered by the SDK when fullscreen mode is exited.
     * ```js
     * liveboardEmbed.trigger(HostEvent.ExitPresentMode);
     * ```
     * @version SDK: 1.40.0 | ThoughtSpot: 10.11.0.cl
     */
    HostEvent["ExitPresentMode"] = "exitPresentMode";
    /**
     * Triggers the full height lazy load data.
     * @example
     * ```js
     * liveboardEmbed.on(EmbedEvent.RequestVisibleEmbedCoordinates, (payload) => {
     *      console.log(payload);
     * });
     * ```
     * @version SDK: 1.39.0 | ThoughtSpot: 10.10.0.cl
     *
     * @hidden
     */
    HostEvent["VisibleEmbedCoordinates"] = "visibleEmbedCoordinates";
    /**
     * Trigger the *Spotter* action for visualizations present on the liveboard's vizzes.
     * Payload: {@link RequiredVizRequest}.
     * @param - `vizId` refers to the Visualization ID in Liveboard embed and is required.
     * @example
     * ```js
     * let latestSpotterVizId = '';
     * liveboardEmbed.on(EmbedEvent.Data, (payload) => {
     *   latestSpotterVizId = payload.data.id;
     * });
     *
     * liveboardEmbed.trigger(HostEvent.AskSpotter, { vizId: latestSpotterVizId });
     * ```
     * @version SDK: 1.41.0 | ThoughtSpot: 10.12.0.cl
     */
    HostEvent["AskSpotter"] = "AskSpotter";
    /**
     * @hidden
     * Triggers the update of the embed params.
     *
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.UpdateEmbedParams, viewConfig);
     * ```
     */
    HostEvent["UpdateEmbedParams"] = "updateEmbedParams";
    /**
     * Notifies the embedded ThoughtSpot app that the embed is being torn down, so that
     * it can release any resources it holds before the iframe is removed from the DOM.
     *
     * This is triggered for you by `embed.destroy()`; you rarely need to trigger it
     * directly. If `waitForCleanupOnDestroy` is set in the embed config, `destroy()`
     * waits for the app to acknowledge this event (up to `cleanupTimeout`) before
     * removing the iframe.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.DestroyEmbed);
     * ```
     * @version SDK: 1.41.0 | ThoughtSpot: 10.12.0.cl
     */
    HostEvent["DestroyEmbed"] = "EmbedDestroyed";
    /**
     * Start a new conversation in Spotter embed.
     *
     * This feature is available only when chat history is enabled on your ThoughtSpot
     * instance. Contact your admin or ThoughtSpot Support to enable chat history on your
     * instance.
     *
     * @example
     * ```js
     * spotterEmbed.trigger(HostEvent.StartNewSpotterConversation);
     * ```
     * @version SDK: 1.45.0 | ThoughtSpot: 26.2.0.cl
     */
    HostEvent["StartNewSpotterConversation"] = "StartNewSpotterConversation";
    /**
     * Pins a saved Spotter conversation so it floats to the top of the past
     * conversations sidebar. The `conversationId` of the conversation to pin is
     * required.
     *
     * This feature is available only when chat history is enabled on your ThoughtSpot
     * instance. Contact your admin or ThoughtSpot Support to enable chat history on your
     * instance.
     *
     * Payload: {@link ConversationScopedRequest}.
     * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.10.0.cl
     * @example
     * ```js
     * spotterEmbed.trigger(HostEvent.PinSpotterConversation, {
     *     conversationId: '<conversation-id>',
     * });
     * ```
     */
    HostEvent["PinSpotterConversation"] = "PinSpotterConversation";
    /**
     * Unpins a previously pinned Spotter conversation. The `conversationId` of the
     * conversation to unpin is required.
     *
     * This feature is available only when chat history is enabled on your ThoughtSpot
     * instance. Contact your admin or ThoughtSpot Support to enable chat history on your
     * instance.
     *
     * Payload: {@link ConversationScopedRequest}.
     * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.10.0.cl
     * @example
     * ```js
     * spotterEmbed.trigger(HostEvent.UnpinSpotterConversation, {
     *     conversationId: '<conversation-id>',
     * });
     * ```
     */
    HostEvent["UnpinSpotterConversation"] = "UnpinSpotterConversation";
    /**
     * @hidden
     * Get the current context of the embedded page.
     *
     * @example
     * ```js
     * const context = await liveboardEmbed.trigger(HostEvent.GetPageContext);
     * ```
     * @version SDK: 1.45.0 | ThoughtSpot: 26.2.0.cl
     */
    HostEvent["GetPageContext"] = "GetPageContext";
    /**
     * Send a test schedule email to self or all recipients, the same as the
     * **Send Test Email** action in the Liveboard schedule modal.
     * Requires `isSendNowLiveboardSchedulingEnabled` to be enabled.
     * Payload: {@link ScheduleEmailRequest}.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.SendTestScheduleEmail, {
     *     sendToSelf: true,
     * })
     * ```
     * @example
     * ```js
     * // Send to all recipients
     * liveboardEmbed.trigger(HostEvent.SendTestScheduleEmail, {
     *     sendToSelf: false,
     * })
     * ```
     * @version SDK: 1.48.0 | ThoughtSpot Cloud: 26.5.0.cl
     */
    HostEvent["SendTestScheduleEmail"] = "sendTestScheduleEmail";
    /**
     * Sends a user message (prompt) to the SpotterViz panel programmatically.
     * Payload: `{ query: string }`.
     * @version SDK: 1.50.0 | ThoughtSpot Cloud: 26.7.0.cl
     * @param query - the prompt text to send.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.SpotterVizSendUserMessage, {
     *     query: 'Show me revenue by region',
     * });
     * ```
     */
    HostEvent["SpotterVizSendUserMessage"] = "SpotterVizSendUserMessage";
    /**
     * Initializes a new SpotterViz conversation.
     * Payload: none.
     * @version SDK: 1.50.0 | ThoughtSpot Cloud: 26.7.0.cl
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.InitSpotterVizConversation);
     * ```
     */
    HostEvent["InitSpotterVizConversation"] = "InitSpotterVizConversation";
    /**
     * Opens the SpotterViz panel.
     * Payload: none.
     * @version SDK: 1.50.0 | ThoughtSpot Cloud: 26.7.0.cl
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.OpenSpotterVizPanel);
     * ```
     */
    HostEvent["OpenSpotterVizPanel"] = "OpenSpotterVizPanel";
    /**
     * Closes the SpotterViz panel.
     * Payload: none.
     * @version SDK: 1.50.0 | ThoughtSpot Cloud: 26.7.0.cl
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.CloseSpotterVizPanel);
     * ```
     */
    HostEvent["CloseSpotterVizPanel"] = "CloseSpotterVizPanel";
    /**
     * Clears browser cache and fetches new data for liveboard ChartViz Containers.
     * Requires `enableLiveboardDataCache` to be enabled.
     * Payload: {@link ScheduleEmailRequest}.
     * @example
     * ```js
     * liveboardEmbed.trigger(HostEvent.RefreshLiveboardBrowserCache);
     * ```
     * @version SDK: 1.49.0 | ThoughtSpot Cloud: 26.6.0.cl
     */
    HostEvent["RefreshLiveboardBrowserCache"] = "refreshLiveboardBrowserCache";
    /**
     * Switch the embed between dark appearance and its default appearance
     * while it is open, without reloading it.
     * Payload: {@link UpdateThemeRequest}.
     *
     * Use it to keep the embed in step with a theme switch in your
     * application; the appearance the embed loads with is set by `isDarkMode`.
     * The event resolves with the applied value, such as `{ isDarkMode: true }`.
     * When dark appearance is not available in the embed, the embed does not
     * change and the event rejects with an error message instead.
     * @version SDK: 1.55.0 | ThoughtSpot Cloud: 26.12.0.cl
     * @param - `isDarkMode` - `true` for dark appearance, `false` for the
     * default appearance.
     * @example
     * ```js
     * appEmbed.trigger(HostEvent.UpdateTheme, { isDarkMode: true });
     * ```
     * @example
     * ```js
     * // Follow a theme switch in your application
     * const themeSwitch = document.querySelector('#theme-switch');
     * themeSwitch.addEventListener('change', async (event) => {
     *   try {
     *     await appEmbed.trigger(HostEvent.UpdateTheme, {
     *       isDarkMode: event.target.checked,
     *     });
     *   } catch (error) {
     *     console.warn(error);
     *   }
     * });
     * ```
     */
    HostEvent["UpdateTheme"] = "UpdateTheme";
    /**
     * Sets controls of the App open in a `DataAppEmbed`, such as its
     * filters, dates and parameters. The App shows the values in its own
     * widgets, where the viewer can change them. A control you do not name
     * keeps its value. Acts on the App that is open; the payload carries no
     * App ID.
     *
     * The promise returned by `trigger` resolves with `{ success: true }`
     * once ThoughtSpot sends the values on to the App. It does not mean they
     * were set: the App applies them afterwards, then emits
     * {@link EmbedEvent.DataAppControlsChanged} with every control's value.
     *
     * Otherwise the promise resolves with
     * `{ success: false, errorType, code, message }`, with the `code`
     * `UPDATE_DATA_APP_CONTROLS_VALIDATION`, and does not reject (for example,
     * when the payload is invalid, has no entry with a string `id` and a `value`,
     * or no App session is open yet). Send it after {@link EmbedEvent.DataAppReady}.
     *
     * When the App refuses a value, for example because the control ID is
     * unknown, {@link EmbedEvent.Error} is emitted with the `errorType` `API`.
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 26.12.0.cl
     * @param - Object parameter. Includes the following keys:
     * - `controls`: **Required.** The controls to set, each as `{ id, value }`.
     * Payload: {@link UpdateDataAppControlsRequest}.
     * @example
     * ```js
     * const embed = new DataAppEmbed('#tsEmbed', {
     *     dataAppId: '<app-id>',
     * });
     * embed.render();
     *
     * embed.on(EmbedEvent.DataAppReady, () => {
     *     embed
     *         .trigger(HostEvent.UpdateDataAppControls, {
     *             controls: [{ id: 'depot', value: { op: 'in', values: ['Austin'] } }],
     *         })
     *         .then((reply) => {
     *             if (!reply.success) console.warn(reply.code, reply.message);
     *         });
     * });
     * ```
     */
    HostEvent["UpdateDataAppControls"] = "UpdateDataAppControls";
    /**
     * Sets the name shown in the App header of a `DataAppEmbed`, in place of
     * the App's saved name. Acts on the App that is open; the payload carries
     * no App ID.
     *
     * Display only: the App is not renamed in ThoughtSpot and nothing is
     * saved. The App's saved name is shown again when another App opens or
     * when the App reloads.
     *
     * The promise returned by `trigger` resolves with `{ success: true }`
     * when the name is shown. When the name cannot be set, the header does
     * not change and the promise rejects with a message (for example, when `name`
     * is not a string, is empty or contains only whitespace, or no App is open yet).
     *
     * The embed also emits that refusal as {@link EmbedEvent.Error}, with the
     * `errorType` `VALIDATION_ERROR`, the `code` `HOST_EVENT_VALIDATION` and
     * the same `message`.
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 26.12.0.cl
     * @param - Object parameter. Includes the following keys:
     * - `name`: **Required.** The name to show in the App header.
     * Payload: {@link UpdateDataAppNameRequest}.
     * @example
     * ```js
     * const embed = new DataAppEmbed('#tsEmbed', {
     *     dataAppId: '<app-id>',
     * });
     * embed.render();
     *
     * embed.on(EmbedEvent.Error, (error) => {
     *     if (error.data?.code === 'HOST_EVENT_VALIDATION') {
     *         console.warn(error.data.message);
     *     }
     * });
     *
     * embed
     *     .trigger(HostEvent.UpdateDataAppName, { name: 'Regional sales' })
     *     .then(() => console.log('Name shown'))
     *     .catch((message) => console.warn(message));
     * ```
     */
    HostEvent["UpdateDataAppName"] = "UpdateDataAppName";
})(HostEvent = exports.HostEvent || (exports.HostEvent = {}));
/**
 * The different visual modes that the data sources panel within
 * search could appear in, such as hidden, collapsed, or expanded.
 */
var DataSourceVisualMode;
(function (DataSourceVisualMode) {
    /**
     * The data source panel is hidden.
     */
    DataSourceVisualMode["Hidden"] = "hide";
    /**
     * The data source panel is collapsed, but the user can manually expand it.
     */
    DataSourceVisualMode["Collapsed"] = "collapse";
    /**
     * The data source panel is expanded, but the user can manually collapse it.
     */
    DataSourceVisualMode["Expanded"] = "expand";
})(DataSourceVisualMode = exports.DataSourceVisualMode || (exports.DataSourceVisualMode = {}));
/**
 * The query params passed down to the embedded ThoughtSpot app
 * containing configuration and/or visual information.
 */
var Param;
(function (Param) {
    Param["Tsmcp"] = "tsmcp";
    /**
     * Marker added by a host app replaying a stored conversation. Carries the
     * analytical session (conversation) identifier, from which the renderer
     * resolves the answer's current session parameters. Stripped before the
     * URL reaches the ThoughtSpot application.
     *
     * Set it per answer, to the session that produced that answer. One chat in
     * the host app can span several sessions: a session belongs to the Org it
     * was created in, so after an Org switch new answers come from a new
     * session. An answer whose session is not in the current user's Org cannot
     * be resolved. From the release that adds
     * {@link AutoMCPFrameRendererViewConfig.unresolvedAnswerNoticeText}, such an
     * answer is replaced with that notice text.
     * @version SDK: 1.52.2 | ThoughtSpot Cloud: 26.9.0.cl
     */
    Param["TsmcpConversationId"] = "tsmcpConversationId";
    /**
     * Zero-based position of the answer within its session (see
     * {@link TsmcpConversationId}), counting only non-thinking answer items in
     * message order. Defaults to 0 when absent, malformed, fractional or
     * negative. Stripped before the URL reaches the ThoughtSpot application.
     * @version SDK: 1.52.2 | ThoughtSpot Cloud: 26.9.0.cl
     */
    Param["TsmcpAnswerIndex"] = "tsmcpAnswerIndex";
    Param["IsMcpAnswerEmbed"] = "isMcpAnswerEmbed";
    Param["EmbedApp"] = "embedApp";
    Param["DataSources"] = "dataSources";
    Param["DataSourceMode"] = "dataSourceMode";
    Param["DisableActions"] = "disableAction";
    Param["DisableActionReason"] = "disableHint";
    Param["ForceTable"] = "forceTable";
    Param["preventLiveboardFilterRemoval"] = "preventPinboardFilterRemoval";
    Param["SearchQuery"] = "searchQuery";
    Param["HideActions"] = "hideAction";
    Param["HideObjects"] = "hideObjects";
    Param["HostAppUrl"] = "hostAppUrl";
    Param["EnableVizTransformations"] = "enableVizTransform";
    Param["EnableSearchAssist"] = "enableSearchAssist";
    Param["EnableConnectionNewExperience"] = "newConnectionsExperience";
    Param["EnablePendoHelp"] = "enablePendoHelp";
    Param["HideResult"] = "hideResult";
    Param["UseLastSelectedDataSource"] = "useLastSelectedSources";
    Param["Tag"] = "tag";
    Param["HideTagFilterChips"] = "hideTagFilterChips";
    Param["AutoLogin"] = "autoLogin";
    Param["searchTokenString"] = "searchTokenString";
    Param["executeSearch"] = "executeSearch";
    Param["fullHeight"] = "isFullHeightPinboard";
    Param["livedBoardEmbed"] = "isLiveboardEmbed";
    Param["searchEmbed"] = "isSearchEmbed";
    Param["vizEmbed"] = "isVizEmbed";
    Param["StringIDsUrl"] = "overrideStringIDsUrl";
    Param["Version"] = "sdkVersion";
    Param["ViewPortHeight"] = "viewPortHeight";
    Param["ViewPortWidth"] = "viewPortWidth";
    Param["VisibleActions"] = "visibleAction";
    Param["DisableLoginRedirect"] = "disableLoginRedirect";
    Param["visibleVizs"] = "pinboardVisibleVizs";
    Param["LiveboardV2Enabled"] = "isPinboardV2Enabled";
    Param["DataPanelV2Enabled"] = "enableDataPanelV2";
    Param["ShowAlerts"] = "showAlerts";
    Param["Locale"] = "locale";
    Param["CustomStyle"] = "customStyle";
    Param["ForceSAMLAutoRedirect"] = "forceSAMLAutoRedirect";
    // eslint-disable-next-line @typescript-eslint/no-shadow
    Param["AuthType"] = "authType";
    Param["IconSpriteUrl"] = "iconSprite";
    Param["cookieless"] = "cookieless";
    // Deprecated: `isContextMenuEnabledOnLeftClick`
    // Introduced: `contextMenuEnabledOnWhichClick` with values: 'left',
    // 'right', or 'both'. This update only affects ThoughtSpot URL parameters
    // and does not impact existing workflows or use cases. Added support for
    // 'both' clicks in `contextMenuTrigger` configuration.
    Param["ContextMenuTrigger"] = "contextMenuEnabledOnWhichClick";
    Param["LinkOverride"] = "linkOverride";
    Param["EnableLinkOverridesV2"] = "enableLinkOverridesV2";
    Param["blockNonEmbedFullAppAccess"] = "blockNonEmbedFullAppAccess";
    Param["ShowInsertToSlide"] = "insertInToSlide";
    Param["PrimaryNavHidden"] = "primaryNavHidden";
    Param["HideProfleAndHelp"] = "profileAndHelpInNavBarHidden";
    Param["NavigationVersion"] = "navigationVersion";
    Param["HideHamburger"] = "hideHamburger";
    Param["HideObjectSearch"] = "hideObjectSearch";
    Param["HideNotification"] = "hideNotification";
    Param["HideApplicationSwitcher"] = "applicationSwitcherHidden";
    Param["HideOrgSwitcher"] = "orgSwitcherHidden";
    Param["HideWorksheetSelector"] = "hideWorksheetSelector";
    Param["DisableWorksheetChange"] = "disableWorksheetChange";
    Param["HideSourceSelection"] = "hideSourceSelection";
    Param["DisableSourceSelection"] = "disableSourceSelection";
    Param["HideEurekaResults"] = "hideEurekaResults";
    Param["HideEurekaSuggestions"] = "hideEurekaSuggestions";
    Param["HideAutocompleteSuggestions"] = "hideAutocompleteSuggestions";
    Param["HideLiveboardHeader"] = "hideLiveboardHeader";
    Param["ShowLiveboardDescription"] = "showLiveboardDescription";
    Param["ShowLiveboardTitle"] = "showLiveboardTitle";
    Param["ShowMaskedFilterChip"] = "showMaskedFilterChip";
    Param["IsLiveboardMasterpiecesEnabled"] = "isLiveboardMasterpiecesEnabled";
    Param["EnableNewChartLibrary"] = "muzeChartPhase1EnabledGA";
    Param["HiddenTabs"] = "hideTabs";
    Param["VisibleTabs"] = "visibleTabs";
    Param["HideTabPanel"] = "hideTabPanel";
    Param["HideSampleQuestions"] = "hideSampleQuestions";
    Param["WorksheetId"] = "worksheet";
    Param["Query"] = "query";
    Param["HideHomepageLeftNav"] = "hideHomepageLeftNav";
    Param["ModularHomeExperienceEnabled"] = "modularHomeExperience";
    Param["HomepageVersion"] = "homepageVersion";
    Param["ListPageVersion"] = "listpageVersion";
    Param["PendoTrackingKey"] = "additionalPendoKey";
    Param["LiveboardHeaderSticky"] = "isLiveboardHeaderSticky";
    Param["IsProductTour"] = "isProductTour";
    Param["HideSearchBarTitle"] = "hideSearchBarTitle";
    Param["HideSageAnswerHeader"] = "hideSageAnswerHeader";
    Param["HideSearchBar"] = "hideSearchBar";
    Param["ClientLogLevel"] = "clientLogLevel";
    Param["ExposeTranslationIDs"] = "exposeTranslationIDs";
    Param["OverrideNativeConsole"] = "overrideConsoleLogs";
    Param["enableAskSage"] = "enableAskSage";
    Param["CollapseSearchBarInitially"] = "collapseSearchBarInitially";
    Param["DataPanelCustomGroupsAccordionInitialState"] = "dataPanelCustomGroupsAccordionInitialState";
    Param["EnableCustomColumnGroups"] = "enableCustomColumnGroups";
    Param["DateFormatLocale"] = "dateFormatLocale";
    Param["NumberFormatLocale"] = "numberFormatLocale";
    Param["CurrencyFormat"] = "currencyFormat";
    Param["Enable2ColumnLayout"] = "enable2ColumnLayout";
    Param["IsLiveboardAlwaysOn12ColLayout"] = "isLiveboardAlwaysOn12ColLayout";
    Param["IsFullAppEmbed"] = "isFullAppEmbed";
    Param["IsOnBeforeGetVizDataInterceptEnabled"] = "isOnBeforeGetVizDataInterceptEnabled";
    Param["FocusSearchBarOnRender"] = "focusSearchBarOnRender";
    Param["DisableRedirectionLinksInNewTab"] = "disableRedirectionLinksInNewTab";
    Param["HomePageSearchBarMode"] = "homePageSearchBarMode";
    Param["ShowLiveboardVerifiedBadge"] = "showLiveboardVerifiedBadge";
    Param["ShowLiveboardReverifyBanner"] = "showLiveboardReverifyBanner";
    Param["LiveboardHeaderV2"] = "isLiveboardHeaderV2Enabled";
    Param["HideIrrelevantFiltersInTab"] = "hideIrrelevantFiltersAtTabLevel";
    Param["IsEnhancedFilterInteractivityEnabled"] = "isLiveboardPermissionV2Enabled";
    Param["SpotterEnabled"] = "isSpotterExperienceEnabled";
    Param["IsUnifiedSearchExperienceEnabled"] = "isUnifiedSearchExperienceEnabled";
    Param["OverrideOrgId"] = "orgId";
    Param["OverrideHistoryState"] = "overrideHistoryState";
    Param["OauthPollingInterval"] = "oAuthPollingInterval";
    Param["IsForceRedirect"] = "isForceRedirect";
    Param["DataSourceId"] = "dataSourceId";
    Param["preAuthCache"] = "preAuthCache";
    Param["EmbedContext"] = "embedContext";
    Param["ShowSpotterLimitations"] = "showSpotterLimitations";
    Param["CoverAndFilterOptionInPDF"] = "arePdfCoverFilterPageCheckboxesEnabled";
    Param["PrimaryAction"] = "primaryAction";
    Param["isSpotterAgentEmbed"] = "isSpotterAgentEmbed";
    Param["IsLiveboardStylingAndGroupingEnabled"] = "isLiveboardStylingAndGroupingEnabled";
    Param["LiveboardGutter"] = "liveboardGutter";
    Param["IsLazyLoadingForEmbedEnabled"] = "isLazyLoadingForEmbedEnabled";
    Param["RootMarginForLazyLoad"] = "rootMarginForLazyLoad";
    Param["isPNGInScheduledEmailsEnabled"] = "isPNGInScheduledEmailsEnabled";
    Param["IsWYSIWYGLiveboardPDFEnabled"] = "isWYSIWYGLiveboardPDFEnabled";
    Param["isLiveboardXLSXCSVDownloadEnabled"] = "isLiveboardXLSXCSVDownloadEnabled";
    Param["isLiveboardAuthorMenuEnabled"] = "isLiveboardAuthorMenuEnabled";
    Param["isGranularXLSXCSVSchedulesEnabled"] = "isGranularXLSXCSVSchedulesEnabled";
    Param["isSendNowLiveboardSchedulingEnabled"] = "isSendNowLiveboardSchedulingEnabled";
    Param["isCentralizedLiveboardFilterUXEnabled"] = "isCentralizedLiveboardFilterUXEnabled";
    Param["isScopedLiveboardFilteringEnabled"] = "isScopedLiveboardFilteringEnabled";
    Param["IsPersonalizedViewsSharingEnabled"] = "isPersonalizedViewsSharingEnabled";
    Param["IsLiveboardAdHocSharingEnabled"] = "isLiveboardAdHocSharingEnabled";
    Param["IsProgrammaticFilterParameterUpdateEnabled"] = "isProgrammaticFilterParameterUpdateEnabled";
    Param["isLinkParametersEnabled"] = "isLinkParametersEnabled";
    Param["EnablePastConversationsSidebar"] = "enablePastConversationsSidebar";
    Param["UpdatedSpotterChatPrompt"] = "updatedSpotterChatPrompt";
    Param["ShowSpotterRadiance"] = "showSpotterRadiance";
    Param["DefaultQueryMode"] = "defaultQueryMode";
    Param["EnableStopAnswerGenerationEmbed"] = "enableStopAnswerGenerationEmbed";
    Param["SpotterSidebarTitle"] = "spotterSidebarTitle";
    Param["SpotterSidebarDefaultExpanded"] = "spotterSidebarDefaultExpanded";
    Param["SpotterChatRenameLabel"] = "spotterChatRenameLabel";
    Param["SpotterChatDeleteLabel"] = "spotterChatDeleteLabel";
    Param["SpotterDeleteConversationModalTitle"] = "spotterDeleteConversationModalTitle";
    Param["SpotterPastConversationAlertMessage"] = "spotterPastConversationAlertMessage";
    Param["SpotterDocumentationUrl"] = "spotterDocumentationUrl";
    Param["SpotterBestPracticesLabel"] = "spotterBestPracticesLabel";
    Param["SpotterConversationsBatchSize"] = "spotterConversationsBatchSize";
    Param["SpotterNewChatButtonTitle"] = "spotterNewChatButtonTitle";
    Param["IsThisPeriodInDateFiltersEnabled"] = "isThisPeriodInDateFiltersEnabled";
    Param["HideToolResponseCardBranding"] = "hideToolResponseCardBranding";
    Param["ToolResponseCardBrandingLabel"] = "toolResponseCardBrandingLabel";
    Param["EnableHomepageAnnouncement"] = "enableHomepageAnnouncement";
    Param["EnableLiveboardDataCache"] = "enableLiveboardDataCache";
    Param["SpotterFileUploadEnabled"] = "spotterFileUploadEnabled";
    Param["SpotterFileUploadFileTypes"] = "spotterFileUploadFileTypes";
    Param["IsStarterPromptsEnabled"] = "enableStarterPrompts";
    Param["UpdatedSpotterExperience"] = "updatedSpotterExperience";
    Param["SpotterDataSources"] = "spotterDataSources";
    Param["OpenSpotterOnLiveboardByDefault"] = "openSpotterOnLiveboardByDefault";
    Param["HideChatHeaderAvatar"] = "hideChatHeaderAvatar";
    Param["ShowAnswerEditPanel"] = "showAnswerEditPanel";
    Param["IsDarkMode"] = "isDarkMode";
    Param["RadiantThemeEnabled"] = "radiantThemeEnabled";
    Param["SpotterExperienceVersion"] = "spotterExperienceVersion";
    Param["EnableDataApps"] = "enableDataApps";
    Param["HideDataAppHeader"] = "hideDataAppHeader";
})(Param = exports.Param || (exports.Param = {}));
/**
 * ThoughtSpot application pages include actions and menu commands
 * for various user-initiated operations. These actions are represented
 * as enumeration members in the SDK. To control actions in the embedded view:
 * - disabledActions — the action is grayed out and still visible, but non-interactive
 * (user can see but not click). - hiddenActions — the action is completely removed from
 * the UI (user cannot see it at all). - visibleActions — allowlist, only these actions
 * are shown; all others are hidden.
 *
 * Use disabledActions to disable (gray out) an action.
 * Use hiddenActions to hide (fully remove) an action.
 * Use visibleActions to show only specific actions.
 * @example
 * ```js
 * const embed = new LiveboardEmbed('#tsEmbed', {
 *    ... //other embed view config
 *    visibleActions: [Action.Save, Action.Edit, Action.Present, Action.Explore],
 *    disabledActions: [Action.Download],
 *    //hiddenActions: [], // Set either this or visibleActions
 * })
 * ```
 * @example
 * ```js
 * const embed = new LiveboardEmbed('#tsEmbed', {
 *    ... //other embed view config
 *    //visibleActions: [],
 *    disabledActions: [Action.Download],
 *    hiddenActions: [Action.Edit, Action.Explore],
 * })
 * ```
 * See also link:https://developers.thoughtspot.com/docs/actions[Developer Documentation].
 */
var Action;
(function (Action) {
    /**
     * The **Add** button on a Liveboard in edit mode.
     * Controls the visibility and disabled state of the Add panel button
     * in the Liveboard edit toolbar, which allows users to add
     * visualizations, filters, parameters, and tabs.
     * @example
     * ```js
     * hiddenActions: [Action.LiveboardAddPanel]
     * // or
     * disabledActions: [Action.LiveboardAddPanel]
     * ```
     * @version SDK: 1.56.0 | ThoughtSpot Cloud: 27.1.0.cl
     */
    Action["LiveboardAddPanel"] = "liveboardAddPanel";
    /**
     *
     * The **Save** action on an Answer or Liveboard.
     * Allows users to save the changes.
     * @example
     * ```js
     * disabledActions: [Action.Save]
     * ```
     */
    Action["Save"] = "save";
    /**
     * @hidden
     */
    Action["Update"] = "update";
    /**
     * @hidden
     */
    Action["SaveUntitled"] = "saveUntitled";
    /**
     * The **Save as View** action on the Answer
     * page. Saves an Answer as a View object in the full
     * application embedding mode.
     * @example
     * ```js
     * disabledActions: [Action.SaveAsView]
     * ```
     */
    Action["SaveAsView"] = "saveAsView";
    /**
     * The **EditInputTable** action on a Liveboard
     * page. Allows users to edit an input table used in an Answer directly from
     * a Liveboard.
     * @example
     * ```js
     * disabledActions: [Action.EditInputTable]
     * ```
     * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.10.0.cl
     */
    Action["EditInputTable"] = "editInputTable";
    /**
     * The **Make a copy** action on a Liveboard or Answer
     * page. Creates a copy of the Liveboard.
     * In LiveboardEmbed, the **Make a copy** action is not available for
     * visualizations in the embedded Liveboard view.
     * In AppEmbed, the **Make a copy** action is available on both
     * Liveboards and visualizations.
     * @example
     * ```js
     * disabledActions: [Action.MakeACopy]
     * ```
     */
    Action["MakeACopy"] = "makeACopy";
    /**
     * The **Copy and Edit** action on a Liveboard.
     * This action is now replaced with `Action.MakeACopy`.
     * @example
     * ```js
     * disabledActions: [Action.EditACopy]
     * ```
     */
    Action["EditACopy"] = "editACopy";
    /**
     * The **Copy link** menu action on a Liveboard visualization.
     * Copies the visualization URL
     * @example
     * ```js
     * disabledActions: [Action.CopyLink]
     * ```
     */
    Action["CopyLink"] = "embedDocument";
    /**
     * @hidden
     */
    Action["ResetLayout"] = "resetLayout";
    /**
     * The **Schedule** menu action on a Liveboard.
     * Allows scheduling a Liveboard job, for example,
     * sending periodic notifications.
     * @example
     * ```js
     * disabledActions: [Action.Schedule]
     * ```
     */
    Action["Schedule"] = "subscription";
    /**
     * The **Manage schedules** menu action on a Liveboard.
     * Allows users to manage scheduled Liveboard jobs.
     * @example
     * ```js
     * disabledActions: [Action.SchedulesList]
     * ```
     */
    Action["SchedulesList"] = "schedule-list";
    /**
     * The **Share** action on a Liveboard, Answer, or Model.
     * Allows users to share an object with other users and groups.
     * @example
     * ```js
     * disabledActions: [Action.Share]
     * ```
     */
    Action["Share"] = "share";
    /**
     * The **Add filter** action on a Liveboard page.
     * Allows adding filters to visualizations on a Liveboard.
     * @example
     * ```js
     * disabledActions: [Action.AddFilter]
     * ```
     */
    Action["AddFilter"] = "addFilter";
    /**
     * The **Sync** parent menu on the Liveboard page `...` menu.
     * It groups **Sync to Slack** and **Sync to Teams**.
     * `hiddenActions` removes the menu, and `disabledActions` disables it.
     * @version SDK: 1.56.0 | ThoughtSpot Cloud: 27.1.0.cl
     * @example
     * ```js
     * disabledActions: [Action.Sync]
     * ```
     */
    Action["Sync"] = "sync";
    /**
     * The **Remove verification** menu action on a verified Liveboard.
     * Allows users to remove the verified status from a Liveboard.
     * @version SDK: 1.56.0 | ThoughtSpot Cloud: 27.1.0.cl
     * @example
     * ```js
     * disabledActions: [Action.RemoveVerification]
     * ```
     */
    Action["RemoveVerification"] = "removeVerification";
    /**
     * The **Schedule** parent menu on the Liveboard page `...` menu.
     * It groups **Create schedule** and **Manage schedules**.
     * `hiddenActions` removes the menu, and `disabledActions` disables it.
     * @version SDK: 1.56.0 | ThoughtSpot Cloud: 27.1.0.cl
     * @example
     * ```js
     * disabledActions: [Action.ScheduleGroup]
     * ```
     */
    Action["ScheduleGroup"] = "scheduleGroup";
    /**
     * The **Author** parent menu on the Liveboard page `...` menu.
     * It groups the Liveboard author actions - **Request verification**,
     * **Withdraw verification**, **Mark as verified**, **Remove verification**,
     * **Publish** and **Translate Liveboard**.
     * `hiddenActions` removes the menu, and `disabledActions` disables it.
     *
     * Hiding a child on its own still leaves the **Author** menu in place. To
     * remove the whole group, hide `Action.Author`.
     * @version SDK: 1.56.0 | ThoughtSpot Cloud: 27.1.0.cl
     * @example
     * ```js
     * disabledActions: [Action.Author]
     * ```
     */
    Action["Author"] = "author";
    /**
     * The **Translate Liveboard** toggle in the **Author** menu on the
     * Liveboard page `...` menu. Turns the per-Liveboard translation on or
     * off for a Liveboard the current user authored.
     * @version SDK: 1.56.0 | ThoughtSpot Cloud: 27.1.0.cl
     * @example
     * ```js
     * disabledActions: [Action.TranslateLiveboard]
     * ```
     */
    Action["TranslateLiveboard"] = "translateLiveboard";
    /**
     * The **Add Data Panel Objects** action on the data panel v2.
     * Allows to show action menu to add different objects (such as
     * formulas, Parameters) in data panel new experience.
     * @example
     * ```js
     * disabledActions: [Action.AddDataPanelObjects]
     * ```
     * @version SDK: 1.32.0 | ThoughtSpot: 10.0.0.cl, 10.1.0.sw
     */
    Action["AddDataPanelObjects"] = "addDataPanelObjects";
    /**
     * The filter configuration options for a Liveboard.
     * The configuration options are available when adding
     * filters on a Liveboard.
     *
     * @example
     * ```js
     * disabledActions: [Action.ConfigureFilter]
     * ```
     */
    Action["ConfigureFilter"] = "configureFilter";
    /**
     * The **Collapse data sources** icon on the Search page.
     * Collapses the panel showing data sources.
     *
     * @example
     * ```js
     * disabledActions: [Action.CollapseDataPanel]
     * ```
     * @version SDK: 1.1.0 | ThoughtSpot Cloud: ts7.may.cl, 8.4.1.sw
     */
    Action["CollapseDataSources"] = "collapseDataSources";
    /**
     * The **Collapse data panel** icon on the Search page.
     * Collapses the data panel view.
     *
     * @version SDK: 1.34.0 | ThoughtSpot Cloud: 10.3.0.cl
     *
     * @example
     * ```js
     * disabledActions: [Action.CollapseDataPanel]
     * ```
     */
    Action["CollapseDataPanel"] = "collapseDataPanel";
    /**
     * The **Choose sources** button on Search page.
     * Allows selecting data sources for search queries.
     * @example
     * ```js
     * disabledActions: [Action.ChooseDataSources]
     * ```
     */
    Action["ChooseDataSources"] = "chooseDataSources";
    /**
     * The **Create formula** action on a Search or Answer page.
     * Allows adding formulas to an Answer.
     * @example
     * ```js
     * disabledActions: [Action.AddFormula]
     * ```
     */
    Action["AddFormula"] = "addFormula";
    /**
     * The **Add parameter** action on a Liveboard or Answer.
     * Allows adding Parameters to a Liveboard or Answer.
     * @example
     * ```js
     * disabledActions: [Action.AddParameter]
     * ```
     */
    Action["AddParameter"] = "addParameter";
    /**
     * The **Add Column Set** action on a Answer.
     * Allows adding column sets to a Answer.
     * @example
     * ```js
     * disabledActions: [Action.AddColumnSet]
     * ```
     * @version SDK: 1.32.0 | ThoughtSpot: 10.0.0.cl, 10.1.0.sw
     */
    Action["AddColumnSet"] = "addSimpleCohort";
    /**
     * The **Add Query Set** action on a Answer.
     * Allows adding query sets to a Answer.
     * @example
     * ```js
     * disabledActions: [Action.AddQuerySet]
     * ```
     * @version SDK: 1.32.0 | ThoughtSpot: 10.0.0.cl, 10.1.0.sw
     */
    Action["AddQuerySet"] = "addAdvancedCohort";
    /**
     * @hidden
     */
    Action["SearchOnTop"] = "searchOnTop";
    /**
     * The **SpotIQ analyze** menu action on a visualization or
     * Answer page.
     * @example
     * ```js
     * disabledActions: [Action.SpotIQAnalyze]
     * ```
     */
    Action["SpotIQAnalyze"] = "spotIQAnalyze";
    /**
     * @hidden
     */
    Action["ExplainInsight"] = "explainInsight";
    /**
     * @hidden
     */
    Action["SpotIQFollow"] = "spotIQFollow";
    /**
     * The Share action for a Liveboard visualization.
     */
    Action["ShareViz"] = "shareViz";
    /**
     * @hidden
     */
    Action["ReplaySearch"] = "replaySearch";
    /**
     * The **Show underlying data** menu action on a
     * visualization or Answer page.
     * Displays detailed information and raw data
     * for a given visualization.
     * @example
     * ```js
     * disabledActions: [Action.ShowUnderlyingData]
     * ```
     */
    Action["ShowUnderlyingData"] = "showUnderlyingData";
    /**
     * The **Download** menu action on Liveboard
     * visualizations and Answers.
     * Allows downloading a visualization or Answer.
     * @example
     * ```js
     * disabledActions: [Action.DownloadAsPng]
     * ```
     */
    Action["Download"] = "download";
    /**
     * The **Download** > **PNG** menu action for charts on a Liveboard
     * or Answer page.
     * Downloads a visualization or Answer as a PNG file.
     * @example
     * ```js
     * disabledActions: [Action.DownloadAsPng]
     * ```
     */
    Action["DownloadAsPng"] = "downloadAsPng";
    /**
     *
     *The **Download PDF** action that downloads a Liveboard,
     * visualization, or Answer as a PDF file.
     *
     * **NOTE**: The **Download** > **PDF** option is available for
     * tables in visualizations and Answers.
     * @example
     * ```js
     * disabledActions: [Action.DownloadAsPdf]
     * ```
     */
    Action["DownloadAsPdf"] = "downloadAsPdf";
    /**
     * The **Download** > **CSV** menu action for tables on a Liveboard
     * or Answer page.
     * Downloads a visualization or Answer in the XLSX format.
     * @example
     * ```js
     * disabledActions: [Action.DownloadAsCsv]
     * ```
     */
    Action["DownloadAsCsv"] = "downloadAsCSV";
    /**
     * The **Download** > **XLSX** menu action for tables on a Liveboard
     * or Answer page.
     * Downloads a visualization or Answer in the XLSX format.
     * @example
     * ```js
     * disabledActions: [Action.DownloadAsXlsx]
     * ```
     */
    Action["DownloadAsXlsx"] = "downloadAsXLSX";
    /**
     * The **Download Liveboard** menu action on a Liveboard.
     * Allows downloading the entire Liveboard.
     * @example
     * ```js
     * disabledActions: [Action.DownloadLiveboard]
     * ```
     * @version SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     */
    Action["DownloadLiveboard"] = "downloadLiveboard";
    /**
     * The **Download Liveboard as Continuous PDF** menu action on a Liveboard.
     * Allows downloading the entire Liveboard as a continuous PDF.
     * @example
     * ```js
     * disabledActions: [Action.DownloadLiveboardAsContinuousPDF]
     * ```
     * @version SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     */
    Action["DownloadLiveboardAsContinuousPDF"] = "downloadLiveboardAsContinuousPDF";
    /**
     * The Download Liveboard as A4 PDF menu action on a Liveboard.
     * Allows downloading the entire Liveboard as an A4 PDF.
     * Requires {@link Action.DownloadLiveboard} as a parent action when
     * {@link LiveboardViewConfig.isLiveboardXLSXCSVDownloadEnabled} or
     * {@link LiveboardViewConfig.isContinuousLiveboardPDFEnabled} flags are enabled.
     * Use this instead of {@link Action.DownloadAsPdf} when either flag is on.
     * @version SDK: 1.50.0 | ThoughtSpot Cloud: 26.7.0.cl
     * @example
     * ```js
     * disabledActions: [Action.DownloadLiveboardAsA4Pdf]
     * ```
     */
    Action["DownloadLiveboardAsA4Pdf"] = "downloadLiveboardAsA4Pdf";
    /**
     * The **Download Liveboard as XLSX** menu action on a Liveboard.
     * Allows downloading the entire Liveboard as an XLSX file.
     * @example
     * ```js
     * disabledActions: [Action.DownloadLiveboardAsXlsx]
     * ```
     * @version SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     */
    Action["DownloadLiveboardAsXlsx"] = "downloadLiveboardAsXlsx";
    /**
     * The **Download Liveboard as CSV** menu action on a Liveboard.
     * Allows downloading the entire Liveboard as a CSV file.
     * @example
     * ```js
     * disabledActions: [Action.DownloadLiveboardAsCsv]
     * ```
     * @version SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     */
    Action["DownloadLiveboardAsCsv"] = "downloadLiveboardAsCsv";
    /**
     * @hidden
     */
    Action["DownloadTrace"] = "downloadTrace";
    /**
     * The **Export TML** menu action on a Liveboard, Answer, and
     * the Data Workspace pages for data objects and connections.
     *
     * Allows exporting an object as a TML file.
     *
     * @example
     * ```js
     * disabledActions: [Action.ExportTML]
     * ```
     */
    Action["ExportTML"] = "exportTSL";
    /**
     * The **Import TML** menu action on the
     * *Data Workspace* > *Utilities* page.
     * Imports TML representation of ThoughtSpot objects.
     * @example
     * ```js
     * disabledActions: [Action.ImportTML]
     * ```
     */
    Action["ImportTML"] = "importTSL";
    /**
     * The **Update TML** menu action for Liveboards and Answers.
     * Updates TML representation of ThoughtSpot objects.
     * @example
     * ```js
     * disabledActions: [Action.UpdateTML]
     * ```
     */
    Action["UpdateTML"] = "updateTSL";
    /**
     * The **Edit TML** menu action for Liveboards and Answers.
     * Opens the TML editor.
     * @example
     * ```js
     * disabledActions: [Action.EditTML]
     * ```
     */
    Action["EditTML"] = "editTSL";
    /**
     * The **Present** menu action for Liveboards, Answers and DataApps.
     * Allows presenting a Liveboard or visualization in
     * slideshow mode.
     * @example
     * ```js
     * disabledActions: [Action.Present]
     * ```
     */
    Action["Present"] = "present";
    /**
     * The visualization tile resize option.
     * Also available via More `...` options menu on a visualization.
     * Allows resizing visualization tiles and switching
     * between different preset layout option.
     *
     * @example
     * ```js
     * disabledActions: [Action.ToggleSize]
     * ```
     */
    Action["ToggleSize"] = "toggleSize";
    /**
     * The *Edit* action on the Liveboard page and in the
     * visualization menu.
     * Opens a Liveboard or visualization in edit mode.
     *
     * Controls both surfaces together. To target one surface only, use
     * {@link Action.EditLiveboard} or {@link Action.EditVisualization}.
     * @example
     * ```js
     * disabledActions: [Action.Edit]
     * ```
     */
    Action["Edit"] = "edit";
    /**
     * The *Edit* action on the Liveboard page only.
     * Opens a Liveboard in edit mode.
     *
     * Does not affect the *Edit* action in the visualization menu; use
     * {@link Action.EditVisualization} for that, or {@link Action.Edit} to
     * control both surfaces together.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * disabledActions: [Action.EditLiveboard]
     * ```
     */
    Action["EditLiveboard"] = "editLiveboard";
    /**
     * The *Edit* action in the visualization `...` menu only.
     * Opens a visualization in the editor.
     *
     * Does not affect the *Edit* action on the Liveboard page; use
     * {@link Action.EditLiveboard} for that, or {@link Action.Edit} to
     * control both surfaces together.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * disabledActions: [Action.EditVisualization]
     * ```
     */
    Action["EditVisualization"] = "editVisualization";
    /**
     * The text edit option for Liveboard and visualization titles.
     * @example
     * ```js
     * disabledActions: [Action.EditTitle]
     * ```
     */
    Action["EditTitle"] = "editTitle";
    /**
     * The **Delete** action on a Liveboard, *Liveboards* and
     * *Answers* list pages in full application embedding.
     *
     * @example
     * ```js
     * disabledActions: [Action.Remove]
     * ```
     */
    Action["Remove"] = "delete";
    /**
     * @hidden
     */
    Action["Ungroup"] = "ungroup";
    /**
     * @hidden
     */
    Action["Describe"] = "describe";
    /**
     * @hidden
     */
    Action["Relate"] = "relate";
    /**
     * @hidden
     */
    Action["CustomizeHeadlines"] = "customizeHeadlines";
    /**
     * @hidden
     */
    Action["PinboardInfo"] = "pinboardInfo";
    /**
     * The **Show Liveboard details** menu action on a Liveboard.
     * Displays details such as the name, description, and
     * author of the Liveboard, and timestamp of Liveboard creation
     * and update.
     * @example
     * ```js
     * disabledActions: [Action.LiveboardInfo]
     * ```
     */
    // eslint-disable-next-line @typescript-eslint/no-duplicate-enum-values
    Action["LiveboardInfo"] = "pinboardInfo";
    /**
     * @hidden
     */
    Action["SendAnswerFeedback"] = "sendFeedback";
    /**
     * @hidden
     */
    Action["DownloadEmbraceQueries"] = "downloadEmbraceQueries";
    /**
     * The **Pin** menu action on an Answer or
     * Search results page.
     * @example
     * ```js
     * disabledActions: [Action.Pin]
     * ```
     */
    Action["Pin"] = "pin";
    /**
     * @hidden
     */
    Action["AnalysisInfo"] = "analysisInfo";
    /**
     * The **Schedule** menu action on a Liveboard.
     * Allows scheduling a Liveboard job.
     * @example
     * ```js
     * disabledActions: [Action.Subscription]
     * ```
     */
    // eslint-disable-next-line @typescript-eslint/no-duplicate-enum-values
    Action["Subscription"] = "subscription";
    /**
     * The **Explore** action on Liveboard visualizations
     * @example
     * ```js
     * disabledActions: [Action.Explore]
     * ```
     */
    Action["Explore"] = "explore";
    /**
     * The contextual menu action to include a specific data point
     * when drilling down a table or chart on an Answer.
     *
     * @example
     * ```js
     * disabledActions: [Action.DrillInclude]
     * ```
     */
    Action["DrillInclude"] = "context-menu-item-include";
    /**
     * The contextual menu action to exclude a specific data point
     * when drilling down a table or chart on an Answer.
     * @example
     * ```js
     * disabledActions: [Action.DrillInclude]
     * ```
     */
    Action["DrillExclude"] = "context-menu-item-exclude";
    /**
     * The **Copy to clipboard** menu action on tables in an Answer
     * or Liveboard.
     * Copies the selected data point.
     * @example
     * ```js
     * disabledActions: [Action.CopyToClipboard]
     * ```
     */
    Action["CopyToClipboard"] = "context-menu-item-copy-to-clipboard";
    Action["CopyAndEdit"] = "context-menu-item-copy-and-edit";
    /**
     * @hidden
     */
    Action["DrillEdit"] = "context-menu-item-edit";
    Action["EditMeasure"] = "context-menu-item-edit-measure";
    Action["Separator"] = "context-menu-item-separator";
    /**
     * The **Drill down** menu action on Answers and Liveboard
     * visualizations.
     * Allows drilling down to a specific data point on a chart or table.
     * @example
     * ```js
     * disabledActions: [Action.DrillDown]
     * ```
     */
    Action["DrillDown"] = "DRILL";
    /**
     * The request access action on Liveboards.
     * Allows users with view permissions to request edit access to a Liveboard.
     * @example
     * ```js
     * disabledActions: [Action.RequestAccess]
     * ```
     */
    Action["RequestAccess"] = "requestAccess";
    /**
     * Controls the display and availability of the **Query visualizer** and
     * **Query SQL** buttons in the Query details panel on the Answer page.
     *
     * **Query visualizer** - Displays the tables and filters used in the search query.
     * **Query SQL** - Displays the SQL statements used to retrieve data for the query.
     *
     * Note: This action ID only affects the visibility of the buttons within the
     * Query details panel. It does not control the visibility
     * of the query details icon on the Answer page.
     * @example
     * ```js
     * disabledActions: [Action.QueryDetailsButtons]
     * ```
     */
    Action["QueryDetailsButtons"] = "queryDetailsButtons";
    /**
     * The **Delete** action for Answers in the full application
     * embedding mode.
     * @example
     * ```js
     * disabledActions: [Action.AnswerDelete]
     * ```
     * @version SDK: 1.9.0 | ThoughtSpot: 8.1.0.cl, 8.4.1.sw
     */
    Action["AnswerDelete"] = "onDeleteAnswer";
    /**
     * The chart switcher icon on Answer page and
     * visualizations in edit mode.
     * Allows switching to the table or chart mode
     * when editing a visualization.
     * @example
     * ```js
     * disabledActions: [Action.AnswerChartSwitcher]
     * ```
     * @version SDK: 1.9.0 | ThoughtSpot: 8.1.0.cl, 8.4.1.sw
     */
    Action["AnswerChartSwitcher"] = "answerChartSwitcher";
    /**
     * The Favorites icon (*) for Answers,
     * Liveboard, and data objects like Model,
     * Tables and Views.
     * Allows adding an object to the user's favorites list.
     * @example
     * ```js
     * disabledActions: [Action.AddToFavorites]
     * ```
     * @version SDK: 1.9.0 | ThoughtSpot: 8.1.0.cl, 8.4.1.sw
     */
    Action["AddToFavorites"] = "addToFavorites";
    /**
     * Remove from Favorites option in home page v3 sidebar.
     * Allows removing an object from the user's favorites list from home-page v3 sidebar.
     * @version SDK: 1.51.0 | ThoughtSpot Cloud: 26.8.0.cl
     * @example
     * ```js
     * disabledActions: [Action.RemoveFromFavorites]
     * ```
     */
    Action["RemoveFromFavorites"] = "removeFromFavorites";
    /**
     * The edit icon on Liveboards (Classic experience).
     * @example
     * ```js
     * disabledActions: [Action.EditDetails]
     * ```
     * @version SDK: 1.9.0 | ThoughtSpot: 8.1.0.cl, 8.4.1.sw
     */
    Action["EditDetails"] = "editDetails";
    /**
     * The *Create alert* action for KPI charts.
     * Allows users to schedule threshold-based alerts
     * for KPI charts.
     * @example
     * ```js
     * disabledActions: [Action.CreateMonitor]
     * ```
     * @version SDK: 1.11.0 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     */
    Action["CreateMonitor"] = "createMonitor";
    /**
     * @version SDK: 1.11.1 | ThoughtSpot: 8.3.0.cl, 8.4.1.sw
     * @deprecated This action is deprecated. It was used for reporting errors.
     * @example
     * ```js
     * disabledActions: [Action.ReportError]
     * ```
     */
    Action["ReportError"] = "reportError";
    /**
     * The **Sync to sheets** action on Answers and Liveboard visualizations.
     * Allows sending data to a Google Sheet.
     * @example
     * ```js
     * disabledActions: [Action.SyncToSheets]
     * ```
     * @version SDK: 1.18.0 | ThoughtSpot: 8.10.0.cl, 9.0.1.sw
     */
    Action["SyncToSheets"] = "sync-to-sheets";
    /**
     * The **Sync to other apps** action on Answers and Liveboard visualizations.
     * Allows sending data to third-party apps like Slack, Salesforce,
     * Microsoft Teams, and so on.
     * @example
     * ```js
     * disabledActions: [Action.SyncToOtherApps]
     * ```
     * @version SDK: 1.18.0 | ThoughtSpot: 8.10.0.cl, 9.0.1.sw
     */
    Action["SyncToOtherApps"] = "sync-to-other-apps";
    /**
     * The **Manage pipelines** action on Answers and Liveboard visualizations.
     * Allows users to manage data sync pipelines to third-party apps.
     * @example
     * ```js
     * disabledActions: [Action.ManagePipelines]
     * ```
     * @version SDK: 1.18.0 | ThoughtSpot: 8.10.0.cl, 9.0.1.sw
     */
    Action["ManagePipelines"] = "manage-pipeline";
    /**
     * The **Filter** action on Liveboard visualizations.
     * Allows users to apply cross-filters on a Liveboard.
     * @example
     * ```js
     * disabledActions: [Action.CrossFilter]
     * ```
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl, 9.8.0.sw
     */
    Action["CrossFilter"] = "context-menu-item-cross-filter";
    /**
     * The **Sync to Slack** action on Liveboard visualizations.
     * Allows sending data to third-party apps like Slack.
     * @example
     * ```js
     * disabledActions: [Action.SyncToSlack]
     * ```
     * @version SDK: 1.32.0 | ThoughtSpot Cloud: 10.1.0.cl
     */
    Action["SyncToSlack"] = "syncToSlack";
    /**
     * The **Sync to Teams** action on Liveboard visualizations.
     * Allows sending data to third-party apps like Microsoft Teams.
     * @example
     * ```js
     * disabledActions: [Action.SyncToTeams]
     * ```
     * @version SDK: 1.32.0 | ThoughtSpot Cloud: 10.1.0.cl
     */
    Action["SyncToTeams"] = "syncToTeams";
    /**
     * The **Remove** action that appears when cross filters are applied
     * on a Liveboard.
     * Removes filters applied to a visualization.
     * @example
     * ```js
     * disabledActions: [Action.RemoveCrossFilter]
     * ```
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl, 9.5.1.sw
     */
    Action["RemoveCrossFilter"] = "context-menu-item-remove-cross-filter";
    /**
     * The **Aggregate** option in the chart axis or the
     * table column customization menu.
     * Provides aggregation options to analyze the data on a chart or table.
     * @example
     * ```js
     * disabledActions: [Action.AxisMenuAggregate]
     * ```
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl, 9.5.1.sw
     */
    Action["AxisMenuAggregate"] = "axisMenuAggregate";
    /**
     * The **Time bucket** option in the chart axis or table column
     * customization menu.
     * Allows defining time metric for date comparison.
     * @example
     * ```js
     * disabledActions: [Action.AxisMenuTimeBucket]
     * ```
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl, 9.5.1.sw
     */
    Action["AxisMenuTimeBucket"] = "axisMenuTimeBucket";
    /**
     * The **Filter** action in the chart axis or table column
     * customization menu.
     * Allows adding, editing, or removing filters.
     *
     * @example
     * ```js
     * disabledActions: [Action.AxisMenuFilter]
     * ```
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl, 9.5.1.sw
     */
    Action["AxisMenuFilter"] = "axisMenuFilter";
    /**
     * The **Conditional formatting** action on chart or table.
     * Allows adding rules for conditional formatting of data
     * points on a chart or table.
     * @example
     * ```js
     * disabledActions: [Action.AxisMenuConditionalFormat]
     * ```
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl, 9.5.1.sw
     */
    Action["AxisMenuConditionalFormat"] = "axisMenuConditionalFormat";
    /**
     * The **Sort** menu action on a table or chart axis
     * Sorts data in ascending or descending order.
     * Allows adding, editing, or removing filters.
     * @example
     * ```js
     * disabledActions: [Action.AxisMenuConditionalFormat]
     * ```
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl, 9.5.1.sw
     */
    Action["AxisMenuSort"] = "axisMenuSort";
    /**
     * The **Group** option in the chart axis or table column
     * customization menu.
     * Allows grouping data points if the axes use the same
     * unit of measurement and a similar scale.
     * @example
     * ```js
     * disabledActions: [Action.AxisMenuGroup]
     * ```
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl, 9.5.1.sw
     */
    Action["AxisMenuGroup"] = "axisMenuGroup";
    /**
     * The **Position** option in the axis customization menu.
     * Allows changing the position of the axis to the
     * left or right side of the chart.
     * @example
     * ```js
     * disabledActions: [Action.AxisMenuPosition]
     * ```
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl, 9.5.1.sw
     */
    Action["AxisMenuPosition"] = "axisMenuPosition";
    /**
     * The **Rename** option in the chart axis or table column customization menu.
     * Renames the axis label on a chart or the column header on a table.
     * @example
     * ```js
     * disabledActions: [Action.AxisMenuRename]
     * ```
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl, 9.5.1.sw
     */
    Action["AxisMenuRename"] = "axisMenuRename";
    /**
     * The **Edit** action in the axis customization menu.
     * Allows editing the axis name, position, minimum and maximum values,
     * and format of a column.
     * @example
     * ```js
     * disabledActions: [Action.AxisMenuEdit]
     * ```
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl, 9.5.1.sw
     */
    Action["AxisMenuEdit"] = "axisMenuEdit";
    /**
     * The **Number format** action to customize the format of
     * the data labels on a chart or table.
     * @example
     * ```js
     * disabledActions: [Action.AxisMenuNumberFormat]
     * ```
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl, 9.5.1.sw
     */
    Action["AxisMenuNumberFormat"] = "axisMenuNumberFormat";
    /**
     * The **Text wrapping** action on a table.
     * Wraps or clips column text on a table.
     * @example
     * ```js
     * disabledActions: [Action.AxisMenuTextWrapping]
     * ```
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl, 9.5.1.sw
     */
    Action["AxisMenuTextWrapping"] = "axisMenuTextWrapping";
    /**
     * The **Remove** action in the chart axis or table column
     * customization menu.
     * Removes the data labels from a chart or the column of a
     * table visualization.
     * @example
     * ```js
     * disabledActions: [Action.AxisMenuRemove]
     * ```
     * @version SDK: 1.21.0 | ThoughtSpot: 9.2.0.cl, 9.5.1.sw
     */
    Action["AxisMenuRemove"] = "axisMenuRemove";
    /**
     * The **Compare with** action in the chart axis customization menu.
     * Allows comparing data across dimensions or measures.
     * @example
     * ```js
     * disabledActions: [Action.AxisMenuCompare]
     * ```
     * @version SDK: 1.50.0 | ThoughtSpot: 26.7.0.cl
     */
    Action["AxisMenuCompare"] = "axisMenuCompare";
    /**
     * The **Merge with** action in the chart axis customization menu.
     * Allows merging data across dimensions or measures.
     * @example
     * ```js
     * disabledActions: [Action.AxisMenuMerge]
     * ```
     * @version SDK: 1.50.0 | ThoughtSpot: 26.7.0.cl
     */
    Action["AxisMenuMerge"] = "axisMenuMerge";
    /**
     * @hidden
     */
    Action["InsertInToSlide"] = "insertInToSlide";
    /**
     * The **Rename** menu action on Liveboards and visualizations.
     * Allows renaming a Liveboard or visualization.
     * @example
     * ```js
     * disabledActions: [Action.RenameModalTitleDescription]
     * ```
     * @version SDK: 1.23.0 | ThoughtSpot: 9.4.0.cl, 9.8.0.sw
     */
    Action["RenameModalTitleDescription"] = "renameModalTitleDescription";
    /**
     * The *Request verification* action on a Liveboard.
     * Initiates a request for Liveboard verification.
     * @example
     * ```js
     * disabledActions: [Action.RequestVerification]
     * ```
     * @version SDK: 1.25.0 | ThoughtSpot: 9.6.0.cl, 10.1.0.sw
     */
    Action["RequestVerification"] = "requestVerification";
    /**
     *
     * Allows users to mark a Liveboard as verified.
     * @example
     * ```js
     * disabledActions: [Action.MarkAsVerified]
     * ```
     * @version SDK: 1.25.0 | ThoughtSpot: 9.6.0.cl, 10.1.0.sw
     */
    Action["MarkAsVerified"] = "markAsVerified";
    /**
     * The **Add Tab** action on a Liveboard.
     * Allows adding a new tab to a Liveboard view.
     * @example
     * ```js
     * disabledActions: [Action.AddTab]
     * ```
     * @version SDK: 1.26.0 | ThoughtSpot: 9.7.0.cl, 9.8.0.sw
     */
    Action["AddTab"] = "addTab";
    /**
     *
     * Initiates contextual change analysis on KPI charts.
     * @example
     * ```js
     * disabledActions: [Action.EnableContextualChangeAnalysis]
     * ```
     * @version SDK: 1.25.0 | ThoughtSpot Cloud: 9.6.0.cl
     */
    Action["EnableContextualChangeAnalysis"] = "enableContextualChangeAnalysis";
    /**
     * Action ID to hide or disable Iterative Change Analysis option
     * in the contextual change analysis Insight charts context menu.
     *
     * @example
     * ```js
     * disabledActions: [Action.EnableIterativeChangeAnalysis]
     * ```
     * @version SDK: 1.41.0 | ThoughtSpot Cloud: 9.12.0.cl
     */
    Action["EnableIterativeChangeAnalysis"] = "enableIterativeChangeAnalysis";
    /**
     * Action ID to hide or disable Natural Language Search query.
     *
     * @example
     * ```js
     * disabledActions: [Action.ShowSageQuery]
     * ```
     * @version SDK: 1.26.0 | ThoughtSpot Cloud: 9.7.0.cl
     */
    Action["ShowSageQuery"] = "showSageQuery";
    /**
     *
     * Action ID to hide or disable the edit option for the
     * results generated from the
     * Natural Language Search query.
     *
     * @example
     * ```js
     * disabledActions: [Action.EditSageAnswer]
     * ```
     * @version SDK: 1.26.0 | ThoughtSpot Cloud: 9.7.0.cl
     */
    Action["EditSageAnswer"] = "editSageAnswer";
    /**
     * The feedback widget for AI-generated Answers.
     * Allows users to send feedback on the Answers generated
     * from a Natural Language Search query.
     *
     * @example
     * ```js
     * disabledActions: [Action.SageAnswerFeedback]
     * ```
     * @version SDK: 1.26.0 | ThoughtSpot: 9.7.0.cl
     */
    Action["SageAnswerFeedback"] = "sageAnswerFeedback";
    /**
     *
     * @example
     * ```js
     * disabledActions: [Action.ModifySageAnswer]
     * ```
     * @version SDK: 1.26.0 | ThoughtSpot: 9.7.0.cl
     */
    Action["ModifySageAnswer"] = "modifySageAnswer";
    /**
     * The **Move to Tab** menu action on visualizations in Liveboard edit mode.
     * Allows moving a visualization to a different tab.
     * @example
     * ```js
     * disabledActions: [Action.MoveToTab]
     * ```
     */
    Action["MoveToTab"] = "onContainerMove";
    /**
     * The **Manage Alerts** menu action on KPI visualizations.
     * Allows creating, viewing, and editing monitor
     * alerts for a KPI chart.
     *
     * @example
     * ```js
     * disabledActions: [Action.ManageMonitor]
     * ```
     */
    Action["ManageMonitor"] = "manageMonitor";
    /**
     * The Liveboard Personalised Views dropdown.
     * Allows navigating to a personalized Liveboard View.
     * This action is deprecated. Use {@link Action.PersonalizedViewsDropdown} instead.
     *  @example
     * ```js
     * disabledActions: [Action.PersonalisedViewsDropdown]
     * ```
     *  @version SDK: 1.26.0 | ThoughtSpot: 9.7.0.cl, 10.1.0.sw
     * @deprecated SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     */
    Action["PersonalisedViewsDropdown"] = "personalisedViewsDropdown";
    /**
     * The Liveboard Personalized Views dropdown.
     * Allows navigating to a personalized Liveboard View.
     *
     * Controls every option in the dropdown together. To target one option
     * only, use {@link Action.SwitchPersonalizedView},
     * {@link Action.SavePersonalizedView}, {@link Action.ManagePersonalizedViews}
     * or {@link Action.ResetPersonalizedView}.
     *  @example
     * ```js
     * disabledActions: [Action.PersonalizedViewsDropdown]
     * ```
     * @version SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     */
    Action["PersonalizedViewsDropdown"] = "personalisedViewsDropdown";
    /**
     * Action ID for show or hide the user details on a
     * Liveboard (Recently visited / social proof)
     *  @example
     * ```js
     * disabledActions: [Action.LiveboardUsers]
     * ```
     *  @version SDK: 1.26.0 | ThoughtSpot: 9.7.0.cl, 10.1.0.sw
     */
    Action["LiveboardUsers"] = "liveboardUsers";
    /**
     * Action ID for the Parent TML action
     * The parent action **TML** must be included to access TML-related options
     * within the cascading menu (specific to the Answer page)
     * @example
     * ```js
     * // to include specific TML actions
     * visibleActions: [Action.TML, Action.ExportTML, Action.EditTML]
     *
     * ```
     * @example
     * ```js
     * hiddenAction: [Action.TML] // hide all TML actions
     * disabledActions: [Action.TML] // to disable all TML actions
     * ```
     * @version SDK: 1.28.3 | ThoughtSpot: 9.12.0.cl, 10.1.0.sw
     */
    Action["TML"] = "tml";
    /**
     * The **Create Liveboard* action on
     * the Liveboards page and the Pin modal.
     * Allows users to create a Liveboard.
     *
     * @example
     * ```js
     * hiddenAction: [Action.CreateLiveboard]
     * disabledActions: [Action.CreateLiveboard]
     * ```
     * @version SDK: 1.32.0 | ThoughtSpot: 10.1.0.cl, 10.1.0.sw
     */
    Action["CreateLiveboard"] = "createLiveboard";
    /**
     * Action ID for to hide or disable the
     * Verified Liveboard banner.
     *  @example
     * ```js
     * hiddenAction: [Action.VerifiedLiveboard]
     * ```
     *  @version SDK: 1.29.0 | ThoughtSpot: 9.10.0.cl, 10.1.0.sw
     */
    Action["VerifiedLiveboard"] = "verifiedLiveboard";
    /**
     * Action ID for the *Ask Sage* In Natural Language Search embed,
     * *Spotter* in Liveboard, full app, and Spotter embed.
     *
     * Allows initiating a conversation with ThoughtSpot AI analyst.
     *
     *  @example
     * ```js
     * hiddenAction: [Action.AskAi]
     * ```
     *  @version SDK: 1.29.0 | ThoughtSpot Cloud: 9.12.0.cl
     */
    Action["AskAi"] = "AskAi";
    /**
     * The **Add KPI to Watchlist** action on Home page watchlist.
     * Adds a KPI chart to the watchlist on the Home page.
     * @example
     * ```js
     * disabledActions: [Action.AddToWatchlist]
     * ```
     * @version SDK: 1.27.9 | ThoughtSpot Cloud: 9.12.5.cl
     */
    Action["AddToWatchlist"] = "addToWatchlist";
    /**
     * The **Remove from watchlist** menu action on KPI watchlist.
     * Removes a KPI chart from the watchlist on the Home page.
     * @example
     * ```js
     * disabledActions: [Action.RemoveFromWatchlist]
     * ```
     * @version SDK: 1.27.9 | ThoughtSpot: 9.12.5.cl
     */
    Action["RemoveFromWatchlist"] = "removeFromWatchlist";
    /**
     * The **Organize Favourites** action on Homepage
     * *Favorites* module.
     * This action is deprecated. Use {@link Action.OrganizeFavorites} instead.
     *
     * @example
     * ```js
     * disabledActions: [Action.OrganiseFavourites]
     * ```
     * @version SDK: 1.32.0 | ThoughtSpot: 10.0.0.cl
     * @deprecated SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     */
    Action["OrganiseFavourites"] = "organiseFavourites";
    /**
     * The **Organize Favorites** action on Homepage
     * *Favorites* module.
     *
     * @example
     * ```js
     * disabledActions: [Action.OrganizeFavorites]
     * ```
     * @version SDK: 1.48.0 | ThoughtSpot: 26.5.0.cl
     */
    Action["OrganizeFavorites"] = "organiseFavourites";
    /**
     * The **AI Highlights** action on a Liveboard.
     *
     *  @example
     * ```js
     * hiddenAction: [Action.AIHighlights]
     * ```
     *  @version SDK: 1.27.10 | ThoughtSpot Cloud: 9.12.5.cl
     */
    Action["AIHighlights"] = "AIHighlights";
    /**
     * The *Edit* action on the *Liveboard Schedules* page
     * (new Homepage experience).
     * Allows editing Liveboard schedules.
     *
     * @example
     * ```js
     * disabledActions: [Action.EditScheduleHomepage]
     * ```
     *  @version SDK: 1.34.0 | ThoughtSpot Cloud: 10.3.0.cl
     */
    Action["EditScheduleHomepage"] = "editScheduleHomepage";
    /**
     * The *Pause* action on the *Liveboard Schedules* page
     * Pauses a scheduled Liveboard job.
     * @example
     * ```js
     * disabledActions: [Action.PauseScheduleHomepage]
     * ```
     *  @version SDK: 1.34.0 | ThoughtSpot Cloud: 10.3.0.cl
     */
    Action["PauseScheduleHomepage"] = "pauseScheduleHomepage";
    /**
     * The **View run history** action **Liveboard Schedules** page.
     * Allows viewing schedule run history.
     * @example
     * ```js
     * disabledActions: [Action.ViewScheduleRunHomepage]
     * ```
     *  @version SDK: 1.34.0 | ThoughtSpot: 10.3.0.cl
     */
    Action["ViewScheduleRunHomepage"] = "viewScheduleRunHomepage";
    /**
     * Action ID to hide or disable the
     * unsubscribe option for Liveboard schedules.
     * @example
     * ```js
     * disabledActions: [Action.UnsubscribeScheduleHomepage]
     * ```
     *  @version SDK: 1.34.0 | ThoughtSpot: 10.3.0.cl
     */
    Action["UnsubscribeScheduleHomepage"] = "unsubscribeScheduleHomepage";
    /**
     * The **Manage Tags** action on Homepage Favourite Module.
     * @example
     * ```js
     * disabledActions: [Action.ManageTags]
     * ```
     * @version SDK: 1.34.0 | ThoughtSpot Cloud: 10.3.0.cl
     */
    Action["ManageTags"] = "manageTags";
    /**
     * The **Delete** action on the **Liveboard Schedules* page.
     * Deletes a Liveboard schedule.
     * @example
     * ```js
     * disabledActions: [Action.DeleteScheduleHomepage]
     * ```
     *  @version SDK: 1.34.0 | ThoughtSpot: 10.3.0.cl
     */
    Action["DeleteScheduleHomepage"] = "deleteScheduleHomepage";
    /**
     * The **Analyze CTA** action on KPI chart.
     * @example
     * ```js
     * disabledActions: [Action.KPIAnalysisCTA]
     * ```
     *  @version SDK: 1.34.0 | ThoughtSpot Cloud: 10.3.0.cl
     */
    Action["KPIAnalysisCTA"] = "kpiAnalysisCTA";
    /**
     * Action ID for disabling chip reorder in Answer and Liveboard
     * @example
     * ```js
     * const disabledActions = [Action.DisableChipReorder]
     * ```
     * @version SDK: 1.36.0 | ThoughtSpot Cloud: 10.6.0.cl
     */
    Action["DisableChipReorder"] = "disableChipReorder";
    /**
     * Action ID to show, hide, or disable filters
     * in a Liveboard tab.
     *
     *  @example
     * ```js
     * hiddenAction: [Action.ChangeFilterVisibilityInTab]
     * ```
     *  @version SDK: 1.36.0 | ThoughtSpot Cloud: 10.6.0.cl
     */
    Action["ChangeFilterVisibilityInTab"] = "changeFilterVisibilityInTab";
    /**
     * Action ID to show, hide, or disable all filter surfaces on a Liveboard,
     * including filter, parameter, and cross-filter chips at the liveboard,
     * tab, and group levels. Parameter and cross-filter chips are hide-only.
     *
     *  @example
     * ```js
     * hiddenActions: [Action.AllLiveboardFilters]
     * disabledActions: [Action.AllLiveboardFilters]
     * ```
     *  @version SDK: 1.53.0 | ThoughtSpot: 26.10.0.cl
     */
    Action["AllLiveboardFilters"] = "allLiveboardFilters";
    /**
     * The **Data model instructions** button on the Spotter interface.
     * Allows opening the data model instructions modal.
     *
     *  @example
     * ```js
     * hiddenAction: [Action.DataModelInstructions]
     * ```
     *  @version SDK: 1.46.0 | ThoughtSpot Cloud: 26.3.0.cl
     */
    Action["DataModelInstructions"] = "DataModelInstructions";
    /**
     * The **Preview data** button on the Spotter interface.
     * Allows previewing the data used for Spotter queries.
     *
     *  @example
     * ```js
     * hiddenAction: [Action.PreviewDataSpotter]
     * ```
     *  @version SDK: 1.36.0 | ThoughtSpot Cloud: 10.6.0.cl
     */
    Action["PreviewDataSpotter"] = "previewDataSpotter";
    /**
     * The **Reset** link on the Spotter interface.
     * Resets the conversation with Spotter.
     *
     *  @example
     * ```js
     * hiddenAction: [Action.ResetSpotterChat]
     * ```
     *  @version SDK: 1.36.0 | ThoughtSpot Cloud: 10.6.0.cl
     */
    Action["ResetSpotterChat"] = "resetSpotterChat";
    /**
     * Action ID for hide or disable the
     * Spotter feedback widget.
     *
     *  @example
     * ```js
     * hiddenAction: [Action.SpotterFeedback]
     * ```
     *  @version SDK: 1.36.0 | ThoughtSpot Cloud: 10.6.0.cl
     */
    Action["SpotterFeedback"] = "spotterFeedback";
    /**
     * Action ID for hide or disable
     * the previous prompt edit option in Spotter.
     *
     *  @example
     * ```js
     * hiddenAction: [Action.EditPreviousPrompt]
     * ```
     *  @version SDK: 1.36.0 | ThoughtSpot Cloud: 10.6.0.cl
     */
    Action["EditPreviousPrompt"] = "editPreviousPrompt";
    /**
     * Action ID for hide or disable
     * the previous prompt deletion option in Spotter.
     *
     *  @example
     * ```js
     * hiddenAction: [Action.DeletePreviousPrompt]
     * ```
     *  @version SDK: 1.36.0 | ThoughtSpot Cloud: 10.6.0.cl
     */
    Action["DeletePreviousPrompt"] = "deletePreviousPrompt";
    /**
     * Action ID for hide or disable editing tokens generated from
     * Spotter results.
     *  @example
     * ```js
     * hiddenAction: [Action.EditTokens]
     * ```
     *  @version SDK: 1.36.0 | ThoughtSpot Cloud: 10.6.0.cl
     */
    Action["EditTokens"] = "editTokens";
    /**
     * Action ID for hiding rename option for Column rename
     *  @example
     * ```js
     * hiddenAction: [Action.ColumnRename]
     * ```
     *  @version SDK: 1.37.0 | ThoughtSpot Cloud: 10.8.0.cl
     */
    Action["ColumnRename"] = "columnRename";
    /**
     * Action ID for hide checkboxes for include or exclude
     * cover and filter pages in the Liveboard PDF
     *  @example
     * ```js
     * hiddenAction: [Action.CoverAndFilterOptionInPDF]
     * ```
     *  @version SDK: 1.37.0 | ThoughtSpot Cloud: 10.8.0.cl
     */
    Action["CoverAndFilterOptionInPDF"] = "coverAndFilterOptionInPDF";
    /**
     * Action ID to hide or disable the Coaching workflow in Spotter conversations.
     * When disabled, users cannot access **Add to Coaching** workflow in conversation.
     * The **Add to Coaching** feature allows adding reference questions and
     * business terms to improve Spotter’s responses. This feature is generally available
     * (GA) from version 26.2.0.cl and enabled by default on embed deployments.
     *
     * This action governs both the answer-card **Add to memory** CTA and its
     * Spotter 3 successor, the response-footer **Remember this** CTA
     * (they are mutually exclusive).
     *  @example
     * ```js
     * hiddenAction: [Action.InConversationTraining]
     * disabledActions: [Action.InConversationTraining]
     *
     * ```
     *  @version SDK: 1.39.0 | ThoughtSpot Cloud: 10.10.0.cl
     */
    Action["InConversationTraining"] = "InConversationTraining";
    /**
     * Action ID to hide the warnings banner in
     * Spotter results. It's an EA feature and
     * handled by LD.
     *  @example
     * ```js
     * hiddenAction: [Action.SpotterWarningsBanner]
     * ```
     *  @version SDK: 1.41.0 | ThoughtSpot Cloud: 10.13.0.cl
     */
    Action["SpotterWarningsBanner"] = "SpotterWarningsBanner";
    /**
     * Action ID to hide the warnings border on the knowledge
     * card in Spotter results. It's an EA feature and
     * handled by LD.
     *  @example
     * ```js
     * hiddenAction: [Action.SpotterWarningsOnTokens]
     * ```
     *  @version SDK: 1.41.0 | ThoughtSpot Cloud: 10.13.0.cl
     */
    Action["SpotterWarningsOnTokens"] = "SpotterWarningsOnTokens";
    /**
     * Action ID to disable the click event handler on knowledge
     * card in Spotter results. It's an EA feature and
     * handled by LD.
     *  @example
     * ```js
     * hiddenAction: [Action.SpotterTokenQuickEdit]
     * ```
     *  @version SDK: 1.41.0 | ThoughtSpot Cloud: 10.13.0.cl
     */
    Action["SpotterTokenQuickEdit"] = "SpotterTokenQuickEdit";
    /**
     * The **PNG screenshot in email** option in the schedule email dialog.
     * Includes a PNG screenshot in the notification email body.
     * @example
     * ```js
     * disabledActions: [Action.PngScreenshotInEmail]
     * ```
     * ```
     *  @version SDK: 1.42.0 | ThoughtSpot Cloud: 10.14.0.cl
     */
    Action["PngScreenshotInEmail"] = "pngScreenshotInEmail";
    /**
     * The **Remove attachment** action in the schedule email dialog.
     * Removes an attachment from the email configuration.
     * @example
     * ```js
     * disabledActions: [Action.RemoveAttachment]
     * ```
     * ```
     * ```
     *  @version SDK: 1.42.0 | ThoughtSpot Cloud: 10.14.0.cl
     */
    Action["RemoveAttachment"] = "removeAttachment";
    /**
     * The **Style panel** on a Liveboard.
     * Controls the visibility of the Liveboard style panel.
     * @example
     * ```js
     * hiddenActions: [Action.LiveboardStylePanel]
     * ```
     * @version SDK: 1.43.0 | ThoughtSpot Cloud: 10.15.0.cl
     */
    Action["LiveboardStylePanel"] = "liveboardStylePanel";
    /**
     * The **Publish** action for Liveboards, Answers and Models.
     * Opens the publishing modal. It's a parent action for the
     * **Manage Publishing** and **Unpublish** actions if the object
     * is already published, otherwise appears standalone.
     * @example
     * ```js
     * hiddenActions: [Action.Publish]
     * disabledActions: [Action.Publish]
     * ```
     * @version SDK: 1.45.0 | ThoughtSpot Cloud: 26.2.0.cl
     */
    Action["Publish"] = "publish";
    /**
     * The **Manage Publishing** action for Liveboards, Answers and Models.
     * Opens the same publishing modal as the **Publish** action.
     * Appears as a child action to the **Publish** action if the
     * object is already published.
     * @example
     * ```js
     * hiddenActions: [Action.ManagePublishing]
     * disabledActions: [Action.ManagePublishing]
     * ```
     * @version SDK: 1.45.0 | ThoughtSpot Cloud: 26.2.0.cl
     */
    Action["ManagePublishing"] = "managePublishing";
    /**
     * The **Unpublish** action for Liveboards, Answers and Models.
     * Opens the unpublishing modal. Appears as a child action to
     * the **Publish** action if the object is already published.
     * @example
     * ```js
     * hiddenActions: [Action.Unpublish]
     * disabledActions: [Action.Unpublish]
     * ```
     * @version SDK: 1.45.0 | ThoughtSpot Cloud: 26.2.0.cl
     */
    Action["Unpublish"] = "unpublish";
    /**
     * The **Parameterize** action for Tables and Connections.
     * Opens the parameterization modal.
     * @example
     * ```js
     * hiddenActions: [Action.Parameterize]
     * disabledActions: [Action.Parameterize]
     * ```
     * @version SDK: 1.45.0 | ThoughtSpot Cloud: 26.2.0.cl
     */
    Action["Parameterize"] = "parameterise";
    /**
     * The **Move to Group** menu action on a Liveboard.
     * Allows moving a visualization to a different group.
     * @example
     * ```js
     * disabledActions: [Action.MoveToGroup]
     * ```
     * @version SDK: 1.44.0 | ThoughtSpot Cloud: 26.2.0.cl
     */
    Action["MoveToGroup"] = "moveToGroup";
    /**
     * The **Move out of Group** menu action on a Liveboard.
     * Allows moving a visualization out of a group.
     * @example
     * ```js
     * disabledActions: [Action.MoveOutOfGroup]
     * ```
     * @version SDK: 1.44.0 | ThoughtSpot Cloud: 26.2.0.cl
     */
    Action["MoveOutOfGroup"] = "moveOutOfGroup";
    /**
     * The **Create Group** menu action on a Liveboard.
     * Allows creating a new group.
     * @example
     * ```js
     * disabledActions: [Action.CreateGroup]
     * ```
     * @version SDK: 1.44.0 | ThoughtSpot Cloud: 26.2.0.cl
     */
    Action["CreateGroup"] = "createGroup";
    /**
     * The **Ungroup Liveboard Group** menu action on a Liveboard.
     * Allows ungrouping a liveboard group.
     * @example
     * ```js
     * disabledActions: [Action.UngroupLiveboardGroup]
     * ```
     * @version SDK: 1.44.0 | ThoughtSpot Cloud: 26.2.0.cl
     */
    Action["UngroupLiveboardGroup"] = "ungroupLiveboardGroup";
    /**
     * Controls visibility of the sidebar header (title and toggle button)
     * in the Spotter past conversations sidebar.
     * @example
     * ```js
     * hiddenActions: [Action.SpotterSidebarHeader]
     * ```
     * @version SDK: 1.46.0 | ThoughtSpot Cloud: 26.3.0.cl
     */
    Action["SpotterSidebarHeader"] = "spotterSidebarHeader";
    /**
     * Controls visibility of the sidebar footer (documentation link)
     * in the Spotter past conversations sidebar.
     * @example
     * ```js
     * hiddenActions: [Action.SpotterSidebarFooter]
     * ```
     * @version SDK: 1.46.0 | ThoughtSpot Cloud: 26.3.0.cl
     */
    Action["SpotterSidebarFooter"] = "spotterSidebarFooter";
    /**
     * Controls visibility and disable state of the sidebar toggle/expand button
     * in the Spotter past conversations sidebar.
     * @example
     * ```js
     * disabledActions: [Action.SpotterSidebarToggle]
     * ```
     * @version SDK: 1.46.0 | ThoughtSpot Cloud: 26.3.0.cl
     */
    Action["SpotterSidebarToggle"] = "spotterSidebarToggle";
    /**
     * Controls visibility and disable state of the "New Chat" button
     * in the Spotter past conversations sidebar.
     * @example
     * ```js
     * disabledActions: [Action.SpotterNewChat]
     * ```
     * @version SDK: 1.46.0 | ThoughtSpot Cloud: 26.3.0.cl
     */
    Action["SpotterNewChat"] = "spotterNewChat";
    /**
     * Controls visibility of the past conversation banner alert
     * in the Spotter interface.
     * @example
     * ```js
     * hiddenActions: [Action.SpotterPastChatBanner]
     * ```
     * @version SDK: 1.46.0 | ThoughtSpot Cloud: 26.3.0.cl
     */
    Action["SpotterPastChatBanner"] = "spotterPastChatBanner";
    /**
     * Controls visibility and disable state of the conversation edit menu
     * (three-dot menu) in the Spotter past conversations sidebar.
     * @example
     * ```js
     * disabledActions: [Action.SpotterChatMenu]
     * ```
     * @version SDK: 1.46.0 | ThoughtSpot Cloud: 26.3.0.cl
     */
    Action["SpotterChatMenu"] = "spotterChatMenu";
    /**
     * Controls visibility and disable state of the rename action
     * in the Spotter conversation edit menu.
     * @example
     * ```js
     * disabledActions: [Action.SpotterChatRename]
     * ```
     * @version SDK: 1.46.0 | ThoughtSpot Cloud: 26.3.0.cl
     */
    Action["SpotterChatRename"] = "spotterChatRename";
    /**
     * Controls visibility and disable state of the Spotter conversation Share
     * button in the chat header. Only takes effect once sharing is enabled
     * (enableShareConversation on).
     * @example
     * ```js
     * disabledActions: [Action.SpotterShareConversationButtonHeader]
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    Action["SpotterShareConversationButtonHeader"] = "spotterShareConversationButtonHeader";
    /**
     * Controls visibility and disable state of the Share item in the Spotter
     * conversation history (sidebar) edit menu. Independent of the header button
     * above, so a host can show Share in one entry point and hide it in the other.
     * @example
     * ```js
     * disabledActions: [Action.SpotterShareConversationMenuItemSidebar]
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    Action["SpotterShareConversationMenuItemSidebar"] = "spotterShareConversationMenuItemSidebar";
    /**
     * Controls visibility of the entire read-only shared-conversation data-access
     * banner shown when a recipient opens a shared view. Hide-only.
     * @example
     * ```js
     * hiddenActions: [Action.SpotterSharedConversationBanner]
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    Action["SpotterSharedConversationBanner"] = "spotterSharedConversationBanner";
    /**
     * Controls visibility and disable state of the cross/close button on the
     * read-only shared-conversation data-access banner (keeps the banner itself).
     * @example
     * ```js
     * hiddenActions: [Action.SpotterSharedConversationBannerDismissButton]
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    Action["SpotterSharedConversationBannerDismissButton"] = "spotterSharedConversationBannerDismissButton";
    /**
     * Controls visibility and disable state of the Exit button in the read-only
     * shared-view header. Hiding it does not disable the ExitSpotterSharedConversation
     * host event.
     * @example
     * ```js
     * hiddenActions: [Action.SpotterSharedConversationExitButton]
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    Action["SpotterSharedConversationExitButton"] = "spotterSharedConversationExitButton";
    /**
     * Controls visibility of the share-modal footer note ("Chat will be shared up
     * to the current moment…"). Hide-only.
     * @example
     * ```js
     * hiddenActions: [Action.SpotterShareUpToCurrentInfo]
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    Action["SpotterShareUpToCurrentInfo"] = "spotterShareUpToCurrentInfo";
    /**
     * Controls visibility and disable state of the share-modal "include new
     * messages since last shared version" checkbox.
     * @example
     * ```js
     * disabledActions: [Action.SpotterShareIncludeNewMessagesCheckbox]
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    Action["SpotterShareIncludeNewMessagesCheckbox"] = "spotterShareIncludeNewMessagesCheckbox";
    /**
     * Controls visibility and disable state of the cross on the share-modal
     * stale-snapshot info banner.
     * @example
     * ```js
     * hiddenActions: [Action.SpotterShareStaleInfoBannerDismissButton]
     * ```
     * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
     */
    Action["SpotterShareStaleInfoBannerDismissButton"] = "spotterShareStaleInfoBannerDismissButton";
    /**
     * Controls visibility and disable state of the delete action
     * in the Spotter conversation edit menu.
     * @example
     * ```js
     * disabledActions: [Action.SpotterChatDelete]
     * ```
     * @version SDK: 1.46.0 | ThoughtSpot Cloud: 26.3.0.cl
     */
    Action["SpotterChatDelete"] = "spotterChatDelete";
    /**
     * Controls visibility and disable state of the pin/unpin action
     * in the Spotter conversation edit menu.
     * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.10.0.cl
     * @example
     * ```js
     * disabledActions: [Action.SpotterChatPin]
     * ```
     */
    Action["SpotterChatPin"] = "spotterChatPin";
    /**
     * Controls visibility and disable state of the documentation/best practices
     * link in the Spotter sidebar footer.
     * @example
     * ```js
     * disabledActions: [Action.SpotterDocs]
     * ```
     * @version SDK: 1.46.0 | ThoughtSpot Cloud: 26.3.0.cl
     */
    Action["SpotterDocs"] = "spotterDocs";
    /**
     * Controls visibility and disable state of the connector resources
     * section in the Spotter chat interface.
     * @example
     * ```js
     * hiddenActions: [Action.SpotterChatConnectorResources]
     * disabledActions: [Action.SpotterChatConnectorResources]
     * ```
     * @version SDK: 1.48.0 | ThoughtSpot Cloud: 26.5.0.cl
     */
    Action["SpotterChatConnectorResources"] = "spotterChatConnectorResources";
    /**
     * Controls visibility and disable state of the connectors
     * in the Spotter chat interface.
     * @example
     * ```js
     * hiddenActions: [Action.SpotterChatConnectors]
     * disabledActions: [Action.SpotterChatConnectors]
     * ```
     * @version SDK: 1.48.0 | ThoughtSpot Cloud: 26.5.0.cl
     */
    Action["SpotterChatConnectors"] = "spotterChatConnectors";
    /**
     * Controls visibility and disable state of the mode switcher
     * in the Spotter chat interface.
     * @example
     * ```js
     * hiddenActions: [Action.SpotterChatModeSwitcher]
     * disabledActions: [Action.SpotterChatModeSwitcher]
     * ```
     * @version SDK: 1.48.0 | ThoughtSpot Cloud: 26.5.0.cl
     */
    Action["SpotterChatModeSwitcher"] = "spotterChatModeSwitcher";
    /**
     * The **Basic Search** starter prompt pill.
     *
     * Starter prompt pills are the row of category buttons shown above the
     * Spotter chat input before a conversation starts. They give a new user
     * ready-made questions to click instead of typing one from scratch, and
     * disappear once the conversation begins. There are three, one per action
     * below.
     *
     * Clicking this pill opens a card of suggested simple questions; picking one
     * submits it to Spotter right away. Visible by default, and hidden along
     * with the other pills when the surface itself is off (see
     * {@link SpotterChatViewConfig.starterPrompts}).
     * @example
     * ```js
     * hiddenActions: [Action.QuickSearchPill]
     * ```
     * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.10.0.cl
     */
    Action["QuickSearchPill"] = "quickSearchPill";
    /**
     * The **Deep Analysis** starter prompt pill, next to
     * {@link Action.QuickSearchPill} above the Spotter chat input.
     *
     * Clicking it opens a card of suggested investigative questions ("why did
     * revenue drop?"). Picking one fills the chat input in Deep Analysis mode
     * rather than submitting immediately, so the user can edit it first.
     * Visible by default.
     * @example
     * ```js
     * hiddenActions: [Action.DeepAnalysisPill]
     * ```
     * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.10.0.cl
     */
    Action["DeepAnalysisPill"] = "deepAnalysisPill";
    /**
     * The **Data Literacy** starter prompt pill, next to
     * {@link Action.QuickSearchPill} above the Spotter chat input.
     *
     * Unlike the other two pills it opens no card: clicking it submits a prompt
     * that describes the data the model can answer over, helping a user who does
     * not yet know what is in the data source. The prompt text always comes from
     * ThoughtSpot, so only its label is customizable. Visible by default.
     * @example
     * ```js
     * hiddenActions: [Action.DataLiteracyPill]
     * ```
     * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.10.0.cl
     */
    Action["DataLiteracyPill"] = "dataLiteracyPill";
    /**
     * The **Include current period** checkbox for date filters.
     * Controls the visibility and availability of the option to include
     * the current time period in filter results.
     * @example
     * ```js
     * hiddenActions: [Action.IncludeCurrentPeriod]
     * disabledActions: [Action.IncludeCurrentPeriod]
     * ```
     * @version SDK: 1.45.0 | ThoughtSpot: 26.4.0.cl
     */
    Action["IncludeCurrentPeriod"] = "includeCurrentPeriod";
    /**
     * The **Send Test Email** button in the Liveboard schedule modal.
     * Allows sending a test schedule email to self or all recipients.
     * Requires `isSendNowLiveboardSchedulingEnabled` to be enabled.
     * @example
     * ```js
     * disabledActions: [Action.SendTestScheduleEmail]
     * hiddenActions: [Action.SendTestScheduleEmail]
     * ```
     * @version SDK: 1.48.0 | ThoughtSpot Cloud: 26.5.0.cl
     */
    Action["SendTestScheduleEmail"] = "sendTestScheduleEmail";
    /**
     * The thumbs up/down feedback buttons in the SpotterViz panel.
     * Visible by default.
     * @version SDK: 1.50.0 | ThoughtSpot Cloud: 26.7.0.cl
     * @example
     * ```js
     * hiddenActions: [Action.SpotterVizFeedback]
     * disabledActions: [Action.SpotterVizFeedback]
     * ```
     */
    Action["SpotterVizFeedback"] = "spotterVizFeedback";
    /**
     * The version restore button on checkpoint cards in the SpotterViz panel.
     * Visible by default.
     * @version SDK: 1.50.0 | ThoughtSpot Cloud: 26.7.0.cl
     * @example
     * ```js
     * hiddenActions: [Action.SpotterVizCheckpointRestore]
     * disabledActions: [Action.SpotterVizCheckpointRestore]
     * ```
     */
    Action["SpotterVizCheckpointRestore"] = "spotterVizCheckpointRestore";
    /**
     * The **SpotterViz** button in the top edit header.
     * Visible by default.
     * @version SDK: 1.50.0 | ThoughtSpot Cloud: 26.7.0.cl
     * @example
     * ```js
     * hiddenActions: [Action.SpotterViz]
     * disabledActions: [Action.SpotterViz]
     * ```
     */
    Action["SpotterViz"] = "spotterViz";
    /**
     * The reference-mode toggle button inside the SpotterViz chat input.
     * When users enable reference mode, clicking tiles, filters, or
     * parameters adds them as chat context. Hide this action to remove
     * the reference-mode capability entirely.
     * Visible by default.
     * @version SDK: 1.51.0 | ThoughtSpot Cloud: 26.8.0.cl
     * @example
     * ```js
     * hiddenActions: [Action.SpotterVizReferenceMode]
     * disabledActions: [Action.SpotterVizReferenceMode]
     * ```
     */
    Action["SpotterVizReferenceMode"] = "spotterVizReferenceMode";
    /**
     * Clears browser cache and fetches new data for liveboard ChartViz Containers.
     * Requires `enableLiveboardDataCache` to be enabled.
     * @example
     * ```js
     * disabledActions: [Action.RefreshLiveboardBrowserCache]
     * hiddenActions: [Action.RefreshLiveboardBrowserCache]
     * ```
     * @version SDK: 1.49.0 | ThoughtSpot Cloud: 26.6.0.cl
     */
    Action["RefreshLiveboardBrowserCache"] = "refreshLiveboardBrowserCache";
    /**
     * Controls visibility and disable state of the share action
     * in the Spotter Analyst interface.
     * @version SDK: 1.51.0 | ThoughtSpot Cloud: 26.8.0.cl
     * @example
     * ```js
     * hiddenActions: [Action.SpotterAnalystShare]
     * disabledActions: [Action.SpotterAnalystShare]
     * ```
     */
    Action["SpotterAnalystShare"] = "spotterAnalystShare";
    /**
     * Controls visibility and disable state of the edit action
     * in the Spotter Analyst interface.
     * @version SDK: 1.51.0 | ThoughtSpot Cloud: 26.8.0.cl
     * @example
     * ```js
     * hiddenActions: [Action.SpotterAnalystEdit]
     * disabledActions: [Action.SpotterAnalystEdit]
     * ```
     */
    Action["SpotterAnalystEdit"] = "spotterAnalystEdit";
    /**
     * Controls visibility and disable state of the create action
     * in the Spotter Analyst interface.
     * @version SDK: 1.51.0 | ThoughtSpot Cloud: 26.8.0.cl
     * @example
     * ```js
     * hiddenActions: [Action.SpotterAnalystCreate]
     * disabledActions: [Action.SpotterAnalystCreate]
     * ```
     */
    Action["SpotterAnalystCreate"] = "spotterAnalystCreate";
    /**
     * Controls visibility and disable state of the delete action
     * in the Spotter Analyst interface.
     * @version SDK: 1.51.0 | ThoughtSpot Cloud: 26.8.0.cl
     * @example
     * ```js
     * hiddenActions: [Action.SpotterAnalystDelete]
     * disabledActions: [Action.SpotterAnalystDelete]
     * ```
     */
    Action["SpotterAnalystDelete"] = "spotterAnalystDelete";
    /**
     * Controls visibility and disable state of the make a copy action
     * in the Spotter Analyst interface.
     * @version SDK: 1.51.0 | ThoughtSpot Cloud: 26.8.0.cl
     * @example
     * ```js
     * hiddenActions: [Action.SpotterAnalystMakeACopy]
     * disabledActions: [Action.SpotterAnalystMakeACopy]
     * ```
     */
    Action["SpotterAnalystMakeACopy"] = "spotterAnalystMakeACopy";
    /**
     * Controls visibility and disable state of the sidebar
     * in the Spotter Analyst interface.
     * @version SDK: 1.51.0 | ThoughtSpot Cloud: 26.8.0.cl
     * @example
     * ```js
     * hiddenActions: [Action.SpotterAnalystSidebar]
     * disabledActions: [Action.SpotterAnalystSidebar]
     * ```
     */
    Action["SpotterAnalystSidebar"] = "spotterAnalystSidebar";
    /**
     * Controls visibility and disable state of the analyst list
     * ("Show all") in the Spotter Analyst interface.
     * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.10.0.cl
     * @example
     * ```js
     * hiddenActions: [Action.SpotterAnalystList]
     * disabledActions: [Action.SpotterAnalystList]
     * ```
     */
    Action["SpotterAnalystList"] = "spotterAnalystList";
    /**
     * Controls visibility and disable state of the default Spotter analyst
     * entry in the Spotter Analyst interface.
     * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.10.0.cl
     * @example
     * ```js
     * hiddenActions: [Action.SpotterDefaultAnalyst]
     * disabledActions: [Action.SpotterDefaultAnalyst]
     * ```
     */
    Action["SpotterDefaultAnalyst"] = "spotterDefaultAnalyst";
    /**
     * The **Spotter** button in the Liveboard header.
     * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.10.0.cl
     * @example
     * ```js
     * hiddenActions: [Action.SpotterOnLiveboard]
     * disabledActions: [Action.SpotterOnLiveboard]
     * ```
     */
    Action["SpotterOnLiveboard"] = "spotterOnLiveboard";
    /**
     * The **Spotter** panel on an App. Hiding it removes the panel and the
     * button that reopens it; disabling it keeps that button, inert.
     *
     * The panel only exists when the host opts in with
     * `spotterExperienceVersion`. This action controls its visibility; it does
     * not turn Spotter on.
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 26.12.0.cl
     * @example
     * ```js
     * hiddenActions: [Action.SpotterOnDataApp]
     * disabledActions: [Action.SpotterOnDataApp]
     * ```
     */
    Action["SpotterOnDataApp"] = "spotterOnDataApp";
    /**
     * The **View explanation** button on Spotter answer cards, which opens the
     * Answer Verification experience in `SpotterEmbed` (and the deprecated
     * `ConversationEmbed`).
     *
     * Adding it to `hiddenActions` (or leaving it out of `visibleActions`)
     * removes the button and restores the classic answer footer actions
     * (Pin, Save, Download, Edit) with no explanation pane. Adding it to
     * `disabledActions` keeps the button visible but inert, and shows the
     * host's `disabledActionReason` as the tooltip.
     *
     * The button only exists when Answer Verification
     * (`enableAnswerVerification`) is enabled on the cluster. This action
     * controls its visibility; it does not turn the feature on.
     * @version SDK: 1.55.0 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * hiddenActions: [Action.SpotterViewExplanation]
     * disabledActions: [Action.SpotterViewExplanation]
     * ```
     */
    Action["SpotterViewExplanation"] = "spotterViewExplanation";
    /***
     * Controls the visibility and disabled state of the "Chart Type" menu item
     * in Chart Settings V2.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.ChartTypeSettings],
     *     disabledActions: [Action.ChartTypeSettings],
     * }
     * ```
     */
    Action["ChartTypeSettings"] = "CHART_TYPE";
    /**
     * Controls the visibility and disabled state of the "Layout" menu item
     * in Chart Settings V2.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.LayoutSettings],
     *     disabledActions: [Action.LayoutSettings],
     * }
     * ```
     */
    Action["LayoutSettings"] = "LAYOUT";
    /**
     * Controls the visibility and disabled state of the "Column" menu item
     * in Chart Settings V2.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.ColumnSettings],
     *     disabledActions: [Action.ColumnSettings],
     * }
     * ```
     */
    Action["ColumnSettings"] = "COLUMN";
    /**
     * Controls the visibility and disabled state of the "Axis" menu item
     * in Chart Settings V2.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.AxisSettings],
     *     disabledActions: [Action.AxisSettings],
     * }
     * ```
     */
    Action["AxisSettings"] = "AXIS";
    /**
     * Controls the visibility and disabled state of the "Data Label" menu item
     * in Chart Settings V2.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.DataLabelSettings],
     *     disabledActions: [Action.DataLabelSettings],
     * }
     * ```
     */
    Action["DataLabelSettings"] = "DATA_LABEL";
    /**
     * Controls the visibility and disabled state of the "Tooltip" menu item
     * in Chart Settings V2.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.TooltipSettings],
     *     disabledActions: [Action.TooltipSettings],
     * }
     * ```
     */
    Action["TooltipSettings"] = "TOOLTIP";
    /**
     * Controls the visibility and disabled state of the "Legend" menu item
     * in Chart Settings V2.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.LegendSettings],
     *     disabledActions: [Action.LegendSettings],
     * }
     * ```
     */
    Action["LegendSettings"] = "LEGEND";
    /**
     * Controls the visibility and disabled state of the "Display" menu item
     * in Chart Settings V2.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.DisplaySettings],
     *     disabledActions: [Action.DisplaySettings],
     * }
     * ```
     */
    Action["DisplaySettings"] = "DISPLAY";
    /**
     * Controls the visibility and disabled state of the "Query Details" menu
     * item in Chart Settings V2.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.QuerySettings],
     *     disabledActions: [Action.QuerySettings],
     * }
     * ```
     */
    Action["QuerySettings"] = "QUERY_DETAILS";
    /**
     * Controls the visibility and disabled state of the "Custom Action" menu
     * item in Chart Settings V2.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.CustomSettings],
     *     disabledActions: [Action.CustomSettings],
     * }
     * ```
     */
    Action["CustomSettings"] = "CUSTOM_ACTION";
    /**
     * Controls the visibility and disabled state of the "Muze AI" menu item
     * in Chart Settings V2.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.MuzeAiSettings],
     *     disabledActions: [Action.MuzeAiSettings],
     * }
     * ```
     */
    Action["MuzeAiSettings"] = "MUZE_AI";
    /**
     * Controls the visibility and disabled state of the "R Analysis" menu item
     * in Chart Settings V2.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.RAnalysisSettings],
     *     disabledActions: [Action.RAnalysisSettings],
     * }
     * ```
     */
    Action["RAnalysisSettings"] = "R_ANALYSIS";
    /**
     * Controls the visibility and disabled state of the "Add to Collection" menu item.
     * @version SDK: 1.52.1 | ThoughtSpot Cloud: 26.5.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.AddToCollection],
     *     disabledActions: [Action.AddToCollection],
     * }
     * ```
     */
    Action["AddToCollection"] = "addToCollection";
    /**
     * Controls the visibility and disabled state of the "Create Collection" button.
     * @version SDK: 1.52.1 | ThoughtSpot Cloud: 26.5.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.CreateCollection],
     *     disabledActions: [Action.CreateCollection],
     * }
     * ```
     */
    Action["CreateCollection"] = "createCollection";
    /**
     * Controls the visibility and disabled state of the "Move" menu item in a
     * Collection.
     * @version SDK: 1.52.1 | ThoughtSpot Cloud: 26.5.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.MoveToCollection],
     *     disabledActions: [Action.MoveToCollection],
     * }
     * ```
     */
    Action["MoveToCollection"] = "moveToCollection";
    /**
     * Controls the visibility and disabled state of the "Remove" menu item in a
     * Collection.
     * @version SDK: 1.52.1 | ThoughtSpot Cloud: 26.5.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.RemoveFromCollection],
     *     disabledActions: [Action.RemoveFromCollection],
     * }
     * ```
     */
    Action["RemoveFromCollection"] = "removeFromCollection";
    /**
     * Controls the visibility and disabled state of the "Delete" menu item for a
     * Collection.
     * @version SDK: 1.52.1 | ThoughtSpot Cloud: 26.5.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.DeleteCollection],
     *     disabledActions: [Action.DeleteCollection],
     * }
     * ```
     */
    Action["DeleteCollection"] = "deleteCollection";
    /**
     * Controls the visibility of the "Customize homepage" button on the
     * embedded home page.
     * @version SDK: 1.55.0 | ThoughtSpot Cloud: 26.12.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.CustomizeHomepage],
     * }
     * ```
     */
    Action["CustomizeHomepage"] = "customizeHomepage";
    /**
     * Controls the visibility and disabled state of the rename button next to the Liveboard title in the Liveboard header.
     * @version SDK: 1.56.0 | ThoughtSpot Cloud: 27.1.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.RenameLiveboard],
     *     disabledActions: [Action.RenameLiveboard],
     * }
     * ```
     */
    Action["RenameLiveboard"] = "renameLiveboard";
    /**
     * Controls the visibility and disabled state of the filter toggle button in the Liveboard header that opens and closes the filter panel.
     * @version SDK: 1.56.0 | ThoughtSpot Cloud: 27.1.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.FilterPanelToggle],
     *     disabledActions: [Action.FilterPanelToggle],
     * }
     * ```
     */
    Action["FilterPanelToggle"] = "filterPanelToggle";
    /**
     * Controls the visibility and disabled state of the "Add scenario" action on an Answer.
     * @version SDK: 1.56.0 | ThoughtSpot Cloud: 27.1.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.AddScenario],
     *     disabledActions: [Action.AddScenario],
     * }
     * ```
     */
    Action["AddScenario"] = "addScenario";
    /**
     * Controls the visibility and disabled state of the *Cancel* button in the
     * Liveboard edit header, the button that discards the changes made in edit
     * mode and returns the Liveboard to view mode. The button is shown only
     * while the Liveboard is in edit mode.
     * @version SDK: 1.55.0 | ThoughtSpot Cloud: 26.12.0.cl
     * @example
     * ```js
     * const liveboardEmbed = new LiveboardEmbed('#tsEmbed', {
     *     ... // other embed view config
     *     hiddenActions: [Action.Cancel],
     * });
     * ```
     * @example
     * ```js
     * const liveboardEmbed = new LiveboardEmbed('#tsEmbed', {
     *     ... // other embed view config
     *     disabledActions: [Action.Cancel],
     *     disabledActionReason: 'Save your changes to leave edit mode',
     * });
     * ```
     */
    Action["Cancel"] = "cancel";
    /**
     * Controls the visibility and disabled state of the "Version history" menu item for a Liveboard or Answer.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 9.8.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.ShowVersionHistory],
     *     disabledActions: [Action.ShowVersionHistory],
     * }
     * ```
     */
    Action["ShowVersionHistory"] = "showVersionHistory";
    /**
     * Controls the visibility and disabled state of the "Enable version control" menu item for a Liveboard or Answer.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 9.10.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.EnableVersionControl],
     *     disabledActions: [Action.EnableVersionControl],
     * }
     * ```
     */
    Action["EnableVersionControl"] = "enableVersionControl";
    /**
     * Controls the visibility and disabled state of the "Disable version control" menu item for a Liveboard or Answer.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 9.10.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.DisableVersionControl],
     *     disabledActions: [Action.DisableVersionControl],
     * }
     * ```
     */
    Action["DisableVersionControl"] = "disableVersionControl";
    /**
     * Controls the visibility and disabled state of the "Withdraw verification" menu item for a verified Liveboard.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 9.8.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.WithdrawVerification],
     *     disabledActions: [Action.WithdrawVerification],
     * }
     * ```
     */
    Action["WithdrawVerification"] = "withdrawVerification";
    /**
     * Controls the visibility and disabled state of the "Switch to new chart experience" menu item on an Answer.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 10.10.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.SwitchToNewChartExperience],
     *     disabledActions: [Action.SwitchToNewChartExperience],
     * }
     * ```
     */
    Action["SwitchToNewChartExperience"] = "switchToNewChartExperience";
    /**
     * Controls the visibility and disabled state of the "Switch to classic chart experience" menu item on an Answer.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 10.10.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.SwitchToClassicChartExperience],
     *     disabledActions: [Action.SwitchToClassicChartExperience],
     * }
     * ```
     */
    Action["SwitchToClassicChartExperience"] = "switchToClassicChartExperience";
    /**
     * Controls the visibility and disabled state of the "Monitor" menu item on an Answer, which includes the alert options.
     * @version SDK: 1.54.0 | ThoughtSpot Cloud: 10.5.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.Monitor],
     *     disabledActions: [Action.Monitor],
     * }
     * ```
     */
    Action["Monitor"] = "monitor";
    /**
     * Controls the visibility and disabled state of the options that share a
     * Personalized View with specific users or groups: **Share** in the
     * **Manage views** dialog, and **Specific users or groups** when saving a
     * view. Available when Personalized View sharing is on
     * (`isPersonalizedViewsSharingEnabled`).
     * @version SDK: 1.54.1 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.SharePersonalizedView],
     *     disabledActions: [Action.SharePersonalizedView],
     * }
     * ```
     */
    Action["SharePersonalizedView"] = "sharePersonalizedView";
    /**
     * Controls the visibility and disabled state of the **Shared with you**
     * tab in the **Manage views** dialog, which lists the Personalized Views
     * others have shared with the user. Available when Personalized View
     * sharing is on (`isPersonalizedViewsSharingEnabled`).
     * @version SDK: 1.54.1 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.PersonalizedViewsSharedWithYouTab],
     *     disabledActions: [Action.PersonalizedViewsSharedWithYouTab],
     * }
     * ```
     */
    Action["PersonalizedViewsSharedWithYouTab"] = "personalizedViewsSharedWithYouTab";
    /**
     * Controls the visibility and disabled state of the options that make a
     * Personalized View public: the **Share with everyone** toggle in the
     * **Manage views** dialog, and **Everyone with Liveboard access** when
     * saving or sharing a view.
     *
     * These options predate this action, so only `hiddenActions` hides them. A
     * `visibleActions` list that doesn't include this action keeps them.
     * @version SDK: 1.54.1 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.MakePersonalizedViewPublic],
     *     disabledActions: [Action.MakePersonalizedViewPublic],
     * }
     * ```
     */
    Action["MakePersonalizedViewPublic"] = "makePersonalizedViewPublic";
    /**
     * Controls the visibility and disabled state of the **Delete** option for
     * a Personalized View in the **Manage views** dialog.
     *
     * This option predates this action, so only `hiddenActions` hides it. A
     * `visibleActions` list that doesn't include this action keeps it.
     * @version SDK: 1.54.1 | ThoughtSpot Cloud: 26.11.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.DeletePersonalizedView],
     *     disabledActions: [Action.DeletePersonalizedView],
     * }
     * ```
     */
    Action["DeletePersonalizedView"] = "deletePersonalizedView";
    /**
     * Controls the visibility and disabled state of the list of Personalized
     * Views in the Liveboard **Personalized Views** dropdown, which switches
     * between views.
     *
     * {@link Action.PersonalizedViewsDropdown} also controls this option, so a
     * `visibleActions` or `hiddenActions` list that includes it covers this
     * option too.
     * @version SDK: 1.55.0 | ThoughtSpot Cloud: 27.2.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.SwitchPersonalizedView],
     *     disabledActions: [Action.SwitchPersonalizedView],
     * }
     * ```
     */
    Action["SwitchPersonalizedView"] = "switchPersonalizedView";
    /**
     * Controls the visibility and disabled state of the options that save a
     * Personalized View: **Save view** in the Liveboard **Personalized Views**
     * dropdown, the **Save view** button shown before a Liveboard has views, and
     * **Update** on a view with unsaved changes.
     *
     * {@link Action.PersonalizedViewsDropdown} also controls these options, so a
     * `visibleActions` or `hiddenActions` list that includes it covers them too.
     * @version SDK: 1.55.0 | ThoughtSpot Cloud: 27.2.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.SavePersonalizedView],
     *     disabledActions: [Action.SavePersonalizedView],
     * }
     * ```
     */
    Action["SavePersonalizedView"] = "savePersonalizedView";
    /**
     * Controls the visibility and disabled state of **Manage views** in the
     * Liveboard **Personalized Views** dropdown, which opens the
     * **Manage views** dialog.
     *
     * {@link Action.PersonalizedViewsDropdown} also controls this option, so a
     * `visibleActions` or `hiddenActions` list that includes it covers this
     * option too.
     * @version SDK: 1.55.0 | ThoughtSpot Cloud: 27.2.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.ManagePersonalizedViews],
     *     disabledActions: [Action.ManagePersonalizedViews],
     * }
     * ```
     */
    Action["ManagePersonalizedViews"] = "managePersonalizedViews";
    /**
     * Controls the visibility and disabled state of renaming a Personalized
     * View in the **Manage views** dialog. When hidden, view names are
     * read-only.
     *
     * This option predates this action, so only `hiddenActions` hides it. A
     * `visibleActions` list that doesn't include this action keeps it.
     * @version SDK: 1.55.0 | ThoughtSpot Cloud: 27.2.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.RenamePersonalizedView],
     *     disabledActions: [Action.RenamePersonalizedView],
     * }
     * ```
     */
    Action["RenamePersonalizedView"] = "renamePersonalizedView";
    /**
     * Controls the visibility and disabled state of **Reset Liveboard** in the
     * Liveboard **Personalized Views** dropdown, which returns the Liveboard to
     * its original view.
     *
     * {@link Action.PersonalizedViewsDropdown} also controls this option, so a
     * `visibleActions` or `hiddenActions` list that includes it covers this
     * option too.
     * @version SDK: 1.55.0 | ThoughtSpot Cloud: 27.2.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.ResetPersonalizedView],
     *     disabledActions: [Action.ResetPersonalizedView],
     * }
     * ```
     */
    Action["ResetPersonalizedView"] = "resetPersonalizedView";
    /**
     * Controls the visibility and disabled state of
     * **Include my current changes in this link** in the Liveboard share
     * dialog. With it checked, **Copy link** saves the changes the user has
     * made in view mode, such as filter and Parameter values, and copies a
     * link that opens the Liveboard with them. Available when shareable
     * Liveboard links are on (`isLiveboardAdHocSharingEnabled`).
     *
     * The option belongs to **Copy link**: hiding or disabling
     * {@link Action.CopyLink} hides or disables it too. Hiding or disabling
     * only this action keeps **Copy link**, which then copies the plain link.
     * A `visibleActions` list must include this action to show the option.
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 27.2.0.cl
     * @example
     * ```js
     * {
     *     hiddenActions: [Action.IncludeCurrentChangesInLink],
     *     disabledActions: [Action.IncludeCurrentChangesInLink],
     * }
     * ```
     */
    Action["IncludeCurrentChangesInLink"] = "includeCurrentChangesInLink";
})(Action = exports.Action || (exports.Action = {}));
var PrefetchFeatures;
(function (PrefetchFeatures) {
    PrefetchFeatures["FullApp"] = "FullApp";
    PrefetchFeatures["SearchEmbed"] = "SearchEmbed";
    PrefetchFeatures["LiveboardEmbed"] = "LiveboardEmbed";
    PrefetchFeatures["VizEmbed"] = "VizEmbed";
})(PrefetchFeatures = exports.PrefetchFeatures || (exports.PrefetchFeatures = {}));
/**
 * Enum for options to change context trigger.
 * The `BOTH_CLICKS` option is available from 10.8.0.cl.
 */
var ContextMenuTriggerOptions;
(function (ContextMenuTriggerOptions) {
    ContextMenuTriggerOptions["LEFT_CLICK"] = "left-click";
    ContextMenuTriggerOptions["RIGHT_CLICK"] = "right-click";
    ContextMenuTriggerOptions["BOTH_CLICKS"] = "both-clicks";
})(ContextMenuTriggerOptions = exports.ContextMenuTriggerOptions || (exports.ContextMenuTriggerOptions = {}));
/**
 * Enum options to show custom actions at different
 * positions in the application.
 */
var CustomActionsPosition;
(function (CustomActionsPosition) {
    /**
     * Shows the action as a primary button
     * in the toolbar area of the embed.
     */
    CustomActionsPosition["PRIMARY"] = "PRIMARY";
    /**
     * Shows the action inside the "More" menu
     * (three-dot overflow menu).
     */
    CustomActionsPosition["MENU"] = "MENU";
    /**
     * Shows the action in the right-click
     * context menu. Only supported for
     * {@link CustomActionTarget.VIZ},
     * {@link CustomActionTarget.ANSWER}, and
     * {@link CustomActionTarget.SPOTTER} targets.
     */
    CustomActionsPosition["CONTEXTMENU"] = "CONTEXTMENU";
})(CustomActionsPosition = exports.CustomActionsPosition || (exports.CustomActionsPosition = {}));
/**
 * Enum options to mention the target of the code-based custom action.
 * The target determines which type of ThoughtSpot object the action is
 * associated with, and also controls which positions and scoping options
 * are available.
 */
var CustomActionTarget;
(function (CustomActionTarget) {
    /**
     * Action applies at the Liveboard level.
     * Supported positions:
     * {@link CustomActionsPosition.PRIMARY},
     * {@link CustomActionsPosition.MENU}.
     * Can be scoped with
     * `metadataIds.liveboardIds`,
     * `orgIds`, and `groupIds`.
     */
    CustomActionTarget["LIVEBOARD"] = "LIVEBOARD";
    /**
     * Action applies to individual
     * visualizations (charts/tables).
     * Supported positions:
     * {@link CustomActionsPosition.PRIMARY},
     * {@link CustomActionsPosition.MENU},
     * {@link CustomActionsPosition.CONTEXTMENU}.
     * Can be scoped with `metadataIds`
     * (answerIds, liveboardIds, vizIds),
     * `dataModelIds` (modelIds,
     * modelColumnNames), `orgIds`,
     * and `groupIds`.
     */
    CustomActionTarget["VIZ"] = "VIZ";
    /**
     * Action applies to saved or unsaved
     * Answers. Supported positions:
     * {@link CustomActionsPosition.PRIMARY},
     * {@link CustomActionsPosition.MENU},
     * {@link CustomActionsPosition.CONTEXTMENU}.
     * Can be scoped with
     * `metadataIds.answerIds`,
     * `dataModelIds` (modelIds,
     * modelColumnNames), `orgIds`,
     * and `groupIds`.
     */
    CustomActionTarget["ANSWER"] = "ANSWER";
    /**
     * Action applies to Spotter
     * (AI-powered search).
     * Supported positions:
     * {@link CustomActionsPosition.MENU},
     * {@link CustomActionsPosition.CONTEXTMENU}.
     * Can be scoped with
     * `dataModelIds.modelIds`,
     * `orgIds`, and `groupIds`.
     */
    CustomActionTarget["SPOTTER"] = "SPOTTER";
})(CustomActionTarget = exports.CustomActionTarget || (exports.CustomActionTarget = {}));
/**
 * Enum options to show or suppress Visual Embed SDK and
 * ThoughtSpot application logs in the console output.
 * This attribute doesn't support suppressing
 * browser warnings or errors.
 */
var LogLevel;
(function (LogLevel) {
    /**
     * No application or SDK-related logs will be logged
     * in the console output.
     * @example
     * ```js
     * init({
     *   ... //other embed view config,
     *  logLevel: LogLevel.SILENT,
     * })
     * ```
     * @version SDK: 1.26.7 | ThoughtSpot Cloud: 9.10.0.cl
     */
    LogLevel["SILENT"] = "SILENT";
    /**
     * Log only errors in the console output.
     * @example
     * ```js
     * init({
     *   ... //other embed view config,
     *  logLevel: LogLevel.ERROR,
     * })
     * ```
     * @version SDK: 1.26.7 | ThoughtSpot Cloud: 9.10.0.cl
     */
    LogLevel["ERROR"] = "ERROR";
    /**
     * Log only warnings and errors in the console output.
     * @example
     * ```js
     * init({
     *   ... //other embed view config,
     *  logLevel: LogLevel.WARN,
     * })
     * ```
     * @version SDK: 1.26.7 | ThoughtSpot Cloud: 9.10.0.cl
     */
    LogLevel["WARN"] = "WARN";
    /**
     * Log only the information alerts, warnings, and errors
     * in the console output.
     * @example
     * ```js
     * init({
     *   ... //other embed view config,
     *  logLevel: LogLevel.INFO,
     * })
     * ```
     * @version SDK: 1.26.7 | ThoughtSpot Cloud: 9.10.0.cl
     */
    LogLevel["INFO"] = "INFO";
    /**
     * Log debug messages, warnings, information alerts,
     * and errors in the console output.
     * @example
     * ```js
     * init({
     *   ... //other embed view config,
     *  logLevel: LogLevel.DEBUG,
     * })
     * ```
     * @version SDK: 1.26.7 | ThoughtSpot Cloud: 9.10.0.cl
     */
    LogLevel["DEBUG"] = "DEBUG";
    /**
     * All logs will be logged in the browser console.
     * @example
     * ```js
     * init({
     *   ... //other embed view config,
     *  logLevel: LogLevel.TRACE,
     * })
     * ```
     * @version SDK: 1.26.7 | ThoughtSpot Cloud: 9.10.0.cl
     */
    LogLevel["TRACE"] = "TRACE";
})(LogLevel = exports.LogLevel || (exports.LogLevel = {}));
/**
 * Error types emitted by embedded components.
 *
 * These enum values categorize different types of errors that can occur during
 * the lifecycle of an embedded ThoughtSpot component.
 * Use {@link EmbedErrorDetailsEvent} and {@link EmbedErrorCodes} to handle specific errors.
 * @version SDK: 1.44.2 | ThoughtSpot: 26.2.0.cl
 * @group Error Handling
 *
 * @example
 * Handle specific error types
 * ```js
 * embed.on(EmbedEvent.Error, (error) => {
 *   switch (error.errorType) {
 *     case ErrorDetailsTypes.API:
 *       console.error('API error:', error.message);
 *       break;
 *     case ErrorDetailsTypes.VALIDATION_ERROR:
 *       console.error('Validation error:', error.message);
 *       break;
 *     case ErrorDetailsTypes.NETWORK:
 *       console.error('Network error:', error.message);
 *       break;
 *     default:
 *       console.error('Unknown error:', error);
 *   }
 * });
 * ```
 */
var ErrorDetailsTypes;
(function (ErrorDetailsTypes) {
    /** API call failure */
    ErrorDetailsTypes["API"] = "API";
    /** General validation error */
    ErrorDetailsTypes["VALIDATION_ERROR"] = "VALIDATION_ERROR";
    /** Network connectivity or request error */
    ErrorDetailsTypes["NETWORK"] = "NETWORK";
})(ErrorDetailsTypes = exports.ErrorDetailsTypes || (exports.ErrorDetailsTypes = {}));
/**
 * Error codes for identifying specific issues in embedded ThoughtSpot components. Use
 * {@link EmbedErrorDetailsEvent}  and  {@link ErrorDetailsTypes} codes for precise error
 * handling and debugging.
 *
 * @version SDK: 1.44.2 | ThoughtSpot: 26.2.0.cl
 * @group Error Handling

 * @example
 * Handle specific error codes in the error event handler
 * ```js
 * embed.on(EmbedEvent.Error, (error) => {
 *   switch (error.code) {
 *     case EmbedErrorCodes.WORKSHEET_ID_NOT_FOUND:
 *       console.error('Worksheet ID not found:', error.message);
 *       break;
 *     case EmbedErrorCodes.LIVEBOARD_ID_MISSING:
 *       console.error('Liveboard ID is missing:', error.message);
 *       break;
 *     case EmbedErrorCodes.CONFLICTING_ACTIONS_CONFIG:
 *       console.error('Conflicting actions configuration:', error.message);
 *       break;
 *     case EmbedErrorCodes.CONFLICTING_TABS_CONFIG:
 *       console.error('Conflicting tabs configuration:', error.message);
 *       break;
 *     default:
 *       console.error('Unknown error:', error);
 *   }
 * });
 * ```
 * */
var EmbedErrorCodes;
(function (EmbedErrorCodes) {
    /** Worksheet ID not found or does not exist */
    EmbedErrorCodes["WORKSHEET_ID_NOT_FOUND"] = "WORKSHEET_ID_NOT_FOUND";
    /** Required Liveboard ID is missing from configuration */
    EmbedErrorCodes["LIVEBOARD_ID_MISSING"] = "LIVEBOARD_ID_MISSING";
    /** Required App ID (`dataAppId`) is missing from configuration */
    EmbedErrorCodes["DATA_APP_ID_MISSING"] = "DATA_APP_ID_MISSING";
    /** Conflicting action configuration detected */
    EmbedErrorCodes["CONFLICTING_ACTIONS_CONFIG"] = "CONFLICTING_ACTIONS_CONFIG";
    /** Conflicting tab configuration detected  */
    EmbedErrorCodes["CONFLICTING_TABS_CONFIG"] = "CONFLICTING_TABS_CONFIG";
    /** Error during component initialization */
    EmbedErrorCodes["INIT_ERROR"] = "INIT_ERROR";
    /** Network connectivity or request error */
    EmbedErrorCodes["NETWORK_ERROR"] = "NETWORK_ERROR";
    /** Custom action validation failed */
    EmbedErrorCodes["CUSTOM_ACTION_VALIDATION"] = "CUSTOM_ACTION_VALIDATION";
    /** Authentication/login failed */
    EmbedErrorCodes["LOGIN_FAILED"] = "LOGIN_FAILED";
    /** Render method was not called before attempting to use the component */
    EmbedErrorCodes["RENDER_NOT_CALLED"] = "RENDER_NOT_CALLED";
    /** Host event type is undefined or invalid */
    EmbedErrorCodes["HOST_EVENT_TYPE_UNDEFINED"] = "HOST_EVENT_TYPE_UNDEFINED";
    /** Error parsing api intercept body */
    EmbedErrorCodes["PARSING_API_INTERCEPT_BODY_ERROR"] = "PARSING_API_INTERCEPT_BODY_ERROR";
    /** Failed to update embed parameters during pre-render */
    EmbedErrorCodes["UPDATE_PARAMS_FAILED"] = "UPDATE_PARAMS_FAILED";
    /** Invalid URL provided in configuration */
    EmbedErrorCodes["INVALID_URL"] = "INVALID_URL";
    /** Host event payload validation failed */
    EmbedErrorCodes["HOST_EVENT_VALIDATION"] = "HOST_EVENT_VALIDATION";
    /** UpdateFilters payload is invalid - missing or malformed filter/filters */
    EmbedErrorCodes["UPDATEFILTERS_INVALID_PAYLOAD"] = "UPDATEFILTERS_INVALID_PAYLOAD";
    /** DrillDown payload is invalid - missing or malformed points */
    EmbedErrorCodes["DRILLDOWN_INVALID_PAYLOAD"] = "DRILLDOWN_INVALID_PAYLOAD";
    /** UpdateParameters payload is invalid - malformed applicability */
    EmbedErrorCodes["UPDATEPARAMETERS_INVALID_PAYLOAD"] = "UPDATEPARAMETERS_INVALID_PAYLOAD";
    /**
     * No Personalized View matches the `viewId` or `viewName`: it was deleted,
     * never existed, or the user can't see it.
     * @version SDK: 1.55.0 | ThoughtSpot Cloud: 27.2.0.cl
     */
    EmbedErrorCodes["PERSONALIZED_VIEW_NOT_FOUND"] = "PERSONALIZED_VIEW_NOT_FOUND";
    /**
     * The Personalized View exists but belongs to another Liveboard.
     * @version SDK: 1.55.0 | ThoughtSpot Cloud: 27.2.0.cl
     */
    EmbedErrorCodes["PERSONALIZED_VIEW_NOT_ON_LIVEBOARD"] = "PERSONALIZED_VIEW_NOT_ON_LIVEBOARD";
    /**
     * More than one Personalized View has the `viewName`. The first one is
     * still selected; pass `viewId` to select a specific view. Sent as the
     * `warning` of {@link EmbedEvent.ChangePersonalizedView}, not as an
     * {@link EmbedEvent.Error}.
     * @version SDK: 1.55.0 | ThoughtSpot Cloud: 27.2.0.cl
     */
    EmbedErrorCodes["PERSONALIZED_VIEW_DUPLICATE_NAME"] = "PERSONALIZED_VIEW_DUPLICATE_NAME";
    /**
     * The user can't share, delete, or change the visibility of the
     * Personalized View. The `errorType` names the action.
     * @version SDK: 1.55.0 | ThoughtSpot Cloud: 27.2.0.cl
     */
    EmbedErrorCodes["PERSONALIZED_VIEW_NOT_ALLOWED"] = "PERSONALIZED_VIEW_NOT_ALLOWED";
    /**
     * No Personalized View is applied, so there is nothing to reset.
     * @version SDK: 1.55.0 | ThoughtSpot Cloud: 27.2.0.cl
     */
    EmbedErrorCodes["PERSONALIZED_VIEW_NOT_ACTIVE"] = "PERSONALIZED_VIEW_NOT_ACTIVE";
    /**
     * The changes on the Liveboard could not be saved, so no link that
     * carries them was created. Sent when
     * {@link HostEvent.CreateShareableLink} fails.
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 27.2.0.cl
     */
    EmbedErrorCodes["SHAREABLE_LINK_CREATE_FAILED"] = "SHAREABLE_LINK_CREATE_FAILED";
    /**
     * The shareable Liveboard link passed in `shareId` could not be applied:
     * it has expired, was deleted, is for another Liveboard or is not a valid
     * share ID. The Liveboard opened without the shared changes.
     * @version SDK: %NEXT_SDK_VERSION% | ThoughtSpot Cloud: 27.2.0.cl
     */
    EmbedErrorCodes["SHAREABLE_LINK_NOT_APPLIED"] = "SHAREABLE_LINK_NOT_APPLIED";
})(EmbedErrorCodes = exports.EmbedErrorCodes || (exports.EmbedErrorCodes = {}));
/**
 * How badly an error affects the embed, so the host can decide whether it is
 * worth surfacing to the end user.
 *
 * Mirrors the severity that ThoughtSpot itself stamps on errors raised inside
 * the embedded app, so a host can apply one rule to both sources.
 *
 * @version SDK: 1.52.0 | ThoughtSpot Cloud: 26.9.0.cl
 * @group Error Handling
 *
 * @example
 * Only surface errors that took the embed down
 *
 * ```js
 * embed.on(EmbedEvent.Error, (error) => {
 *   if (error.severity === EmbedErrorSeverity.SEV1) {
 *     showBanner(error.message);
 *   }
 * });
 * ```
 */
var EmbedErrorSeverity;
(function (EmbedErrorSeverity) {
    /** The embed cannot render. Nothing usable is on screen. */
    EmbedErrorSeverity[EmbedErrorSeverity["SEV1"] = 1] = "SEV1";
    /** Something is degraded but the embed still works. */
    EmbedErrorSeverity[EmbedErrorSeverity["SEV2"] = 2] = "SEV2";
    /** Everything else, including validation of the embedder's own input. */
    EmbedErrorSeverity[EmbedErrorSeverity["SEV3"] = 3] = "SEV3";
})(EmbedErrorSeverity = exports.EmbedErrorSeverity || (exports.EmbedErrorSeverity = {}));
/**
 * Context types for specifying the page context when triggering host events.
 * Used as the third parameter in the `trigger` method to help ThoughtSpot
 * understand the current page context for better event handling.
 *
 * @example
 * ```js
 * import { HostEvent, ContextType } from '@thoughtspot/visual-embed-sdk';
 *
 * // Trigger an event with specific context
 * embed.trigger(HostEvent.Pin, { vizId: "123", liveboardId: "456" }, ContextType.Search);
 * ```
 *
 * @version SDK: 1.45.2 | ThoughtSpot: 26.3.0.cl
 * @group Events
 */
var ContextType;
(function (ContextType) {
    /**
     * Search answer context for search page or edit viz dialog on liveboard page.
     */
    ContextType["Search"] = "search-answer";
    /**
     * Liveboard context for liveboard page.
     */
    ContextType["Liveboard"] = "liveboard";
    /**
     * Answer context for explore modal/page on liveboard page.
     */
    ContextType["Answer"] = "answer";
    /**
     * Spotter context for spotter modal/page.
     */
    ContextType["Spotter"] = "spotter";
    /**
     * Other context for any other generic page.
     */
    ContextType["Other"] = "other";
    /**
     * The App open in `DataAppEmbed`.
     * @version SDK: 1.55.1 | ThoughtSpot Cloud: 26.12.0.cl
     */
    ContextType["DataApp"] = "dataApp";
})(ContextType = exports.ContextType || (exports.ContextType = {}));
/**
 * Named groups of ThoughtSpot APIs that can be intercepted, for use in
 * `interceptUrls`. Each group expands to the underlying request URLs, so you do
 * not have to list them individually.
 */
var InterceptedApiType;
(function (InterceptedApiType) {
    /**
     * The APIs that fetch the data backing an Answer, including its chart,
     * table, and headline data.
     */
    InterceptedApiType["AnswerData"] = "AnswerData";
    /**
     * Intercepts every `fetch` request the embedded application makes, not only
     * the data APIs. This includes authentication, session, and metadata calls,
     * so the handler must respond to requests it does not recognize by passing
     * `execute: true`. Listing this alongside other entries in `interceptUrls`
     * supersedes them.
     */
    InterceptedApiType["ALL"] = "ALL";
    /**
     * The APIs that fetch the data backing a Liveboard.
     */
    InterceptedApiType["LiveboardData"] = "LiveboardData";
})(InterceptedApiType = exports.InterceptedApiType || (exports.InterceptedApiType = {}));
/**
 * Data label filter operators
 * @group Visual Overrides
 */
var DataLabelFilterOperator;
(function (DataLabelFilterOperator) {
    /** Greater than */
    DataLabelFilterOperator["GreaterThan"] = "GREATER_THAN";
    /** Less than */
    DataLabelFilterOperator["LessThan"] = "LESS_THAN";
    /** Greater than or equal to */
    DataLabelFilterOperator["GreaterThanOrEqualTo"] = "GREATER_THAN_OR_EQUAL_TO";
    /** Less than or equal to */
    DataLabelFilterOperator["LessThanOrEqualTo"] = "LESS_THAN_OR_EQUAL_TO";
    /** Equal to */
    DataLabelFilterOperator["EqualTo"] = "EQUAL_TO";
    /** Not equal to */
    DataLabelFilterOperator["NotEqualTo"] = "NOT_EQUAL_TO";
})(DataLabelFilterOperator = exports.DataLabelFilterOperator || (exports.DataLabelFilterOperator = {}));
/**
 * Conditional formatting operators
 * @group Visual Overrides
 */
var ConditionalFormattingOperator;
(function (ConditionalFormattingOperator) {
    /** Is equal to */
    ConditionalFormattingOperator["Is"] = "IS";
    /** Is not equal to */
    ConditionalFormattingOperator["IsNot"] = "IS_NOT";
    /** Contains */
    ConditionalFormattingOperator["Contains"] = "CONTAINS";
    /** Does not contain */
    ConditionalFormattingOperator["DoesNotContain"] = "DOES_NOT_CONTAIN";
    /** Starts with */
    ConditionalFormattingOperator["StartsWith"] = "STARTS_WITH";
    /** Ends with */
    ConditionalFormattingOperator["EndsWith"] = "ENDS_WITH";
    /** Greater than */
    ConditionalFormattingOperator["GreaterThan"] = "GREATER_THAN";
    /** Less than */
    ConditionalFormattingOperator["LessThan"] = "LESS_THAN";
    /** Greater than or equal to */
    ConditionalFormattingOperator["GreaterThanEqualTo"] = "GREATER_THAN_EQUAL_TO";
    /** Less than or equal to */
    ConditionalFormattingOperator["LessThanEqualTo"] = "LESS_THAN_EQUAL_TO";
    /** Equal to */
    ConditionalFormattingOperator["EqualTo"] = "EQUAL_TO";
    /** Not equal to */
    ConditionalFormattingOperator["NotEqualTo"] = "NOT_EQUAL_TO";
    /** Is between */
    ConditionalFormattingOperator["IsBetween"] = "IS_BETWEEN";
    /** Is null */
    ConditionalFormattingOperator["IsNull"] = "IS_NULL";
    /** Is not null */
    ConditionalFormattingOperator["IsNotNull"] = "IS_NOT_NULL";
})(ConditionalFormattingOperator = exports.ConditionalFormattingOperator || (exports.ConditionalFormattingOperator = {}));
/**
 * Background format types for conditional formatting
 * @group Visual Overrides
 */
var BackgroundFormatType;
(function (BackgroundFormatType) {
    /** Solid color background */
    BackgroundFormatType["Solid"] = "SOLID";
    /** Gradient background */
    BackgroundFormatType["Gradient"] = "GRADIENT";
})(BackgroundFormatType = exports.BackgroundFormatType || (exports.BackgroundFormatType = {}));
/**
 * Comparison types for conditional formatting
 * @group Visual Overrides
 */
var ConditionalFormattingComparisonType;
(function (ConditionalFormattingComparisonType) {
    /** Value-based comparison */
    ConditionalFormattingComparisonType["ValueBased"] = "VALUE_BASED";
    /** Column-based comparison */
    ConditionalFormattingComparisonType["ColumnBased"] = "COLUMN_BASED";
    /** Parameter-based comparison */
    ConditionalFormattingComparisonType["ParameterBased"] = "PARAMETER_BASED";
})(ConditionalFormattingComparisonType = exports.ConditionalFormattingComparisonType || (exports.ConditionalFormattingComparisonType = {}));
/**
 * Legend position options
 * @group Visual Overrides
 */
var LegendPosition;
(function (LegendPosition) {
    /** Position legend at the top */
    LegendPosition["Top"] = "top";
    /** Position legend at the bottom */
    LegendPosition["Bottom"] = "bottom";
    /** Position legend on the left */
    LegendPosition["Left"] = "left";
    /** Position legend on the right */
    LegendPosition["Right"] = "right";
})(LegendPosition = exports.LegendPosition || (exports.LegendPosition = {}));
/**
 * Table theme options
 * @group Visual Overrides
 */
var TableTheme;
(function (TableTheme) {
    /** Outline theme */
    TableTheme["Outline"] = "OUTLINE";
    /** Row theme */
    TableTheme["Row"] = "ROW";
    /** Zebra theme */
    TableTheme["Zebra"] = "ZEBRA";
})(TableTheme = exports.TableTheme || (exports.TableTheme = {}));
/**
 * Table content density options
 * @group Visual Overrides
 */
var TableContentDensity;
(function (TableContentDensity) {
    /** Regular density */
    TableContentDensity["Regular"] = "REGULAR";
    /** Compact density */
    TableContentDensity["Compact"] = "COMPACT";
})(TableContentDensity = exports.TableContentDensity || (exports.TableContentDensity = {}));
//# sourceMappingURL=types.js.map