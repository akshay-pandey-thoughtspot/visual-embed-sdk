"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
/**
 * Contract drift guardrails.
 *
 * These tests are the CI gate for the additive-only contract policy:
 * - The explicit wire-value lists below record which events have TYPED
 *   contracts. Removing an event from the typed maps (or renaming its wire
 *   value) fails the equality check and must be treated as a breaking change,
 *   not a refactor.
 * - Type-level assertions verify the request/response resolution helpers
 *   keep resolving typed events to their contracts and unknown events to
 *   `any` (backward compatibility).
 *
 * When a list check fails: if you ADDED an event, add its wire value to the
 * expected list here. If an existing entry disappeared or changed value,
 * stop — that breaks published SDK consumers and the host runtime validation
 * derived from these contracts.
 */
const fs = tslib_1.__importStar(require("fs"));
const path = tslib_1.__importStar(require("path"));
const types_1 = require("../types");
const ui_passthrough_contracts_1 = require("./ui-passthrough-contracts");
const contractsBarrel = tslib_1.__importStar(require("./index"));
// Events with explicitly typed requests in HostEventRequestMap.
// Keep in sync with the interface — this list is what the snapshot locks.
const TYPED_HOST_EVENTS = [
    // Filters and parameters
    types_1.HostEvent.UpdateRuntimeFilters,
    types_1.HostEvent.UpdateParameters,
    types_1.HostEvent.UpdateFilters,
    types_1.HostEvent.UpdateCrossFilter,
    types_1.HostEvent.OpenFilter,
    types_1.HostEvent.OpenParameter,
    // Tabs and vizs
    types_1.HostEvent.SetVisibleVizs,
    types_1.HostEvent.SetVisibleTabs,
    types_1.HostEvent.SetHiddenTabs,
    types_1.HostEvent.SetActiveTab,
    // Navigation
    types_1.HostEvent.Navigate,
    // Search and columns
    types_1.HostEvent.Search,
    types_1.HostEvent.ResetSearch,
    types_1.HostEvent.AddColumns,
    types_1.HostEvent.RemoveColumn,
    // Viz-scoped actions
    types_1.HostEvent.Edit,
    types_1.HostEvent.Save,
    types_1.HostEvent.Delete,
    types_1.HostEvent.Share,
    types_1.HostEvent.Present,
    types_1.HostEvent.CopyLink,
    types_1.HostEvent.ExportTML,
    types_1.HostEvent.EditTML,
    types_1.HostEvent.UpdateTML,
    types_1.HostEvent.SchedulesList,
    types_1.HostEvent.Schedule,
    types_1.HostEvent.SpotIQAnalyze,
    types_1.HostEvent.ShowUnderlyingData,
    types_1.HostEvent.CreateMonitor,
    types_1.HostEvent.ManageMonitor,
    types_1.HostEvent.SyncToSheets,
    types_1.HostEvent.SyncToOtherApps,
    types_1.HostEvent.ManagePipelines,
    types_1.HostEvent.DownloadAsPng,
    types_1.HostEvent.DownloadAsCsv,
    types_1.HostEvent.DownloadAsXlsx,
    types_1.HostEvent.DownloadAsPdf,
    types_1.HostEvent.Explore,
    types_1.HostEvent.AskSage,
    types_1.HostEvent.AskSpotter,
    types_1.HostEvent.AnswerChartSwitcher,
    // Liveboard
    types_1.HostEvent.UpdatePersonalisedView,
    types_1.HostEvent.SelectPersonalizedView,
    types_1.HostEvent.ResetLiveboardPersonalisedView,
    types_1.HostEvent.SharePersonalizedView,
    types_1.HostEvent.DeletePersonalizedView,
    types_1.HostEvent.SetPersonalizedViewPublic,
    types_1.HostEvent.SavePersonalizedView,
    types_1.HostEvent.RenamePersonalizedView,
    types_1.HostEvent.CreateShareableLink,
    types_1.HostEvent.AIHighlights,
    types_1.HostEvent.SendTestScheduleEmail,
    types_1.HostEvent.RefreshLiveboardBrowserCache,
    // Spotter
    types_1.HostEvent.SpotterSearch,
    types_1.HostEvent.ResetSpotterConversation,
    types_1.HostEvent.ShareSpotterConversation,
    types_1.HostEvent.CloseSpotterShareConversation,
    types_1.HostEvent.ExitSpotterSharedConversation,
    types_1.HostEvent.PinSpotterConversation,
    types_1.HostEvent.UnpinSpotterConversation,
    types_1.HostEvent.EditLastPrompt,
    types_1.HostEvent.DeleteLastPrompt,
    types_1.HostEvent.PreviewSpotterData,
    types_1.HostEvent.SpotterVizSendUserMessage,
    types_1.HostEvent.InitSpotterVizConversation,
    types_1.HostEvent.OpenSpotterVizPanel,
    types_1.HostEvent.CloseSpotterVizPanel,
    types_1.HostEvent.SpotterViewExplanation,
    // Appearance
    types_1.HostEvent.UpdateTheme,
    // Apps
    types_1.HostEvent.UpdateDataAppControls,
    types_1.HostEvent.UpdateDataAppName,
];
// Type-level assertions: compile failures here mean contract resolution
// regressed. `expectType` is erased at runtime.
const expectType = (value) => value;
describe('event contracts (drift guardrails)', () => {
    // The lists below LOCK the set of typed events. Adding an event is an
    // intentional, additive edit here; a removed/renamed wire value fails this
    // test — which is the signal that it is a breaking change, not a refactor.
    test('typed host event wire values are stable (additive-only)', () => {
        expect(TYPED_HOST_EVENTS.map((event) => `${event}`).sort()).toEqual([
            'AIHighlights',
            'AskSage',
            'AskSpotter',
            'CloseSpotterShareConversation',
            'CloseSpotterVizPanel',
            'CreateShareableLink',
            'DeleteLastPrompt',
            'DeletePersonalizedView',
            'EditLastPrompt',
            'ExitSpotterSharedConversation',
            'InitSpotterVizConversation',
            'Navigate',
            'OpenSpotterVizPanel',
            'PinSpotterConversation',
            'PreviewSpotterData',
            'RenamePersonalizedView',
            'ResetLiveboardPersonalisedView',
            'ResetSpotterConversation',
            'SavePersonalizedView',
            'SelectPersonalisedView',
            'SetActiveTab',
            'SetPersonalizedViewPublic',
            'SetPinboardHiddenTabs',
            'SetPinboardVisibleTabs',
            'SetPinboardVisibleVizs',
            'SharePersonalizedView',
            'ShareSpotterConversation',
            'SpotterSearch',
            'SpotterVizSendUserMessage',
            'UnpinSpotterConversation',
            'UpdateCrossFilter',
            'UpdateDataAppControls',
            'UpdateDataAppName',
            'UpdateParameters',
            'UpdatePersonalisedView',
            'UpdateRuntimeFilters',
            'UpdateTheme',
            'addColumns',
            'answerChartSwitcher',
            'createMonitor',
            'downloadAsCSV',
            'downloadAsPdf',
            'downloadAsPng',
            'downloadAsXLSX',
            'edit',
            'editTSL',
            'embedDocument',
            'explore',
            'exportTSL',
            'manage-pipeline',
            'manageMonitor',
            'onDeleteAnswer',
            'openFilter',
            'openParameter',
            'present',
            'refreshLiveboardBrowserCache',
            'removeColumn',
            'resetSearch',
            'save',
            'schedule-list',
            'search',
            'sendTestScheduleEmail',
            'share',
            'showUnderlyingData',
            'spotIQAnalyze',
            'spotterViewExplanation',
            'subscription',
            'sync-to-other-apps',
            'sync-to-sheets',
            'updateFilters',
            'updateTSL',
        ]);
    });
    test('UI passthrough wire values are stable (additive-only)', () => {
        expect(Object.values(ui_passthrough_contracts_1.UIPassthroughEvent).sort()).toEqual([
            'addVizToPinboard',
            'drillDown',
            'getAnswerPageConfig',
            'getAnswerSession',
            'getAvailableUiPassthroughs',
            'getDiscoverabilityStatus',
            'getExportRequestForCurrentPinboard',
            'getFilters',
            'getGroups',
            'getIframeUrl',
            'getParameters',
            'getPinboardPageConfig',
            'getTML',
            'getTabs',
            'getUnsavedAnswerTML',
            'saveAnswer',
            'updateFilters',
        ]);
    });
    test('every typed host event is a real HostEvent member', () => {
        const allHostEventValues = new Set(Object.values(types_1.HostEvent));
        TYPED_HOST_EVENTS.forEach((event) => {
            expect(allHostEventValues.has(event)).toBe(true);
        });
    });
    test('contract resolution helpers compile against the typed map', () => {
        // Typed event resolves to its contract type.
        expectType(undefined);
        expectType(undefined);
        expectType(undefined);
        expectType(undefined);
        expectType(undefined);
        expectType(undefined);
        expectType(undefined);
        expectType(undefined);
        expectType(undefined);
        const createdLink = {
            liveboardId: 'lb-1',
            shareId: 'f1c2d3e4',
            link: 'https://example.com/liveboard?tab_id=t1&share_id=f1c2d3e4',
            tabId: 't1',
            viewId: '',
        };
        expectType(createdLink);
        // Untyped event stays `any` (backward compatible).
        const untyped = { anything: 'goes' };
        expect(untyped).toBeDefined();
        // Response helper resolves for UI-passthrough-backed events.
        expectType(undefined);
        // ...and for events in HostEventResponseMap: exactly the mapped type,
        // not `any` (an `any` response would also pass the check below).
        const sharedLink = {
            shareId: 'f1c2d3e4',
            link: 'https://example.com/liveboard?tab_id=t1&view_id=v1&share_id=f1c2d3e4',
            tabId: 't1',
            viewId: 'v1',
        };
        expectType(sharedLink);
        // @ts-expect-error — the response has no `success` field
        expect(sharedLink.success).toBeUndefined();
    });
    test('typed embed event wire values are stable (additive-only)', () => {
        expect([
            types_1.EmbedEvent.AIHighlights,
            types_1.EmbedEvent.AddRemoveColumns,
            types_1.EmbedEvent.AddToCoaching,
            types_1.EmbedEvent.AddToFavorites,
            types_1.EmbedEvent.AnswerChartSwitcher,
            types_1.EmbedEvent.AnswerDelete,
            types_1.EmbedEvent.AuthInit,
            types_1.EmbedEvent.Cancel,
            types_1.EmbedEvent.CopyLink,
            types_1.EmbedEvent.CopyToClipboard,
            types_1.EmbedEvent.CrossFilterChanged,
            types_1.EmbedEvent.CustomAction,
            types_1.EmbedEvent.Data,
            types_1.EmbedEvent.DataAppRendered,
            types_1.EmbedEvent.DataAppReady,
            types_1.EmbedEvent.DataAppRuntimeFiltersChanged,
            types_1.EmbedEvent.DataAppRuntimeParametersChanged,
            types_1.EmbedEvent.DataAppControlsChanged,
            types_1.EmbedEvent.DataSourceSelected,
            types_1.EmbedEvent.Delete,
            types_1.EmbedEvent.DialogClose,
            types_1.EmbedEvent.DialogOpen,
            types_1.EmbedEvent.Download,
            types_1.EmbedEvent.DownloadAsCsv,
            types_1.EmbedEvent.DownloadAsPdf,
            types_1.EmbedEvent.DownloadAsPng,
            types_1.EmbedEvent.DownloadAsXlsx,
            types_1.EmbedEvent.DownloadLiveboardAsContinuousPDF,
            types_1.EmbedEvent.Drilldown,
            types_1.EmbedEvent.Edit,
            types_1.EmbedEvent.EditTML,
            types_1.EmbedEvent.EmbedIframeCenter,
            types_1.EmbedEvent.EmbedListenerReady,
            types_1.EmbedEvent.Error,
            types_1.EmbedEvent.ExitPresentMode,
            types_1.EmbedEvent.Explore,
            types_1.EmbedEvent.ExportTML,
            types_1.EmbedEvent.FilterChanged,
            types_1.EmbedEvent.LiveboardInfo,
            types_1.EmbedEvent.LiveboardHeaderLoaded,
            types_1.EmbedEvent.LiveboardTopUsersLoaded,
            types_1.EmbedEvent.LiveboardRendered,
            types_1.EmbedEvent.MakeACopy,
            types_1.EmbedEvent.ParameterChanged,
            types_1.EmbedEvent.Pin,
            types_1.EmbedEvent.Present,
            types_1.EmbedEvent.QueryChanged,
            types_1.EmbedEvent.Rename,
            types_1.EmbedEvent.RequestVisibleEmbedCoordinates,
            types_1.EmbedEvent.Save,
            types_1.EmbedEvent.SavePersonalisedView,
            types_1.EmbedEvent.Schedule,
            types_1.EmbedEvent.SchedulesList,
            types_1.EmbedEvent.SendTestScheduleEmail,
            types_1.EmbedEvent.ShareableLinkCreated,
            types_1.EmbedEvent.SharePersonalizedView,
            types_1.EmbedEvent.ShowUnderlyingData,
            types_1.EmbedEvent.SpotIQAnalyze,
            types_1.EmbedEvent.TableVizRendered,
            types_1.EmbedEvent.UpdatePersonalisedView,
            types_1.EmbedEvent.UpdateTML,
            types_1.EmbedEvent.VizPointClick,
            types_1.EmbedEvent.VizPointDoubleClick,
            types_1.EmbedEvent.VizPointRightClick,
            types_1.EmbedEvent.TileClick,
            types_1.EmbedEvent.TileLoad,
            types_1.EmbedEvent.TileError,
        ].map((e) => `${e}`).sort()).toEqual([
            'AIHighlights',
            'DataAppControlsChanged',
            'DataAppReady',
            'DataAppRendered',
            'DataAppRuntimeFiltersChanged',
            'DataAppRuntimeParametersChanged',
            'EmbedIframeCenter',
            'EmbedListenerReady',
            'Error',
            'LiveboardHeaderLoaded',
            'LiveboardTopUsersLoaded',
            'PinboardRendered',
            'TableVizRendered',
            'TileClick',
            'TileError',
            'TileLoad',
            'addRemoveColumns',
            'addToCoaching',
            'addToFavorites',
            'answerChartSwitcher',
            'answerDelete',
            'authInit',
            'cancel',
            'context-menu-item-copy-to-clipboard',
            'cross-filter-changed',
            'customAction',
            'data',
            'dataSourceSelected',
            'delete',
            'dialog-close',
            'dialog-open',
            'download',
            'downloadAsCsv',
            'downloadAsPdf',
            'downloadAsPng',
            'downloadAsXlsx',
            'downloadLiveboardAsContinuousPDF',
            'drillDown',
            'edit',
            'editTSL',
            'embedDocument',
            'exitPresentMode',
            'explore',
            'exportTSL',
            'filterChanged',
            'makeACopy',
            'parameterChanged',
            'pin',
            'pinboardInfo',
            'present',
            'queryChanged',
            'rename',
            'requestVisibleEmbedCoordinates',
            'save',
            'savePersonalisedView',
            'schedule-list',
            'sendTestScheduleEmail',
            'sharePersonalizedView',
            'shareableLinkCreated',
            'showUnderlyingData',
            'spotIQAnalyze',
            'subscription',
            'updatePersonalisedView',
            'updateTSL',
            'vizPointClick',
            'vizPointDoubleClick',
            'vizPointRightClick',
        ]);
    });
    test('CustomAction resolves to its typed payload; answerService on the dedicated type', () => {
        // Wire data resolves to CustomActionPayload.
        expectType(undefined);
        // payload.data.id is a typed string (type-level indexed access).
        expectType(undefined);
        const svc = undefined;
        expect(svc).toBeUndefined();
        // Untyped embed event stays `any` (backward compatible).
        const untyped = { anything: 'goes' };
        expect(untyped).toBeDefined();
    });
    test('HostEvent doc examples compile against TriggerData (docs and types must agree)', () => {
        // Payloads copied verbatim from the HostEvent enum @example blocks.
        // If one stops compiling, the docs or the contract is wrong; fix that.
        const trigger = (_event, _data) => true;
        const ok = [
            trigger(types_1.HostEvent.UpdateParameters, [{ name: 'Integer Range Param', value: 10, isVisibleToUser: false }]),
            trigger(types_1.HostEvent.UpdateParameters, [{
                    name: 'Integer Range Param',
                    value: 10,
                    applicability: { level: 'TAB', targetId: 'e0836cad-4fdf-42d4-bd97-567a6b2a6058' },
                }]),
            trigger(types_1.HostEvent.UpdateRuntimeFilters, [
                { columnName: 'state', operator: types_1.RuntimeFilterOp.EQ, values: ['michigan'] },
                { columnName: 'product', operator: types_1.RuntimeFilterOp.IN, values: ['shoes', 'boots'] },
            ]),
            trigger(types_1.HostEvent.UpdateFilters, { filter: { column: 'item type', oper: 'IN', values: ['bags', 'shirts'] } }),
            trigger(types_1.HostEvent.UpdateFilters, {
                filter: { column: 'date', oper: 'EQ', values: ['JULY', '2023'], type: 'MONTH_YEAR' },
            }),
            trigger(types_1.HostEvent.OpenFilter, {
                column: { columnId: '<column-GUID>', name: 'column name', type: 'ATTRIBUTE', dataType: 'INT64' },
            }),
            trigger(types_1.HostEvent.OpenFilter, { column: { columnId: '<column-GUID>' } }),
            trigger(types_1.HostEvent.OpenParameter, { parameter: { parameterId: '<parameter-GUID>' } }),
            trigger(types_1.HostEvent.OpenParameter, {
                parameter: { parameterId: '<parameter-GUID>' },
                applicability: { level: 'GROUP', targetId: '<group-GUID>' },
            }),
            trigger(types_1.HostEvent.UpdateFilters, {
                filter: {
                    column: 'item type',
                    oper: 'IN',
                    values: ['bags', 'shirts'],
                    applicability: { level: 'TAB', targetId: 'e0836cad-4fdf-42d4-bd97-567a6b2a6058' },
                },
            }),
            trigger(types_1.HostEvent.OpenFilter, {
                column: { columnId: '<column-GUID>' },
                applicability: { level: 'TAB', targetId: '<tab-GUID>' },
            }),
            trigger(types_1.HostEvent.Navigate, -1),
            trigger(types_1.HostEvent.Navigate, 'home'),
            trigger(types_1.HostEvent.Navigate, { path: 'home', replace: true }),
            trigger(types_1.HostEvent.Search, {
                searchQuery: '[sales] by [item type]',
                dataSources: ['cd252e5c-b552-49a8-821d-3eadaa049cca'],
                execute: true,
            }),
            trigger(types_1.HostEvent.SetActiveTab, { tabId: '730496d6-6903-4601-937e-2c691821af3c' }),
            trigger(types_1.HostEvent.UpdateCrossFilter, {
                vizId: 'b535c760-8bbe-4e6f-bb26-af56b4129a1e',
                conditions: [
                    { columnName: 'Category', values: ['mfgr#12', 'mfgr#14'] },
                    { columnName: 'color', values: ['mint', 'hot'] },
                ],
            }),
            trigger(types_1.HostEvent.SpotterSearch, { query: 'revenue per year', executeSearch: true }),
            trigger(types_1.HostEvent.SpotterViewExplanation, {
                vizId: '730496d6-6903-4601-937e-2c691821af3c',
            }),
            trigger(types_1.HostEvent.UpdateTheme, { isDarkMode: true }),
            trigger(types_1.HostEvent.UpdateDataAppControls, {
                controls: [{ id: 'depot', value: { op: 'in', values: ['Austin'] } }],
            }),
            trigger(types_1.HostEvent.UpdateDataAppName, { name: 'Regional sales' }),
            trigger(types_1.HostEvent.SharePersonalizedView, {
                viewId: '2a021a12-1aed-425d-984b-141ee916ce72',
            }),
            trigger(types_1.HostEvent.DeletePersonalizedView, {
                viewId: '2a021a12-1aed-425d-984b-141ee916ce72',
            }),
            trigger(types_1.HostEvent.SetPersonalizedViewPublic, {
                viewId: '2a021a12-1aed-425d-984b-141ee916ce72',
                isPublic: true,
            }),
            trigger(types_1.HostEvent.DeletePersonalizedView, {
                viewIds: ['2a021a12-1aed-425d-984b-141ee916ce72'],
            }),
            trigger(types_1.HostEvent.SavePersonalizedView, { name: 'Cardiology', isPublic: true }),
            trigger(types_1.HostEvent.RenamePersonalizedView, {
                viewId: '2a021a12-1aed-425d-984b-141ee916ce72',
                name: 'Cardiology 2026',
            }),
            trigger(types_1.HostEvent.CreateShareableLink, {}),
        ];
        expect(ok.every(Boolean)).toBe(true);
    });
    // Per-context request interfaces are documentation-only today: exported and
    // linked from docs, but trigger() still accepts the cross-context superset.
    test('per-context request interfaces are exported and shaped as documented', () => {
        expectType({ column: { columnId: 'c' } });
        expectType({ column: { columnId: 'c', dataType: 'INT64' } });
        // The default request stays the cross-context superset.
        expectType({});
    });
    test('the /contracts barrel re-exports the public runtime surface', () => {
        // Importing the barrel executes its re-exports; assert the runtime
        // values consumers rely on from the /contracts entry point.
        expect(contractsBarrel.UIPassthroughEvent).toBeDefined();
        expect(contractsBarrel.CustomActionsPosition).toBeDefined();
        expect(contractsBarrel.CustomActionTarget).toBeDefined();
        expect(contractsBarrel.ApplicabilityLevel).toBeDefined();
    });
    test('trigger data (TriggerData) autocompletes and flags unknown fields', () => {
        // Known fields resolve (drives autocomplete + hover).
        const valid = {
            filters: [{ columnName: 'Region', values: ['East'] }],
        };
        // Omitting fields still compiles (all fields optional).
        const empty = {};
        // Extra fields via a variable still compile (no excess check).
        const viaVariable = {
            filters: [{ columnName: 'Region', values: ['East'] }],
            someExtra: 1,
        };
        const loose = viaVariable;
        // Unknown fields on an object literal are flagged — at the top level...
        const topExtra = {
            filters: [],
            // @ts-expect-error — `topLevelExtra` is not on the contract
            topLevelExtra: 1,
        };
        // ...and at any depth.
        const nestedExtra = {
            // @ts-expect-error — `legacyField` is not on the filter contract
            filters: [{ columnName: 'Region', values: ['East'], legacyField: true }],
        };
        // A non-literal sharing no field is flagged (TS weak-type check).
        const unrelated = { totallyDifferent: true };
        // @ts-expect-error — no overlap with the UpdateFilters contract
        const zeroOverlap = unrelated;
        // A wrong TYPE on a known field is flagged.
        const bad = {
            // @ts-expect-error — values must be an array, not a number
            filters: [{ values: 123 }],
        };
        // `{}` is accepted for void events (AIHighlights requires it).
        const voidEmpty = {};
        // Unmapped events keep a fully permissive payload.
        const unmapped = { anything: 'goes' };
        const all = [valid, empty, loose, topExtra, nestedExtra, zeroOverlap, bad];
        expect([...all, voidEmpty, unmapped].every(Boolean)).toBe(true);
    });
    // Doc <-> type drift guard. Event enum members document their payload with
    // a `Payload: {@link XxxRequest}` / `{@link XxxPayload}` TypeDoc link.
    // TypeScript does NOT validate {@link} targets, so documenting an event's
    // payload without declaring the type ships a dangling doc link and an
    // untyped event. This test fails in exactly that case: every payload link
    // in types.ts must resolve to a real declared contract type.
    test('event doc payload links resolve to a declared type (docs and types must agree)', () => {
        const contractsDir = __dirname;
        const sources = [
            fs.readFileSync(path.join(contractsDir, '../types.ts'), 'utf8'),
            ...fs
                .readdirSync(contractsDir)
                .filter((f) => f.endsWith('.ts') && !f.endsWith('.spec.ts'))
                .map((f) => fs.readFileSync(path.join(contractsDir, f), 'utf8')),
        ];
        // Every type/interface/enum/class declared across types.ts + contracts.
        const declared = new Set();
        const declRe = /(?:export\s+)?(?:declare\s+)?(?:abstract\s+)?(?:interface|type|enum|class)\s+(\w+)/g;
        for (const src of sources) {
            for (const m of src.matchAll(declRe))
                declared.add(m[1]);
        }
        // Payload-shaped {@link} references in the event docs (types.ts).
        const typesSrc = sources[0];
        const linkRe = /\{@link\s+(\w+(?:Request|Payload|Scope))\b[^}]*\}/g;
        const dangling = new Set();
        for (const m of typesSrc.matchAll(linkRe)) {
            if (!declared.has(m[1]))
                dangling.add(m[1]);
        }
        // If this fails, a doc links a payload type that does not exist — add
        // the type (and map it), or fix the link.
        expect([...dangling]).toEqual([]);
    });
    // Doc drives the type: if an event's TypeDoc documents a payload with a
    // `Payload: {@link X}` link, that event MUST be typed in
    // EmbedEventDataExtension. Otherwise the published doc promises a payload
    // type while `on()` still hands back `any`. Adding the doc link is the
    // trigger; this fails until the event is added to the map.
    test('every embed event with a Payload {@link} is typed in the map', () => {
        var _a, _b, _c, _d;
        const typesSrc = fs.readFileSync(path.join(__dirname, '..', 'types.ts'), 'utf8');
        const payloadsSrc = fs.readFileSync(path.join(__dirname, 'embed-event-payloads.ts'), 'utf8');
        // Events typed in the map.
        const mapBody = (_b = (_a = payloadsSrc.match(/EmbedEventDataExtension\s*\{([\s\S]*?)\n\}/)) === null || _a === void 0 ? void 0 : _a[1]) !== null && _b !== void 0 ? _b : '';
        const typedMembers = new Set([...mapBody.matchAll(/\[EmbedEvent\.(\w+)\]/g)].map((m) => m[1]));
        // EmbedEvent members whose doc carries a `Payload: {@link ...}` link.
        const enumBody = (_d = (_c = typesSrc.match(/export enum EmbedEvent\s*\{([\s\S]*?)\n\}/)) === null || _c === void 0 ? void 0 : _c[1]) !== null && _d !== void 0 ? _d : '';
        const documentedWithLink = [];
        for (const m of enumBody.matchAll(/\/\*\*([\s\S]*?)\*\/\s*(\w+)\s*=/g)) {
            if (/Payload:\s*\{@link/.test(m[1]))
                documentedWithLink.push(m[2]);
        }
        // Documented a payload type but not mapped -> on() still returns `any`.
        const documentedButUntyped = documentedWithLink.filter((name) => !typedMembers.has(name));
        expect(documentedButUntyped).toEqual([]);
    });
});
//# sourceMappingURL=contracts.spec.js.map