"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const conversation_1 = require("./conversation");
const spotter_utils_1 = require("./spotter-utils");
const authInstance = tslib_1.__importStar(require("../auth"));
const index_1 = require("../index");
const types_1 = require("../types");
const test_utils_1 = require("../test/test-utils");
const errors_1 = require("../errors");
const thoughtSpotHost = 'tshost';
beforeAll(() => {
    (0, index_1.init)({
        thoughtSpotHost,
        authType: types_1.AuthType.None,
    });
    jest.spyOn(authInstance, 'postLoginService').mockImplementation(() => Promise.resolve(undefined));
    jest.spyOn(window, 'alert');
    document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
});
describe('ConversationEmbed', () => {
    it('should render the conversation embed', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should deep-link to the shared-conversation reader view when sharedConversationId is set', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            sharedConversationId: 'conv-123',
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true#/embed/insights/conv-assist/s/conv-123?worksheet=worksheetId&query=searchQuery`);
    });
    it('should load a past conversation via conversationId', async () => {
        const e = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), { conversationId: 'c1' });
        await e.render();
        expect((0, test_utils_1.getIFrameSrc)()).toContain('#/embed/insights/conv-assist?conversationId=c1');
    });
    it('should use spotId for analyst conversation on the default experience', async () => {
        const e = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), {
            conversationId: 'c1',
            spotterAnalystConfig: { analystId: 'a1' },
        });
        await e.render();
        expect((0, test_utils_1.getIFrameSrc)()).toContain('#/embed/insights/conv-assist?spotId=a1&conversationId=c1');
    });
    it('should use spotter path and analystId on SPOTTER_2026_11', async () => {
        const e = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), {
            conversationId: 'c1',
            spotterExperienceVersion: spotter_utils_1.SpotterExperienceVersion.SPOTTER_2026_11,
            spotterAnalystConfig: { analystId: 'a1' },
        });
        await e.render();
        expect((0, test_utils_1.getIFrameSrc)()).toContain('#/embed/insights/spotter?analystId=a1&conversationId=c1');
    });
    it('should URL-encode the sharedConversationId in the reader-view path', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            sharedConversationId: 'conv/1',
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true#/embed/insights/conv-assist/s/conv%2F1?worksheet=worksheetId&query=searchQuery`);
    });
    it('should use the conv-assist path when spotterExperienceVersion is not set', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        expect((0, test_utils_1.getIFrameSrc)().split('#')[1].split('?')[0]).toBe('/embed/insights/conv-assist');
    });
    it('should use the spotter path when spotterExperienceVersion is SPOTTER_2026_11', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            spotterExperienceVersion: spotter_utils_1.SpotterExperienceVersion.SPOTTER_2026_11,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        expect((0, test_utils_1.getIFrameSrc)().split('#')[1].split('?')[0]).toBe('/embed/insights/spotter');
    });
    it('should use the spotter reader-view path when spotterExperienceVersion is SPOTTER_2026_11 and sharedConversationId is set', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            sharedConversationId: 'conv-123',
            spotterExperienceVersion: spotter_utils_1.SpotterExperienceVersion.SPOTTER_2026_11,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        expect((0, test_utils_1.getIFrameSrc)().split('#')[1].split('?')[0]).toBe('/embed/insights/spotter/s/conv-123');
    });
    it('should keep the conv-assist path for an unrecognized spotterExperienceVersion value', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            spotterExperienceVersion: 'some_future_ui',
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        expect((0, test_utils_1.getIFrameSrc)().split('#')[1].split('?')[0]).toBe('/embed/insights/conv-assist');
    });
    it('should add the spotterExperienceVersion param when spotterExperienceVersion is set', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            spotterExperienceVersion: spotter_utils_1.SpotterExperienceVersion.SPOTTER_2026_11,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        expect((0, test_utils_1.getIFrameSrc)()).toContain(`spotterExperienceVersion=${spotter_utils_1.SpotterExperienceVersion.SPOTTER_2026_11}`);
    });
    it('should not add the spotterExperienceVersion param when spotterExperienceVersion is not set', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        expect((0, test_utils_1.getIFrameSrc)()).not.toContain('spotterExperienceVersion=');
    });
    it('should render the conversation embed with worksheets disabled', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            disableSourceSelection: true,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&disableSourceSelection=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with spotter limitations text if flag is set', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            showSpotterLimitations: true,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&showSpotterLimitations=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with sample questions hidden', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            hideSampleQuestions: true,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&hideSampleQuestions=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with worksheets hidden', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            hideSourceSelection: true,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&hideSourceSelection=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed if data panel v2 flag is true', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            dataPanelV2: true,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&enableDataPanelV2=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with hidden actions of InConversationTraining if set', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            dataPanelV2: true,
            hiddenActions: [index_1.Action.InConversationTraining],
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&hideAction=[%22${index_1.Action.ReportError}%22,%22${index_1.Action.InConversationTraining}%22]&isSpotterExperienceEnabled=true&enableDataPanelV2=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with disabled actions of InConversationTraining if set', async () => {
        const disabledReason = 'testing disabled reason';
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            dataPanelV2: true,
            disabledActions: [index_1.Action.InConversationTraining],
            disabledActionReason: disabledReason,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&${types_1.Param.DisableActions}=[%22${index_1.Action.InConversationTraining}%22]&${types_1.Param.DisableActionReason}=${disabledReason}&isSpotterExperienceEnabled=true&enableDataPanelV2=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with SpotterViewExplanation hidden', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            hiddenActions: [index_1.Action.SpotterViewExplanation],
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&hideAction=[%22${index_1.Action.ReportError}%22,%22spotterViewExplanation%22]&isSpotterExperienceEnabled=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with SpotterViewExplanation disabled', async () => {
        const disabledReason = 'verification is unavailable for this account';
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            disabledActions: [index_1.Action.SpotterViewExplanation],
            disabledActionReason: disabledReason,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&${types_1.Param.DisableActions}=[%22spotterViewExplanation%22]&${types_1.Param.DisableActionReason}=${disabledReason}&isSpotterExperienceEnabled=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with runtime filters', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            runtimeFilters: [
                {
                    columnName: 'revenue',
                    operator: types_1.RuntimeFilterOp.EQ,
                    values: [1000],
                },
            ],
            excludeRuntimeFiltersfromURL: false,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&col1=revenue&op1=EQ&val1=1000#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with runtime parameters', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            runtimeParameters: [
                {
                    name: 'Date Range',
                    value: '30',
                },
            ],
            excludeRuntimeParametersfromURL: false,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&param1=Date%20Range&paramVal1=30#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with runtime parameters excluded from URL', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            runtimeParameters: [
                {
                    name: 'Date Range',
                    value: '30',
                },
                {
                    name: 'Region',
                    value: 'North America',
                },
            ],
            excludeRuntimeParametersfromURL: true,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with both runtime filters and parameters', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            runtimeParameters: [
                {
                    name: 'Date Range',
                    value: '30',
                },
            ],
            runtimeFilters: [
                {
                    columnName: 'revenue',
                    operator: types_1.RuntimeFilterOp.EQ,
                    values: [1000],
                },
            ],
            excludeRuntimeParametersfromURL: false,
            excludeRuntimeFiltersfromURL: false,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&col1=revenue&op1=EQ&val1=1000&param1=Date%20Range&paramVal1=30#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with all boolean flags set', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            disableSourceSelection: true,
            hideSourceSelection: true,
            dataPanelV2: true,
            showSpotterLimitations: true,
            hideSampleQuestions: true,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&disableSourceSelection=true&hideSourceSelection=true&enableDataPanelV2=true&showSpotterLimitations=true&hideSampleQuestions=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with tool response card branding hidden', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            spotterChatConfig: {
                hideToolResponseCardBranding: true,
            },
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&hideToolResponseCardBranding=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with the chat header avatar hidden', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            spotterExperienceVersion: spotter_utils_1.SpotterExperienceVersion.SPOTTER_2026_11,
            spotterChatConfig: {
                hideChatHeaderAvatar: true,
            },
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&hideChatHeaderAvatar=true&spotterExperienceVersion=spotter_2026_11#/embed/insights/spotter?worksheet=worksheetId&query=searchQuery`);
    });
    it('should not set hideChatHeaderAvatar in the url when it is not configured', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            spotterChatConfig: {
                hideToolResponseCardBranding: true,
            },
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        expect((0, test_utils_1.getIFrameSrc)()).not.toContain('hideChatHeaderAvatar');
    });
    it('should render the conversation embed with custom tool response card branding label', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            spotterChatConfig: {
                toolResponseCardBrandingLabel: 'MyBrand',
            },
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&toolResponseCardBrandingLabel=MyBrand#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with spotterFileUploadEnabled', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            spotterChatConfig: { spotterFileUploadEnabled: true },
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&spotterFileUploadEnabled=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with enableStarterPrompts', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            spotterChatConfig: { enableStarterPrompts: true },
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&enableStarterPrompts=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with spotterFileUploadFileTypes', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            spotterChatConfig: { spotterFileUploadFileTypes: { types: ['image/png', 'application/pdf'] } },
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
            spotterFileUploadFileTypes: JSON.stringify({ types: ['image/png', 'application/pdf'] }),
        });
    });
    it('should ensure deprecated ConversationEmbed class maintains same functionality as SpotterEmbed', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            runtimeParameters: [
                {
                    name: 'Date Range',
                    value: '30',
                },
            ],
            excludeRuntimeParametersfromURL: false,
        };
        // Test with deprecated class
        const conversationEmbed = new conversation_1.ConversationEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        // Verify it generates the same URL structure as SpotterEmbed
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&param1=Date%20Range&paramVal1=30#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with updated spotter chat prompt', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            updatedSpotterChatPrompt: true,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&updatedSpotterChatPrompt=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with updated spotter chat prompt disabled', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            updatedSpotterChatPrompt: false,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&updatedSpotterChatPrompt=false#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with spotter radiance', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            showSpotterRadiance: true,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&showSpotterRadiance=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with spotter radiance disabled', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            showSpotterRadiance: false,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&showSpotterRadiance=false#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with default query mode set to research', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            defaultQueryMode: conversation_1.SpotterQueryMode.RESEARCH,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&defaultQueryMode=research#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed without a default query mode param when unset', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should not add analystId to the url, it is sent over APP_INIT instead', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            spotterAnalystConfig: {
                analystId: 'analyst-id-1234',
            },
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        expect((0, test_utils_1.getIFrameSrc)()).not.toContain('analystId');
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    describe('spotter chat hiddenActions', () => {
        it.each([
            ['SpotterChatConnectorResources', index_1.Action.SpotterChatConnectorResources],
            ['SpotterChatConnectors', index_1.Action.SpotterChatConnectors],
            ['SpotterChatModeSwitcher', index_1.Action.SpotterChatModeSwitcher],
            ['SpotterAnalystShare', index_1.Action.SpotterAnalystShare],
            ['SpotterAnalystEdit', index_1.Action.SpotterAnalystEdit],
            ['SpotterAnalystCreate', index_1.Action.SpotterAnalystCreate],
            ['SpotterAnalystDelete', index_1.Action.SpotterAnalystDelete],
            ['SpotterAnalystMakeACopy', index_1.Action.SpotterAnalystMakeACopy],
            ['SpotterAnalystSidebar', index_1.Action.SpotterAnalystSidebar],
            ['SpotterAnalystList', index_1.Action.SpotterAnalystList],
            ['SpotterDefaultAnalyst', index_1.Action.SpotterDefaultAnalyst],
        ])('should render with hiddenActions for %s', async (_, action) => {
            const viewConfig = {
                worksheetId: 'worksheetId',
                searchOptions: { searchQuery: 'searchQuery' },
                hiddenActions: [action],
            };
            const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
            await conversationEmbed.render();
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&hideAction=[%22${index_1.Action.ReportError}%22,%22${action}%22]&isSpotterExperienceEnabled=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
        });
        it('should render with multiple spotter chat actions hidden together', async () => {
            const viewConfig = {
                worksheetId: 'worksheetId',
                searchOptions: { searchQuery: 'searchQuery' },
                hiddenActions: [
                    index_1.Action.SpotterChatConnectorResources,
                    index_1.Action.SpotterChatConnectors,
                    index_1.Action.SpotterChatModeSwitcher,
                ],
            };
            const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
            await conversationEmbed.render();
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&hideAction=[%22${index_1.Action.ReportError}%22,%22${index_1.Action.SpotterChatConnectorResources}%22,%22${index_1.Action.SpotterChatConnectors}%22,%22${index_1.Action.SpotterChatModeSwitcher}%22]&isSpotterExperienceEnabled=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
        });
    });
    describe('spotter chat disabledActions', () => {
        it.each([
            ['SpotterChatConnectorResources', index_1.Action.SpotterChatConnectorResources],
            ['SpotterChatConnectors', index_1.Action.SpotterChatConnectors],
            ['SpotterChatModeSwitcher', index_1.Action.SpotterChatModeSwitcher],
            ['SpotterAnalystShare', index_1.Action.SpotterAnalystShare],
            ['SpotterAnalystEdit', index_1.Action.SpotterAnalystEdit],
            ['SpotterAnalystCreate', index_1.Action.SpotterAnalystCreate],
            ['SpotterAnalystDelete', index_1.Action.SpotterAnalystDelete],
            ['SpotterAnalystMakeACopy', index_1.Action.SpotterAnalystMakeACopy],
            ['SpotterAnalystSidebar', index_1.Action.SpotterAnalystSidebar],
            ['SpotterAnalystList', index_1.Action.SpotterAnalystList],
            ['SpotterDefaultAnalyst', index_1.Action.SpotterDefaultAnalyst],
        ])('should render with disabledActions for %s', async (_, action) => {
            const disabledReason = 'testing disabled reason';
            const viewConfig = {
                worksheetId: 'worksheetId',
                searchOptions: { searchQuery: 'searchQuery' },
                disabledActions: [action],
                disabledActionReason: disabledReason,
            };
            const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
            await conversationEmbed.render();
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&${types_1.Param.DisableActions}=[%22${action}%22]&${types_1.Param.DisableActionReason}=${disabledReason}&isSpotterExperienceEnabled=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
        });
        it('should render with multiple spotter chat actions disabled together', async () => {
            const disabledReason = 'not available';
            const viewConfig = {
                worksheetId: 'worksheetId',
                searchOptions: { searchQuery: 'searchQuery' },
                disabledActions: [
                    index_1.Action.SpotterChatConnectorResources,
                    index_1.Action.SpotterChatConnectors,
                    index_1.Action.SpotterChatModeSwitcher,
                ],
                disabledActionReason: disabledReason,
            };
            const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
            await conversationEmbed.render();
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&${types_1.Param.DisableActions}=[%22${index_1.Action.SpotterChatConnectorResources}%22,%22${index_1.Action.SpotterChatConnectors}%22,%22${index_1.Action.SpotterChatModeSwitcher}%22]&${types_1.Param.DisableActionReason}=${disabledReason}&isSpotterExperienceEnabled=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
        });
    });
});
describe('SpotterEmbed APP_INIT embedParams', () => {
    const mockEmbedEventPayload = { type: types_1.EmbedEvent.APP_INIT, data: {} };
    async function getAppInitResponse(viewConfig) {
        var _a;
        const embed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        embed.render();
        const mockPort = { postMessage: jest.fn() };
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.postMessageToParent)((0, test_utils_1.getIFrameEl)().contentWindow, mockEmbedEventPayload, mockPort);
        });
        await (0, test_utils_1.executeAfterWait)(() => { });
        return (_a = mockPort.postMessage.mock.calls[0]) === null || _a === void 0 ? void 0 : _a[0];
    }
    it('should include spotterSidebarConfig in embedParams when spotterSidebarConfig is provided', async () => {
        const response = await getAppInitResponse({
            worksheetId: 'ws1',
            spotterSidebarConfig: {
                enablePastConversationsSidebar: true,
                spotterSidebarTitle: 'My Conversations',
                spotterSidebarDefaultExpanded: true,
            },
        });
        expect(response.data.embedParams.spotterSidebarConfig).toEqual({
            enablePastConversationsSidebar: true,
            spotterSidebarTitle: 'My Conversations',
            spotterSidebarDefaultExpanded: true,
        });
    });
    it('should forward spotterChatPinConfig nested in spotterSidebarConfig', async () => {
        const spotterChatPinConfig = {
            enabled: true,
            pinLabel: 'Pin to top',
            unpinLabel: 'Unpin',
        };
        const response = await getAppInitResponse({
            worksheetId: 'ws1',
            spotterSidebarConfig: {
                enablePastConversationsSidebar: true,
                spotterChatPinConfig,
            },
        });
        expect(response.data.embedParams.spotterSidebarConfig.spotterChatPinConfig).toEqual(spotterChatPinConfig);
    });
    it('should send enableConnectorMarketplace in embedParams.spotterSidebarConfig, not the URL', async () => {
        const response = await getAppInitResponse({
            worksheetId: 'ws1',
            spotterSidebarConfig: {
                enableConnectorMarketplace: true,
            },
        });
        expect(response.data.embedParams.spotterSidebarConfig.enableConnectorMarketplace).toBe(true);
        expect((0, test_utils_1.getIFrameSrc)()).not.toContain('enableConnectorMarketplace');
    });
    it('should send enableSpotterInstructionAndMoreSettings at the top level of embedParams', async () => {
        const response = await getAppInitResponse({
            worksheetId: 'ws1',
            spotterSidebarConfig: {
                enablePastConversationsSidebar: true,
                enableSpotterInstructionAndMoreSettings: true,
            },
        });
        expect(response.data.embedParams.enableSpotterInstructionAndMoreSettings).toBe(true);
        expect(response.data.embedParams.spotterSidebarConfig)
            .not.toHaveProperty('enableSpotterInstructionAndMoreSettings');
    });
    it('should populate enablePastConversationsSidebar from deprecated standalone flag', async () => {
        const response = await getAppInitResponse({
            worksheetId: 'ws1',
            enablePastConversationsSidebar: true,
        });
        expect(response.data.embedParams.spotterSidebarConfig).toEqual({
            enablePastConversationsSidebar: true,
        });
    });
    it('should use spotterSidebarConfig.enablePastConversationsSidebar over deprecated standalone flag', async () => {
        const response = await getAppInitResponse({
            worksheetId: 'ws1',
            enablePastConversationsSidebar: false,
            spotterSidebarConfig: {
                enablePastConversationsSidebar: true,
                spotterSidebarTitle: 'Chats',
            },
        });
        expect(response.data.embedParams.spotterSidebarConfig.enablePastConversationsSidebar).toBe(true);
        expect(response.data.embedParams.spotterSidebarConfig.spotterSidebarTitle).toBe('Chats');
    });
    it('should fall back to deprecated standalone flag when spotterSidebarConfig omits enablePastConversationsSidebar', async () => {
        const response = await getAppInitResponse({
            worksheetId: 'ws1',
            enablePastConversationsSidebar: true,
            spotterSidebarConfig: {
                spotterSidebarTitle: 'My Chats',
            },
        });
        expect(response.data.embedParams.spotterSidebarConfig.enablePastConversationsSidebar).toBe(true);
        expect(response.data.embedParams.spotterSidebarConfig.spotterSidebarTitle).toBe('My Chats');
    });
    it('should not include embedParams when neither spotterSidebarConfig nor standalone flag is set', async () => {
        const response = await getAppInitResponse({ worksheetId: 'ws1' });
        expect(response.data.embedParams).toBeUndefined();
    });
    it('should include spotterAnalystLabel in embedParams.spotterSidebarConfig when set', async () => {
        const response = await getAppInitResponse({
            worksheetId: 'ws1',
            spotterSidebarConfig: {
                spotterAnalystLabel: 'My Analyst',
            },
        });
        expect(response.data.embedParams.spotterSidebarConfig.spotterAnalystLabel).toBe('My Analyst');
    });
    it('should include spotterAnalystsLabel in embedParams.spotterSidebarConfig when set', async () => {
        const response = await getAppInitResponse({
            worksheetId: 'ws1',
            spotterSidebarConfig: {
                spotterAnalystsLabel: 'My Analysts',
            },
        });
        expect(response.data.embedParams.spotterSidebarConfig.spotterAnalystsLabel).toBe('My Analysts');
    });
    it('should call handleError and exclude spotterDocumentationUrl from embedParams when URL is invalid', async () => {
        var _a, _b, _c;
        const embed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), {
            worksheetId: 'ws1',
            spotterSidebarConfig: { spotterDocumentationUrl: 'invalid-url' },
        });
        embed.handleError = jest.fn();
        embed.render();
        const mockPort = { postMessage: jest.fn() };
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.postMessageToParent)((0, test_utils_1.getIFrameEl)().contentWindow, mockEmbedEventPayload, mockPort);
        });
        await (0, test_utils_1.executeAfterWait)(() => { });
        expect(embed.handleError).toHaveBeenCalledWith(expect.objectContaining({
            errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
            message: errors_1.ERROR_MESSAGE.INVALID_SPOTTER_DOCUMENTATION_URL,
            code: types_1.EmbedErrorCodes.INVALID_URL,
        }));
        expect((_c = (_b = (_a = mockPort.postMessage.mock.calls[0]) === null || _a === void 0 ? void 0 : _a[0].data.embedParams) === null || _b === void 0 ? void 0 : _b.spotterSidebarConfig) === null || _c === void 0 ? void 0 : _c.spotterDocumentationUrl).toBeUndefined();
    });
    it('should include spotterShareConversationConfig in embedParams when provided', async () => {
        const response = await getAppInitResponse({
            worksheetId: 'ws1',
            spotterShareConversationConfig: { enableShareConversation: true },
        });
        expect(response.data.embedParams.spotterShareConversationConfig).toEqual({
            enableShareConversation: true,
        });
    });
    it('should pass spotterShareConversationConfig label overrides through embedParams', async () => {
        const spotterShareConversationConfig = {
            enableShareConversation: true,
            spotterShareLabel: 'Share',
            spotterShareModalTitle: 'Share conversation',
        };
        const response = await getAppInitResponse({
            worksheetId: 'ws1',
            spotterShareConversationConfig,
        });
        expect(response.data.embedParams.spotterShareConversationConfig).toEqual(spotterShareConversationConfig);
    });
    it('should include spotterShareConversationConfig alongside spotterSidebarConfig', async () => {
        const response = await getAppInitResponse({
            worksheetId: 'ws1',
            spotterSidebarConfig: { enablePastConversationsSidebar: true },
            spotterShareConversationConfig: { enableShareConversation: true },
        });
        expect(response.data.embedParams.spotterSidebarConfig.enablePastConversationsSidebar).toBe(true);
        expect(response.data.embedParams.spotterShareConversationConfig.enableShareConversation).toBe(true);
    });
    it('should not handle error when neither worksheetId nor dataSources is provided', async () => {
        const viewConfig = {
            searchOptions: {
                searchQuery: 'searchQuery',
            },
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        conversationEmbed.handleError = jest.fn();
        await conversationEmbed.render();
        expect(conversationEmbed.handleError).not.toHaveBeenCalled();
    });
    it('should not handle error when dataSources is an empty array and worksheetId is not provided', async () => {
        const viewConfig = {
            dataSources: [],
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        conversationEmbed.handleError = jest.fn();
        await conversationEmbed.render();
        expect(conversationEmbed.handleError).not.toHaveBeenCalled();
    });
    it('should render without worksheet and dataSources params when neither is provided', async () => {
        const viewConfig = {};
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        const src = (0, test_utils_1.getIFrameSrc)();
        expect(src).not.toContain('worksheet=');
        expect(src).not.toContain('dataSources=');
    });
    it('should not append dataSources to the URL when it is an empty array', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            dataSources: [],
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        expect((0, test_utils_1.getIFrameSrc)()).not.toContain('dataSources=');
    });
    it('should not handle error when dataSources is provided but worksheetId is not', async () => {
        const viewConfig = {
            worksheetId: '',
            dataSources: ['ds-1', 'ds-2'],
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        conversationEmbed.handleError = jest.fn();
        await conversationEmbed.render();
        expect(conversationEmbed.handleError).not.toHaveBeenCalled();
    });
    it('should render the conversation embed with dataSources and no worksheetId in the hash params', async () => {
        const viewConfig = {
            worksheetId: '',
            dataSources: ['ds-1', 'ds-2'],
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true#/embed/insights/conv-assist?dataSources=${encodeURIComponent(JSON.stringify(['ds-1', 'ds-2']))}`);
    });
    it('should prefer dataSources over worksheetId when both are provided', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            dataSources: ['ds-1', 'ds-2'],
            searchOptions: {
                searchQuery: 'searchQuery',
            },
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true#/embed/insights/conv-assist?query=searchQuery&dataSources=${encodeURIComponent(JSON.stringify(['ds-1', 'ds-2']))}`);
    });
    it('should render the conversation embed without searchOptions and worksheetId when neither is set', async () => {
        const viewConfig = {
            worksheetId: '',
            dataSources: ['ds-1'],
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        const src = (0, test_utils_1.getIFrameSrc)();
        expect(src).not.toContain('worksheet=');
        expect(src).not.toContain('query=');
    });
});
describe('SpotterEmbed updatedSpotterExperience', () => {
    it('should render the conversation embed with updated spotter experience', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            updatedSpotterExperience: true,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&updatedSpotterExperience=true#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
    it('should render the conversation embed with updated spotter experience disabled', async () => {
        const viewConfig = {
            worksheetId: 'worksheetId',
            searchOptions: {
                searchQuery: 'searchQuery',
            },
            updatedSpotterExperience: false,
        };
        const conversationEmbed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        await conversationEmbed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}&isSpotterExperienceEnabled=true&updatedSpotterExperience=false#/embed/insights/conv-assist?worksheet=worksheetId&query=searchQuery`);
    });
});
describe('SpotterEmbed APP_INIT starterPrompts', () => {
    const mockEmbedEventPayload = { type: types_1.EmbedEvent.APP_INIT, data: {} };
    async function getAppInitResponse(viewConfig) {
        var _a;
        const embed = new conversation_1.SpotterEmbed((0, test_utils_1.getRootEl)(), viewConfig);
        embed.render();
        const mockPort = { postMessage: jest.fn() };
        await (0, test_utils_1.executeAfterWait)(() => {
            (0, test_utils_1.postMessageToParent)((0, test_utils_1.getIFrameEl)().contentWindow, mockEmbedEventPayload, mockPort);
        });
        await (0, test_utils_1.executeAfterWait)(() => { });
        return (_a = mockPort.postMessage.mock.calls[0]) === null || _a === void 0 ? void 0 : _a[0];
    }
    it('should include starterPrompts in embedParams when configured', async () => {
        const response = await getAppInitResponse({
            worksheetId: 'ws1',
            spotterChatConfig: {
                starterPrompts: {
                    enable: true,
                    quick: {
                        label: 'Quick',
                        questions: [{ label: 'Q1', prompt: 'P1' }],
                    },
                    research: { label: 'Research' },
                    previewData: { label: 'Explore' },
                },
            },
        });
        expect(response.data.embedParams.starterPrompts).toEqual({
            enable: true,
            quick: {
                label: 'Quick',
                questions: [{ label: 'Q1', prompt: 'P1' }],
            },
            research: { label: 'Research' },
            previewData: { label: 'Explore' },
        });
    });
    it('should forward the config as is, the app enforces the limits', async () => {
        const starterPrompts = {
            quick: {
                label: 'L'.repeat(50),
                questions: [
                    { label: 'Q'.repeat(100), prompt: 'P'.repeat(400) },
                    { label: 'Q2', prompt: 'P2' },
                    { label: 'Q3', prompt: 'P3' },
                    { label: 'Q4', prompt: 'P4' },
                    { label: 'Q5', prompt: 'P5' },
                ],
            },
            previewData: { label: 'L'.repeat(50) },
        };
        const response = await getAppInitResponse({
            worksheetId: 'ws1',
            spotterChatConfig: { starterPrompts },
        });
        expect(response.data.embedParams.starterPrompts).toEqual(starterPrompts);
    });
    it('should not include starterPrompts in embedParams when not configured', async () => {
        var _a;
        const response = await getAppInitResponse({ worksheetId: 'ws1' });
        expect((_a = response.data.embedParams) === null || _a === void 0 ? void 0 : _a.starterPrompts).toBeUndefined();
    });
    it('exposes per-pill starter-prompt actions with the strings the app gates on', () => {
        expect(index_1.Action.QuickSearchPill).toBe('quickSearchPill');
        expect(index_1.Action.DeepAnalysisPill).toBe('deepAnalysisPill');
        expect(index_1.Action.DataLiteracyPill).toBe('dataLiteracyPill');
    });
    it('forwards the enable feature flag when disabled', async () => {
        const response = await getAppInitResponse({
            worksheetId: 'ws1',
            spotterChatConfig: {
                starterPrompts: {
                    enable: false,
                    quick: { questions: [{ label: 'Q1', prompt: 'P1' }] },
                },
            },
        });
        expect(response.data.embedParams.starterPrompts).toEqual({
            enable: false,
            quick: { questions: [{ label: 'Q1', prompt: 'P1' }] },
        });
    });
    it('should include spotterAnalystConfig in embedParams when analystId is provided', async () => {
        const response = await getAppInitResponse({
            worksheetId: 'ws1',
            spotterAnalystConfig: { analystId: 'analyst-id-1234' },
        });
        expect(response.data.embedParams.spotterAnalystConfig).toEqual({
            analystId: 'analyst-id-1234',
        });
    });
    it('should include spotterAnalystConfig alongside the other spotter embedParams', async () => {
        const response = await getAppInitResponse({
            worksheetId: 'ws1',
            spotterSidebarConfig: { enablePastConversationsSidebar: true },
            spotterAnalystConfig: { analystId: 'analyst-id-1234' },
        });
        expect(response.data.embedParams.spotterSidebarConfig.enablePastConversationsSidebar).toBe(true);
        expect(response.data.embedParams.spotterAnalystConfig).toEqual({
            analystId: 'analyst-id-1234',
        });
    });
    it('should not include spotterAnalystConfig in embedParams when not configured', async () => {
        var _a;
        const response = await getAppInitResponse({ worksheetId: 'ws1' });
        expect((_a = response.data.embedParams) === null || _a === void 0 ? void 0 : _a.spotterAnalystConfig).toBeUndefined();
    });
    it('should not include spotterAnalystConfig in embedParams when analystId is absent', async () => {
        var _a;
        const response = await getAppInitResponse({
            worksheetId: 'ws1',
            spotterAnalystConfig: {},
        });
        expect((_a = response.data.embedParams) === null || _a === void 0 ? void 0 : _a.spotterAnalystConfig).toBeUndefined();
    });
    it('should include spotterUsageLimitConfig in embedParams when set', async () => {
        const response = await getAppInitResponse({
            worksheetId: 'ws1',
            spotterAnalystConfig: { analystId: 'analyst-id-1234' },
            spotterUsageLimitConfig: { isEnabled: true },
        });
        expect(response.data.embedParams.spotterUsageLimitConfig).toEqual({ isEnabled: true });
        expect(response.data.embedParams.spotterAnalystConfig).toEqual({
            analystId: 'analyst-id-1234',
        });
    });
    it('should not include spotterUsageLimitConfig in embedParams when not configured', async () => {
        var _a;
        const response = await getAppInitResponse({ worksheetId: 'ws1' });
        expect((_a = response.data.embedParams) === null || _a === void 0 ? void 0 : _a.spotterUsageLimitConfig).toBeUndefined();
    });
});
//# sourceMappingURL=conversation.spec.js.map