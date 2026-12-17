"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const liveboard_1 = require("./liveboard");
const spotter_utils_1 = require("./spotter-utils");
const index_1 = require("../index");
const types_1 = require("../types");
const test_utils_1 = require("../test/test-utils");
const tsEmbed = tslib_1.__importStar(require("./ts-embed"));
const processTriggerInstance = tslib_1.__importStar(require("../utils/processTrigger"));
const auth = tslib_1.__importStar(require("../auth"));
const previewService = tslib_1.__importStar(require("../utils/graphql/preview-service"));
const SessionInfoService = tslib_1.__importStar(require("../utils/sessionInfoService"));
const logger_1 = require("../utils/logger");
const config_1 = require("../config");
const defaultViewConfig = {
    frameParams: {
        width: 1280,
        height: 720,
    },
};
const liveboardId = 'eca215d4-0d2c-4a55-90e3-d81ef6848ae0';
const activeTabId = '502693ba-9818-4e71-8ecd-d1a194e46861';
const newActiveTabId = '910e2398-eed9-443c-a975-355976629d27';
const vizId = '6e73f724-660e-11eb-ae93-0242ac130002';
const thoughtSpotHost = 'tshost';
const prefixParams = '&isLiveboardEmbed=true';
const prefixParamsVizEmbed = '&isLiveboardEmbed=true&isVizEmbed=true';
const mockGetSessionInfo = (mockSessionInfo) => {
    jest.spyOn(SessionInfoService, 'getSessionInfo').mockResolvedValue(mockSessionInfo || {
        releaseVersion: '1.0.0',
        userGUID: '1234567890',
        currentOrgId: 1,
        privileges: [],
        mixpanelToken: '1234567890',
    });
};
beforeAll(() => {
    (0, index_1.init)({
        thoughtSpotHost,
        authType: types_1.AuthType.None,
    });
    jest.spyOn(auth, 'postLoginService').mockImplementation(() => Promise.resolve(undefined));
});
describe('Liveboard/viz embed tests', () => {
    beforeEach(() => {
        document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
    });
    test('should render liveboard', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should render liveboard with data panel v2 flag set to false by default', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}${prefixParams}&enableDataPanelV2=true#/embed/viz/${liveboardId}`);
        });
    });
    test('should set disabled actions using PersonalizedViewsDropdown alias', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            disabledActions: [types_1.Action.PersonalizedViewsDropdown],
            disabledActionReason: 'Action denied',
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&${test_utils_1.defaultParamsWithoutHiddenActions}&disableAction=[%22${types_1.Action.PersonalisedViewsDropdown}%22]&disableHint=Action%20denied&hideAction=[%22${types_1.Action.ReportError}%22]${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set hidden actions using OrganizeFavorites alias', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            hiddenActions: [types_1.Action.OrganizeFavorites],
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&${test_utils_1.defaultParamsWithoutHiddenActions}&hideAction=[%22${types_1.Action.ReportError}%22,%22${types_1.Action.OrganiseFavourites}%22]${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set disabled actions', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            disabledActions: [types_1.Action.DownloadAsCsv, types_1.Action.DownloadAsPdf, types_1.Action.DownloadAsXlsx],
            disabledActionReason: 'Action denied',
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&${test_utils_1.defaultParamsWithoutHiddenActions}&disableAction=[%22${types_1.Action.DownloadAsCsv}%22,%22${types_1.Action.DownloadAsPdf}%22,%22${types_1.Action.DownloadAsXlsx}%22]&disableHint=Action%20denied&hideAction=[%22${types_1.Action.ReportError}%22]${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should keep a per-action disabledActionReason map off the iframe URL', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            disabledActions: [types_1.Action.Download, types_1.Action.Save, types_1.Action.Share],
            disabledActionReason: {
                [types_1.Action.Download]: 'Downloads require a Pro license',
                [types_1.Action.Save]: 'You have read-only access',
                GENERIC_REASON: 'Not available for your account',
            },
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            // The map is sent in the APP_INIT payload; see ts-embed.spec.ts.
            expect(new URL((0, test_utils_1.getIFrameSrc)()).searchParams.has('disableHint')).toBe(false);
        });
    });
    test('should not send disableHint for an empty disabledActionReason map', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            disabledActions: [types_1.Action.Download],
            disabledActionReason: {},
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(new URL((0, test_utils_1.getIFrameSrc)()).searchParams.has('disableHint')).toBe(false);
        });
    });
    test('should set hidden actions', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            hiddenActions: [types_1.Action.DownloadAsCsv, types_1.Action.DownloadAsPdf, types_1.Action.DownloadAsXlsx],
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&${test_utils_1.defaultParamsWithoutHiddenActions}&hideAction=[%22${types_1.Action.ReportError}%22,%22${types_1.Action.DownloadAsCsv}%22,%22${types_1.Action.DownloadAsPdf}%22,%22${types_1.Action.DownloadAsXlsx}%22]${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should hide and disable the Cancel button in the Liveboard edit header', async () => {
        expect(types_1.Action.Cancel).toBe('cancel');
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            hiddenActions: [types_1.Action.Cancel],
            disabledActions: [types_1.Action.Cancel],
            disabledActionReason: 'Save your changes to leave edit mode',
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                hideAction: JSON.stringify([types_1.Action.ReportError, types_1.Action.Cancel]),
                disableAction: JSON.stringify([types_1.Action.Cancel]),
                disableHint: 'Save your changes to leave edit mode',
            });
        });
    });
    test('should hide and disable the Spotter button on the Liveboard header', async () => {
        expect(types_1.Action.SpotterOnLiveboard).toBe('spotterOnLiveboard');
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            hiddenActions: [types_1.Action.SpotterOnLiveboard],
            disabledActions: [types_1.Action.SpotterOnLiveboard],
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                hideAction: JSON.stringify([types_1.Action.ReportError, types_1.Action.SpotterOnLiveboard]),
                disableAction: JSON.stringify([types_1.Action.SpotterOnLiveboard]),
            });
        });
    });
    test('should hide the LiveboardAddPanel action', async () => {
        expect(types_1.Action.LiveboardAddPanel).toBe('liveboardAddPanel');
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            hiddenActions: [types_1.Action.LiveboardAddPanel],
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                hideAction: JSON.stringify([types_1.Action.ReportError, types_1.Action.LiveboardAddPanel]),
            });
        });
    });
    test('should disable the LiveboardAddPanel action with a reason', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            disabledActions: [types_1.Action.LiveboardAddPanel],
            disabledActionReason: 'Action denied',
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                disableAction: JSON.stringify([types_1.Action.LiveboardAddPanel]),
                disableHint: 'Action denied',
            });
        });
    });
    test('should set LiveboardAddPanel in visible actions', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            visibleActions: [types_1.Action.LiveboardAddPanel],
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                visibleAction: JSON.stringify([types_1.Action.LiveboardAddPanel]),
            });
        });
    });
    test('should set EditLiveboard and EditVisualization independently of each other and of Edit', async () => {
        expect(types_1.Action.Edit).toBe('edit');
        expect(types_1.Action.EditLiveboard).toBe('editLiveboard');
        expect(types_1.Action.EditVisualization).toBe('editVisualization');
        const liveboardEmbed1 = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            hiddenActions: [types_1.Action.EditVisualization],
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed1.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                hideAction: JSON.stringify([types_1.Action.ReportError, types_1.Action.EditVisualization]),
            });
        });
        document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
        const liveboardEmbed2 = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            hiddenActions: [types_1.Action.EditLiveboard],
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed2.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                hideAction: JSON.stringify([types_1.Action.ReportError, types_1.Action.EditLiveboard]),
            });
        });
    });
    test('should send each Personalized Views control action under the id the app reads', async () => {
        expect([
            types_1.Action.SwitchPersonalizedView,
            types_1.Action.SavePersonalizedView,
            types_1.Action.ManagePersonalizedViews,
            types_1.Action.RenamePersonalizedView,
            types_1.Action.ResetPersonalizedView,
        ]).toEqual([
            'switchPersonalizedView',
            'savePersonalizedView',
            'managePersonalizedViews',
            'renamePersonalizedView',
            'resetPersonalizedView',
        ]);
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            hiddenActions: [types_1.Action.SavePersonalizedView, types_1.Action.RenamePersonalizedView],
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                hideAction: JSON.stringify([
                    types_1.Action.ReportError,
                    types_1.Action.SavePersonalizedView,
                    types_1.Action.RenamePersonalizedView,
                ]),
            });
        });
    });
    test('should name each Personalized Views error code as the app sends it', () => {
        expect([
            types_1.EmbedErrorCodes.PERSONALIZED_VIEW_NOT_FOUND,
            types_1.EmbedErrorCodes.PERSONALIZED_VIEW_NOT_ON_LIVEBOARD,
            types_1.EmbedErrorCodes.PERSONALIZED_VIEW_DUPLICATE_NAME,
            types_1.EmbedErrorCodes.PERSONALIZED_VIEW_NOT_ALLOWED,
            types_1.EmbedErrorCodes.PERSONALIZED_VIEW_NOT_ACTIVE,
        ]).toEqual([
            'PERSONALIZED_VIEW_NOT_FOUND',
            'PERSONALIZED_VIEW_NOT_ON_LIVEBOARD',
            'PERSONALIZED_VIEW_DUPLICATE_NAME',
            'PERSONALIZED_VIEW_NOT_ALLOWED',
            'PERSONALIZED_VIEW_NOT_ACTIVE',
        ]);
    });
    test('should name the shareable link action, events and error code as the app does', async () => {
        expect([
            types_1.Action.IncludeCurrentChangesInLink,
            types_1.EmbedEvent.ShareableLinkCreated,
            types_1.HostEvent.CreateShareableLink,
            types_1.EmbedErrorCodes.SHAREABLE_LINK_CREATE_FAILED,
            types_1.EmbedErrorCodes.SHAREABLE_LINK_NOT_APPLIED,
        ]).toEqual([
            'includeCurrentChangesInLink',
            'shareableLinkCreated',
            'CreateShareableLink',
            'SHAREABLE_LINK_CREATE_FAILED',
            'SHAREABLE_LINK_NOT_APPLIED',
        ]);
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            hiddenActions: [types_1.Action.IncludeCurrentChangesInLink],
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                hideAction: JSON.stringify([
                    types_1.Action.ReportError,
                    types_1.Action.IncludeCurrentChangesInLink,
                ]),
            });
        });
    });
    test('should resolve CreateShareableLink with the share id and link the app returns', async () => {
        const reply = {
            shareId: 'f1c2d3e4',
            link: `http://${thoughtSpotHost}/#/pinboard/${liveboardId}?share_id=f1c2d3e4`,
        };
        const mockProcessTrigger = jest
            .spyOn(processTriggerInstance, 'processTrigger')
            .mockResolvedValue(reply);
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(async () => {
            const { shareId, link } = await liveboardEmbed.trigger(types_1.HostEvent.CreateShareableLink);
            expect({ shareId, link }).toEqual(reply);
            expect(mockProcessTrigger).toHaveBeenCalledWith(expect.anything(), types_1.HostEvent.CreateShareableLink, expect.anything(), expect.anything(), undefined);
        });
        mockProcessTrigger.mockRestore();
    });
    test('should set visible actions', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            visibleActions: [types_1.Action.DownloadAsCsv, types_1.Action.DownloadAsPdf, types_1.Action.DownloadAsXlsx],
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&visibleAction=[%22${types_1.Action.DownloadAsCsv}%22,%22${types_1.Action.DownloadAsPdf}%22,%22${types_1.Action.DownloadAsXlsx}%22]${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set LiveboardStylePanel in visible actions', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            visibleActions: [types_1.Action.LiveboardStylePanel],
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                visibleAction: JSON.stringify([types_1.Action.LiveboardStylePanel]),
            });
        });
    });
    test('should set enable2ColumnLayout to true in url', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            enable2ColumnLayout: true,
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&enable2ColumnLayout=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set isLiveboardAlwaysOn12ColLayout to true in url', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            isLiveboardAlwaysOn12ColLayout: true,
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isLiveboardAlwaysOn12ColLayout=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set isLiveboardStylingAndGroupingEnabled to true in url (deprecated, use isLiveboardMasterpiecesEnabled)', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            isLiveboardStylingAndGroupingEnabled: true,
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isLiveboardStylingAndGroupingEnabled=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set liveboardGutter in url', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            liveboardGutter: 8,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&liveboardGutter=8${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set liveboardGutter to 0 in url', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            liveboardGutter: 0,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&liveboardGutter=0${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set isThisPeriodInDateFiltersEnabled to true in url', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            isThisPeriodInDateFiltersEnabled: true,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isThisPeriodInDateFiltersEnabled=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set isLiveboardPermissionV2Enabled to true in url', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            isEnhancedFilterInteractivityEnabled: true,
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isLiveboardPermissionV2Enabled=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set isPNGInScheduledEmailsEnabled to true in url', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            isPNGInScheduledEmailsEnabled: true,
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isPNGInScheduledEmailsEnabled=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set isWYSIWYGLiveboardPDFEnabled to true in url', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            isContinuousLiveboardPDFEnabled: true,
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isWYSIWYGLiveboardPDFEnabled=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should not set isWYSIWYGLiveboardPDFEnabled in url by default', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set isLiveboardXLSXCSVDownloadEnabled to true in url', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            isLiveboardXLSXCSVDownloadEnabled: true,
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isLiveboardXLSXCSVDownloadEnabled=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set isLiveboardXLSXCSVDownloadEnabled to false in url', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            isLiveboardXLSXCSVDownloadEnabled: false,
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isLiveboardXLSXCSVDownloadEnabled=false${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set isLiveboardAuthorMenuEnabled to true in url', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            isLiveboardAuthorMenuEnabled: true,
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isLiveboardAuthorMenuEnabled=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set isLiveboardAuthorMenuEnabled to false in url', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            isLiveboardAuthorMenuEnabled: false,
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isLiveboardAuthorMenuEnabled=false${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should not set isLiveboardAuthorMenuEnabled in url when unset', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('isLiveboardAuthorMenuEnabled');
        });
    });
    test('should set isGranularXLSXCSVSchedulesEnabled to true in url', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            isGranularXLSXCSVSchedulesEnabled: true,
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isGranularXLSXCSVSchedulesEnabled=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set isGranularXLSXCSVSchedulesEnabled to false in url', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            isGranularXLSXCSVSchedulesEnabled: false,
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isGranularXLSXCSVSchedulesEnabled=false${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set isLinkParametersEnabled to true in url', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            isLinkParametersEnabled: true,
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isLinkParametersEnabled=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set isLinkParametersEnabled to false in url', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            isLinkParametersEnabled: false,
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isLinkParametersEnabled=false${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set visible actions as empty array', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            visibleActions: [],
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&visibleAction=[]${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should enable viz transformations true', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            enableVizTransformations: true,
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&enableVizTransform=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should enable viz oAuthPollingInterval true', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            oAuthPollingInterval: 1000,
            isForceRedirect: true,
            dataSourceId: '12356',
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&oAuthPollingInterval=1000&isForceRedirect=true&dataSourceId=12356${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should disable viz transformations when enableVizTransformations false', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            enableVizTransformations: false,
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&enableVizTransform=false${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set enableLiveboardDataCache to true in url', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            enableLiveboardDataCache: true,
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&enableLiveboardDataCache=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should set enableLiveboardDataCache to false in url', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            enableLiveboardDataCache: false,
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&enableLiveboardDataCache=false${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should not set enableLiveboardDataCache in url when not provided', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('enableLiveboardDataCache');
        });
    });
    test('should render viz', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            vizId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}${prefixParamsVizEmbed}#/embed/viz/${liveboardId}/${vizId}`);
        });
    });
    test('should apply runtime filters', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            vizId,
            runtimeFilters: [
                {
                    columnName: 'sales',
                    operator: types_1.RuntimeFilterOp.EQ,
                    values: [1000],
                },
            ],
            excludeRuntimeFiltersfromURL: false,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&col1=sales&op1=EQ&val1=1000${test_utils_1.defaultParams}${prefixParamsVizEmbed}#/embed/viz/${liveboardId}/${vizId}`);
        });
    });
    test('Should add isLiveboardHeaderSticky flag to the iframe src', async () => {
        const appEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            isLiveboardHeaderSticky: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isLiveboardHeaderSticky=false${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('Should add isLiveboardCompactHeaderEnabled flag to the iframe src', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            isLiveboardCompactHeaderEnabled: false,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isLiveboardHeaderV2Enabled=false${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('Should add showLiveboardReverifyBanner flag to the iframe src', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            showLiveboardReverifyBanner: false,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&showLiveboardReverifyBanner=false${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('Should add showLiveboardVerifiedBadge flag to the iframe src', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            showLiveboardVerifiedBadge: false,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&showLiveboardVerifiedBadge=false${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('Should add showMaskedFilterChip flag set to true to the iframe src', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            showMaskedFilterChip: true,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&showMaskedFilterChip=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('Should add showMaskedFilterChip flag set to false to the iframe src', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            showMaskedFilterChip: false,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&showMaskedFilterChip=false${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('Should add isLiveboardMasterpiecesEnabled flag set to true to the iframe src', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            isLiveboardMasterpiecesEnabled: true,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isLiveboardMasterpiecesEnabled=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('Should add isLiveboardMasterpiecesEnabled flag set to false to the iframe src', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            isLiveboardMasterpiecesEnabled: false,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isLiveboardMasterpiecesEnabled=false${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('Should add newChartsLibrary flag set to true to the iframe src', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            newChartsLibrary: true,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&muzeChartPhase1EnabledGA=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('Should add newChartsLibrary flag set to false to the iframe src', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            newChartsLibrary: false,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&muzeChartPhase1EnabledGA=false${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('Should add hideIrrelevantFiltersAtTabLevel flag to the iframe src', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            hideIrrelevantChipsInLiveboardTabs: true,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&hideIrrelevantFiltersAtTabLevel=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should add coverAndFilterOptionInPDF flag and set value to true to the iframe src', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            coverAndFilterOptionInPDF: true,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&arePdfCoverFilterPageCheckboxesEnabled=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should add coverAndFilterOptionInPDF flag and set value to false to the iframe src', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            coverAndFilterOptionInPDF: false,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&arePdfCoverFilterPageCheckboxesEnabled=false&${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should add isCentralizedLiveboardFilterUXEnabled flag and set value to true to the iframe src', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            isCentralizedLiveboardFilterUXEnabled: true,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isCentralizedLiveboardFilterUXEnabled=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should add isCentralizedLiveboardFilterUXEnabled flag and set value to false to the iframe src', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            isCentralizedLiveboardFilterUXEnabled: false,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isCentralizedLiveboardFilterUXEnabled=false${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should not add isCentralizedLiveboardFilterUXEnabled flag to the iframe src when undefined', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('isCentralizedLiveboardFilterUXEnabled');
        });
    });
    test('should add isScopedLiveboardFilteringEnabled flag and set value to true to the iframe src', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            isScopedLiveboardFilteringEnabled: true,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isScopedLiveboardFilteringEnabled=true${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should add isScopedLiveboardFilteringEnabled flag and set value to false to the iframe src', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            isScopedLiveboardFilteringEnabled: false,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isScopedLiveboardFilteringEnabled=false${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should not add isScopedLiveboardFilteringEnabled flag to the iframe src when undefined', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('isScopedLiveboardFilteringEnabled');
        });
    });
    test.each([true, false])('should add isPersonalizedViewsSharingEnabled flag set to %s to the iframe src', async (isEnabled) => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            isPersonalizedViewsSharingEnabled: isEnabled,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isPersonalizedViewsSharingEnabled=${isEnabled}${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should not add isPersonalizedViewsSharingEnabled flag to the iframe src when undefined', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('isPersonalizedViewsSharingEnabled');
        });
    });
    test.each([true, false])('should add isLiveboardAdHocSharingEnabled flag set to %s to the iframe src', async (isEnabled) => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            isLiveboardAdHocSharingEnabled: isEnabled,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isLiveboardAdHocSharingEnabled=${isEnabled}${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should not add isLiveboardAdHocSharingEnabled flag to the iframe src when undefined', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('isLiveboardAdHocSharingEnabled');
        });
    });
    test.each([true, false])('should add isProgrammaticFilterParameterUpdateEnabled flag set to %s to the iframe src', async (isEnabled) => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            isProgrammaticFilterParameterUpdateEnabled: isEnabled,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isProgrammaticFilterParameterUpdateEnabled=${isEnabled}${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should not add isProgrammaticFilterParameterUpdateEnabled flag to the iframe src when undefined', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('isProgrammaticFilterParameterUpdateEnabled');
        });
    });
    test('should not append runtime filters in URL if excludeRuntimeFiltersfromURL is true', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            vizId,
            runtimeFilters: [
                {
                    columnName: 'sales',
                    operator: types_1.RuntimeFilterOp.EQ,
                    values: [1000],
                },
            ],
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}${prefixParamsVizEmbed}#/embed/viz/${liveboardId}/${vizId}`);
        });
    });
    test('Should not append runtime parameters in URL if excludeRuntimeParametersfromURL is true', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            vizId,
            runtimeParameters: [
                {
                    name: 'sales',
                    value: 1000,
                },
            ],
            excludeRuntimeParametersfromURL: true,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}${prefixParamsVizEmbed}#/embed/viz/${liveboardId}/${vizId}`);
        });
    });
    test('should append runtime filters in URL if excludeRuntimeFiltersfromURL is undefined', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            vizId,
            runtimeFilters: [
                {
                    columnName: 'sales',
                    operator: types_1.RuntimeFilterOp.EQ,
                    values: [1000],
                },
            ],
            excludeRuntimeFiltersfromURL: undefined,
        });
        liveboardEmbed.render();
        const runtimeFilter = 'col1=sales&op1=EQ&val1=1000';
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}${prefixParamsVizEmbed}&${runtimeFilter}#/embed/viz/${liveboardId}/${vizId}`);
        });
    });
    test('should register event handler to adjust iframe height', async () => {
        const onSpy = jest.spyOn(liveboard_1.LiveboardEmbed.prototype, 'on');
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            fullHeight: true,
            liveboardId,
            vizId,
        });
        liveboardEmbed.render();
        (0, test_utils_1.executeAfterWait)(() => {
            expect(onSpy).toHaveBeenCalledWith(types_1.EmbedEvent.EmbedHeight, expect.anything());
        });
    });
    test('should not call setIFrameHeight if currentPath starts with "/embed/viz/"', () => {
        const myObject = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            fullHeight: true,
            liveboardId,
        });
        const spySetIFrameHeight = jest.spyOn(myObject, 'setIFrameHeight');
        myObject.render();
        myObject.fullHeightController.handleRouteChange({
            data: { currentPath: '/embed/viz/' },
            type: 'Route',
        });
        // Assert that setIFrameHeight is not called
        expect(spySetIFrameHeight).not.toHaveBeenCalled();
    });
    test('should not call setIFrameHeight if currentPath starts with "/embed/insights/viz/"', () => {
        const myObject = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            fullHeight: true,
            liveboardId,
        });
        const spySetIFrameHeight = jest.spyOn(myObject, 'setIFrameHeight');
        myObject.render();
        myObject.fullHeightController.handleRouteChange({
            data: { currentPath: '/embed/insights/viz/' },
            type: 'Route',
        });
        // Assert that setIFrameHeight is not called
        expect(spySetIFrameHeight).not.toHaveBeenCalled();
    });
    test('should  call setIFrameHeight if currentPath starts with "/some/other/path/"', () => {
        const myObject = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            fullHeight: true,
            liveboardId,
        });
        const spySetIFrameHeight = jest
            .spyOn(myObject, 'setIFrameHeight')
            .mockImplementation(jest.fn());
        myObject.render();
        myObject.fullHeightController.handleRouteChange({
            data: { currentPath: '/some/other/path/' },
            type: 'Route',
        });
        // Assert that setIFrameHeight is not called
        expect(spySetIFrameHeight).toHaveBeenCalled();
    });
    test('Should set the visible vizs', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            visibleVizs: ['abcd', 'pqrs'],
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&pinboardVisibleVizs=[%22abcd%22,%22pqrs%22]${prefixParams}#/embed/viz/${liveboardId}`);
        });
    });
    test('should process the trigger, for vizEmbed', async () => {
        const mockProcessTrigger = jest.spyOn(processTriggerInstance, 'processTrigger').mockImplementation(jest.fn());
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            enableVizTransformations: true,
            ...defaultViewConfig,
            vizId: '1234',
            liveboardId,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(async () => {
            await liveboardEmbed.trigger(types_1.HostEvent.Pin);
            expect(mockProcessTrigger).toHaveBeenCalled();
        });
    });
    test('should render active tab when activeTab present', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            liveboardId,
            activeTabId,
            liveboardV2: true,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&isLiveboardEmbed=true&isPinboardV2Enabled=true#/embed/viz/${liveboardId}/tab/${activeTabId}`);
        });
    });
    test('Should set liveboard options', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            liveboardId,
            activeTabId,
            liveboardV2: true,
            defaultHeight: 100,
            preventLiveboardFilterRemoval: true,
            enableAskSage: true,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&preventPinboardFilterRemoval=true&isLiveboardEmbed=true&isPinboardV2Enabled=true&enableAskSage=true#/embed/viz/${liveboardId}/tab/${activeTabId}`);
        });
    });
    test('Should set contextMenuTrigger options', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            liveboardId,
            activeTabId,
            liveboardV2: true,
            contextMenuTrigger: types_1.ContextMenuTriggerOptions.LEFT_CLICK,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&contextMenuEnabledOnWhichClick=left&isLiveboardEmbed=true&isPinboardV2Enabled=true#/embed/viz/${liveboardId}/tab/${activeTabId}`);
        });
    });
    test('Should set hideTabPanel option', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            liveboardId,
            activeTabId,
            liveboardV2: true,
            hideTabPanel: true,
        });
        liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}&hideTabPanel=true&isLiveboardEmbed=true&isPinboardV2Enabled=true#/embed/viz/${liveboardId}/tab/${activeTabId}`);
        });
    });
    describe('personalizedViewId functionality', () => {
        const personalizedViewId = 'view-456-guid';
        test('should render liveboard with personalizedViewId', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                personalizedViewId,
            });
            liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), { view: personalizedViewId });
            });
        });
        test('should render liveboard with personalizedViewId and activeTabId together', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                personalizedViewId,
                activeTabId,
            });
            liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                // URL should be: #/embed/viz/{id}/tab/{tabId}?view={viewId}
                expect((0, test_utils_1.getIFrameSrc)()).toMatch(new RegExp(`#/embed/viz/${liveboardId}/tab/${activeTabId}\\?view=${personalizedViewId}`));
            });
        });
        test('should render liveboard with personalizedViewId and vizId together', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                personalizedViewId,
                vizId,
            });
            liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                // URL should be: #/embed/viz/{id}/{vizId}?view={viewId}
                expect((0, test_utils_1.getIFrameSrc)()).toMatch(new RegExp(`#/embed/viz/${liveboardId}/${vizId}\\?view=${personalizedViewId}`));
            });
        });
        test('should render liveboard with personalizedViewId, activeTabId, and vizId together', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                personalizedViewId,
                activeTabId,
                vizId,
            });
            liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                // URL should be:
                // #/embed/viz/{id}/tab/{tabId}/{vizId}?view={viewId}
                expect((0, test_utils_1.getIFrameSrc)()).toMatch(new RegExp(`#/embed/viz/${liveboardId}/tab/${activeTabId}/${vizId}\\?view=${personalizedViewId}`));
            });
        });
        test('should not include view param when personalizedViewId is not provided', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
            });
            liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect((0, test_utils_1.getIFrameSrc)()).not.toContain('view=');
            });
        });
        test('should include personalizedViewId in getLiveboardUrl', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                personalizedViewId,
            });
            await liveboardEmbed.render();
            expect(liveboardEmbed.getLiveboardUrl()).toBe(`http://${thoughtSpotHost}/#/pinboard/${liveboardId}?view=${personalizedViewId}`);
        });
        test('should include personalizedViewId with activeTabId in getLiveboardUrl', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                personalizedViewId,
                activeTabId,
            });
            await liveboardEmbed.render();
            expect(liveboardEmbed.getLiveboardUrl()).toBe(`http://${thoughtSpotHost}/#/pinboard/${liveboardId}/tab/${activeTabId}?view=${personalizedViewId}`);
        });
        test('personalizedViewId should work with runtime filters', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                personalizedViewId,
                runtimeFilters: [
                    {
                        columnName: 'sales',
                        operator: types_1.RuntimeFilterOp.EQ,
                        values: [1000],
                    },
                ],
                excludeRuntimeFiltersfromURL: false,
            });
            liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                    view: personalizedViewId,
                    col1: 'sales',
                    op1: 'EQ',
                    val1: '1000',
                });
            });
        });
        describe('backward compatibility with liveboardId?view= workaround', () => {
            const workaroundViewId = 'workaround-view-id';
            const liveboardIdWithView = `${liveboardId}?view=${workaroundViewId}`;
            test('should extract view from workaround and add at end of URL', async () => {
                const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                    ...defaultViewConfig,
                    liveboardId: liveboardIdWithView,
                });
                liveboardEmbed.render();
                await (0, test_utils_1.executeAfterWait)(() => {
                    // URL: #/embed/viz/{cleanId}?view={workaroundViewId}
                    expect((0, test_utils_1.getIFrameSrc)()).toMatch(new RegExp(`#/embed/viz/${liveboardId}\\?view=${workaroundViewId}`));
                });
            });
            test('should extract view and place after tab when activeTabId is provided', async () => {
                const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                    ...defaultViewConfig,
                    liveboardId: liveboardIdWithView,
                    activeTabId,
                });
                liveboardEmbed.render();
                await (0, test_utils_1.executeAfterWait)(() => {
                    // URL: #/embed/viz/{id}/tab/{tabId}?view={viewId}
                    // (view at END, not middle)
                    expect((0, test_utils_1.getIFrameSrc)()).toMatch(new RegExp(`#/embed/viz/${liveboardId}/tab/${activeTabId}\\?view=${workaroundViewId}`));
                });
            });
            test('should use personalizedViewId over workaround when both provided', async () => {
                const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                    ...defaultViewConfig,
                    liveboardId: liveboardIdWithView,
                    personalizedViewId,
                });
                liveboardEmbed.render();
                await (0, test_utils_1.executeAfterWait)(() => {
                    // personalizedViewId wins, workaround stripped
                    expect((0, test_utils_1.getIFrameSrc)()).toMatch(new RegExp(`#/embed/viz/${liveboardId}\\?view=${personalizedViewId}`));
                });
            });
        });
    });
    describe('shareId', () => {
        const shareId = 'share-789-guid';
        const personalizedViewId = 'view-456-guid';
        test('should add share_id after the view to the iframe path', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                activeTabId,
                personalizedViewId,
                shareId,
            });
            liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect((0, test_utils_1.getIFrameSrc)()).toMatch(new RegExp(`#/embed/viz/${liveboardId}/tab/${activeTabId}\\?view=${personalizedViewId}&share_id=${shareId}$`));
            });
        });
        test.each([
            ['without a tab', undefined, `#/embed/viz/${liveboardId}/${vizId}$`],
            ['with a tab', activeTabId, `#/embed/viz/${liveboardId}/tab/${activeTabId}/${vizId}$`],
        ])('should not add share_id for a single visualization %s', async (_, tabId, path) => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                vizId,
                activeTabId: tabId,
                shareId,
            });
            liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect((0, test_utils_1.getIFrameSrc)()).toMatch(new RegExp(path));
            });
        });
        test('should add share_id after a view passed in liveboardId', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId: `${liveboardId}?view=${personalizedViewId}`,
                shareId,
            });
            liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect((0, test_utils_1.getIFrameSrc)()).toMatch(new RegExp(`#/embed/viz/${liveboardId}\\?view=${personalizedViewId}&share_id=${shareId}$`));
            });
        });
        test('should not add share_id when shareId is not set', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
            });
            liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect((0, test_utils_1.getIFrameSrc)()).not.toContain('share_id=');
            });
        });
        test('navigateToLiveboard should send the share id, and drop it on the next navigation', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
            });
            await liveboardEmbed.render();
            const mockProcessTrigger = jest.spyOn(liveboardEmbed, 'trigger');
            await (0, test_utils_1.executeAfterWait)(() => {
                liveboardEmbed.navigateToLiveboard('shared-liveboard-id', undefined, activeTabId, undefined, shareId);
                expect(mockProcessTrigger).toHaveBeenLastCalledWith(types_1.HostEvent.Navigate, `embed/viz/shared-liveboard-id/tab/${activeTabId}?share_id=${shareId}`);
                liveboardEmbed.navigateToLiveboard('next-liveboard-id');
                expect(mockProcessTrigger).toHaveBeenLastCalledWith(types_1.HostEvent.Navigate, 'embed/viz/next-liveboard-id');
            });
        });
        test('navigateToLiveboard before the first render should not keep the configured share id', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                shareId,
            });
            // Not rendered yet, so this renders with the updated config: the
            // share id belongs to the first Liveboard only.
            liveboardEmbed.navigateToLiveboard('next-liveboard-id');
            await (0, test_utils_1.executeAfterWait)(() => {
                expect((0, test_utils_1.getIFrameSrc)()).toContain('#/embed/viz/next-liveboard-id');
                expect((0, test_utils_1.getIFrameSrc)()).not.toContain('share_id=');
            });
        });
        test('SetActiveTab should not send the share id again', async () => {
            const mockProcessTrigger = jest.spyOn(tsEmbed.TsEmbed.prototype, 'trigger');
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                shareId,
            });
            await liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                liveboardEmbed.trigger(types_1.HostEvent.SetActiveTab, {
                    tabId: newActiveTabId,
                });
                // The share was applied when the Liveboard loaded; sending it
                // again on a tab change would ask for it a second time.
                expect(mockProcessTrigger).toHaveBeenCalledWith(types_1.HostEvent.Navigate, `embed/viz/${liveboardId}/tab/${newActiveTabId}`);
            });
            mockProcessTrigger.mockRestore();
        });
    });
    test('navigateToLiveboard should trigger the navigate event with the correct path', async () => {
        (0, test_utils_1.mockMessageChannel)();
        // mock getSessionInfo
        mockGetSessionInfo();
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        const onSpy = jest.spyOn(liveboardEmbed, 'trigger');
        await liveboardEmbed.prerenderGeneric();
        await (0, test_utils_1.executeAfterWait)(() => {
            const iframe = (0, test_utils_1.getIFrameEl)();
            (0, test_utils_1.postMessageToParent)(iframe.contentWindow, {
                type: types_1.EmbedEvent.APP_INIT,
            });
            (0, test_utils_1.postMessageToParent)(iframe.contentWindow, {
                type: types_1.EmbedEvent.AuthInit,
            });
            liveboardEmbed.navigateToLiveboard('lb1', 'viz1');
        });
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(onSpy).toHaveBeenCalledWith(types_1.HostEvent.Navigate, 'embed/viz/lb1/viz1');
        }, 1002);
    });
    test('navigateToLiveboard with preRender', async () => {
        (0, test_utils_1.mockMessageChannel)();
        // mock getSessionInfo
        jest.spyOn(SessionInfoService, 'getSessionInfo').mockResolvedValue({
            releaseVersion: '1.0.0',
            userGUID: '1234567890',
            currentOrgId: 1,
            privileges: [],
            mixpanelToken: '1234567890',
        });
        mockGetSessionInfo();
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            preRenderId: 'test',
        });
        const onSpy = jest.spyOn(liveboardEmbed, 'trigger');
        await liveboardEmbed.prerenderGeneric();
        await (0, test_utils_1.executeAfterWait)(() => {
            const iframe = (0, test_utils_1.getIFrameEl)();
            (0, test_utils_1.postMessageToParent)(iframe.contentWindow, {
                type: types_1.EmbedEvent.APP_INIT,
            });
            (0, test_utils_1.postMessageToParent)(iframe.contentWindow, {
                type: types_1.EmbedEvent.AuthInit,
            });
        });
        await (0, test_utils_1.executeAfterWait)(() => {
            liveboardEmbed.navigateToLiveboard('lb1', 'viz1');
            expect(onSpy).toHaveBeenCalledWith(types_1.HostEvent.Navigate, 'embed/viz/lb1/viz1');
        }, 1002);
    });
    test('navigateToLiveboard should call preRender when preRenderConfig.id is set', () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            preRenderConfig: {
                id: 'config-pre-render-id',
            },
        });
        const preRenderSpy = jest
            .spyOn(liveboardEmbed, 'preRender')
            .mockResolvedValue(liveboardEmbed);
        liveboardEmbed.navigateToLiveboard('lb1');
        expect(preRenderSpy).toHaveBeenCalledTimes(1);
        expect(preRenderSpy).toHaveBeenCalledWith(true);
    });
    test('navigateToLiveboard should prefer preRenderConfig.id over top-level preRenderId', () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            preRenderId: 'top-level-id',
            preRenderConfig: {
                id: 'config-level-id',
            },
        });
        const preRenderSpy = jest
            .spyOn(liveboardEmbed, 'preRender')
            .mockResolvedValue(liveboardEmbed);
        liveboardEmbed.navigateToLiveboard('lb1');
        expect(preRenderSpy).toHaveBeenCalledTimes(1);
        expect(preRenderSpy).toHaveBeenCalledWith(true);
    });
    test('should set runtime parametere values in url params', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            runtimeParameters: [
                {
                    name: 'Integer Date Range',
                    value: 1,
                },
            ],
            excludeRuntimeParametersfromURL: undefined,
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}${prefixParams}&param1=Integer%20Date%20Range&paramVal1=1#/embed/viz/${liveboardId}`);
        });
    });
    test('should set showSpotterLimitations parameter in url params', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            showSpotterLimitations: true,
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}${prefixParams}&showSpotterLimitations=true#/embed/viz/${liveboardId}`);
        });
    });
    test('should set spotterFileUploadEnabled parameter in url params', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            spotterChatConfig: { spotterFileUploadEnabled: true },
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}${prefixParams}&spotterFileUploadEnabled=true#/embed/viz/${liveboardId}`);
        });
    });
    test('should set enableStarterPrompts parameter in url params', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            spotterChatConfig: { enableStarterPrompts: true },
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}${prefixParams}&enableStarterPrompts=true#/embed/viz/${liveboardId}`);
        });
    });
    test('should set openSpotterOnLiveboardByDefault parameter in url params', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            spotterChatConfig: { openSpotterOnLiveboardByDefault: true },
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                openSpotterOnLiveboardByDefault: 'true',
            });
        });
    });
    test('should set openSpotterOnLiveboardByDefault to false when explicitly disabled', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            spotterChatConfig: { openSpotterOnLiveboardByDefault: false },
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                openSpotterOnLiveboardByDefault: 'false',
            });
        });
    });
    test('should not set openSpotterOnLiveboardByDefault when it is not configured', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            spotterChatConfig: { enableStarterPrompts: true },
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('openSpotterOnLiveboardByDefault');
        });
    });
    test('should set hideChatHeaderAvatar parameter in url params', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            spotterChatConfig: { hideChatHeaderAvatar: true },
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                hideChatHeaderAvatar: 'true',
            });
        });
    });
    test('should set hideChatHeaderAvatar to false when explicitly disabled', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            spotterChatConfig: { hideChatHeaderAvatar: false },
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                hideChatHeaderAvatar: 'false',
            });
        });
    });
    test('should not set hideChatHeaderAvatar when it is not configured', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            spotterChatConfig: { enableStarterPrompts: true },
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('hideChatHeaderAvatar');
        });
    });
    test('should set spotterFileUploadFileTypes parameter in url params', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            spotterChatConfig: { spotterFileUploadFileTypes: { types: ['image/png', 'application/pdf'] } },
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                spotterFileUploadFileTypes: JSON.stringify({ types: ['image/png', 'application/pdf'] }),
            });
        });
    });
    test('should render the liveboard embed with updatedSpotterChatPrompt', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            updatedSpotterChatPrompt: true,
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}${prefixParams}&updatedSpotterChatPrompt=true#/embed/viz/${liveboardId}`);
        });
    });
    test('should render the liveboard embed with updatedSpotterChatPrompt disabled', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            updatedSpotterChatPrompt: false,
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}${prefixParams}&updatedSpotterChatPrompt=false#/embed/viz/${liveboardId}`);
        });
    });
    test('should render the liveboard embed with showSpotterRadiance', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            showSpotterRadiance: true,
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}${prefixParams}&showSpotterRadiance=true#/embed/viz/${liveboardId}`);
        });
    });
    test('should render the liveboard embed with showSpotterRadiance disabled', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            showSpotterRadiance: false,
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}${prefixParams}&showSpotterRadiance=false#/embed/viz/${liveboardId}`);
        });
    });
    test('should set hideToolResponseCardBranding parameter in url params via spotterChatConfig', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            spotterChatConfig: {
                hideToolResponseCardBranding: true,
            },
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}${prefixParams}&hideToolResponseCardBranding=true#/embed/viz/${liveboardId}`);
        });
    });
    test('should set toolResponseCardBrandingLabel parameter in url params via spotterChatConfig', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            spotterChatConfig: {
                toolResponseCardBrandingLabel: 'MyBrand',
            },
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}${prefixParams}&toolResponseCardBrandingLabel=MyBrand#/embed/viz/${liveboardId}`);
        });
    });
    test('should include spotterVizConfig in APP_INIT embedParams when spotterViz is provided', async () => {
        const spotterViz = {
            brandName: 'MyBrand',
            brandHeadline: "Hi, there! I'm",
            description: 'Ask questions about your data',
            inputChatPlaceholder: 'Ask a question...',
            hideStarterPrompts: false,
            customStarterPrompts: [
                { id: '1', displayText: 'Show revenue by region', fullPrompt: 'Show revenue by region' },
                { id: '2', displayText: 'Top customers', fullPrompt: 'Top customers by sales' },
            ],
        };
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            spotterViz,
        });
        (0, test_utils_1.mockMessageChannel)();
        await liveboardEmbed.render();
        const mockPort = { postMessage: jest.fn() };
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.postMessageToParent)((0, test_utils_1.getIFrameEl)().contentWindow, { type: types_1.EmbedEvent.APP_INIT, data: {} }, mockPort);
        });
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockPort.postMessage).toHaveBeenCalledWith({
                type: types_1.EmbedEvent.APP_INIT,
                data: expect.objectContaining({
                    embedParams: expect.objectContaining({
                        spotterVizConfig: spotterViz,
                    }),
                }),
            });
        });
    });
    describe('liveboardOverride in APP_INIT embedParams', () => {
        const liveboardOverride = {
            dataSourceOverride: [{
                    dataSourceIdentifier: 'model-guid',
                    filterQuery: [{ tabName: 'Sales', groupName: 'Region', filterQueryToken: 'color = red' }],
                }],
        };
        const getAppInitResponse = async (viewConfig) => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                ...viewConfig,
            });
            (0, test_utils_1.mockMessageChannel)();
            await liveboardEmbed.render();
            const mockPort = { postMessage: jest.fn() };
            await (0, test_utils_1.executeAfterWait)(() => {
                (0, test_utils_1.postMessageToParent)((0, test_utils_1.getIFrameEl)().contentWindow, { type: types_1.EmbedEvent.APP_INIT, data: {} }, mockPort);
            });
            let data;
            await (0, test_utils_1.executeAfterWait)(() => {
                data = mockPort.postMessage.mock.calls[0][0].data;
            });
            return data;
        };
        test('should include liveboardOverride when provided', async () => {
            const data = await getAppInitResponse({ liveboardOverride });
            expect(data.embedParams.liveboardOverride).toEqual(liveboardOverride);
        });
        test('should not include liveboardOverride when not provided', async () => {
            var _a;
            const data = await getAppInitResponse({});
            expect((_a = data.embedParams) === null || _a === void 0 ? void 0 : _a.liveboardOverride).toBeUndefined();
        });
        test('should not include liveboardOverride when dataSourceOverride is empty', async () => {
            var _a;
            const data = await getAppInitResponse({ liveboardOverride: { dataSourceOverride: [] } });
            expect((_a = data.embedParams) === null || _a === void 0 ? void 0 : _a.liveboardOverride).toBeUndefined();
        });
        test('should send liveboardOverride alongside spotterVizConfig', async () => {
            const spotterViz = { brandName: 'MyBrand' };
            const data = await getAppInitResponse({ liveboardOverride, spotterViz });
            expect(data.embedParams.liveboardOverride).toEqual(liveboardOverride);
            expect(data.embedParams.spotterVizConfig).toEqual(spotterViz);
        });
    });
    test('should include starterPrompts in APP_INIT embedParams', async () => {
        const starterPrompts = {
            enable: true,
            quick: {
                label: 'Quick',
                questions: [
                    { label: 'Q1', prompt: 'P1' },
                    { label: 'Q2', prompt: 'P2' },
                ],
            },
            research: { label: 'Research' },
        };
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            spotterChatConfig: { starterPrompts },
        });
        (0, test_utils_1.mockMessageChannel)();
        await liveboardEmbed.render();
        const mockPort = { postMessage: jest.fn() };
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.postMessageToParent)((0, test_utils_1.getIFrameEl)().contentWindow, { type: types_1.EmbedEvent.APP_INIT, data: {} }, mockPort);
        });
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockPort.postMessage.mock.calls[0][0].data.embedParams.starterPrompts)
                .toEqual(starterPrompts);
        });
    });
    test('should include openPageViaSpotter in APP_INIT embedParams', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            spotterChatConfig: { openPageViaSpotter: true },
        });
        (0, test_utils_1.mockMessageChannel)();
        await liveboardEmbed.render();
        const mockPort = { postMessage: jest.fn() };
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.postMessageToParent)((0, test_utils_1.getIFrameEl)().contentWindow, { type: types_1.EmbedEvent.APP_INIT, data: {} }, mockPort);
        });
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockPort.postMessage.mock.calls[0][0].data.embedParams.openPageViaSpotter)
                .toBe(true);
        });
    });
    test('should pass brandHeadline through spotterVizConfig in APP_INIT', async () => {
        const spotterViz = { brandName: 'MyBrand', brandHeadline: "Hi, there! I'm" };
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            spotterViz,
        });
        (0, test_utils_1.mockMessageChannel)();
        await liveboardEmbed.render();
        const mockPort = { postMessage: jest.fn() };
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.postMessageToParent)((0, test_utils_1.getIFrameEl)().contentWindow, { type: types_1.EmbedEvent.APP_INIT, data: {} }, mockPort);
        });
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockPort.postMessage).toHaveBeenCalledWith({
                type: types_1.EmbedEvent.APP_INIT,
                data: expect.objectContaining({
                    embedParams: expect.objectContaining({
                        spotterVizConfig: expect.objectContaining({
                            brandHeadline: "Hi, there! I'm",
                        }),
                    }),
                }),
            });
        });
    });
    test('should not include spotterVizConfig in APP_INIT when spotterViz is not provided', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
        });
        (0, test_utils_1.mockMessageChannel)();
        await liveboardEmbed.render();
        const mockPort = { postMessage: jest.fn() };
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.postMessageToParent)((0, test_utils_1.getIFrameEl)().contentWindow, { type: types_1.EmbedEvent.APP_INIT, data: {} }, mockPort);
        });
        await (0, test_utils_1.executeAfterWait)(() => {
            const callArgs = mockPort.postMessage.mock.calls[0][0];
            expect(callArgs.type).toBe(types_1.EmbedEvent.APP_INIT);
            if (callArgs.data.embedParams) {
                expect(callArgs.data.embedParams.spotterVizConfig).toBeUndefined();
            }
        });
    });
    test('SetActiveTab Hostevent should not trigger the navigate event with the correct path, for vizEmbed', async () => {
        const mockProcessTrigger = jest.spyOn(tsEmbed.TsEmbed.prototype, 'trigger');
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            enableVizTransformations: true,
            ...defaultViewConfig,
            liveboardId,
            vizId,
        });
        liveboardEmbed.render();
        (0, test_utils_1.executeAfterWait)(() => {
            const result = liveboardEmbed.trigger(types_1.HostEvent.SetActiveTab, {
                tabId: newActiveTabId,
            });
            expect(mockProcessTrigger).not.toHaveBeenCalled();
        });
    });
    test('SetActiveTab Hostevent trigger the navigate event with the correct path, not vizEmbed', async () => {
        const mockProcessTrigger = jest.spyOn(tsEmbed.TsEmbed.prototype, 'trigger');
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            enableVizTransformations: true,
            ...defaultViewConfig,
            liveboardId,
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            const result = liveboardEmbed.trigger(types_1.HostEvent.SetActiveTab, {
                tabId: newActiveTabId,
            });
            expect(mockProcessTrigger).toHaveBeenCalledWith(types_1.HostEvent.Navigate, `embed/viz/${liveboardId}/tab/${newActiveTabId}`);
        });
    });
    test('SetActiveTab after navigateToLiveboard navigates to the new liveboard, not the iframe src one', async () => {
        const mockProcessTrigger = jest.spyOn(tsEmbed.TsEmbed.prototype, 'trigger');
        const newLiveboardId = 'navigated-liveboard-id';
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            liveboardEmbed.navigateToLiveboard(newLiveboardId);
            liveboardEmbed.trigger(types_1.HostEvent.SetActiveTab, {
                tabId: newActiveTabId,
            });
            expect(mockProcessTrigger).toHaveBeenLastCalledWith(types_1.HostEvent.Navigate, `embed/viz/${newLiveboardId}/tab/${newActiveTabId}`);
        });
    });
    describe('PreRender flow for liveboard embed', () => {
        beforeAll(() => {
            (0, index_1.init)({
                thoughtSpotHost: "http://tshost",
                authType: types_1.AuthType.None,
            });
        });
        test('it should preRender generic with liveboard id is not passed', async () => {
            const consoleSpy = jest.spyOn(console, 'error');
            const libEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                preRenderId: 'testPreRender',
            });
            const prerenderGenericSpy = jest.spyOn(libEmbed, 'prerenderGeneric');
            await libEmbed.preRender();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iFrame = document.getElementById(libEmbed.getPreRenderIds().child);
                // should render the generic link
                expect(prerenderGenericSpy).toHaveBeenCalledTimes(1);
                expect(iFrame.src).toMatch(/http:\/\/tshost\/.*&isLiveboardEmbed=true.*#$/);
                expect(consoleSpy).toHaveBeenCalledTimes(0);
            });
        });
        test('Show preview loader should not show the loader if not viz embed or showPreviewLoader is false', async () => {
            const libEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId: '1234',
            });
            await libEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect((0, test_utils_1.getRootEl)().innerHTML).not.toContain('ts-viz-preview-loader');
            });
        });
        test('get liveboard url value', async () => {
            const libEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId: '1234',
            });
            await libEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const url = libEmbed.getLiveboardUrl();
                expect(url).toEqual('http://tshost/#/pinboard/1234');
            });
        });
        test('Show preview loader should show the loader if viz embed and showPreviewLoader is true', async () => {
            jest.spyOn(previewService, 'getPreview').mockResolvedValue({
                vizContent: '<div id=test>test</div>',
            });
            const libEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId: '1234',
                vizId: '5678',
                showPreviewLoader: true,
            });
            await libEmbed.render();
            expect(previewService.getPreview).toHaveBeenCalledWith('http://tshost', '5678', '1234');
            await (0, test_utils_1.executeAfterWait)(() => {
                expect((0, test_utils_1.getRootEl)().style.position).toEqual('relative');
                expect((0, test_utils_1.getRootEl)().innerHTML).toContain('<div class="ts-viz-preview-loader">');
                expect((0, test_utils_1.getRootEl)().innerHTML).toContain('<div id="test">test</div>');
            });
            libEmbed.test__executeCallbacks(types_1.EmbedEvent.Data, {});
            await (0, test_utils_1.executeAfterWait)(() => {
                expect((0, test_utils_1.getRootEl)().innerHTML).not.toContain('ts-viz-preview-loader');
            });
        });
        test('Show preview loader sanitizes vizContent before injecting it into the host page (SCAL-344913)', async () => {
            jest.spyOn(previewService, 'getPreview').mockResolvedValue({
                vizContent: '<div id="safe">ok</div>' +
                    '<img src="x" onerror="window.__xss = true">' +
                    '<script>window.__xss = true</script>',
            });
            const libEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId: '1234',
                vizId: '5678',
                showPreviewLoader: true,
            });
            await libEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const html = (0, test_utils_1.getRootEl)().innerHTML;
                // Safe markup is preserved so the preview still renders...
                expect(html).toContain('<div id="safe">ok</div>');
                // ...but the script and the inline event handler are stripped,
                // so no snapshot HTML can execute in the embedder's origin.
                expect(html).not.toContain('<script>');
                expect(html).not.toContain('onerror');
            });
        });
        test('it should navigateToLiveboard with liveboard id is not passed with EmbedListenerReady event', async () => {
            (0, test_utils_1.mockMessageChannel)();
            const consoleSpy = jest.spyOn(console, 'error');
            const testPreRenderId = 'testPreRender';
            const libEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                preRenderId: testPreRenderId,
            });
            let resizeObserverCb;
            window.ResizeObserver =
                window.ResizeObserver ||
                    jest.fn().mockImplementation((resizeObserverCbParam) => {
                        resizeObserverCb = resizeObserverCbParam;
                        return {
                            disconnect: jest.fn(),
                            observe: jest.fn(),
                            unobserve: jest.fn(),
                        };
                    });
            await libEmbed.preRender();
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
            const ts = '__tsEmbed';
            expect(document.getElementById(libEmbed.getPreRenderIds().wrapper)[ts]).toEqual(libEmbed);
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, {
                    type: types_1.EmbedEvent.EmbedListenerReady,
                });
            });
            const testLiveboardId = 'testLiveboardId';
            const newLibEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                preRenderId: testPreRenderId,
                liveboardId: testLiveboardId,
                vizId: 'testVizId',
                activeTabId: 'testActiveTabId',
            });
            const navigateToLiveboardSpy = jest.spyOn(newLibEmbed, 'navigateToLiveboard');
            await newLibEmbed.showPreRender();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iFrame = document.getElementById(libEmbed.getPreRenderIds().child);
                // should render the generic link
                expect(navigateToLiveboardSpy).toHaveBeenCalledWith(testLiveboardId, 'testVizId', 'testActiveTabId', undefined, undefined);
                expect(iFrame.src).toMatch(/http:\/\/tshost\/.*&isLiveboardEmbed=true.*#$/);
                // Navigate is held behind this show-cycle's
                // UpdateEmbedParams, so wait out the settle
                // window (SCAL-336321).
                expect(consoleSpy).toHaveBeenCalledTimes(0);
            }, 300);
        });
        test('it should navigateToLiveboard with liveboard id is not passed with AuthInit event', async () => {
            (0, test_utils_1.mockMessageChannel)();
            const consoleSpy = jest.spyOn(console, 'error');
            const testPreRenderId = 'testPreRender';
            const libEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                preRenderId: testPreRenderId,
            });
            mockGetSessionInfo();
            let resizeObserverCb;
            window.ResizeObserver =
                window.ResizeObserver ||
                    jest.fn().mockImplementation((resizeObserverCbParam) => {
                        resizeObserverCb = resizeObserverCbParam;
                        return {
                            disconnect: jest.fn(),
                            observe: jest.fn(),
                            unobserve: jest.fn(),
                        };
                    });
            await libEmbed.preRender();
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
            const ts = '__tsEmbed';
            expect(document.getElementById(libEmbed.getPreRenderIds().wrapper)[ts]).toEqual(libEmbed);
            const testLiveboardId = 'testLiveboardId';
            const newLibEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                preRenderId: testPreRenderId,
                liveboardId: testLiveboardId,
                vizId: 'testVizId',
                activeTabId: 'testActiveTabId',
            });
            const navigateToLiveboardSpy = jest.spyOn(newLibEmbed, 'navigateToLiveboard');
            await newLibEmbed.showPreRender();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iFrame = document.getElementById(newLibEmbed.getPreRenderIds().child);
                (0, test_utils_1.postMessageToParent)(iFrame.contentWindow, {
                    type: types_1.EmbedEvent.AuthInit,
                });
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                const iFrame = document.getElementById(libEmbed.getPreRenderIds().child);
                // should render the generic link
                expect(navigateToLiveboardSpy).toHaveBeenCalledWith(testLiveboardId, 'testVizId', 'testActiveTabId', undefined, undefined);
                expect(iFrame.src).toMatch(/http:\/\/tshost\/.*&isLiveboardEmbed=true.*#$/);
                expect(consoleSpy).toHaveBeenCalledTimes(0);
                // 1000ms AuthInit fallback + the 200ms settle
                // window before Navigate goes out (SCAL-336321),
                // so 1005 is no longer enough.
            }, 1305);
        });
        test('should replace existing preRender when replaceExistingPreRender is true', async () => {
            const testPreRenderId = 'testReplacePreRender';
            // Stub ResizeObserver for JSDOM
            window.ResizeObserver = window.ResizeObserver
                || jest.fn().mockImplementation(() => ({
                    disconnect: jest.fn(),
                    observe: jest.fn(),
                    unobserve: jest.fn(),
                }));
            // Create initial embed and show preRender (this will create the
            // preRender wrapper/child)
            const embedA = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                preRenderId: testPreRenderId,
            });
            await embedA.showPreRender();
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
            const ids = embedA.getPreRenderIds();
            const oldWrapper = document.getElementById(ids.wrapper);
            const oldChild = document.getElementById(ids.child);
            const tsKey = '__tsEmbed';
            expect(oldWrapper[tsKey]).toBe(embedA);
            // Create a new embed instance and preRender with
            // replaceExistingPreRender = true
            const embedB = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                preRenderId: testPreRenderId,
            });
            const prerenderGenericSpy = jest.spyOn(embedB, 'prerenderGeneric');
            await embedB.preRender(false, true);
            await (0, test_utils_1.waitFor)(() => { var _a; return ((_a = document.getElementById(ids.wrapper)) === null || _a === void 0 ? void 0 : _a[tsKey]) === embedB; });
            const newWrapper = document.getElementById(ids.wrapper);
            const newChild = document.getElementById(ids.child);
            // Should have called prerenderGeneric for the new embed instance
            expect(prerenderGenericSpy).toHaveBeenCalledTimes(1);
            // Wrapper should be replaced (new wrapper element), child iframe
            // may be reused
            expect(newWrapper).not.toBe(oldWrapper);
            // __tsEmbed on wrapper should now point to the new embed instance
            expect(newWrapper[tsKey]).toBe(embedB);
        });
    });
    describe('LazyLoadingForFullHeight functionality', () => {
        let mockIFrame;
        beforeEach(() => {
            mockIFrame = document.createElement('iframe');
            mockIFrame.getBoundingClientRect = jest.fn().mockReturnValue({
                top: 100,
                left: 150,
                bottom: 600,
                right: 800,
                width: 650,
                height: 500,
            });
            jest.spyOn(document, 'createElement').mockImplementation((tagName) => {
                if (tagName === 'iframe') {
                    return mockIFrame;
                }
                return document.createElement(tagName);
            });
        });
        afterEach(() => {
            jest.restoreAllMocks();
        });
        test('should set lazyLoadingMargin parameter when provided', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
                lazyLoadingForFullHeight: true,
                lazyLoadingMargin: '100px 0px',
            });
            await liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframeSrc = (0, test_utils_1.getIFrameSrc)();
                expect(iframeSrc).toContain('isLazyLoadingForEmbedEnabled=true');
                expect(iframeSrc).toContain('isFullHeightPinboard=true');
                expect(iframeSrc).toContain('rootMarginForLazyLoad=100px%200px');
            }, 100);
        });
        test('should set isLazyLoadingForEmbedEnabled=true when both fullHeight and lazyLoadingForFullHeight are enabled', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
                lazyLoadingForFullHeight: true,
                lazyLoadingMargin: '10px',
            });
            await liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframeSrc = (0, test_utils_1.getIFrameSrc)();
                expect(iframeSrc).toContain('isLazyLoadingForEmbedEnabled=true');
                expect(iframeSrc).toContain('isFullHeightPinboard=true');
            }, 100);
        });
        test('should default lazy loading flags to true when fullHeight is enabled', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
            });
            await liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframeSrc = (0, test_utils_1.getIFrameSrc)();
                expect(iframeSrc).toContain('isLazyLoadingForEmbedEnabled=true');
                expect(iframeSrc).toContain('isFullHeightPinboard=true');
                expect(iframeSrc).toContain('rootMarginForLazyLoad=500px%200px');
            }, 100);
        });
        test('should not default lazy loading flags when fullHeight is not enabled', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
            });
            await liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframeSrc = (0, test_utils_1.getIFrameSrc)();
                expect(iframeSrc).not.toContain('isFullHeightPinboard');
                expect(iframeSrc).not.toContain('isLazyLoadingForEmbedEnabled');
                expect(iframeSrc).not.toContain('rootMarginForLazyLoad');
            }, 100);
        });
        test('should not write the defaults back onto the caller view config', async () => {
            const callerViewConfig = {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
            };
            new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), callerViewConfig);
            expect(callerViewConfig.lazyLoadingForFullHeight).toBeUndefined();
            expect(callerViewConfig.enableScrollableContainerLazyLoading).toBeUndefined();
            expect(callerViewConfig.lazyLoadingMargin).toBeUndefined();
        });
        test('should not default lazy loading flags when fullHeight is explicitly false', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: false,
            });
            await liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframeSrc = (0, test_utils_1.getIFrameSrc)();
                expect(iframeSrc).not.toContain('isFullHeightPinboard');
                expect(iframeSrc).not.toContain('isLazyLoadingForEmbedEnabled');
                expect(iframeSrc).not.toContain('rootMarginForLazyLoad');
            }, 100);
        });
        test('should default lazyLoadingMargin when lazyLoadingForFullHeight is set explicitly', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
                lazyLoadingForFullHeight: true,
            });
            await liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect((0, test_utils_1.getIFrameSrc)()).toContain(`rootMarginForLazyLoad=${encodeURIComponent(config_1.DEFAULT_LAZY_LOADING_MARGIN)}`);
            }, 100);
        });
        test('should let an explicit lazyLoadingMargin win over the default', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
                lazyLoadingMargin: '250px',
            });
            await liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframeSrc = (0, test_utils_1.getIFrameSrc)();
                expect(iframeSrc).toContain('rootMarginForLazyLoad=250px');
                expect(iframeSrc).not.toContain('rootMarginForLazyLoad=500px%200px');
            }, 100);
        });
        test('should drop an invalid lazyLoadingMargin and log an error', async () => {
            const loggerErrorSpy = jest.spyOn(logger_1.logger, 'error').mockImplementation(() => undefined);
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
                lazyLoadingMargin: 'not-a-margin',
            });
            await liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframeSrc = (0, test_utils_1.getIFrameSrc)();
                expect(iframeSrc).toContain('isLazyLoadingForEmbedEnabled=true');
                expect(iframeSrc).not.toContain('rootMarginForLazyLoad');
                expect(loggerErrorSpy).toHaveBeenCalledWith('Please provide a valid lazyLoadingMargin value (e.g., "10px")');
            }, 100);
        });
        test('should track scrollable ancestors by default when only fullHeight is set', async () => {
            const scrollContainer = (0, test_utils_1.getRootEl)();
            scrollContainer.style.overflow = 'auto';
            const scrollContainerSpy = jest.spyOn(scrollContainer, 'addEventListener');
            const resizeObserveSpy = jest.fn();
            const resizeDisconnectSpy = jest.fn();
            const originalResizeObserver = window.ResizeObserver;
            window.ResizeObserver = jest.fn().mockImplementation(() => ({
                observe: resizeObserveSpy,
                disconnect: resizeDisconnectSpy,
            }));
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
            });
            await liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(scrollContainerSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
                expect(resizeObserveSpy).toHaveBeenCalledWith(scrollContainer);
            }, 100);
            liveboardEmbed.destroy();
            expect(resizeDisconnectSpy).toHaveBeenCalled();
            scrollContainer.style.overflow = '';
            window.ResizeObserver = originalResizeObserver;
        });
        test('should skip ancestor tracking when enableScrollableContainerLazyLoading is false', async () => {
            const scrollContainer = (0, test_utils_1.getRootEl)();
            scrollContainer.style.overflow = 'auto';
            const scrollContainerSpy = jest.spyOn(scrollContainer, 'addEventListener');
            const windowSpy = jest.spyOn(window, 'addEventListener');
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
                enableScrollableContainerLazyLoading: false,
            });
            await liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(windowSpy).toHaveBeenCalledWith('scroll', expect.anything(), true);
                expect(scrollContainerSpy).not.toHaveBeenCalledWith('scroll', expect.any(Function));
            }, 100);
            liveboardEmbed.destroy();
            scrollContainer.style.overflow = '';
        });
        test('should wire the window scroll listener to the coordinates sender by default', async () => {
            const addEventListenerSpy = jest.spyOn(window, 'addEventListener');
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
            });
            const mockTrigger = jest
                .spyOn(liveboardEmbed, 'trigger')
                .mockImplementation(() => Promise.resolve(undefined));
            await liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const scrollCall = addEventListenerSpy.mock.calls.find(([eventName, , capture]) => eventName === 'scroll' && capture === true);
                expect(scrollCall).toBeDefined();
                // Call the handler the way a real scroll event would.
                scrollCall[1]();
                expect(mockTrigger).toHaveBeenCalledWith(types_1.HostEvent.VisibleEmbedCoordinates, expect.objectContaining({ top: expect.any(Number) }));
            }, 100);
            liveboardEmbed.destroy();
            addEventListenerSpy.mockRestore();
        });
        test('should remove listeners on destroy when the flags come from defaults', async () => {
            const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
            });
            await liveboardEmbed.render();
            liveboardEmbed.destroy();
            expect(removeEventListenerSpy).toHaveBeenCalledWith('resize', expect.anything());
            expect(removeEventListenerSpy).toHaveBeenCalledWith('scroll', expect.anything(), true);
            removeEventListenerSpy.mockRestore();
        });
        test('should keep an explicit false for the lazy loading flags', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
                lazyLoadingForFullHeight: false,
                enableScrollableContainerLazyLoading: false,
                lazyLoadingMargin: '0px',
            });
            expect(liveboardEmbed.viewConfig.lazyLoadingForFullHeight).toBe(false);
            expect(liveboardEmbed.viewConfig.enableScrollableContainerLazyLoading).toBe(false);
            expect(liveboardEmbed.viewConfig.lazyLoadingMargin).toBe('0px');
        });
        test('should not set lazyLoadingForEmbed when lazyLoadingForFullHeight is enabled but fullHeight is false', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: false,
                lazyLoadingForFullHeight: true,
            });
            await liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframeSrc = (0, test_utils_1.getIFrameSrc)();
                expect(iframeSrc).not.toContain('isLazyLoadingForEmbedEnabled=true');
                expect(iframeSrc).not.toContain('isFullHeightPinboard=true');
            }, 100);
        });
        test('should not set isLazyLoadingForEmbedEnabled when fullHeight is true but lazyLoadingForFullHeight is false', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
                lazyLoadingForFullHeight: false,
            });
            await liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframeSrc = (0, test_utils_1.getIFrameSrc)();
                expect(iframeSrc).not.toContain('isLazyLoadingForEmbedEnabled=true');
                expect(iframeSrc).toContain('isFullHeightPinboard=true');
            }, 100);
        });
        test('should register event handlers to adjust iframe height', async () => {
            const onSpy = jest.spyOn(liveboard_1.LiveboardEmbed.prototype, 'on');
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
                lazyLoadingForFullHeight: true,
                lazyLoadingMargin: '10px',
            });
            await liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(onSpy).toHaveBeenCalledWith(types_1.EmbedEvent.EmbedHeight, expect.anything());
                expect(onSpy).toHaveBeenCalledWith(types_1.EmbedEvent.RouteChange, expect.anything());
                expect(onSpy).toHaveBeenCalledWith(types_1.EmbedEvent.EmbedIframeCenter, expect.anything());
                expect(onSpy).toHaveBeenCalledWith(types_1.EmbedEvent.RequestVisibleEmbedCoordinates, expect.anything());
            }, 100);
        });
        test('should send correct visible data when RequestVisibleEmbedCoordinates is triggered', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
                lazyLoadingForFullHeight: true,
                lazyLoadingMargin: '10px',
            });
            const mockTrigger = jest.spyOn(liveboardEmbed, 'trigger');
            await liveboardEmbed.render();
            // Trigger the lazy load data calculation
            liveboardEmbed.fullHeightController.sendVisibleCoordinates();
            expect(mockTrigger).toHaveBeenCalledWith(types_1.HostEvent.VisibleEmbedCoordinates, {
                top: 0,
                height: 500,
                left: 0,
                width: 650,
            });
        });
        test('should send visible data when fullHeight is enabled and lazyLoadingForFullHeight is omitted', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
                lazyLoadingMargin: '10px',
            });
            const mockTrigger = jest.spyOn(liveboardEmbed, 'trigger');
            await liveboardEmbed.render();
            // Trigger the lazy load data calculation
            liveboardEmbed.fullHeightController.sendVisibleCoordinates();
            expect(mockTrigger).toHaveBeenCalledWith(types_1.HostEvent.VisibleEmbedCoordinates, {
                top: 0,
                height: 500,
                left: 0,
                width: 650,
            });
        });
        test('should calculate correct visible data for partially visible full height element', async () => {
            mockIFrame.getBoundingClientRect = jest.fn().mockReturnValue({
                top: -50,
                left: -30,
                bottom: 700,
                right: 1024,
                width: 1054,
                height: 750,
            });
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
                lazyLoadingForFullHeight: true,
                lazyLoadingMargin: '10px',
            });
            const mockTrigger = jest.spyOn(liveboardEmbed, 'trigger');
            await liveboardEmbed.render();
            // Trigger the lazy load data calculation
            liveboardEmbed.fullHeightController.sendVisibleCoordinates();
            expect(mockTrigger).toHaveBeenCalledWith(types_1.HostEvent.VisibleEmbedCoordinates, {
                top: 50,
                height: 700,
                left: 30,
                width: 1024,
            });
        });
        test('should add window event listeners for resize and scroll when fullHeight and lazyLoadingForFullHeight are enabled', async () => {
            const addEventListenerSpy = jest.spyOn(window, 'addEventListener');
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
                lazyLoadingForFullHeight: true,
                lazyLoadingMargin: '10px',
            });
            await liveboardEmbed.render();
            // Wait for the post-render events to be registered
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(addEventListenerSpy).toHaveBeenCalledWith('resize', expect.anything());
                expect(addEventListenerSpy).toHaveBeenCalledWith('scroll', expect.anything(), true);
            }, 100);
            addEventListenerSpy.mockRestore();
        });
        test('should listen to scroll and resize changes from scrollable iframe ancestors', async () => {
            const scrollContainer = (0, test_utils_1.getRootEl)();
            scrollContainer.style.overflow = 'auto';
            const scrollContainerAddEventListenerSpy = jest.spyOn(scrollContainer, 'addEventListener');
            const resizeObserveSpy = jest.fn();
            const resizeDisconnectSpy = jest.fn();
            window.ResizeObserver = jest.fn().mockImplementation(() => ({
                observe: resizeObserveSpy,
                disconnect: resizeDisconnectSpy,
            }));
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
                lazyLoadingForFullHeight: true,
                enableScrollableContainerLazyLoading: true,
            });
            await liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(scrollContainerAddEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
                expect(resizeObserveSpy).toHaveBeenCalledWith(scrollContainer);
            }, 100);
            liveboardEmbed.destroy();
            expect(resizeDisconnectSpy).toHaveBeenCalled();
        });
        test('should remove window event listeners on destroy when fullHeight and lazyLoadingForFullHeight are enabled', async () => {
            const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
                lazyLoadingForFullHeight: true,
                lazyLoadingMargin: '10px',
            });
            await liveboardEmbed.render();
            liveboardEmbed.destroy();
            expect(removeEventListenerSpy).toHaveBeenCalledWith('resize', expect.anything());
            expect(removeEventListenerSpy).toHaveBeenCalledWith('scroll', expect.anything(), true);
            removeEventListenerSpy.mockRestore();
        });
        test('should handle RequestVisibleEmbedCoordinates event and respond with correct data', async () => {
            // Mock the iframe element
            mockIFrame.getBoundingClientRect = jest.fn().mockReturnValue({
                top: 100,
                left: 150,
                bottom: 600,
                right: 800,
                width: 650,
                height: 500,
            });
            Object.defineProperty(mockIFrame, 'scrollHeight', { value: 500 });
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                fullHeight: true,
                lazyLoadingForFullHeight: true,
                lazyLoadingMargin: '10px',
            });
            // Set the iframe before render
            liveboardEmbed.iFrame = mockIFrame;
            await liveboardEmbed.render();
            // Create a mock responder function
            const mockResponder = jest.fn();
            // Trigger the handler directly
            liveboardEmbed.fullHeightController.handleRequestVisibleCoordinates({}, mockResponder);
            // Verify the responder was called with the correct data
            expect(mockResponder).toHaveBeenCalledWith({
                type: types_1.EmbedEvent.RequestVisibleEmbedCoordinates,
                data: {
                    top: 0,
                    height: 500,
                    left: 0,
                    width: 650,
                },
            });
        });
    });
    describe('Host events for liveborad', () => {
        test('Host event with empty param', async () => {
            const mockProcessTrigger = jest.spyOn(tsEmbed.TsEmbed.prototype, 'trigger');
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId: '123',
                ...defaultViewConfig,
                vizId: 'testViz',
            });
            await liveboardEmbed.render();
            mockProcessTrigger.mockResolvedValue({ session: 'test' });
            await (0, test_utils_1.executeAfterWait)(async () => {
                await liveboardEmbed.trigger(types_1.HostEvent.Save);
                expect(mockProcessTrigger).toHaveBeenCalledWith(types_1.HostEvent.Save, {
                    vizId: 'testViz',
                }, undefined);
            });
        });
    });
    describe('Liveboard Embed Container Loading and PreRender', () => {
        beforeEach(() => {
            document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
        });
        // beforePrerenderVisible() no longer navigates
        // synchronously: Navigate is held until this show-cycle's
        // UpdateEmbedParams has been posted and given
        // UPDATE_EMBED_PARAMS_SETTLE_MS (200ms) to apply
        // (SCAL-336321). These tests must wait that window out
        // rather than read the spy inline.
        const waitForPreRenderNavigate = () => new Promise((resolve) => {
            setTimeout(resolve, 300);
        });
        // A home hop waits twice: params settle, then home settle. Generous
        // margin over the two windows so a slow run does not flake.
        const waitForHomeHopNavigate = () => new Promise((resolve) => {
            setTimeout(resolve, 900);
        });
        test('should call navigateToLiveboard after embed container is loaded in beforePrerenderVisible', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId,
                vizId,
                activeTabId,
                ...defaultViewConfig,
            });
            const navigateToLiveboardSpy = jest.spyOn(liveboardEmbed, 'navigateToLiveboard').mockImplementation(() => Promise.resolve(undefined));
            // Mock embed container as not loaded initially
            liveboardEmbed.isEmbedContainerLoaded = false;
            // Call beforePrerenderVisible
            liveboardEmbed['beforePrerenderVisible']();
            // navigateToLiveboard should not be called immediately
            expect(navigateToLiveboardSpy).not.toHaveBeenCalled();
            // Simulate embed container becoming ready
            liveboardEmbed.isEmbedContainerLoaded = true;
            liveboardEmbed['executeEmbedContainerReadyCallbacks']();
            await waitForPreRenderNavigate();
            // Now navigateToLiveboard should be called
            expect(navigateToLiveboardSpy).toHaveBeenCalledWith(liveboardId, vizId, activeTabId, undefined, undefined);
        });
        test('should route via home when the pre-render is already on this route', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId,
                vizId,
                activeTabId,
                ...defaultViewConfig,
            });
            // Navigate to the route it is already on is a no-op, so the
            // liveboard keeps its state. Home unmounts the container.
            jest.spyOn(liveboardEmbed, 'getPreRenderObj').mockReturnValue({
                currentLiveboardState: {
                    liveboardId,
                    vizId,
                    activeTabId,
                    personalizedViewId: undefined,
                },
            });
            const triggerSpy = jest
                .spyOn(liveboardEmbed, 'trigger')
                .mockImplementation(() => Promise.resolve(undefined));
            const navigateToLiveboardSpy = jest
                .spyOn(liveboardEmbed, 'navigateToLiveboard')
                .mockImplementation(() => Promise.resolve(undefined));
            liveboardEmbed.isEmbedContainerLoaded = false;
            liveboardEmbed['beforePrerenderVisible']();
            liveboardEmbed.isEmbedContainerLoaded = true;
            liveboardEmbed['executeEmbedContainerReadyCallbacks']();
            await waitForHomeHopNavigate();
            expect(triggerSpy).toHaveBeenCalledWith(types_1.HostEvent.Navigate, 'home');
            expect(navigateToLiveboardSpy).toHaveBeenCalledWith(liveboardId, vizId, activeTabId, undefined, undefined);
            // Home first, or we would clear what we just asked for.
            expect(triggerSpy.mock.invocationCallOrder[0]).toBeLessThan(navigateToLiveboardSpy.mock.invocationCallOrder[0]);
        });
        test('should route via home for a share id on a Liveboard the pre-render already shows', async () => {
            const shareId = 'share-789-guid';
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId,
                activeTabId,
                shareId,
                ...defaultViewConfig,
            });
            // Another tab of the same Liveboard: the container stays mounted,
            // so the share id would arrive for a Liveboard already open and
            // never be applied.
            jest.spyOn(liveboardEmbed, 'getPreRenderObj').mockReturnValue({
                currentLiveboardState: {
                    liveboardId,
                    vizId: undefined,
                    activeTabId: newActiveTabId,
                    personalizedViewId: undefined,
                },
            });
            const triggerSpy = jest
                .spyOn(liveboardEmbed, 'trigger')
                .mockImplementation(() => Promise.resolve(undefined));
            const navigateToLiveboardSpy = jest
                .spyOn(liveboardEmbed, 'navigateToLiveboard')
                .mockImplementation(() => Promise.resolve(undefined));
            liveboardEmbed.isEmbedContainerLoaded = false;
            liveboardEmbed['beforePrerenderVisible']();
            liveboardEmbed.isEmbedContainerLoaded = true;
            liveboardEmbed['executeEmbedContainerReadyCallbacks']();
            await waitForHomeHopNavigate();
            expect(triggerSpy).toHaveBeenCalledWith(types_1.HostEvent.Navigate, 'home');
            expect(navigateToLiveboardSpy).toHaveBeenCalledWith(liveboardId, undefined, activeTabId, undefined, shareId);
        });
        test('should not route via home for a share id with a vizId on another tab', async () => {
            const shareId = 'share-789-guid';
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId,
                vizId,
                activeTabId,
                shareId,
                ...defaultViewConfig,
            });
            // The share id is not sent for a single visualization, so there
            // is nothing to apply and no reason to leave the Liveboard.
            jest.spyOn(liveboardEmbed, 'getPreRenderObj').mockReturnValue({
                currentLiveboardState: {
                    liveboardId,
                    vizId,
                    activeTabId: newActiveTabId,
                    personalizedViewId: undefined,
                },
            });
            const triggerSpy = jest
                .spyOn(liveboardEmbed, 'trigger')
                .mockImplementation(() => Promise.resolve(undefined));
            const navigateToLiveboardSpy = jest
                .spyOn(liveboardEmbed, 'navigateToLiveboard')
                .mockImplementation(() => Promise.resolve(undefined));
            liveboardEmbed.isEmbedContainerLoaded = false;
            liveboardEmbed['beforePrerenderVisible']();
            liveboardEmbed.isEmbedContainerLoaded = true;
            liveboardEmbed['executeEmbedContainerReadyCallbacks']();
            await waitForPreRenderNavigate();
            expect(triggerSpy).not.toHaveBeenCalledWith(types_1.HostEvent.Navigate, 'home');
            expect(navigateToLiveboardSpy).toHaveBeenCalled();
        });
        test('should not route via home for a share id on another Liveboard', async () => {
            const shareId = 'share-789-guid';
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId,
                shareId,
                ...defaultViewConfig,
            });
            jest.spyOn(liveboardEmbed, 'getPreRenderObj').mockReturnValue({
                currentLiveboardState: {
                    liveboardId: 'other-liveboard-id',
                    vizId: undefined,
                    activeTabId: undefined,
                    personalizedViewId: undefined,
                },
            });
            const triggerSpy = jest
                .spyOn(liveboardEmbed, 'trigger')
                .mockImplementation(() => Promise.resolve(undefined));
            const navigateToLiveboardSpy = jest
                .spyOn(liveboardEmbed, 'navigateToLiveboard')
                .mockImplementation(() => Promise.resolve(undefined));
            liveboardEmbed.isEmbedContainerLoaded = false;
            liveboardEmbed['beforePrerenderVisible']();
            liveboardEmbed.isEmbedContainerLoaded = true;
            liveboardEmbed['executeEmbedContainerReadyCallbacks']();
            await waitForPreRenderNavigate();
            // A new Liveboard loads anyway, so the share applies without it.
            expect(triggerSpy).not.toHaveBeenCalledWith(types_1.HostEvent.Navigate, 'home');
            expect(navigateToLiveboardSpy).toHaveBeenCalledWith(liveboardId, undefined, undefined, undefined, shareId);
        });
        test('should not wait for the container to acknowledge the home hop', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId,
                vizId,
                activeTabId,
                ...defaultViewConfig,
            });
            jest.spyOn(liveboardEmbed, 'getPreRenderObj').mockReturnValue({
                currentLiveboardState: {
                    liveboardId,
                    vizId,
                    activeTabId,
                    personalizedViewId: undefined,
                },
            });
            // A real home hop never settles until the 30s trigger timeout.
            // Awaiting it parked the liveboard on home for that long.
            jest.spyOn(liveboardEmbed, 'trigger').mockImplementation((event, payload) => (event === types_1.HostEvent.Navigate && payload === 'home'
                ? new Promise(() => { })
                : Promise.resolve(undefined)));
            const navigateToLiveboardSpy = jest
                .spyOn(liveboardEmbed, 'navigateToLiveboard')
                .mockImplementation(() => Promise.resolve(undefined));
            liveboardEmbed.isEmbedContainerLoaded = false;
            liveboardEmbed['beforePrerenderVisible']();
            liveboardEmbed.isEmbedContainerLoaded = true;
            liveboardEmbed['executeEmbedContainerReadyCallbacks']();
            await waitForHomeHopNavigate();
            expect(navigateToLiveboardSpy).toHaveBeenCalledWith(liveboardId, vizId, activeTabId, undefined, undefined);
        });
        test('should not route via home when the embed is showing itself again', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId,
                vizId,
                activeTabId,
                ...defaultViewConfig,
            });
            // A hide/show of one embed, not a hand-over: the state is this
            // user's own, so clearing it would lose their session.
            jest.spyOn(liveboardEmbed, 'getPreRenderObj').mockReturnValue(liveboardEmbed);
            const triggerSpy = jest
                .spyOn(liveboardEmbed, 'trigger')
                .mockImplementation(() => Promise.resolve(undefined));
            const navigateToLiveboardSpy = jest
                .spyOn(liveboardEmbed, 'navigateToLiveboard')
                .mockImplementation(() => Promise.resolve(undefined));
            liveboardEmbed.isEmbedContainerLoaded = false;
            liveboardEmbed['beforePrerenderVisible']();
            liveboardEmbed.isEmbedContainerLoaded = true;
            liveboardEmbed['executeEmbedContainerReadyCallbacks']();
            await waitForPreRenderNavigate();
            expect(triggerSpy).not.toHaveBeenCalledWith(types_1.HostEvent.Navigate, 'home');
            expect(navigateToLiveboardSpy).toHaveBeenCalled();
        });
        test('should not route via home when a new instance shows an equal config', async () => {
            const viewConfig = {
                liveboardId,
                vizId,
                activeTabId,
                ...defaultViewConfig,
            };
            const previous = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), { ...viewConfig, beforeRender: () => { } });
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), { ...viewConfig, beforeRender: () => { } });
            // React constructs a new embed on every mount.
            jest.spyOn(liveboardEmbed, 'getPreRenderObj').mockReturnValue(previous);
            const triggerSpy = jest
                .spyOn(liveboardEmbed, 'trigger')
                .mockImplementation(() => Promise.resolve(undefined));
            const navigateToLiveboardSpy = jest
                .spyOn(liveboardEmbed, 'navigateToLiveboard')
                .mockImplementation(() => Promise.resolve(undefined));
            liveboardEmbed.isEmbedContainerLoaded = false;
            liveboardEmbed['beforePrerenderVisible']();
            liveboardEmbed.isEmbedContainerLoaded = true;
            liveboardEmbed['executeEmbedContainerReadyCallbacks']();
            await waitForPreRenderNavigate();
            expect(triggerSpy).not.toHaveBeenCalledWith(types_1.HostEvent.Navigate, 'home');
            expect(navigateToLiveboardSpy).toHaveBeenCalled();
        });
        test('should not route via home when the previous instance has been shown once', async () => {
            // navigateToLiveboard assigns vizId/activeTabId/personalizedViewId
            // unconditionally, so a shown instance carries them as undefined
            // while a fresh one lacks the keys entirely. Comparing raw objects
            // counts own keys, so it never matches again.
            const viewConfig = { liveboardId, ...defaultViewConfig };
            const previous = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), { ...viewConfig });
            previous.viewConfig.vizId = undefined;
            previous.viewConfig.activeTabId = undefined;
            previous.viewConfig.personalizedViewId = undefined;
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), { ...viewConfig });
            jest.spyOn(liveboardEmbed, 'getPreRenderObj').mockReturnValue(previous);
            const triggerSpy = jest
                .spyOn(liveboardEmbed, 'trigger')
                .mockImplementation(() => Promise.resolve(undefined));
            jest
                .spyOn(liveboardEmbed, 'navigateToLiveboard')
                .mockImplementation(() => Promise.resolve(undefined));
            liveboardEmbed.isEmbedContainerLoaded = false;
            liveboardEmbed['beforePrerenderVisible']();
            liveboardEmbed.isEmbedContainerLoaded = true;
            liveboardEmbed['executeEmbedContainerReadyCallbacks']();
            await waitForPreRenderNavigate();
            expect(triggerSpy).not.toHaveBeenCalledWith(types_1.HostEvent.Navigate, 'home');
        });
        test('should route via home when a new instance shows the same route with other filters', async () => {
            const viewConfig = {
                liveboardId,
                vizId,
                activeTabId,
                ...defaultViewConfig,
            };
            const previous = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...viewConfig,
                runtimeFilters: [{ columnName: 'region', operator: types_1.RuntimeFilterOp.EQ, values: ['east'] }],
            });
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...viewConfig,
                runtimeFilters: [{ columnName: 'region', operator: types_1.RuntimeFilterOp.EQ, values: ['west'] }],
            });
            jest.spyOn(liveboardEmbed, 'getPreRenderObj').mockReturnValue(previous);
            const triggerSpy = jest
                .spyOn(liveboardEmbed, 'trigger')
                .mockImplementation(() => Promise.resolve(undefined));
            jest
                .spyOn(liveboardEmbed, 'navigateToLiveboard')
                .mockImplementation(() => Promise.resolve(undefined));
            liveboardEmbed.isEmbedContainerLoaded = false;
            liveboardEmbed['beforePrerenderVisible']();
            liveboardEmbed.isEmbedContainerLoaded = true;
            liveboardEmbed['executeEmbedContainerReadyCallbacks']();
            await waitForHomeHopNavigate();
            expect(triggerSpy).toHaveBeenCalledWith(types_1.HostEvent.Navigate, 'home');
        });
        test('should not route via home when the pre-render is on another liveboard', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId,
                vizId,
                activeTabId,
                ...defaultViewConfig,
            });
            jest.spyOn(liveboardEmbed, 'getPreRenderObj').mockReturnValue({
                currentLiveboardState: {
                    liveboardId: 'a-different-liveboard',
                    vizId,
                    activeTabId,
                    personalizedViewId: undefined,
                },
            });
            const triggerSpy = jest
                .spyOn(liveboardEmbed, 'trigger')
                .mockImplementation(() => Promise.resolve(undefined));
            const navigateToLiveboardSpy = jest
                .spyOn(liveboardEmbed, 'navigateToLiveboard')
                .mockImplementation(() => Promise.resolve(undefined));
            liveboardEmbed.isEmbedContainerLoaded = false;
            liveboardEmbed['beforePrerenderVisible']();
            liveboardEmbed.isEmbedContainerLoaded = true;
            liveboardEmbed['executeEmbedContainerReadyCallbacks']();
            await waitForPreRenderNavigate();
            // A real route change unmounts the liveboard by itself.
            expect(triggerSpy).not.toHaveBeenCalledWith(types_1.HostEvent.Navigate, 'home');
            expect(navigateToLiveboardSpy).toHaveBeenCalledWith(liveboardId, vizId, activeTabId, undefined, undefined);
        });
        test('should not route via home for the same liveboard on a different tab', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId,
                vizId,
                activeTabId,
                ...defaultViewConfig,
            });
            // Same liveboard, different tab — a real navigation.
            jest.spyOn(liveboardEmbed, 'getPreRenderObj').mockReturnValue({
                currentLiveboardState: {
                    liveboardId,
                    vizId,
                    activeTabId: 'another-tab',
                    personalizedViewId: undefined,
                },
            });
            const triggerSpy = jest
                .spyOn(liveboardEmbed, 'trigger')
                .mockImplementation(() => Promise.resolve(undefined));
            const navigateToLiveboardSpy = jest
                .spyOn(liveboardEmbed, 'navigateToLiveboard')
                .mockImplementation(() => Promise.resolve(undefined));
            liveboardEmbed.isEmbedContainerLoaded = false;
            liveboardEmbed['beforePrerenderVisible']();
            liveboardEmbed.isEmbedContainerLoaded = true;
            liveboardEmbed['executeEmbedContainerReadyCallbacks']();
            await waitForPreRenderNavigate();
            expect(triggerSpy).not.toHaveBeenCalledWith(types_1.HostEvent.Navigate, 'home');
            expect(navigateToLiveboardSpy).toHaveBeenCalled();
        });
        test('should update currentLiveboardState on the embed showing when the container loads', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId,
                vizId,
                activeTabId,
                ...defaultViewConfig,
            });
            // The state is written on the embed that is being shown, which is
            // also the one the pre-render wrapper ends up pointing at. Writing
            // it on the predecessor left "current" naming a liveboard that
            // stopped being current one hand-over ago.
            const mockPreRenderObj = {
                currentLiveboardState: {},
            };
            jest.spyOn(liveboardEmbed, 'getPreRenderObj').mockReturnValue(mockPreRenderObj);
            jest.spyOn(liveboardEmbed, 'navigateToLiveboard').mockImplementation(() => Promise.resolve(undefined));
            // Mock embed container as not loaded initially
            liveboardEmbed.isEmbedContainerLoaded = false;
            // Call beforePrerenderVisible
            liveboardEmbed['beforePrerenderVisible']();
            // Simulate embed container becoming ready
            liveboardEmbed.isEmbedContainerLoaded = true;
            liveboardEmbed['executeEmbedContainerReadyCallbacks']();
            await waitForPreRenderNavigate();
            expect(liveboardEmbed.currentLiveboardState).toEqual({
                liveboardId,
                vizId,
                activeTabId,
                personalizedViewId: undefined,
            });
            // and NOT on the instance it took the pre-render over from
            expect(mockPreRenderObj.currentLiveboardState).toEqual({});
        });
        test('should handle beforePrerenderVisible when embed container is already loaded', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId,
                vizId,
                activeTabId,
                ...defaultViewConfig,
            });
            const navigateToLiveboardSpy = jest.spyOn(liveboardEmbed, 'navigateToLiveboard').mockImplementation(() => Promise.resolve(undefined));
            // Mock embed container as already loaded
            liveboardEmbed.isEmbedContainerLoaded = true;
            // Call beforePrerenderVisible
            liveboardEmbed['beforePrerenderVisible']();
            await waitForPreRenderNavigate();
            // navigateToLiveboard should be called once the params have settled
            expect(navigateToLiveboardSpy).toHaveBeenCalledWith(liveboardId, vizId, activeTabId, undefined, undefined);
        });
        test('should handle beforePrerenderVisible without prerender object', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId,
                vizId,
                activeTabId,
                ...defaultViewConfig,
            });
            jest.spyOn(liveboardEmbed, 'getPreRenderObj').mockReturnValue(null);
            const navigateToLiveboardSpy = jest.spyOn(liveboardEmbed, 'navigateToLiveboard').mockImplementation(() => Promise.resolve(undefined));
            // Mock embed container as not loaded initially
            liveboardEmbed.isEmbedContainerLoaded = false;
            // Call beforePrerenderVisible
            liveboardEmbed['beforePrerenderVisible']();
            // Simulate embed container becoming ready
            liveboardEmbed.isEmbedContainerLoaded = true;
            liveboardEmbed['executeEmbedContainerReadyCallbacks']();
            await waitForPreRenderNavigate();
            // navigateToLiveboard should still be called
            expect(navigateToLiveboardSpy).toHaveBeenCalledWith(liveboardId, vizId, activeTabId, undefined, undefined);
        });
        test('should work with all liveboard parameters', async () => {
            const customLiveboardId = 'custom-liveboard-id';
            const customVizId = 'custom-viz-id';
            const customActiveTabId = 'custom-active-tab-id';
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId: customLiveboardId,
                vizId: customVizId,
                activeTabId: customActiveTabId,
                ...defaultViewConfig,
            });
            const navigateToLiveboardSpy = jest.spyOn(liveboardEmbed, 'navigateToLiveboard').mockImplementation(() => Promise.resolve(undefined));
            // Mock embed container as already loaded
            liveboardEmbed.isEmbedContainerLoaded = true;
            // Call beforePrerenderVisible
            liveboardEmbed['beforePrerenderVisible']();
            await waitForPreRenderNavigate();
            // Check that all parameters are passed correctly
            expect(navigateToLiveboardSpy).toHaveBeenCalledWith(customLiveboardId, customVizId, customActiveTabId, undefined, undefined);
        });
        test('should work with minimal liveboard parameters', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId,
                ...defaultViewConfig,
            });
            const navigateToLiveboardSpy = jest.spyOn(liveboardEmbed, 'navigateToLiveboard').mockImplementation(() => Promise.resolve(undefined));
            // Mock embed container as already loaded
            liveboardEmbed.isEmbedContainerLoaded = true;
            // Call beforePrerenderVisible
            liveboardEmbed['beforePrerenderVisible']();
            await waitForPreRenderNavigate();
            // Check that undefined parameters are passed correctly
            expect(navigateToLiveboardSpy).toHaveBeenCalledWith(liveboardId, undefined, undefined, undefined, undefined);
        });
    });
    describe('Liveboard Embed Default Height and Minimum Height Handling', () => {
        test('should set default height to 800 when minimum height is provided', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId,
                ...defaultViewConfig,
                fullHeight: true,
                defaultHeight: 700,
                minimumHeight: 800,
            });
            await liveboardEmbed.render();
            expect(liveboardEmbed['fullHeightController'].minimumHeight).toBe(800);
        });
        test('should set default height to 700 when default height is provided', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId,
                ...defaultViewConfig,
                fullHeight: true,
                defaultHeight: 700,
            });
            await liveboardEmbed.render();
            expect(liveboardEmbed['fullHeightController'].minimumHeight).toBe(700);
        });
        test('should set default height to 800 when minimum height is provided but default height is not', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId,
                ...defaultViewConfig,
                fullHeight: true,
                minimumHeight: 800,
            });
            await liveboardEmbed.render();
            expect(liveboardEmbed['fullHeightController'].minimumHeight).toBe(800);
        });
        test('should set default height to 500 when neither default height nor minimum height is provided', async () => {
            const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId,
                ...defaultViewConfig,
                fullHeight: true,
            });
            await liveboardEmbed.render();
            expect(liveboardEmbed['fullHeightController'].minimumHeight).toBe(500);
        });
    });
});
describe('LiveboardEmbed updatedSpotterExperience tests', () => {
    beforeEach(() => {
        document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
    });
    test('should render the liveboard embed with updatedSpotterExperience', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            updatedSpotterExperience: true,
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}${prefixParams}&updatedSpotterExperience=true#/embed/viz/${liveboardId}`);
        });
    });
    test('should render the liveboard embed with updatedSpotterExperience disabled', async () => {
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            updatedSpotterExperience: false,
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${test_utils_1.defaultParams}${prefixParams}&updatedSpotterExperience=false#/embed/viz/${liveboardId}`);
        });
    });
    describe('trigger typing contracts (compile-time)', () => {
        it('infers typed response for no-payload calls through the LiveboardEmbed override', () => {
            const embed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId: 'test-liveboard-id',
            });
            const getTabs = () => embed.trigger(types_1.HostEvent.GetTabs);
            const tabsIsTyped = false;
            const tabsHasContractFields = true;
            const probeUnknownField = (r) => 
            // @ts-expect-error — field not on the GetTabs contract (was
            // silent when `any`)
            r.tabCount;
            void probeUnknownField;
            const reload = () => embed.trigger(types_1.HostEvent.Reload);
            const reloadStaysAny = true;
            expect([tabsIsTyped, tabsHasContractFields, reloadStaysAny])
                .toEqual([false, true, true]);
        });
    });
});
describe('LiveboardEmbed spotterExperienceVersion tests', () => {
    beforeEach(() => {
        document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
    });
    const renderWithConfig = async (config) => {
        document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
        const liveboardEmbed = new liveboard_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId,
            ...config,
        });
        await liveboardEmbed.render();
        let src = '';
        await (0, test_utils_1.executeAfterWait)(() => {
            src = (0, test_utils_1.getIFrameSrc)();
        });
        return src;
    };
    test('should add the spotterExperienceVersion param when spotterExperienceVersion is set', async () => {
        const src = await renderWithConfig({
            spotterExperienceVersion: spotter_utils_1.SpotterExperienceVersion.SPOTTER_2026_11,
        });
        expect(src).toContain(`spotterExperienceVersion=${spotter_utils_1.SpotterExperienceVersion.SPOTTER_2026_11}`);
    });
    test('should not add the spotterExperienceVersion param when spotterExperienceVersion is not set', async () => {
        const src = await renderWithConfig({});
        expect(src).not.toContain('spotterExperienceVersion=');
    });
});
//# sourceMappingURL=liveboard.spec.js.map