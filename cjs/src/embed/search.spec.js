"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const search_1 = require("./search");
const authInstance = tslib_1.__importStar(require("../auth"));
const index_1 = require("../index");
const types_1 = require("../types");
const test_utils_1 = require("../test/test-utils");
const search_bar_1 = require("./search-bar");
const defaultViewConfig = {
    frameParams: {
        width: 1280,
        height: 720,
    },
};
const answerId = 'eca215d4-0d2c-4a55-90e3-d81ef6848ae0';
const thoughtSpotHost = 'tshost';
const hideBydefault = `&hideAction=${(0, test_utils_1.fixedEncodeURI)(JSON.stringify([types_1.Action.ReportError, ...search_1.HiddenActionItemByDefaultForSearchEmbed]))}`;
const defaultParamsWithHiddenActions = test_utils_1.defaultParamsWithoutHiddenActions + hideBydefault;
const prefixParams = '&isSearchEmbed=true';
beforeAll(() => {
    (0, index_1.init)({
        thoughtSpotHost,
        authType: types_1.AuthType.None,
    });
    jest.spyOn(authInstance, 'postLoginService').mockImplementation(() => Promise.resolve(undefined));
    jest.spyOn(window, 'alert').mockImplementation(() => { });
});
describe('Search embed tests', () => {
    beforeEach(() => {
        document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
        jest.spyOn(authInstance, 'getReleaseVersion').mockReturnValue('7.4.0.sw');
    });
    test('should render', async () => {
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {});
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&enableDataPanelV2=true&dataSourceMode=expand&useLastSelectedSources=false${prefixParams}#/embed/answer`);
        });
    });
    test('should pass in data sources', async () => {
        const dataSources = ['data-source-1'];
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            dataSources,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSources=[%22data-source-1%22]&dataSourceMode=expand&useLastSelectedSources=false${prefixParams}#/embed/answer`);
        });
    });
    test('getUpdateEmbedParamsObject sends dataSources as a real ARRAY, not the URL-encoded string', async () => {
        // The iframe URL correctly carries dataSources as a JSON-encoded
        // string (asserted above), but the UpdateEmbedParams postMessage
        // payload is spread into app state unparsed — a string there reaches
        // the $sources GraphQL variable ([GUID!]) and fails GUID coercion
        // (SCAL-334713, fired from beforePrerenderVisible on prerender-show).
        const dataSources = ['4dd30af7-9ed7-4847-8f28-b65b44a841d8'];
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            dataSources,
        });
        const params = await searchEmbed.getUpdateEmbedParamsObject();
        expect(params.dataSources).toEqual(dataSources);
        // Single-GUID `dataSource` prop (the customer's shape) normalizes to
        // a one-element array the same way the app's URL parser would.
        const singleSourceEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            dataSource: '4dd30af7-9ed7-4847-8f28-b65b44a841d8',
        });
        const singleParams = await singleSourceEmbed.getUpdateEmbedParamsObject();
        expect(singleParams.dataSources).toEqual([
            '4dd30af7-9ed7-4847-8f28-b65b44a841d8',
        ]);
        // The normalization only reverses JSON serialization: non-JSON
        // strings and already-structured values pass through untouched.
        expect(singleParams.embedApp).toBe(true);
        expect(singleParams.authType).toBe('None');
    });
    test('should pass in search query', async () => {
        const dataSources = ['data-source-1'];
        const searchOptions = {
            searchTokenString: '[commit date][revenue]',
        };
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            dataSources,
            searchOptions,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSources=[%22data-source-1%22]&searchTokenString=%5Bcommit%20date%5D%5Brevenue%5D&dataSourceMode=expand&useLastSelectedSources=false${prefixParams}#/embed/answer`);
        });
    });
    test('should pass the search token string and executeSearch if present', async () => {
        const searchOptions = {
            searchTokenString: '[commit date][revenue]',
        };
        let searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            searchOptions,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&searchTokenString=%5Bcommit%20date%5D%5Brevenue%5D&dataSourceMode=expand&useLastSelectedSources=false${prefixParams}#/embed/answer`);
        });
        searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            searchOptions: {
                ...searchOptions,
                executeSearch: true,
            },
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&searchTokenString=%5Bcommit%20date%5D%5Brevenue%5D&executeSearch=true&dataSourceMode=expand&useLastSelectedSources=false${prefixParams}#/embed/answer`);
        });
    });
    test('should collapse data sources', async () => {
        const dataSources = ['data-source-1'];
        const searchOptions = {
            searchTokenString: '[commit date][revenue]',
        };
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            collapseDataSources: true,
            dataSources,
            searchOptions,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSources=[%22data-source-1%22]&searchTokenString=%5Bcommit%20date%5D%5Brevenue%5D&dataSourceMode=collapse&useLastSelectedSources=false${prefixParams}#/embed/answer`);
        });
    });
    test('should hide data sources', async () => {
        const dataSources = ['data-source-1'];
        const searchOptions = {
            searchTokenString: '[commit date][revenue]',
        };
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideDataSources: true,
            dataSources,
            searchOptions,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSources=[%22data-source-1%22]&searchTokenString=%5Bcommit%20date%5D%5Brevenue%5D&dataSourceMode=hide&useLastSelectedSources=false${prefixParams}#/embed/answer`);
        });
    });
    test('should remove focus from search bar', async () => {
        const dataSources = ['data-source-1'];
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideDataSources: true,
            dataSources,
            focusSearchBarOnRender: false,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&dataSources=[%22data-source-1%22]&dataSourceMode=hide&useLastSelectedSources=false&focusSearchBarOnRender=false${prefixParams}#/embed/answer`);
        });
    });
    test('should add runtime filters', async () => {
        const dataSources = ['data-source-1'];
        const searchOptions = {
            searchTokenString: '[commit date][revenue]',
        };
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideDataSources: true,
            dataSources,
            searchOptions,
            runtimeFilters: [
                {
                    columnName: 'city',
                    operator: types_1.RuntimeFilterOp.EQ,
                    values: ['berkeley'],
                },
            ],
            excludeRuntimeFiltersfromURL: false,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSources=[%22data-source-1%22]&searchTokenString=%5Bcommit%20date%5D%5Brevenue%5D&dataSourceMode=hide&useLastSelectedSources=false${prefixParams}&col1=city&op1=EQ&val1=berkeley#/embed/answer`);
        });
    });
    test('should not append runtime filters in URL if excludeRuntimeFiltersfromURL is true', async () => {
        const dataSources = ['data-source-1'];
        const searchOptions = {
            searchTokenString: '[commit date][revenue]',
        };
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideDataSources: true,
            dataSources,
            searchOptions,
            runtimeFilters: [
                {
                    columnName: 'city',
                    operator: types_1.RuntimeFilterOp.EQ,
                    values: ['berkeley'],
                },
            ],
            excludeRuntimeFiltersfromURL: true,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSources=[%22data-source-1%22]&searchTokenString=%5Bcommit%20date%5D%5Brevenue%5D&dataSourceMode=hide&useLastSelectedSources=false${prefixParams}#/embed/answer`);
        });
    });
    test('should not append runtime parameters in URL if excludeRuntimeFiltersfromURL is true', async () => {
        const dataSources = ['data-source-1'];
        const searchOptions = {
            searchTokenString: '[commit date][revenue]',
        };
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideDataSources: true,
            dataSources,
            searchOptions,
            runtimeParameters: [
                {
                    name: 'city',
                    value: 'berkeley',
                },
            ],
            excludeRuntimeParametersfromURL: true,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSources=[%22data-source-1%22]&searchTokenString=%5Bcommit%20date%5D%5Brevenue%5D&dataSourceMode=hide&useLastSelectedSources=false${prefixParams}#/embed/answer`);
        });
    });
    test('should append runtime filters in URL if excludeRuntimeFiltersfromURL is undefined', async () => {
        const dataSources = ['data-source-1'];
        const searchOptions = {
            searchTokenString: '[commit date][revenue]',
        };
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideDataSources: true,
            dataSources,
            searchOptions,
            runtimeFilters: [
                {
                    columnName: 'city',
                    operator: types_1.RuntimeFilterOp.EQ,
                    values: ['berkeley'],
                },
            ],
            excludeRuntimeFiltersfromURL: undefined,
        });
        searchEmbed.render();
        const runtimeFilter = 'col1=city&op1=EQ&val1=berkeley';
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&${runtimeFilter}&dataSources=[%22data-source-1%22]&searchTokenString=%5Bcommit%20date%5D%5Brevenue%5D&dataSourceMode=hide&useLastSelectedSources=false${prefixParams}#/embed/answer`);
        });
    });
    test('Should add dataSource', async () => {
        const dataSource = 'data-source-1';
        const searchOptions = {
            searchTokenString: '[commit date][revenue]',
        };
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideDataSources: true,
            dataSource,
            searchOptions,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSources=[%22data-source-1%22]&searchTokenString=%5Bcommit%20date%5D%5Brevenue%5D&dataSourceMode=hide&useLastSelectedSources=false${prefixParams}#/embed/answer`);
        });
    });
    test('should disable actions', async () => {
        const dataSources = ['data-source-1'];
        const searchOptions = {
            searchTokenString: '[commit date][revenue]',
        };
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            disabledActions: [types_1.Action.Download, types_1.Action.Edit],
            disabledActionReason: 'Permission denied',
            dataSources,
            searchOptions,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&disableAction=[%22download%22,%22edit%22]&disableHint=Permission%20denied${hideBydefault}&dataSources=[%22data-source-1%22]&searchTokenString=%5Bcommit%20date%5D%5Brevenue%5D&dataSourceMode=expand&useLastSelectedSources=false${prefixParams}#/embed/answer`);
        });
    });
    test('should enable search assist', async () => {
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            enableSearchAssist: true,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&enableSearchAssist=true&dataSourceMode=expand&useLastSelectedSources=false${prefixParams}#/embed/answer`);
        });
    });
    test('should hide actions', async () => {
        const hiddenActionsForSearch = [
            types_1.Action.DownloadAsCsv,
            types_1.Action.DownloadAsPdf,
            types_1.Action.DownloadAsXlsx,
        ];
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            hiddenActions: hiddenActionsForSearch,
            ...defaultViewConfig,
            answerId,
        });
        searchEmbed.render();
        const hideActionUrl = (0, test_utils_1.fixedEncodeURI)(JSON.stringify([
            types_1.Action.ReportError,
            ...hiddenActionsForSearch,
            ...search_1.HiddenActionItemByDefaultForSearchEmbed,
        ]));
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&hideAction=${hideActionUrl}&dataSourceMode=expand&useLastSelectedSources=false${prefixParams}#/embed/saved-answer/${answerId}`);
        });
    });
    test('should disable and hide actions', async () => {
        const hiddenActionsForSearch = [types_1.Action.DownloadAsCsv];
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            disabledActions: [types_1.Action.DownloadAsXlsx],
            hiddenActions: hiddenActionsForSearch,
            disabledActionReason: 'Access denied',
            ...defaultViewConfig,
            answerId,
        });
        searchEmbed.render();
        const hideActionUrl = (0, test_utils_1.fixedEncodeURI)(JSON.stringify([
            types_1.Action.ReportError,
            ...hiddenActionsForSearch,
            ...search_1.HiddenActionItemByDefaultForSearchEmbed,
        ]));
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&disableAction=[%22downloadAsXLSX%22]&disableHint=Access%20denied&hideAction=${hideActionUrl}&dataSourceMode=expand&useLastSelectedSources=false${prefixParams}#/embed/saved-answer/${answerId}`);
        });
    });
    test('should set visibility and disable state for Chart Settings V2 menu items', async () => {
        expect(types_1.Action.ChartTypeSettings).toBe('CHART_TYPE');
        expect(types_1.Action.LayoutSettings).toBe('LAYOUT');
        expect(types_1.Action.ColumnSettings).toBe('COLUMN');
        expect(types_1.Action.AxisSettings).toBe('AXIS');
        expect(types_1.Action.DataLabelSettings).toBe('DATA_LABEL');
        expect(types_1.Action.TooltipSettings).toBe('TOOLTIP');
        expect(types_1.Action.LegendSettings).toBe('LEGEND');
        expect(types_1.Action.DisplaySettings).toBe('DISPLAY');
        expect(types_1.Action.QuerySettings).toBe('QUERY_DETAILS');
        expect(types_1.Action.CustomSettings).toBe('CUSTOM_ACTION');
        expect(types_1.Action.MuzeAiSettings).toBe('MUZE_AI');
        expect(types_1.Action.RAnalysisSettings).toBe('R_ANALYSIS');
        const chartSettingsActions = [
            types_1.Action.ChartTypeSettings,
            types_1.Action.LayoutSettings,
            types_1.Action.ColumnSettings,
            types_1.Action.AxisSettings,
            types_1.Action.DataLabelSettings,
            types_1.Action.TooltipSettings,
            types_1.Action.LegendSettings,
            types_1.Action.DisplaySettings,
            types_1.Action.QuerySettings,
            types_1.Action.CustomSettings,
            types_1.Action.MuzeAiSettings,
            types_1.Action.RAnalysisSettings,
        ];
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            hiddenActions: chartSettingsActions,
            disabledActions: chartSettingsActions,
            disabledActionReason: 'Access denied',
            ...defaultViewConfig,
            answerId,
        });
        searchEmbed.render();
        const hideActionUrl = (0, test_utils_1.fixedEncodeURI)(JSON.stringify([
            types_1.Action.ReportError,
            ...chartSettingsActions,
            ...search_1.HiddenActionItemByDefaultForSearchEmbed,
        ]));
        const disableActionUrl = (0, test_utils_1.fixedEncodeURI)(JSON.stringify(chartSettingsActions));
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&disableAction=${disableActionUrl}&disableHint=Access%20denied&hideAction=${hideActionUrl}&dataSourceMode=expand&useLastSelectedSources=false${prefixParams}#/embed/saved-answer/${answerId}`);
        });
    });
    test('should load saved answer', async () => {
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            answerId,
            collapseSearchBarInitially: true,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSourceMode=expand&useLastSelectedSources=false&collapseSearchBarInitially=true${prefixParams}#/embed/saved-answer/${answerId}`);
        });
    });
    test('should set enableDataPanelV2 to false if data panel v2 flag is false', async () => {
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            dataPanelV2: false,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSourceMode=expand&enableDataPanelV2=false&useLastSelectedSources=false${prefixParams}#/embed/saved-answer/${answerId}`);
        });
    });
    test('should set useLastSelectedSources to true if useLastSelectedSources flag is true', async () => {
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            useLastSelectedSources: true,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSourceMode=expand&enableDataPanelV2=true&useLastSelectedSources=true${prefixParams}#/embed/saved-answer/${answerId}`);
        });
    });
    test('should set useLastSelectedSources to false if datasource is given irrespective of useLastSelectedSources', async () => {
        const dataSource = 'data-source-1';
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            useLastSelectedSources: true,
            dataSource,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSources=[%22data-source-1%22]&dataSourceMode=expand&enableDataPanelV2=true&useLastSelectedSources=false${prefixParams}#/embed/saved-answer/${answerId}`);
        });
    });
    test('should set useLastSelectedSources to false if datasources are given irrespective of useLastSelectedSources', async () => {
        const dataSources = ['data-source-1'];
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            useLastSelectedSources: true,
            dataSources,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSources=[%22data-source-1%22]&dataSourceMode=expand&enableDataPanelV2=true&useLastSelectedSources=false${prefixParams}#/embed/saved-answer/${answerId}`);
        });
    });
    test('should set runtime parametere values in url params', async () => {
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            runtimeParameters: [
                {
                    name: 'Integer Date Range',
                    value: 1,
                },
            ],
            excludeRuntimeParametersfromURL: false,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSourceMode=expand&useLastSelectedSources=false${prefixParams}&param1=Integer%20Date%20Range&paramVal1=1#/embed/saved-answer/${answerId}`);
        });
    });
    test('should set hideSearchBar to true if hideSearchBar flag is true', async () => {
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideSearchBar: true,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSourceMode=expand&enableDataPanelV2=true&useLastSelectedSources=false&hideSearchBar=true${prefixParams}#/embed/saved-answer/${answerId}`);
        });
    });
    test('should set isThisPeriodInDateFiltersEnabled to true in url', async () => {
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            isThisPeriodInDateFiltersEnabled: true,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSourceMode=expand&enableDataPanelV2=true&useLastSelectedSources=false&isThisPeriodInDateFiltersEnabled=true${prefixParams}#/embed/saved-answer/${answerId}`);
        });
    });
    test('Should add newChartsLibrary flag set to true to the iframe src', async () => {
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            newChartsLibrary: true,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&enableDataPanelV2=true&muzeChartPhase1EnabledGA=true&dataSourceMode=expand&useLastSelectedSources=false${prefixParams}#/embed/answer`);
        });
    });
    test('Should add newChartsLibrary flag set to false to the iframe src', async () => {
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            newChartsLibrary: false,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&enableDataPanelV2=true&muzeChartPhase1EnabledGA=false&dataSourceMode=expand&useLastSelectedSources=false${prefixParams}#/embed/answer`);
        });
    });
    test('Should add showAnswerEditPanel flag set to false to the iframe src when hideAnswerEditPanel is true', async () => {
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideAnswerEditPanel: true,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&showAnswerEditPanel=false&dataSourceMode=expand&useLastSelectedSources=false${prefixParams}#/embed/answer`);
        });
    });
    test('Should add showAnswerEditPanel flag set to true to the iframe src when hideAnswerEditPanel is false', async () => {
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            hideAnswerEditPanel: false,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&showAnswerEditPanel=true&dataSourceMode=expand&useLastSelectedSources=false${prefixParams}#/embed/answer`);
        });
    });
    test('should set dataPanelCustomGroupsAccordionInitialState to EXPAND_FIRST when passed', async () => {
        const searchEmbed = new search_bar_1.SearchBarEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&useLastSelectedSources=false${prefixParams}#/embed/search-bar-embed`);
        });
    });
    test('should set dataPanelCustomGroupsAccordionInitialState to EXPAND_FIRST when passed', async () => {
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            dataPanelCustomGroupsAccordionInitialState: search_1.DataPanelCustomColumnGroupsAccordionState.EXPAND_FIRST,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSourceMode=expand&enableDataPanelV2=true&useLastSelectedSources=false&dataPanelCustomGroupsAccordionInitialState=EXPAND_FIRST${prefixParams}#/embed/saved-answer/${answerId}`);
        });
    });
    test('with excludeSearchTokenStringFromURL, execute as false', async () => {
        const searchOptions = {
            searchTokenString: '[commit date][revenue]',
            executeSearch: false,
        };
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            searchOptions,
            excludeSearchTokenStringFromURL: true,
        });
        const mockEmbedEventPayload = {
            type: types_1.EmbedEvent.APP_INIT,
            data: {},
        };
        searchEmbed.render();
        const mockPort = {
            postMessage: jest.fn(),
        };
        await (0, test_utils_1.executeAfterWait)(() => {
            const iframe = (0, test_utils_1.getIFrameEl)();
            (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
        });
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSourceMode=expand&enableDataPanelV2=true&useLastSelectedSources=false${prefixParams}#/embed/saved-answer/${answerId}`);
        });
        expect((0, test_utils_1.getIFrameSrc)().includes('searchTokenString')).toBeFalsy();
        expect((0, test_utils_1.getIFrameSrc)().includes('executeSearch')).toBeFalsy();
        expect(mockPort.postMessage).toHaveBeenCalledWith({
            type: types_1.EmbedEvent.APP_INIT,
            data: expect.objectContaining({
                searchOptions: {
                    searchTokenString: '[commit date][revenue]',
                },
            }),
        });
    });
    test('with excludeSearchTokenStringFromURL with execute true', async () => {
        const searchOptions = {
            searchTokenString: '[commit date][revenue]',
            executeSearch: true,
        };
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            searchOptions,
            excludeSearchTokenStringFromURL: true,
        });
        const mockEmbedEventPayload = {
            type: types_1.EmbedEvent.APP_INIT,
            data: {},
        };
        searchEmbed.render();
        const mockPort = {
            postMessage: jest.fn(),
        };
        await (0, test_utils_1.executeAfterWait)(() => {
            const iframe = (0, test_utils_1.getIFrameEl)();
            (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
        });
        expect((0, test_utils_1.getIFrameSrc)().includes('searchTokenString')).toBeFalsy();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&executeSearch=true&dataSourceMode=expand&enableDataPanelV2=true&useLastSelectedSources=false${prefixParams}#/embed/saved-answer/${answerId}`);
        });
        expect(mockPort.postMessage).toHaveBeenCalledWith({
            type: types_1.EmbedEvent.APP_INIT,
            data: expect.objectContaining({
                searchOptions: {
                    searchTokenString: '[commit date][revenue]',
                },
            }),
        });
    });
    test('without excludeSearchTokenStringFromURL with execute search as false', async () => {
        const searchOptions = {
            searchTokenString: '[commit date][revenue]',
            executeSearch: false,
        };
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            searchOptions,
            excludeSearchTokenStringFromURL: false,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSourceMode=expand&enableDataPanelV2=true&useLastSelectedSources=false&searchTokenString=[commit date][revenue]${prefixParams}#/embed/saved-answer/${answerId}`);
        });
    });
    test('without excludeSearchTokenStringFromURL with executeSearch as false', async () => {
        const searchOptions = {
            searchTokenString: '[commit date][revenue]',
            executeSearch: false,
        };
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            searchOptions,
            excludeSearchTokenStringFromURL: false,
        });
        searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${defaultParamsWithHiddenActions}&dataSourceMode=expand&enableDataPanelV2=true&useLastSelectedSources=false&searchTokenString=[commit date][revenue]${prefixParams}#/embed/saved-answer/${answerId}`);
        });
        expect((0, test_utils_1.getIFrameSrc)().includes('executeSearch')).toBeFalsy();
    });
});
// Add these tests to src/embed/search.spec.ts
// ============================================
// SearchEmbed tests for uncovered lines 427, 430
// ============================================
// TEST 1: hideResults parameter (line 427)
test('should pass hideResult parameter when hideResults is true', async () => {
    const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
        ...defaultViewConfig,
        hideResults: true,
    });
    searchEmbed.render();
    await (0, test_utils_1.executeAfterWait)(() => {
        const iframeSrc = (0, test_utils_1.getIFrameSrc)();
        expect(iframeSrc).toContain('hideResult=true');
    });
});
// TEST 2: forceTable parameter (line 430)
test('should pass forceTable parameter when forceTable is true', async () => {
    const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
        ...defaultViewConfig,
        forceTable: true,
    });
    searchEmbed.render();
    await (0, test_utils_1.executeAfterWait)(() => {
        const iframeSrc = (0, test_utils_1.getIFrameSrc)();
        expect(iframeSrc).toContain('forceTable=true');
    });
});
describe('SearchBarEmbed tests', () => {
    test('should keep view config off the URL when excludeConfigFromURL is set', async () => {
        const searchBarEmbed = new search_bar_1.SearchBarEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            dataSources: ['source-1', 'source-2'],
            additionalFlags: { excludeConfigFromURL: true },
        });
        searchBarEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            const iframeSrc = (0, test_utils_1.getIFrameSrc)();
            // Bootstrap params stay: the handshake, the embed marker that
            // picks the app shell, and the data sources it boots against.
            expect(iframeSrc).toContain('hostAppUrl=');
            expect(iframeSrc).toContain('isSearchEmbed=true');
            expect(iframeSrc).toContain('dataSources');
            // The rest of the view config goes over
            // HostEvent.UpdateEmbedParams.
            expect(iframeSrc).not.toContain('hideAction');
            expect(iframeSrc).not.toContain('useLastSelectedDataSource');
        });
    });
    test('should pass dataSources parameter when dataSources array is provided', async () => {
        const searchBarEmbed = new search_bar_1.SearchBarEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            dataSources: ['source-1', 'source-2'],
        });
        searchBarEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            const iframeSrc = (0, test_utils_1.getIFrameSrc)();
            expect(iframeSrc).toContain('dataSources');
            expect(iframeSrc).toContain('source-1');
        });
    });
    test('should pass dataSource parameter when single dataSource is provided', async () => {
        const searchBarEmbed = new search_bar_1.SearchBarEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            dataSource: 'single-source-id',
        });
        searchBarEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            const iframeSrc = (0, test_utils_1.getIFrameSrc)();
            expect(iframeSrc).toContain('dataSources');
            expect(iframeSrc).toContain('single-source-id');
        });
    });
    test('should pass searchTokenString and executeSearch when searchOptions provided', async () => {
        const searchBarEmbed = new search_bar_1.SearchBarEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            searchOptions: {
                searchTokenString: '[revenue][region]',
                executeSearch: true,
            },
        });
        searchBarEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            const iframeSrc = (0, test_utils_1.getIFrameSrc)();
            expect(iframeSrc).toContain('searchTokenString');
            expect(iframeSrc).toContain('executeSearch=true');
        });
    });
    test('should set useLastSelectedSources to false when dataSource is provided', async () => {
        const searchBarEmbed = new search_bar_1.SearchBarEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            dataSource: 'my-source',
            useLastSelectedSources: true, // This should be overridden to false
        });
        searchBarEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            const iframeSrc = (0, test_utils_1.getIFrameSrc)();
            expect(iframeSrc).toContain('useLastSelectedSources=false');
        });
    });
    test('should include searchOptions in APP_INIT when excludeSearchTokenStringFromURL is true', async () => {
        const searchOptions = {
            searchTokenString: '[quantity][product]',
            executeSearch: true,
        };
        const searchBarEmbed = new search_bar_1.SearchBarEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            searchOptions,
            excludeSearchTokenStringFromURL: true,
        });
        const mockEmbedEventPayload = {
            type: types_1.EmbedEvent.APP_INIT,
            data: {},
        };
        searchBarEmbed.render();
        const mockPort = {
            postMessage: jest.fn(),
        };
        await (0, test_utils_1.executeAfterWait)(() => {
            const iframe = (0, test_utils_1.getIFrameEl)();
            (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
        });
        expect((0, test_utils_1.getIFrameSrc)().includes('searchTokenString')).toBeFalsy();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockPort.postMessage).toHaveBeenCalledWith({
                type: types_1.EmbedEvent.APP_INIT,
                data: expect.objectContaining({
                    searchOptions: {
                        searchTokenString: '[quantity][product]',
                        executeSearch: true,
                    },
                }),
            });
        });
    });
});
describe('SearchEmbed visualOverrides tests', () => {
    test('should pass visualOverrides in embedParams when visualOverrides config is provided', async () => {
        const visualOverrides = {
            chart: {
                legend: {
                    show: true,
                    position: 'bottom',
                },
            },
        };
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            visualOverrides,
        });
        await (0, test_utils_1.testVisualOverridesInEmbed)(searchEmbed, visualOverrides);
    });
    test('should not include visualOverridesParams when visualOverrides is not provided', async () => {
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
        });
        const mockEmbedEventPayload = {
            type: types_1.EmbedEvent.APP_INIT,
            data: {},
        };
        searchEmbed.render();
        const mockPort = {
            postMessage: jest.fn(),
        };
        await (0, test_utils_1.executeAfterWait)(() => {
            const iframe = (0, test_utils_1.getIFrameEl)();
            (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
        });
        await (0, test_utils_1.executeAfterWait)(() => {
            var _a;
            const callArgs = mockPort.postMessage.mock.calls[0][0];
            expect(callArgs.type).toBe(types_1.EmbedEvent.APP_INIT);
            expect((_a = callArgs.data.embedParams) === null || _a === void 0 ? void 0 : _a.visualOverridesParams).toBeUndefined();
        });
    });
    test('should pass visualOverrides with complex chart config', async () => {
        const visualOverrides = {
            chart: {
                legend: {
                    show: true,
                    position: 'right',
                    colorPalette: {
                        colors: ['#ff0000', '#00ff00', '#0000ff'],
                    },
                },
                columns: [
                    {
                        name: 'Revenue',
                        color: '#1f77b4',
                    },
                ],
            },
        };
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            visualOverrides,
        });
        await (0, test_utils_1.testVisualOverridesInEmbed)(searchEmbed, visualOverrides);
    });
    test('should pass visualOverrides with table config', async () => {
        const visualOverrides = {
            table: {
                display: {
                    tableTheme: 'ZEBRA',
                    tableContentDensity: 'COMPACT',
                },
            },
        };
        const searchEmbed = new search_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            visualOverrides,
        });
        await (0, test_utils_1.testVisualOverridesInEmbed)(searchEmbed, visualOverrides);
    });
});
//# sourceMappingURL=search.spec.js.map