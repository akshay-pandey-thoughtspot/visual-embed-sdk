"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const app_1 = require("./app");
const conversation_1 = require("./conversation");
const spotter_utils_1 = require("./spotter-utils");
const index_1 = require("../index");
const types_1 = require("../types");
const test_utils_1 = require("../test/test-utils");
const config = tslib_1.__importStar(require("../config"));
const ts_embed_1 = require("./ts-embed");
const logger_1 = require("../utils/logger");
const auth = tslib_1.__importStar(require("../auth"));
const defaultViewConfig = {
    frameParams: {
        width: 1280,
        height: 720,
    },
};
const thoughtSpotHost = 'tshost';
const defaultParamsPost = '';
// Helper function to create and render AppEmbed with config
const createAndRenderAppEmbed = async (viewConfig) => {
    const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), viewConfig);
    appEmbed.render();
    return appEmbed;
};
// Helper function to test URL parameters
const testUrlParams = async (viewConfig, expectedUrl) => {
    await createAndRenderAppEmbed(viewConfig);
    await (0, test_utils_1.executeAfterWait)(() => {
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), expectedUrl);
    });
};
// Helper function to test the full-height route-change behavior
const testSetIframeHeightBehavior = (currentPath, shouldBeCalled) => {
    const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
        ...defaultViewConfig,
        fullHeight: true,
    });
    const spySetIFrameHeight = shouldBeCalled
        ? jest.spyOn(appEmbed, 'setIFrameHeight').mockImplementation(jest.fn())
        : jest.spyOn(appEmbed, 'setIFrameHeight');
    appEmbed.render();
    appEmbed.fullHeightController.handleRouteChange({
        data: { currentPath },
        type: 'Route',
    });
    if (shouldBeCalled) {
        expect(spySetIFrameHeight).toHaveBeenCalled();
    }
    else {
        expect(spySetIFrameHeight).not.toHaveBeenCalled();
    }
};
// Helper function to create mock iframe with default getBoundingClientRect
const createMockIFrame = (rect = {
    top: 100,
    left: 150,
    bottom: 600,
    right: 800,
    width: 650,
    height: 500,
}) => {
    const mockIFrame = document.createElement('iframe');
    mockIFrame.getBoundingClientRect = jest.fn().mockReturnValue(rect);
    return mockIFrame;
};
// Helper function to setup iframe creation spy
const setupIFrameCreationSpy = (mockIFrame) => {
    jest.spyOn(document, 'createElement').mockImplementation((tagName) => {
        if (tagName === 'iframe') {
            return mockIFrame;
        }
        return document.createElement(tagName);
    });
};
const originalResizeObserver = window.ResizeObserver;
beforeAll(() => {
    (0, index_1.init)({
        thoughtSpotHost,
        authType: types_1.AuthType.None,
    });
    jest.spyOn(auth, 'postLoginService').mockImplementation(() => Promise.resolve(undefined));
    window.ResizeObserver =
        window.ResizeObserver ||
            jest.fn().mockImplementation(() => ({
                disconnect: jest.fn(),
                observe: jest.fn(),
                unobserve: jest.fn(),
            }));
});
const cleanUp = () => {
    document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
    window.ResizeObserver = originalResizeObserver;
};
describe('App embed tests', () => {
    beforeEach(() => {
        cleanUp();
    });
    test('should render home page by default', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('should hide the primary nav bar', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showPrimaryNavbar: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('should hide the help and profile buttons from nav bar', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            disableProfileAndHelp: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=true&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('should hide the application switcher button from nav bar', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideApplicationSwitcher: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&applicationSwitcherHidden=true&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('should hide the org switcher button from nav bar', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideOrgSwitcher: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&orgSwitcherHidden=true&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    describe('should render the correct routes for pages', () => {
        const pageRouteMap = {
            [app_1.Page.Search]: 'answer',
            [app_1.Page.Answers]: 'answers',
            [app_1.Page.Pinboards]: 'pinboards',
            [app_1.Page.Liveboards]: 'pinboards',
            [app_1.Page.Data]: 'data/tables',
            [app_1.Page.Home]: 'home',
            [app_1.Page.SpotIQ]: 'insights/results',
            [app_1.Page.Monitor]: 'insights/monitor-alerts',
            [app_1.Page.Collections]: 'collections',
            [app_1.Page.LiveboardSchedules]: 'home/liveboard-schedules',
        };
        const pageIds = Object.keys(pageRouteMap);
        for (let i = 0; i < pageIds.length; i++) {
            const pageId = pageIds[i];
            test(`${pageId}`, async () => {
                const route = pageRouteMap[pageId];
                const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                    ...defaultViewConfig,
                    pageId: pageId,
                });
                appEmbed.render();
                await (0, test_utils_1.executeAfterWait)(() => {
                    (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/${route}`);
                    cleanUp();
                });
            });
        }
        const pageRouteMapForModularHome = {
            [app_1.Page.Search]: 'answer',
            [app_1.Page.Answers]: 'home/answers',
            [app_1.Page.Pinboards]: 'home/liveboards',
            [app_1.Page.Liveboards]: 'home/liveboards',
            [app_1.Page.Data]: 'data/tables',
            [app_1.Page.Home]: 'home',
            [app_1.Page.SpotIQ]: 'home/spotiq-analysis',
            [app_1.Page.Monitor]: 'home/monitor-alerts',
            [app_1.Page.Collections]: 'collections',
            [app_1.Page.LiveboardSchedules]: 'home/liveboard-schedules',
        };
        const pageIdsForModularHomes = Object.keys(pageRouteMapForModularHome);
        for (let i = 0; i < pageIdsForModularHomes.length; i++) {
            const pageIdsForModularHome = pageIdsForModularHomes[i];
            test(`${pageIdsForModularHome}`, async () => {
                const route = pageRouteMapForModularHome[pageIdsForModularHome];
                const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                    ...defaultViewConfig,
                    modularHomeExperience: true,
                    pageId: pageIdsForModularHome,
                });
                appEmbed.render();
                await (0, test_utils_1.executeAfterWait)(() => {
                    (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/${route}`);
                    cleanUp();
                });
            });
        }
    });
    test('should navigate to a path', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            path: 'foo/bar',
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/foo/bar`);
        });
    });
    test('should apply runtime filters', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showPrimaryNavbar: true,
            runtimeFilters: [
                {
                    columnName: 'sales',
                    operator: types_1.RuntimeFilterOp.EQ,
                    values: [1000],
                },
            ],
            excludeRuntimeFiltersfromURL: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=false&profileAndHelpInNavBarHidden=false&col1=sales&op1=EQ&val1=1000&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('should not append runtime filters in URL if excludeRuntimeFiltersfromURL is true', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showPrimaryNavbar: true,
            runtimeFilters: [
                {
                    columnName: 'sales',
                    operator: types_1.RuntimeFilterOp.EQ,
                    values: [1000],
                },
            ],
            excludeRuntimeFiltersfromURL: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=false&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('should append runtime filters in URL if excludeRuntimeFiltersfromURL is undefined', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showPrimaryNavbar: true,
            runtimeFilters: [
                {
                    columnName: 'sales',
                    operator: types_1.RuntimeFilterOp.EQ,
                    values: [1000],
                },
            ],
            excludeRuntimeFiltersfromURL: undefined,
        });
        appEmbed.render();
        const runtimeFilter = 'col1=sales&op1=EQ&val1=1000';
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=false&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}&${runtimeFilter}#/home`);
        });
    });
    test('should disable and hide actions', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showPrimaryNavbar: true,
            disabledActions: [types_1.Action.Save, types_1.Action.Update],
            disabledActionReason: 'Access denied',
            hiddenActions: [types_1.Action.Download],
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=false&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3&${test_utils_1.defaultParamsWithoutHiddenActions}&disableAction=[%22save%22,%22update%22]&disableHint=Access%20denied&hideAction=[%22${types_1.Action.ReportError}%22,%22download%22]${defaultParamsPost}#/home`);
        });
    });
    test('should hide the Customize homepage button via hiddenActions', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hiddenActions: [types_1.Action.CustomizeHomepage],
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&hideHomepageLeftNav=false&navigationVersion=v3&homepageVersion=v3&${test_utils_1.defaultParamsWithoutHiddenActions}&hideAction=[%22${types_1.Action.ReportError}%22,%22customizeHomepage%22]${defaultParamsPost}#/home`);
        });
    });
    test('should set enable2ColumnLayout to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            enable2ColumnLayout: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&enable2ColumnLayout=true&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set isLiveboardAlwaysOn12ColLayout to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isLiveboardAlwaysOn12ColLayout: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isLiveboardAlwaysOn12ColLayout=true&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set coverAndFilterOptionInPDF to false in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            coverAndFilterOptionInPDF: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&arePdfCoverFilterPageCheckboxesEnabled=false&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set isLiveboardStylingAndGroupingEnabled to true in url (deprecated, use isLiveboardMasterpiecesEnabled)', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isLiveboardStylingAndGroupingEnabled: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isLiveboardStylingAndGroupingEnabled=true&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set liveboardGutter in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardGutter: 8,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&liveboardGutter=8&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set isThisPeriodInDateFiltersEnabled to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isThisPeriodInDateFiltersEnabled: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isThisPeriodInDateFiltersEnabled=true&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set enableHomepageAnnouncement to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            enableHomepageAnnouncement: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&enableHomepageAnnouncement=true&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set enableHomepageAnnouncement to false in url when not provided in AppViewConfig', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&enableHomepageAnnouncement=false&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set isPNGInScheduledEmailsEnabled to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isPNGInScheduledEmailsEnabled: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isPNGInScheduledEmailsEnabled=true&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set isWYSIWYGLiveboardPDFEnabled to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isContinuousLiveboardPDFEnabled: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isWYSIWYGLiveboardPDFEnabled=true&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should not set isWYSIWYGLiveboardPDFEnabled in url by default', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set isLinkParametersEnabled to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isLinkParametersEnabled: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isLinkParametersEnabled=true&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set isLinkParametersEnabled to false in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isLinkParametersEnabled: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isLinkParametersEnabled=false&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('Should add homepageVersion=v4 and updatedSpotterChatPrompt=true when homePage is Focused to the iframe src', async () => {
        await testUrlParams({
            ...defaultViewConfig,
            discoveryExperience: {
                homePage: app_1.HomePage.Focused,
            },
        }, `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v4&updatedSpotterChatPrompt=true${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
    });
    test('Should respect explicit updatedSpotterChatPrompt=false even when homePage is Focused', async () => {
        await testUrlParams({
            ...defaultViewConfig,
            discoveryExperience: {
                homePage: app_1.HomePage.Focused,
            },
            updatedSpotterChatPrompt: false,
        }, `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v4&updatedSpotterChatPrompt=false${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
    });
    test('should set isLiveboardXLSXCSVDownloadEnabled to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isLiveboardXLSXCSVDownloadEnabled: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isLiveboardXLSXCSVDownloadEnabled=true&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set updatedSpotterChatPrompt to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            updatedSpotterChatPrompt: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&updatedSpotterChatPrompt=true&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set updatedSpotterChatPrompt to false in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            updatedSpotterChatPrompt: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&updatedSpotterChatPrompt=false&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set enableDataApps in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            enableDataApps: true,
            path: 'insights/home/apps',
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                enableDataApps: 'true',
            });
        });
    });
    // The app's route guards read it at boot, before APP_INIT arrives.
    test('should keep enableDataApps in url when the config is excluded from it', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            enableDataApps: true,
            path: 'insights/home/apps',
            additionalFlags: { excludeConfigFromURL: true },
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                enableDataApps: 'true',
            });
        });
    });
    test('should set showSpotterLimitations to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showSpotterLimitations: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&showSpotterLimitations=true&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set showSpotterLimitations to false in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showSpotterLimitations: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&showSpotterLimitations=false&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set showSpotterRadiance to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showSpotterRadiance: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&showSpotterRadiance=true${defaultParamsPost}#/home`);
        });
    });
    test('should set showSpotterRadiance to false in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showSpotterRadiance: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&showSpotterRadiance=false${defaultParamsPost}#/home`);
        });
    });
    test('should set defaultQueryMode to research in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            defaultQueryMode: conversation_1.SpotterQueryMode.RESEARCH,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&defaultQueryMode=research${defaultParamsPost}#/home`);
        });
    });
    test('should not set defaultQueryMode in url when unset', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false${defaultParamsPost}#/home`);
        });
    });
    test('should set hideToolResponseCardBranding to true in url via spotterChatConfig', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterChatConfig: {
                hideToolResponseCardBranding: true,
            },
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&hideToolResponseCardBranding=true&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set spotterDataSources to a list of Model GUIDs in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterDataSources: ['model-guid-123', 'model-guid-456'],
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&spotterDataSources=${encodeURIComponent(JSON.stringify(['model-guid-123', 'model-guid-456']))}${defaultParamsPost}#/home`);
        });
    });
    test('should not add spotterDataSources to url when not provided', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('spotterDataSources');
        });
    });
    test('should not add spotterDataSources to url when empty array', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterDataSources: [],
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('spotterDataSources');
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
                {
                    id: '001',
                    displayText: 'Show revenue by region',
                    fullPrompt: 'Show revenue by region',
                },
                { id: '002', displayText: 'Top customers', fullPrompt: 'Top customers by sales' },
            ],
        };
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterViz,
        });
        (0, test_utils_1.mockMessageChannel)();
        appEmbed.render();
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
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterChatConfig: { starterPrompts },
        });
        (0, test_utils_1.mockMessageChannel)();
        appEmbed.render();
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
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterChatConfig: { openPageViaSpotter: true },
        });
        (0, test_utils_1.mockMessageChannel)();
        appEmbed.render();
        const mockPort = { postMessage: jest.fn() };
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.postMessageToParent)((0, test_utils_1.getIFrameEl)().contentWindow, { type: types_1.EmbedEvent.APP_INIT, data: {} }, mockPort);
        });
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockPort.postMessage.mock.calls[0][0].data.embedParams.openPageViaSpotter)
                .toBe(true);
        });
    });
    test('should include spotterUsageLimitConfig in APP_INIT embedParams', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterUsageLimitConfig: { isEnabled: true },
        });
        (0, test_utils_1.mockMessageChannel)();
        appEmbed.render();
        const mockPort = { postMessage: jest.fn() };
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.postMessageToParent)((0, test_utils_1.getIFrameEl)().contentWindow, { type: types_1.EmbedEvent.APP_INIT, data: {} }, mockPort);
        });
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockPort.postMessage.mock.calls[0][0].data.embedParams.spotterUsageLimitConfig)
                .toEqual({ isEnabled: true });
        });
    });
    describe('liveboardOverrides in APP_INIT embedParams', () => {
        const overrideFor = (dataSourceIdentifier) => ({
            dataSourceOverride: [{
                    dataSourceIdentifier,
                    filterQuery: [{ filterQueryToken: 'color = red' }],
                }],
        });
        const getAppInitResponse = async (viewConfig) => {
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                ...viewConfig,
            });
            (0, test_utils_1.mockMessageChannel)();
            appEmbed.render();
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
        test('should include liveboardOverrides when provided', async () => {
            const liveboardOverrides = { 'lb-1': overrideFor('DS1'), 'lb-2': overrideFor('DS2') };
            const data = await getAppInitResponse({ liveboardOverrides });
            expect(data.embedParams.liveboardOverrides).toEqual(liveboardOverrides);
        });
        test('should not include liveboardOverrides when not provided', async () => {
            var _a;
            const data = await getAppInitResponse({});
            expect((_a = data.embedParams) === null || _a === void 0 ? void 0 : _a.liveboardOverrides).toBeUndefined();
        });
        test('should drop Liveboards with no data source overrides', async () => {
            const data = await getAppInitResponse({
                liveboardOverrides: {
                    'lb-1': overrideFor('DS1'),
                    'lb-2': { dataSourceOverride: [] },
                },
            });
            expect(data.embedParams.liveboardOverrides).toEqual({ 'lb-1': overrideFor('DS1') });
        });
        test('should send liveboardOverrides alongside spotterVizConfig', async () => {
            const spotterViz = { brandName: 'MyBrand' };
            const liveboardOverrides = { 'lb-1': overrideFor('DS1') };
            const data = await getAppInitResponse({ liveboardOverrides, spotterViz });
            expect(data.embedParams.liveboardOverrides).toEqual(liveboardOverrides);
            expect(data.embedParams.spotterVizConfig).toEqual(spotterViz);
        });
    });
    test('should pass brandHeadline through spotterVizConfig in APP_INIT', async () => {
        const spotterViz = { brandName: 'MyBrand', brandHeadline: "Hi, there! I'm" };
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterViz,
        });
        (0, test_utils_1.mockMessageChannel)();
        appEmbed.render();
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
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        (0, test_utils_1.mockMessageChannel)();
        appEmbed.render();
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
    test('should include spotterVizConfig alongside spotterSidebarConfig in APP_INIT', async () => {
        const spotterViz = { brandName: 'MyBrand' };
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterViz,
            spotterSidebarConfig: { enablePastConversationsSidebar: true },
        });
        (0, test_utils_1.mockMessageChannel)();
        appEmbed.render();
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
                        spotterSidebarConfig: expect.objectContaining({
                            enablePastConversationsSidebar: true,
                        }),
                    }),
                }),
            });
        });
    });
    test('should forward spotterChatPinConfig nested in spotterSidebarConfig in APP_INIT', async () => {
        const spotterChatPinConfig = {
            enabled: true,
            pinLabel: 'Pin to top',
            unpinLabel: 'Unpin',
        };
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterSidebarConfig: {
                enablePastConversationsSidebar: true,
                spotterChatPinConfig,
            },
        });
        (0, test_utils_1.mockMessageChannel)();
        appEmbed.render();
        const mockPort = { postMessage: jest.fn() };
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.postMessageToParent)((0, test_utils_1.getIFrameEl)().contentWindow, { type: types_1.EmbedEvent.APP_INIT, data: {} }, mockPort);
        });
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockPort.postMessage).toHaveBeenCalledWith({
                type: types_1.EmbedEvent.APP_INIT,
                data: expect.objectContaining({
                    embedParams: expect.objectContaining({
                        spotterSidebarConfig: expect.objectContaining({
                            spotterChatPinConfig,
                        }),
                    }),
                }),
            });
        });
    });
    test('should include spotterShareConversationConfig in APP_INIT embedParams when provided', async () => {
        const spotterShareConversationConfig = {
            enableShareConversation: true,
            spotterShareLabel: 'Share',
            spotterShareModalTitle: 'Share conversation',
        };
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterShareConversationConfig,
        });
        (0, test_utils_1.mockMessageChannel)();
        appEmbed.render();
        const mockPort = { postMessage: jest.fn() };
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.postMessageToParent)((0, test_utils_1.getIFrameEl)().contentWindow, { type: types_1.EmbedEvent.APP_INIT, data: {} }, mockPort);
        });
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockPort.postMessage).toHaveBeenCalledWith({
                type: types_1.EmbedEvent.APP_INIT,
                data: expect.objectContaining({
                    embedParams: expect.objectContaining({
                        spotterShareConversationConfig,
                    }),
                }),
            });
        });
    });
    test('should not include spotterShareConversationConfig in APP_INIT when not provided', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        (0, test_utils_1.mockMessageChannel)();
        appEmbed.render();
        const mockPort = { postMessage: jest.fn() };
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.postMessageToParent)((0, test_utils_1.getIFrameEl)().contentWindow, { type: types_1.EmbedEvent.APP_INIT, data: {} }, mockPort);
        });
        await (0, test_utils_1.executeAfterWait)(() => {
            const callArgs = mockPort.postMessage.mock.calls[0][0];
            expect(callArgs.type).toBe(types_1.EmbedEvent.APP_INIT);
            if (callArgs.data.embedParams) {
                expect(callArgs.data.embedParams.spotterShareConversationConfig).toBeUndefined();
            }
        });
    });
    test('should set toolResponseCardBrandingLabel in url via spotterChatConfig', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterChatConfig: {
                toolResponseCardBrandingLabel: 'MyBrand',
            },
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&toolResponseCardBrandingLabel=MyBrand&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set spotterFileUploadEnabled to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterChatConfig: { spotterFileUploadEnabled: true },
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&spotterFileUploadEnabled=true&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set enableStarterPrompts to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterChatConfig: { enableStarterPrompts: true },
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&enableStarterPrompts=true&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set openSpotterOnLiveboardByDefault to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterChatConfig: { openSpotterOnLiveboardByDefault: true },
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                openSpotterOnLiveboardByDefault: 'true',
            });
        });
    });
    test('should set openSpotterOnLiveboardByDefault to false when explicitly disabled', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterChatConfig: { openSpotterOnLiveboardByDefault: false },
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                openSpotterOnLiveboardByDefault: 'false',
            });
        });
    });
    test('should not set openSpotterOnLiveboardByDefault when it is not configured', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterChatConfig: { enableStarterPrompts: true },
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('openSpotterOnLiveboardByDefault');
        });
    });
    test('should set hideChatHeaderAvatar to true in url via spotterChatConfig', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterChatConfig: { hideChatHeaderAvatar: true },
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                hideChatHeaderAvatar: 'true',
            });
        });
    });
    test('should set hideChatHeaderAvatar to false when explicitly disabled', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterChatConfig: { hideChatHeaderAvatar: false },
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                hideChatHeaderAvatar: 'false',
            });
        });
    });
    test('should not set hideChatHeaderAvatar when it is not configured', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterChatConfig: { enableStarterPrompts: true },
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('hideChatHeaderAvatar');
        });
    });
    test('should set spotterFileUploadFileTypes in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterChatConfig: { spotterFileUploadFileTypes: { types: ['image/png', 'application/pdf'] } },
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                spotterFileUploadFileTypes: JSON.stringify({ types: ['image/png', 'application/pdf'] }),
            });
        });
    });
    test('should set isLiveboardXLSXCSVDownloadEnabled to false in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isLiveboardXLSXCSVDownloadEnabled: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isLiveboardXLSXCSVDownloadEnabled=false&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set isLiveboardAuthorMenuEnabled to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isLiveboardAuthorMenuEnabled: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isLiveboardAuthorMenuEnabled=true&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set isLiveboardAuthorMenuEnabled to false in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isLiveboardAuthorMenuEnabled: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isLiveboardAuthorMenuEnabled=false&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should not set isLiveboardAuthorMenuEnabled in url when unset', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('isLiveboardAuthorMenuEnabled');
        });
    });
    test('should set isGranularXLSXCSVSchedulesEnabled to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isGranularXLSXCSVSchedulesEnabled: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isGranularXLSXCSVSchedulesEnabled=true&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set isGranularXLSXCSVSchedulesEnabled to false in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isGranularXLSXCSVSchedulesEnabled: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isGranularXLSXCSVSchedulesEnabled=false&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set isCentralizedLiveboardFilterUXEnabled to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isCentralizedLiveboardFilterUXEnabled: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isCentralizedLiveboardFilterUXEnabled=true&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set isCentralizedLiveboardFilterUXEnabled to false in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isCentralizedLiveboardFilterUXEnabled: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isCentralizedLiveboardFilterUXEnabled=false&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should not set isCentralizedLiveboardFilterUXEnabled in url when undefined', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('isCentralizedLiveboardFilterUXEnabled');
        });
    });
    test('should set isScopedLiveboardFilteringEnabled to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isScopedLiveboardFilteringEnabled: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isScopedLiveboardFilteringEnabled=true${defaultParamsPost}#/home`);
        });
    });
    test('should set isScopedLiveboardFilteringEnabled to false in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isScopedLiveboardFilteringEnabled: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isScopedLiveboardFilteringEnabled=false${defaultParamsPost}#/home`);
        });
    });
    test('should not set isScopedLiveboardFilteringEnabled in url when undefined', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('isScopedLiveboardFilteringEnabled');
        });
    });
    test.each([true, false])('should set isPersonalizedViewsSharingEnabled to %s in url', async (isEnabled) => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isPersonalizedViewsSharingEnabled: isEnabled,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isPersonalizedViewsSharingEnabled=${isEnabled}${defaultParamsPost}#/home`);
        });
    });
    test('should not set isPersonalizedViewsSharingEnabled in url when undefined', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('isPersonalizedViewsSharingEnabled');
        });
    });
    test.each([true, false])('should set isLiveboardAdHocSharingEnabled to %s in url', async (isEnabled) => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isLiveboardAdHocSharingEnabled: isEnabled,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isLiveboardAdHocSharingEnabled=${isEnabled}${defaultParamsPost}#/home`);
        });
    });
    test('should not set isLiveboardAdHocSharingEnabled in url when undefined', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('isLiveboardAdHocSharingEnabled');
        });
    });
    test.each([true, false])('should set isProgrammaticFilterParameterUpdateEnabled to %s in url', async (isEnabled) => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isProgrammaticFilterParameterUpdateEnabled: isEnabled,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&isProgrammaticFilterParameterUpdateEnabled=${isEnabled}${defaultParamsPost}#/home`);
        });
    });
    test('should not set isProgrammaticFilterParameterUpdateEnabled in url when undefined', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('isProgrammaticFilterParameterUpdateEnabled');
        });
    });
    test('Should add the tag to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showPrimaryNavbar: false,
            tag: 'Finance',
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}&tag=Finance${defaultParamsPost}#/home`);
        });
    });
    test('Should add the hideTagFilterChips true to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showPrimaryNavbar: false,
            hideTagFilterChips: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}&hideTagFilterChips=true${defaultParamsPost}#/home`);
        });
    });
    test('Should add the hideTagFilterChips false to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showPrimaryNavbar: false,
            hideTagFilterChips: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}&hideTagFilterChips=false${defaultParamsPost}#/home`);
        });
    });
    test('Should not add hideTagFilterChips if it is undefined', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showPrimaryNavbar: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add showMaskedFilterChip true to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showPrimaryNavbar: false,
            showMaskedFilterChip: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&showMaskedFilterChip=true&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add showMaskedFilterChip false to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showPrimaryNavbar: false,
            showMaskedFilterChip: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&showMaskedFilterChip=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add default showMaskedFilterChip false when not specified', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showPrimaryNavbar: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&showMaskedFilterChip=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add isLiveboardMasterpiecesEnabled true to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showPrimaryNavbar: false,
            isLiveboardMasterpiecesEnabled: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&isLiveboardMasterpiecesEnabled=true&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add isLiveboardMasterpiecesEnabled false to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showPrimaryNavbar: false,
            isLiveboardMasterpiecesEnabled: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&isLiveboardMasterpiecesEnabled=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add newChartsLibrary true to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showPrimaryNavbar: false,
            newChartsLibrary: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&muzeChartPhase1EnabledGA=true&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add newChartsLibrary false to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showPrimaryNavbar: false,
            newChartsLibrary: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&muzeChartPhase1EnabledGA=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should not add newChartsLibrary to the iframe src when not specified', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showPrimaryNavbar: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add enableSearchAssist flagto the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            enableSearchAssist: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&enableSearchAssist=true&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add enableDataPanelV2 flag to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            dataPanelV2: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&enableDataPanelV2=true&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add isLiveboardHeaderSticky flag to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isLiveboardHeaderSticky: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&isLiveboardHeaderSticky=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add isLiveboardCompactHeaderEnabled flag to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isLiveboardCompactHeaderEnabled: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&isLiveboardHeaderV2Enabled=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add showLiveboardReverifyBanner flag to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showLiveboardReverifyBanner: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&showLiveboardReverifyBanner=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add isUnifiedSearchExperienceEnabled flag to the iframe src', async () => {
        // Case 1: explicitly true
        const appEmbedTrue = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isUnifiedSearchExperienceEnabled: true,
        });
        appEmbedTrue.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&isUnifiedSearchExperienceEnabled=true&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
        appEmbedTrue.destroy();
        // Case 2: explicitly false
        const appEmbedFalse = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isUnifiedSearchExperienceEnabled: false,
        });
        appEmbedFalse.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&isUnifiedSearchExperienceEnabled=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
        appEmbedFalse.destroy();
        // Case 3: not provided — defaults to false
        const appEmbedDefault = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        appEmbedDefault.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&isUnifiedSearchExperienceEnabled=true&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('should set newConnectionsExperience to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            newConnectionsExperience: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&newConnectionsExperience=true${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('should set newConnectionsExperience to false in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            newConnectionsExperience: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&newConnectionsExperience=false${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('should disable connection new experience by default in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add hideIrrelevantFiltersAtTabLevel flag to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideIrrelevantChipsInLiveboardTabs: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&hideIrrelevantFiltersAtTabLevel=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add showLiveboardVerifiedBadge flag to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            showLiveboardVerifiedBadge: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&showLiveboardVerifiedBadge=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add isLiveboardPermissionV2Enabled flag to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isEnhancedFilterInteractivityEnabled: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&isLiveboardPermissionV2Enabled=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add default values of flags to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&isLiveboardHeaderSticky=true&hideLiveboardHeader=false&showLiveboardDescription=true&showLiveboardTitle=true&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add modularHomeExperience flag to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            modularHomeExperience: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&modularHomeExperience=true&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add hideHomepageLeftNav flag to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideHomepageLeftNav: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&hideHomepageLeftNav=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add hideHamburger, hideObjectSearch, hideNotification flags to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideHamburger: true,
            hideObjectSearch: true,
            hideNotification: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&hideHamburger=true&hideObjectSearch=true&hideNotification=true&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should not add when hideHamburger, hideObjectSearch, hideNotification values are not true to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideHamburger: false,
            hideObjectSearch: undefined,
            hideNotification: null,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add enableAskSage flag to the iframe src', async () => {
        await testUrlParams({
            ...defaultViewConfig,
            enableAskSage: true,
        }, `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&enableAskSage=true&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
    });
    test('Should add listpageVersion=v3 when listPageVersion is ListWithUXChanges to the iframe src', async () => {
        await testUrlParams({
            ...defaultViewConfig,
            discoveryExperience: {
                listPageVersion: app_1.ListPage.ListWithUXChanges,
            },
        }, `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&listpageVersion=v3&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
    });
    test('Should send navigationVersion=v3 & homepageVersion=v3 by default when no discoveryExperience is provided', async () => {
        await testUrlParams({
            ...defaultViewConfig,
        }, `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
    });
    test('Should not send modularHomeExperience param by default when not specified', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            const url = new URL((0, test_utils_1.getIFrameSrc)());
            expect(url.searchParams.has('modularHomeExperience')).toBe(false);
        });
    });
    test('Should add listpageVersion=v3 combined with other discoveryExperience options to the iframe src', async () => {
        await testUrlParams({
            ...defaultViewConfig,
            discoveryExperience: {
                listPageVersion: app_1.ListPage.ListWithUXChanges,
            },
        }, `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3&listpageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
    });
    test('Should add enablePendoHelp flag to the iframe src conditional on navbar', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?enablePendoHelp=true&embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
        const noNavEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            enablePendoHelp: false,
        });
        noNavEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?enablePendoHelp=false&embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('should set enableLiveboardDataCache to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            enableLiveboardDataCache: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&enableLiveboardDataCache=true&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set enableLiveboardDataCache to false in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            enableLiveboardDataCache: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&enableLiveboardDataCache=false&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should not set enableLiveboardDataCache in url when not provided', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain('enableLiveboardDataCache');
        });
    });
    test('Should add HomePageSearchBarMode flag with object search to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            homePageSearchBarMode: app_1.HomePageSearchBarMode.OBJECT_SEARCH,
        });
        await appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&homePageSearchBarMode=objectSearch&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add HomePageSearchBarMode flag with ai answer to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            homePageSearchBarMode: app_1.HomePageSearchBarMode.AI_ANSWER,
        });
        await appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&homePageSearchBarMode=aiAnswer&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add HomePageSearchBarMode flag with none to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            homePageSearchBarMode: app_1.HomePageSearchBarMode.NONE,
        });
        await appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&homePageSearchBarMode=none&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('Should add dataPanelCustomGroupsAccordionInitialState flag to the iframe src', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            dataPanelCustomGroupsAccordionInitialState: app_1.DataPanelCustomColumnGroupsAccordionState.EXPAND_FIRST,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&dataPanelCustomGroupsAccordionInitialState=EXPAND_FIRST&navigationVersion=v3&homepageVersion=v3${test_utils_1.defaultParams}${defaultParamsPost}#/home`);
        });
    });
    test('should register event handlers to adjust iframe height', async () => {
        let embedHeightCallback = () => { };
        let embedIframeCenterCallback = () => { };
        const onSpy = jest.spyOn(app_1.AppEmbed.prototype, 'on').mockImplementation((event, callback) => {
            if (event === types_1.EmbedEvent.RouteChange) {
                callback({ type: types_1.EmbedEvent.RouteChange, data: { currentPath: '/answers' } }, jest.fn());
            }
            if (event === types_1.EmbedEvent.EmbedHeight) {
                embedHeightCallback = callback;
            }
            if (event === types_1.EmbedEvent.EmbedIframeCenter) {
                embedIframeCenterCallback = callback;
            }
            return null;
        });
        jest.spyOn(ts_embed_1.TsEmbed.prototype, 'setIFrameHeight').mockReturnValue({});
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            fullHeight: true,
            lazyLoadingForFullHeight: true,
            lazyLoadingMargin: '10px',
        });
        // Set the iframe before render
        appEmbed.iFrame = document.createElement('iframe');
        // Wait for render to complete
        await appEmbed.render();
        embedHeightCallback({ data: '100%' });
        // The app only asks for the iframe center once the iframe exists.
        const centerResponder = jest.fn();
        embedIframeCenterCallback({ type: types_1.EmbedEvent.EmbedIframeCenter, data: {} }, centerResponder);
        // Verify event handlers were registered
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(onSpy).toHaveBeenCalledWith(types_1.EmbedEvent.EmbedHeight, expect.anything());
            expect(onSpy).toHaveBeenCalledWith(types_1.EmbedEvent.RouteChange, expect.anything());
            expect(onSpy).toHaveBeenCalledWith(types_1.EmbedEvent.EmbedIframeCenter, expect.anything());
            expect(onSpy).toHaveBeenCalledWith(types_1.EmbedEvent.RequestVisibleEmbedCoordinates, expect.anything());
            expect(centerResponder).toHaveBeenCalledWith(expect.objectContaining({ type: types_1.EmbedEvent.EmbedIframeCenter }));
        }, 100);
        // This test replaces AppEmbed.prototype.on; restore it so the mock does
        // not leak into the tests that follow.
        jest.restoreAllMocks();
    });
    describe('Navigate to Page API', () => {
        const path = 'pinboard/e0836cad-4fdf-42d4-bd97-567a6b2a6058';
        beforeEach(() => {
            jest.spyOn(config, 'getThoughtSpotHost').mockImplementation(() => 'http://tshost');
        });
        test('when app is AppEmbed after navigateToPage function call, new path should be set to iframe', async () => {
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
            });
            await appEmbed.render();
            appEmbed.navigateToPage(path);
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&navigationVersion=v3&homepageVersion=v3&${test_utils_1.defaultParamsForPinboardEmbed}${defaultParamsPost}#/${path}`);
        });
        test('navigateToPage with noReload should trigger the appropriate event', async () => {
            (0, test_utils_1.mockMessageChannel)();
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
            });
            await appEmbed.render();
            const iframe = (0, test_utils_1.getIFrameEl)();
            iframe.contentWindow.postMessage = jest.fn();
            appEmbed.navigateToPage(path, true);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({
                type: types_1.HostEvent.Navigate,
                data: path,
            }), `http://${thoughtSpotHost}`, expect.anything());
            appEmbed.navigateToPage(-1, true);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({
                type: types_1.HostEvent.Navigate,
                data: -1,
            }), `http://${thoughtSpotHost}`, expect.anything());
        });
        test('Do not allow number path without noReload in navigateToPage', async () => {
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
            });
            await appEmbed.render();
            jest.spyOn(logger_1.logger, 'warn').mockImplementation(() => { });
            appEmbed.navigateToPage(-1);
            expect(logger_1.logger.warn).toHaveBeenCalledWith('Path can only by a string when triggered without noReload');
        });
        test('navigateToPage function use before render', async () => {
            jest.spyOn(logger_1.logger, 'log').mockImplementation(() => { });
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
            });
            appEmbed.navigateToPage(path);
            await appEmbed.render();
            expect(logger_1.logger.log).toHaveBeenCalledWith('Please call render before invoking this method');
        });
        describe('overrideHistoryState flag', () => {
            test('navigateToPage with overrideHistoryState=true should trigger HostEvent.Navigate', async () => {
                (0, test_utils_1.mockMessageChannel)();
                const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                    frameParams: {
                        width: '100%',
                        height: '100%',
                    },
                    overrideHistoryState: true,
                });
                await appEmbed.render();
                const iframe = (0, test_utils_1.getIFrameEl)();
                iframe.contentWindow.postMessage = jest.fn();
                appEmbed.navigateToPage(path, false);
                expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({
                    type: types_1.HostEvent.Navigate,
                    data: path,
                }), `http://${thoughtSpotHost}`, expect.anything());
            });
            test('navigateToPage with overrideHistoryState=true and path as number should trigger HostEvent.Navigate', async () => {
                (0, test_utils_1.mockMessageChannel)();
                const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                    frameParams: {
                        width: '100%',
                        height: '100%',
                    },
                    overrideHistoryState: true,
                });
                await appEmbed.render();
                const iframe = (0, test_utils_1.getIFrameEl)();
                iframe.contentWindow.postMessage = jest.fn();
                appEmbed.navigateToPage(-1, false);
                expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({
                    type: types_1.HostEvent.Navigate,
                    data: -1,
                }), `http://${thoughtSpotHost}`, expect.anything());
            });
            test('navigateToPage with overrideHistoryState=false and noReload=false should update iframe src', async () => {
                const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                    frameParams: {
                        width: '100%',
                        height: '100%',
                    },
                    overrideHistoryState: false,
                });
                await appEmbed.render();
                appEmbed.navigateToPage(path, false);
                (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&${test_utils_1.defaultParamsForPinboardEmbed}${defaultParamsPost}#/${path}`);
            });
            test('navigateToPage with overrideHistoryState=undefined and noReload=false should update iframe src', async () => {
                const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                    frameParams: {
                        width: '100%',
                        height: '100%',
                    },
                });
                await appEmbed.render();
                appEmbed.navigateToPage(path, false);
                (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&${test_utils_1.defaultParamsForPinboardEmbed}${defaultParamsPost}#/${path}`);
            });
            test('navigateToPage respects noReload priority over overrideHistoryState', async () => {
                (0, test_utils_1.mockMessageChannel)();
                const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                    frameParams: {
                        width: '100%',
                        height: '100%',
                    },
                    overrideHistoryState: false,
                });
                await appEmbed.render();
                const iframe = (0, test_utils_1.getIFrameEl)();
                iframe.contentWindow.postMessage = jest.fn();
                appEmbed.navigateToPage(path, true);
                expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({
                    type: types_1.HostEvent.Navigate,
                    data: path,
                }), `http://${thoughtSpotHost}`, expect.anything());
            });
        });
    });
    describe('LazyLoadingForFullHeight functionality', () => {
        let mockIFrame;
        beforeEach(() => {
            mockIFrame = createMockIFrame();
            setupIFrameCreationSpy(mockIFrame);
        });
        afterEach(() => {
            jest.restoreAllMocks();
        });
        test('should set lazyLoadingMargin parameter when provided', async () => {
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
                lazyLoadingForFullHeight: true,
                lazyLoadingMargin: '100px 0px',
            });
            await appEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframeSrc = (0, test_utils_1.getIFrameSrc)();
                expect(iframeSrc).toContain('isLazyLoadingForEmbedEnabled=true');
                expect(iframeSrc).toContain('isFullHeightPinboard=true');
                expect(iframeSrc).toContain('rootMarginForLazyLoad=100px%200px');
            }, 100);
        });
        test('should set isLazyLoadingForEmbedEnabled=true when both fullHeight and lazyLoadingForFullHeight are enabled', async () => {
            // Mock the iframe element first
            mockIFrame.getBoundingClientRect = jest.fn().mockReturnValue({
                top: 100,
                left: 150,
                bottom: 600,
                right: 800,
                width: 650,
                height: 500,
            });
            Object.defineProperty(mockIFrame, 'scrollHeight', { value: 500 });
            // Mock the event handlers
            const onSpy = jest.spyOn(app_1.AppEmbed.prototype, 'on').mockImplementation((event, callback) => {
                return null;
            });
            jest.spyOn(ts_embed_1.TsEmbed.prototype, 'setIFrameHeight').mockReturnValue({});
            // Create the AppEmbed instance
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
                lazyLoadingForFullHeight: true,
                lazyLoadingMargin: '10px',
            });
            // Set the iframe before render
            appEmbed.iFrame = mockIFrame;
            // Add the iframe to the DOM
            const rootEl = (0, test_utils_1.getRootEl)();
            rootEl.appendChild(mockIFrame);
            // Wait for render to complete
            await appEmbed.render();
            // Wait for iframe initialization and URL parameters to be set
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframeSrc = appEmbed.getIFrameSrc();
                expect(iframeSrc).toContain('isLazyLoadingForEmbedEnabled=true');
                expect(iframeSrc).toContain('isFullHeightPinboard=true');
            }, 100);
        });
        test('should default lazy loading flags to true when fullHeight is enabled', async () => {
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
            });
            await appEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframeSrc = (0, test_utils_1.getIFrameSrc)();
                expect(iframeSrc).toContain('isLazyLoadingForEmbedEnabled=true');
                expect(iframeSrc).toContain('isFullHeightPinboard=true');
                expect(iframeSrc).toContain('rootMarginForLazyLoad=500px%200px');
            }, 100);
        });
        test('should not default lazy loading flags when fullHeight is not enabled', async () => {
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
            });
            await appEmbed.render();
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
                fullHeight: true,
            };
            new app_1.AppEmbed((0, test_utils_1.getRootEl)(), callerViewConfig);
            expect(callerViewConfig.lazyLoadingForFullHeight).toBeUndefined();
            expect(callerViewConfig.enableScrollableContainerLazyLoading).toBeUndefined();
            expect(callerViewConfig.lazyLoadingMargin).toBeUndefined();
        });
        test('should not default lazy loading flags when fullHeight is explicitly false', async () => {
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: false,
            });
            await appEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframeSrc = (0, test_utils_1.getIFrameSrc)();
                expect(iframeSrc).not.toContain('isFullHeightPinboard');
                expect(iframeSrc).not.toContain('isLazyLoadingForEmbedEnabled');
                expect(iframeSrc).not.toContain('rootMarginForLazyLoad');
            }, 100);
        });
        test('should default lazyLoadingMargin when lazyLoadingForFullHeight is set explicitly', async () => {
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
                lazyLoadingForFullHeight: true,
            });
            await appEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect((0, test_utils_1.getIFrameSrc)()).toContain(`rootMarginForLazyLoad=${encodeURIComponent(config.DEFAULT_LAZY_LOADING_MARGIN)}`);
            }, 100);
        });
        test('should let an explicit lazyLoadingMargin win over the default', async () => {
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
                lazyLoadingMargin: '250px',
            });
            await appEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframeSrc = (0, test_utils_1.getIFrameSrc)();
                expect(iframeSrc).toContain('rootMarginForLazyLoad=250px');
                expect(iframeSrc).not.toContain('rootMarginForLazyLoad=500px%200px');
            }, 100);
        });
        test('should drop an invalid lazyLoadingMargin and log an error', async () => {
            const loggerErrorSpy = jest.spyOn(logger_1.logger, 'error').mockImplementation(() => undefined);
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
                lazyLoadingMargin: 'not-a-margin',
            });
            await appEmbed.render();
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
            window.ResizeObserver = jest.fn().mockImplementation(() => ({
                observe: resizeObserveSpy,
                disconnect: resizeDisconnectSpy,
            }));
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
            });
            await appEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(scrollContainerSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
                expect(resizeObserveSpy).toHaveBeenCalledWith(scrollContainer);
            }, 100);
            appEmbed.destroy();
            expect(resizeDisconnectSpy).toHaveBeenCalled();
            scrollContainer.style.overflow = '';
            window.ResizeObserver = originalResizeObserver;
        });
        test('should skip ancestor tracking when enableScrollableContainerLazyLoading is false', async () => {
            const scrollContainer = (0, test_utils_1.getRootEl)();
            scrollContainer.style.overflow = 'auto';
            const scrollContainerSpy = jest.spyOn(scrollContainer, 'addEventListener');
            const windowSpy = jest.spyOn(window, 'addEventListener');
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
                enableScrollableContainerLazyLoading: false,
            });
            await appEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(windowSpy).toHaveBeenCalledWith('scroll', expect.anything(), true);
                expect(scrollContainerSpy).not.toHaveBeenCalledWith('scroll', expect.any(Function));
            }, 100);
            appEmbed.destroy();
            scrollContainer.style.overflow = '';
        });
        test('should wire the window scroll listener to the coordinates sender by default', async () => {
            const addEventListenerSpy = jest.spyOn(window, 'addEventListener');
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
            });
            const mockTrigger = jest
                .spyOn(appEmbed, 'trigger')
                .mockImplementation(() => Promise.resolve(undefined));
            await appEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const scrollCall = addEventListenerSpy.mock.calls.find(([eventName, , capture]) => eventName === 'scroll' && capture === true);
                expect(scrollCall).toBeDefined();
                // Call the handler the way a real scroll event would.
                scrollCall[1]();
                expect(mockTrigger).toHaveBeenCalledWith(types_1.HostEvent.VisibleEmbedCoordinates, expect.objectContaining({ top: expect.any(Number) }));
            }, 100);
            appEmbed.destroy();
            addEventListenerSpy.mockRestore();
        });
        test('should remove listeners on destroy when the flags come from defaults', async () => {
            const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
            });
            await appEmbed.render();
            appEmbed.destroy();
            expect(removeEventListenerSpy).toHaveBeenCalledWith('resize', expect.anything());
            expect(removeEventListenerSpy).toHaveBeenCalledWith('scroll', expect.anything(), true);
            removeEventListenerSpy.mockRestore();
        });
        test('should keep an explicit false for the lazy loading flags', async () => {
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
                lazyLoadingForFullHeight: false,
                enableScrollableContainerLazyLoading: false,
                lazyLoadingMargin: '0px',
            });
            expect(appEmbed.viewConfig.lazyLoadingForFullHeight).toBe(false);
            expect(appEmbed.viewConfig.enableScrollableContainerLazyLoading).toBe(false);
            expect(appEmbed.viewConfig.lazyLoadingMargin).toBe('0px');
        });
        test('should not set lazyLoadingForEmbed when lazyLoadingForFullHeight is enabled but fullHeight is false', async () => {
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: false,
                lazyLoadingForFullHeight: true,
            });
            // Wait for render to complete
            await appEmbed.render();
            // Wait for iframe initialization and URL parameters to be set
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframeSrc = (0, test_utils_1.getIFrameSrc)();
                expect(iframeSrc).not.toContain('isLazyLoadingForEmbedEnabled=true');
                expect(iframeSrc).not.toContain('isFullHeightPinboard=true');
            }, 100); // 100ms wait time to ensure iframe src is set
        });
        test('should not set isLazyLoadingForEmbedEnabled when fullHeight is true but lazyLoadingForFullHeight is false', async () => {
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
                lazyLoadingForFullHeight: false,
            });
            // Wait for render to complete
            await appEmbed.render();
            // Wait for iframe initialization and URL parameters to be set
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframeSrc = (0, test_utils_1.getIFrameSrc)();
                expect(iframeSrc).not.toContain('isLazyLoadingForEmbedEnabled=true');
                expect(iframeSrc).toContain('isFullHeightPinboard=true');
            }, 100); // 100ms wait time to ensure iframe src is set
        });
        test('should register RequestFullHeightLazyLoadData event handler when fullHeight is enabled', async () => {
            const onSpy = jest.spyOn(app_1.AppEmbed.prototype, 'on');
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
            });
            await appEmbed.render();
            expect(onSpy).toHaveBeenCalledWith(types_1.EmbedEvent.RequestVisibleEmbedCoordinates, expect.any(Function));
            onSpy.mockRestore();
        });
        test('should send correct visible data when RequestFullHeightLazyLoadData is triggered', async () => {
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
                lazyLoadingForFullHeight: true,
                lazyLoadingMargin: '10px',
            });
            const mockTrigger = jest.spyOn(appEmbed, 'trigger');
            await appEmbed.render();
            // Trigger the lazy load data calculation
            appEmbed.fullHeightController.sendVisibleCoordinates();
            expect(mockTrigger).toHaveBeenCalledWith(types_1.HostEvent.VisibleEmbedCoordinates, {
                top: 0,
                height: 500,
                left: 0,
                width: 650,
            });
        });
        test('should not send correct visible data when RequestFullHeightLazyLoadData is triggered if lazyLoadingForFullHeight is false', async () => {
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
                lazyLoadingForFullHeight: false,
                lazyLoadingMargin: '10px',
            });
            const mockTrigger = jest.spyOn(appEmbed, 'trigger');
            await appEmbed.render();
            // Trigger the lazy load data calculation
            appEmbed.fullHeightController.sendVisibleCoordinates();
            expect(mockTrigger).not.toHaveBeenCalledWith(types_1.HostEvent.VisibleEmbedCoordinates, {
                top: 0,
                height: 500,
                left: 0,
                width: 650,
            });
        });
        test('should calculate correct visible data for partially visible full height element', async () => {
            // Mock iframe partially clipped from top and left
            mockIFrame.getBoundingClientRect = jest.fn().mockReturnValue({
                top: -50,
                left: -30,
                bottom: 700,
                right: 1024,
                width: 1054,
                height: 750,
            });
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
                lazyLoadingForFullHeight: true,
                lazyLoadingMargin: '10px',
            });
            const mockTrigger = jest.spyOn(appEmbed, 'trigger');
            await appEmbed.render();
            // Trigger the lazy load data calculation
            appEmbed.fullHeightController.sendVisibleCoordinates();
            expect(mockTrigger).toHaveBeenCalledWith(types_1.HostEvent.VisibleEmbedCoordinates, {
                top: 50,
                height: 700,
                left: 30,
                width: 1024, // visible width (from 0 to 1024)
            });
        });
        test('should add window event listeners for resize and scroll when fullHeight and lazyLoadingForFullHeight are enabled', async () => {
            const addEventListenerSpy = jest.spyOn(window, 'addEventListener');
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
                lazyLoadingForFullHeight: true,
                lazyLoadingMargin: '10px',
            });
            await appEmbed.render();
            // Wait for the post-render events to be registered
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(addEventListenerSpy).toHaveBeenCalledWith('resize', expect.any(Function));
                expect(addEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function), true);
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
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
                lazyLoadingForFullHeight: true,
                enableScrollableContainerLazyLoading: true,
            });
            await appEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(scrollContainerAddEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
                expect(resizeObserveSpy).toHaveBeenCalledWith(scrollContainer);
            }, 100);
            appEmbed.destroy();
            expect(resizeDisconnectSpy).toHaveBeenCalled();
        });
        test('should remove window event listeners on destroy when fullHeight and lazyLoadingForFullHeight are enabled', async () => {
            const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
                lazyLoadingForFullHeight: true,
                lazyLoadingMargin: '10px',
            });
            await appEmbed.render();
            appEmbed.destroy();
            expect(removeEventListenerSpy).toHaveBeenCalledWith('resize', expect.any(Function));
            expect(removeEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function), true);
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
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
                lazyLoadingForFullHeight: true,
                lazyLoadingMargin: '10px',
            });
            // Set the iframe before render
            appEmbed.iFrame = mockIFrame;
            await appEmbed.render();
            // Create a mock responder function
            const mockResponder = jest.fn();
            // Trigger the handler directly
            appEmbed.fullHeightController.handleRequestVisibleCoordinates({}, mockResponder);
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
    describe('IFrame height management', () => {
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
            Object.defineProperty(mockIFrame, 'scrollHeight', { value: 500 });
        });
        test('should not call setIFrameHeight if currentPath starts with "/embed/viz/"', () => {
            testSetIframeHeightBehavior('/embed/viz/', false);
        });
        test('should not call setIFrameHeight if currentPath starts with "/embed/insights/viz/"', () => {
            testSetIframeHeightBehavior('/embed/insights/viz/', false);
        });
        test('should call setIFrameHeight if currentPath starts with "/some/other/path/"', () => {
            testSetIframeHeightBehavior('/some/other/path/', true);
        });
        test('should update iframe height correctly', async () => {
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
            });
            // Set up the mock iframe
            appEmbed.iFrame = mockIFrame;
            document.body.appendChild(mockIFrame);
            await appEmbed.render();
            const mockEvent = {
                data: 600,
                type: types_1.EmbedEvent.EmbedHeight,
            };
            appEmbed.fullHeightController.handleEmbedHeight(mockEvent);
            // Check if the iframe style was updated
            expect(mockIFrame.style.height).toBe('600px');
        });
        test('should handle updateIFrameHeight with default height', async () => {
            const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                fullHeight: true,
            });
            // Set up the mock iframe
            appEmbed.iFrame = mockIFrame;
            document.body.appendChild(mockIFrame);
            await appEmbed.render();
            const mockEvent = {
                data: 0,
                type: types_1.EmbedEvent.EmbedHeight,
            };
            appEmbed.fullHeightController.handleEmbedHeight(mockEvent);
            // Should use the default height
            expect(mockIFrame.style.height).toBe('500px');
        });
    });
});
describe('App Embed Default Height and Minimum Height Handling', () => {
    test('should set default height to 500 when neither default height nor minimum height is provided', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            fullHeight: true,
        });
        await appEmbed.render();
        expect(appEmbed['fullHeightController'].minimumHeight).toBe(500);
    });
    test('should set default height to 700 when default height is provided', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            fullHeight: true,
            minimumHeight: 700,
        });
        await appEmbed.render();
        expect(appEmbed['fullHeightController'].minimumHeight).toBe(700);
    });
});
describe('AppEmbed uncovered branch tests', () => {
    beforeEach(() => {
        document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
    });
    test('should set enableStopAnswerGenerationEmbed param when provided', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            enableStopAnswerGenerationEmbed: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                enableStopAnswerGenerationEmbed: 'true',
            });
        });
    });
    test('should set enableStopAnswerGenerationEmbed=false when set to false', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            enableStopAnswerGenerationEmbed: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                enableStopAnswerGenerationEmbed: 'false',
            });
        });
    });
    test('should set showAnswerEditPanel=false when hideAnswerEditPanel is true', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideAnswerEditPanel: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                showAnswerEditPanel: 'false',
            });
        });
    });
    test('should set showAnswerEditPanel=true when hideAnswerEditPanel is false', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideAnswerEditPanel: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                showAnswerEditPanel: 'true',
            });
        });
    });
    test('should not set showAnswerEditPanel param when hideAnswerEditPanel is not provided', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            const url = new URL((0, test_utils_1.getIFrameSrc)());
            expect(url.searchParams.has('showAnswerEditPanel')).toBe(false);
        });
    });
    test('should set hideObjects param when non-empty array is provided', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideObjects: ['guid-123', 'guid-456'],
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                hideObjects: JSON.stringify(['guid-123', 'guid-456']),
            });
        });
    });
    test('should not set hideObjects param when array is empty', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideObjects: [],
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            const src = (0, test_utils_1.getIFrameSrc)();
            expect(src).not.toContain('hideObjects');
        });
    });
    test('should set liveboardV2 param when provided', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardV2: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                isPinboardV2Enabled: 'true',
            });
        });
    });
    test('should strip leading slash from path in getIFrameSrc', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            path: '/pinboards',
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            const src = (0, test_utils_1.getIFrameSrc)();
            expect(src).toContain('#/pinboards');
            expect(src).not.toContain('#//pinboards');
        });
    });
    test('lazy load registration should return early when iFrame is not set', () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            fullHeight: true,
            lazyLoadingForFullHeight: true,
        });
        // iFrame is not set (render not called), should not throw
        expect(() => {
            appEmbed.fullHeightController.onRender();
        }).not.toThrow();
    });
});
describe('AppEmbed visualOverrides tests', () => {
    test('should include visualOverridesParams in APP_INIT when visualOverrides config is provided', async () => {
        const visualOverrides = {
            chart: {
                legend: {
                    show: true,
                    position: 'bottom',
                },
            },
        };
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            visualOverrides,
        });
        (0, test_utils_1.mockMessageChannel)();
        await (0, test_utils_1.testVisualOverridesInEmbed)(appEmbed, visualOverrides);
    });
    test('should not include visualOverridesParams when visualOverrides is not provided', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        const mockEmbedEventPayload = {
            type: types_1.EmbedEvent.APP_INIT,
            data: {},
        };
        (0, test_utils_1.mockMessageChannel)();
        appEmbed.render();
        const mockPort = {
            postMessage: jest.fn(),
        };
        await (0, test_utils_1.executeAfterWait)(() => {
            const iframe = (0, test_utils_1.getIFrameEl)();
            (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
        });
        await (0, test_utils_1.executeAfterWait)(() => {
            const callArgs = mockPort.postMessage.mock.calls[0][0];
            expect(callArgs.type).toBe(types_1.EmbedEvent.APP_INIT);
            if (callArgs.data.embedParams) {
                expect(callArgs.data.embedParams.visualOverridesParams).toBeUndefined();
            }
        });
    });
    test('should pass visualOverrides with table config in AppEmbed', async () => {
        const visualOverrides = {
            table: {
                display: {
                    tableTheme: 'ZEBRA',
                    tableContentDensity: 'COMPACT',
                },
            },
        };
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            visualOverrides,
        });
        (0, test_utils_1.mockMessageChannel)();
        await (0, test_utils_1.testVisualOverridesInEmbed)(appEmbed, visualOverrides);
    });
    test('should pass visualOverrides with both chart and table configs', async () => {
        const visualOverrides = {
            chart: {
                legend: {
                    show: true,
                    position: 'right',
                },
            },
            table: {
                display: {
                    tableTheme: 'STRIPED',
                },
            },
        };
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            visualOverrides,
        });
        (0, test_utils_1.mockMessageChannel)();
        await (0, test_utils_1.testVisualOverridesInEmbed)(appEmbed, visualOverrides);
    });
});
describe('AppEmbed getEmbedParamsObject', () => {
    beforeEach(() => {
        cleanUp();
        jest.spyOn(ts_embed_1.TsEmbed.prototype, 'getAppInitData').mockResolvedValue({});
    });
    afterEach(() => {
        jest.restoreAllMocks();
    });
    test('getEmbedParams should use getEmbedParamsObject internally', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            fullHeight: true,
        });
        const getEmbedParamsObjectSpy = jest.spyOn(appEmbed, 'getEmbedParamsObject');
        await appEmbed.render();
        expect(getEmbedParamsObjectSpy).toHaveBeenCalled();
    });
    test('getEmbedParamsObject should contain isFullHeightPinboard when fullHeight is true', () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            fullHeight: true,
        });
        const params = appEmbed.getEmbedParamsObject();
        expect(params.isFullHeightPinboard).toBe(true);
        expect(params.fullHeight).toBeUndefined();
    });
    test('getEmbedParamsObject should not contain isFullHeightPinboard when fullHeight is false', () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            fullHeight: false,
        });
        const params = appEmbed.getEmbedParamsObject();
        expect(params.isFullHeightPinboard).toBeUndefined();
    });
    test('getUpdateEmbedParamsObject should contain isFullHeightPinboard when fullHeight is true', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            fullHeight: true,
        });
        const params = await appEmbed.getUpdateEmbedParamsObject();
        expect(params.isFullHeightPinboard).toBe(true);
    });
    test('getUpdateEmbedParamsObject should not contain isFullHeightPinboard when fullHeight is false', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            fullHeight: false,
        });
        const params = await appEmbed.getUpdateEmbedParamsObject();
        expect(params.isFullHeightPinboard).toBeUndefined();
    });
    test('getUpdateEmbedParamsObject should send the Spotter embedParams at the top level', async () => {
        const spotterViz = { brandName: 'MyBrand' };
        const starterPrompts = { enable: true };
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            spotterViz,
            spotterChatConfig: { starterPrompts },
            spotterSidebarConfig: { enableSpotterInstructionAndMoreSettings: true },
            enablePastConversationsSidebar: false,
        });
        const params = await appEmbed.getUpdateEmbedParamsObject();
        expect(params.embedParams).toBeUndefined();
        expect(params.spotterVizConfig).toEqual(spotterViz);
        expect(params.starterPrompts).toEqual(starterPrompts);
        expect(params.enableSpotterInstructionAndMoreSettings).toBe(true);
        expect(params.spotterSidebarConfig).toEqual({ enablePastConversationsSidebar: false });
    });
});
describe('AppEmbed updatedSpotterExperience tests', () => {
    beforeEach(() => {
        cleanUp();
    });
    test('should set updatedSpotterExperience to true in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            updatedSpotterExperience: true,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&updatedSpotterExperience=true&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
    test('should set updatedSpotterExperience to false in url', async () => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            updatedSpotterExperience: false,
        });
        appEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&profileAndHelpInNavBarHidden=false&updatedSpotterExperience=false&navigationVersion=v3&homepageVersion=v3${defaultParamsPost}#/home`);
        });
    });
});
describe('AppEmbed spotterExperienceVersion tests', () => {
    beforeEach(() => {
        cleanUp();
    });
    const renderWithConfig = async (overrides) => {
        const appEmbed = new app_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            ...overrides,
        });
        appEmbed.render();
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
//# sourceMappingURL=app.spec.js.map