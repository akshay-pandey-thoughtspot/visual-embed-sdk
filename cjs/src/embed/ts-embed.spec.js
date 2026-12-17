"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultParams = exports.defaultParamsWithoutHiddenActions = void 0;
const tslib_1 = require("tslib");
const utils_1 = require("../utils");
const errors_1 = require("../errors");
const authToken_1 = require("../authToken");
const index_1 = require("../index");
const types_1 = require("../types");
const test_utils_1 = require("../test/test-utils");
const config = tslib_1.__importStar(require("../config"));
const embedConfig = tslib_1.__importStar(require("./embedConfig"));
const tsEmbedInstance = tslib_1.__importStar(require("./ts-embed"));
const ts_embed_1 = require("./ts-embed");
const mixpanelInstance = tslib_1.__importStar(require("../mixpanel-service"));
const authInstance = tslib_1.__importStar(require("../auth"));
const baseInstance = tslib_1.__importStar(require("./base"));
const mixpanel_service_1 = require("../mixpanel-service");
const authService = tslib_1.__importStar(require("../utils/authService"));
const logger_1 = require("../utils/logger");
const package_json_1 = require("../../package.json");
const search_1 = require("./search");
const processTrigger_1 = require("../utils/processTrigger");
const ui_passthrough_contracts_1 = require("../contracts/ui-passthrough-contracts");
const sessionInfoService = tslib_1.__importStar(require("../utils/sessionInfoService"));
const authToken = tslib_1.__importStar(require("../authToken"));
const apiIntercept = tslib_1.__importStar(require("../api-intercept"));
const processData = tslib_1.__importStar(require("../utils/processData"));
jest.mock('../utils/processTrigger');
const mockProcessTrigger = processTrigger_1.processTrigger;
const mockHandleInterceptEvent = jest.spyOn(apiIntercept, 'handleInterceptEvent');
const defaultViewConfig = {
    frameParams: {
        width: 1280,
        height: 720,
    },
};
const pinboardId = 'eca215d4-0d2c-4a55-90e3-d81ef6848ae0';
const liveboardId = 'eca215d4-0d2c-4a55-90e3-d81ef6848ae0';
const tabId1 = 'eca215d4-0d2c-4a55-90e3-d81ef6848ae0';
const tabId2 = 'eca215d4-0d2c-4a55-90e3-d81ef6848ae0';
const thoughtSpotHost = 'tshost';
const defaultParamsPost = '';
exports.defaultParamsWithoutHiddenActions = `hostAppUrl=local-host&viewPortHeight=768&viewPortWidth=1024&sdkVersion=${package_json_1.version}&authType=${index_1.AuthType.None}&blockNonEmbedFullAppAccess=true`;
exports.defaultParams = `&${exports.defaultParamsWithoutHiddenActions}&hideAction=[%22${types_1.Action.ReportError}%22]`;
const hideBydefault = `&hideAction=${(0, test_utils_1.fixedEncodeURI)(JSON.stringify([types_1.Action.ReportError, ...search_1.HiddenActionItemByDefaultForSearchEmbed]))}`;
const defaultParamsWithHiddenActions = exports.defaultParamsWithoutHiddenActions + hideBydefault;
beforeAll(() => {
    jest.spyOn(window, 'alert').mockImplementation(() => { });
});
const customisations = {
    style: {
        customCSS: {},
        customCSSUrl: undefined,
    },
    content: {},
};
const customisationsView = {
    style: {
        customCSS: {},
    },
    content: {
        strings: {
            DATA: 'data',
        },
    },
};
const customVariablesForThirdPartyTools = {
    key1: '!@#',
    key2: '*%^',
};
const getMockAppInitPayload = (data) => {
    const defaultData = {
        customisations,
        authToken: '',
        hostConfig: undefined,
        runtimeFilterParams: null,
        runtimeParameterParams: null,
        hiddenHomeLeftNavItems: [],
        hiddenHomepageModules: [],
        hiddenListColumns: [],
        customActions: [],
        reorderedHomepageModules: [],
        customVariablesForThirdPartyTools,
        interceptTimeout: undefined,
        interceptUrls: [],
        shouldBypassPayloadValidation: undefined,
        useHostEventsV2: undefined,
        embedExpiryInAuthToken: true,
    };
    return {
        type: index_1.EmbedEvent.APP_INIT,
        data: {
            ...defaultData,
            ...data,
        },
    };
};
describe('Unit test case for ts embed', () => {
    const mockMixPanelEvent = jest.spyOn(mixpanelInstance, 'uploadMixpanelEvent');
    beforeEach(() => {
        document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
    });
    afterEach(() => {
        jest.clearAllMocks();
        (0, authToken_1.resetCachedAuthToken)();
    });
    beforeAll(() => {
        jest.spyOn(authInstance, 'postLoginService').mockResolvedValue(undefined);
    });
    describe('Vaidate iframe properties', () => {
        beforeAll(() => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
            });
        });
        test('should set proper allow policies', async () => {
            // we dont have origin specific policies so just checking if
            // policies are ending with ;
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            searchEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                const policiesAdded = iframe.allow.split(' ');
                policiesAdded.forEach((policy) => {
                    expect(policy.endsWith(';')).toBe(true);
                });
            });
        });
        test('should get answer service', async () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            searchEmbed.render();
            mockProcessTrigger.mockResolvedValue({ session: 'test' });
            await (0, test_utils_1.executeAfterWait)(async () => {
                expect(await searchEmbed.getAnswerService()).toBeInstanceOf(index_1.AnswerService);
            });
        });
        test('triggerUIPassThrough with params', async () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            searchEmbed.render();
            mockProcessTrigger.mockResolvedValue({ session: 'test' });
            await (0, test_utils_1.executeAfterWait)(async () => {
                const payload = { newVizName: 'test' };
                await searchEmbed.triggerUIPassThrough(ui_passthrough_contracts_1.UIPassthroughEvent.PinAnswerToLiveboard, payload);
                expect(mockProcessTrigger).toHaveBeenCalledWith((0, test_utils_1.getIFrameEl)(), types_1.HostEvent.UIPassthrough, 'http://tshost', {
                    parameters: payload,
                    type: ui_passthrough_contracts_1.UIPassthroughEvent.PinAnswerToLiveboard,
                }, undefined);
            });
        });
        test('Host event with empty param', async () => {
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId: '123',
                ...defaultViewConfig,
            });
            liveboardEmbed.render();
            mockProcessTrigger.mockResolvedValue({ session: 'test' });
            await (0, test_utils_1.executeAfterWait)(async () => {
                await liveboardEmbed.trigger(types_1.HostEvent.Save);
                expect(mockProcessTrigger).toHaveBeenCalledWith((0, test_utils_1.getIFrameEl)(), types_1.HostEvent.Save, 'http://tshost', {}, undefined);
            });
        });
        test('Host event with falsy param', async () => {
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                liveboardId: '123',
                ...defaultViewConfig,
            });
            liveboardEmbed.render();
            mockProcessTrigger.mockResolvedValue({ session: 'test' });
            await (0, test_utils_1.executeAfterWait)(async () => {
                // `false` is a deliberately off-contract payload here — this
                // asserts raw passthrough to processTrigger, not a real Save
                // payload — so it is cast past the typed `data` parameter.
                await liveboardEmbed.trigger(types_1.HostEvent.Save, false);
                expect(mockProcessTrigger).toHaveBeenCalledWith((0, test_utils_1.getIFrameEl)(), types_1.HostEvent.Save, 'http://tshost', false, undefined);
            });
        });
        test('should set proper height, width and min-height to iframe', async () => {
            // we dont have origin specific policies so just checking if
            // policies are ending with ;
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            searchEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                expect(iframe.style.width).toBe(`${defaultViewConfig.frameParams.width}px`);
                expect(iframe.style.height).toBe(`${defaultViewConfig.frameParams.height}px`);
                expect(iframe.style.minHeight).toBe(`${defaultViewConfig.frameParams.height}px`);
            });
        });
    });
    describe('AuthExpire embedEvent in cookieless authentication authType', () => {
        beforeAll(() => {
            jest.spyOn(authInstance, 'doCookielessTokenAuth').mockResolvedValueOnce(true);
            jest.spyOn(authService, 'verifyTokenService').mockResolvedValueOnce(true);
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                customizations: customisations,
                authType: index_1.AuthType.TrustedAuthTokenCookieless,
                getAuthToken: () => Promise.resolve('test_auth_token2'),
            });
        });
        test('check for new authToken based on getAuthToken function', async () => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.AuthExpire,
                data: {},
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            jest.spyOn(baseInstance, 'notifyAuthFailure');
            jest.spyOn(baseInstance, 'handleAuth');
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(baseInstance.notifyAuthFailure).toHaveBeenCalledWith(authInstance.AuthFailureType.EXPIRY);
                expect(baseInstance.handleAuth).not.toHaveBeenCalled();
                expect(mockPort.postMessage).toHaveBeenCalledWith({
                    type: index_1.EmbedEvent.AuthExpire,
                    data: { authToken: 'test_auth_token2' },
                });
            });
        });
        test('check for new authToken based on getAuthToken function', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                customizations: customisations,
                authType: index_1.AuthType.TrustedAuthToken,
                getAuthToken: () => Promise.resolve('test_auth_token2'),
                autoLogin: true,
            });
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.AuthExpire,
                data: {},
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            jest.spyOn(baseInstance, 'notifyAuthFailure');
            jest.spyOn(baseInstance, 'handleAuth');
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(baseInstance.notifyAuthFailure).toHaveBeenCalledWith(authInstance.AuthFailureType.EXPIRY);
                expect(mockPort.postMessage).not.toHaveBeenCalledWith({
                    type: index_1.EmbedEvent.AuthExpire,
                    data: { authToken: 'test_auth_token2' },
                });
                expect(baseInstance.handleAuth).toHaveBeenCalled();
            });
        });
    });
    describe('GetEmbedConfig event', () => {
        test('responds with the raw init config and raw view config, without login info', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.Basic,
                username: 'tsuser',
                password: 'tspass',
                customizations: customisations,
            });
            const viewConfig = {
                liveboardId,
                frameParams: { width: 100 },
            };
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), viewConfig);
            liveboardEmbed.render();
            const mockPort = { postMessage: jest.fn() };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, { type: index_1.EmbedEvent.GetEmbedConfig, data: {} }, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockPort.postMessage).toHaveBeenCalledWith({
                    type: index_1.EmbedEvent.GetEmbedConfig,
                    data: {
                        // No CONFIG_DEFAULTS merged in, and no auth info.
                        initConfig: {
                            thoughtSpotHost: 'tshost',
                            customizations: customisations,
                        },
                        // No excludeRuntimeFiltersfromURL default.
                        viewConfig: {
                            liveboardId,
                            frameParams: { width: 100 },
                            embedComponentType: 'LiveboardEmbed',
                        },
                    },
                });
            });
        });
    });
    describe('GetEmbedContext event', () => {
        test('responds with the raw configs and an empty authToken when not cookieless', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.Basic,
                username: 'tsuser',
                password: 'tspass',
                customizations: customisations,
            });
            const viewConfig = {
                liveboardId,
                frameParams: { width: 100 },
            };
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), viewConfig);
            liveboardEmbed.render();
            const mockPort = { postMessage: jest.fn() };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, { type: index_1.EmbedEvent.GetEmbedContext, data: {} }, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockPort.postMessage).toHaveBeenCalledWith({
                    type: index_1.EmbedEvent.GetEmbedContext,
                    data: {
                        // No CONFIG_DEFAULTS merged in, and no auth info.
                        initConfig: {
                            thoughtSpotHost: 'tshost',
                            customizations: customisations,
                        },
                        // No excludeRuntimeFiltersfromURL default.
                        viewConfig: {
                            liveboardId,
                            frameParams: { width: 100 },
                            embedComponentType: 'LiveboardEmbed',
                        },
                        // Not cookieless, so no token.
                        authToken: '',
                    },
                });
            });
        });
        test('sends the current auth token for TrustedAuthTokenCookieless', async () => {
            jest.spyOn(authService, 'verifyTokenService').mockResolvedValue(true);
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.TrustedAuthTokenCookieless,
                getAuthToken: () => Promise.resolve('test_auth_token_gec'),
            });
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), { liveboardId });
            liveboardEmbed.render();
            const mockPort = { postMessage: jest.fn() };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, { type: index_1.EmbedEvent.GetEmbedContext, data: {} }, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockPort.postMessage).toHaveBeenCalledWith({
                    type: index_1.EmbedEvent.GetEmbedContext,
                    data: {
                        // getAuthToken stays stripped from the config itself.
                        initConfig: { thoughtSpotHost: 'tshost' },
                        viewConfig: { liveboardId, embedComponentType: 'LiveboardEmbed' },
                        authToken: 'test_auth_token_gec',
                    },
                });
            });
        });
    });
    describe('EmbedContext push on iframe load', () => {
        const pushedContexts = (postMessage) => postMessage.mock.calls
            .filter(([message]) => (message === null || message === void 0 ? void 0 : message.type) === types_1.HostEvent.EmbedContext)
            .map(([message]) => message.data);
        // Renders the embed, then fires the iframe load event, which is
        // when the SDK sends the embed context.
        const renderAndLoad = async (embed) => {
            embed.render();
            let iframe;
            await (0, test_utils_1.executeAfterWait)(() => {
                iframe = (0, test_utils_1.getIFrameEl)();
                expect(iframe).toBeTruthy();
            });
            const postMessage = spy(iframe.contentWindow, 'postMessage');
            iframe.dispatchEvent(new Event('load'));
            return { iframe, postMessage };
        };
        // Undone after each test, so nothing leaks into later suites. A method
        // another suite already mocks keeps its mock, with its implementation
        // put back; only spies created here are restored.
        let cleanups = [];
        const spy = (object, method) => {
            if (jest.isMockFunction(object[method])) {
                const mock = object[method];
                const implementation = mock.getMockImplementation();
                cleanups.push(() => mock.mockImplementation(implementation));
                return mock;
            }
            const instance = jest.spyOn(object, method);
            cleanups.push(() => instance.mockRestore());
            return instance;
        };
        beforeEach(() => {
            (0, authToken_1.resetCachedAuthToken)();
            spy(authService, 'verifyTokenService').mockResolvedValue(true);
        });
        afterEach(() => {
            cleanups.forEach((cleanup) => cleanup());
            cleanups = [];
        });
        test('sends the cookieless token, without getAuthToken in initConfig', async () => {
            const getAuthToken = jest.fn().mockResolvedValue('cookieless_push_token');
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.TrustedAuthTokenCookieless,
                getAuthToken,
            });
            const uploadMixpanelEvent = spy(mixpanelInstance, 'uploadMixpanelEvent');
            const { iframe, postMessage } = await renderAndLoad(new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), { liveboardId }));
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(pushedContexts(postMessage)).toEqual([
                    {
                        initConfig: { thoughtSpotHost: 'tshost' },
                        viewConfig: { liveboardId, embedComponentType: 'LiveboardEmbed' },
                        authToken: 'cookieless_push_token',
                    },
                ]);
            });
            expect(postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: types_1.HostEvent.EmbedContext }), 'http://tshost', []);
            expect(new URL(iframe.src).searchParams.get(types_1.Param.EmbedContext)).toBe('true');
            // Sent by the SDK, not the developer, so not reported as a trigger.
            expect(uploadMixpanelEvent).not.toHaveBeenCalledWith(`${mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_TRIGGER}-${types_1.HostEvent.EmbedContext}`, expect.anything());
        });
        test.each([
            {
                name: 'LiveboardEmbed',
                create: () => new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), { liveboardId }),
            },
            { name: 'AppEmbed', create: () => new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {}) },
        ])('$name sets the embedContext URL flag', async ({ create }) => {
            (0, index_1.init)({ thoughtSpotHost: 'tshost', authType: index_1.AuthType.None });
            create().render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                expect(iframe).toBeTruthy();
                expect(new URL(iframe.src).searchParams.get(types_1.Param.EmbedContext)).toBe('true');
            });
        });
        test('sets no URL flag and sends nothing with disableEmbedContext', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
                disableEmbedContext: true,
            });
            const { iframe, postMessage } = await renderAndLoad(new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), { liveboardId }));
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(pushedContexts(postMessage)).toHaveLength(0);
            });
            expect(new URL(iframe.src).searchParams.has(types_1.Param.EmbedContext)).toBe(false);
        });
        test('still sends the context with an empty token when getting the token fails', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.TrustedAuthTokenCookieless,
                getAuthToken: () => Promise.resolve('unused_token'),
            });
            spy(authToken, 'getAuthenticationToken').mockRejectedValue(new Error('token service down'));
            const loggerError = spy(logger_1.logger, 'error').mockImplementation(() => undefined);
            const { postMessage } = await renderAndLoad(new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), { liveboardId }));
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(pushedContexts(postMessage)).toEqual([
                    expect.objectContaining({ authToken: '' }),
                ]);
            });
            expect(loggerError).toHaveBeenCalledWith('EmbedContext: failed to get auth token, Error : token service down');
        });
    });
    describe('Called Embed event status for start and end', () => {
        beforeAll(() => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
                customizations: customisations,
                customVariablesForThirdPartyTools,
            });
        });
        test('verify Customisations', async () => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.APP_INIT,
                data: {},
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockPort.postMessage).toHaveBeenCalledWith(getMockAppInitPayload({}));
            });
        });
        test('verify Customisations from viewConfig', async () => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.APP_INIT,
                data: {},
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                customizations: customisationsView,
            });
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockPort.postMessage).toHaveBeenCalledWith(getMockAppInitPayload({
                    customisations: customisationsView,
                }));
            });
        });
        test('hide home page modules from view Config should be part of app_init payload', async () => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.APP_INIT,
                data: {},
            };
            const mockedHiddenHomepageModules = [
                types_1.HomepageModule.MyLibrary,
                types_1.HomepageModule.Learning,
            ];
            const searchEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                hiddenHomepageModules: mockedHiddenHomepageModules,
            });
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockPort.postMessage).toHaveBeenCalledWith(getMockAppInitPayload({
                    hiddenHomepageModules: [types_1.HomepageModule.MyLibrary, types_1.HomepageModule.Learning],
                }));
            });
        });
        test('customVariablesForThirdPartyTools should be part of the app_init payload', async () => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.APP_INIT,
                data: {},
            };
            const searchEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
            });
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockPort.postMessage).toHaveBeenCalledWith(getMockAppInitPayload({}));
            });
        });
        test('Reordering the home page modules from view Config should be part of app_init payload', async () => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.APP_INIT,
                data: {},
            };
            const mockedReorderedHomepageModules = [
                types_1.HomepageModule.MyLibrary,
                types_1.HomepageModule.Watchlist,
            ];
            const searchEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                reorderedHomepageModules: mockedReorderedHomepageModules,
            });
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockPort.postMessage).toHaveBeenCalledWith(getMockAppInitPayload({
                    reorderedHomepageModules: [
                        types_1.HomepageModule.MyLibrary,
                        types_1.HomepageModule.Watchlist,
                    ],
                }));
            });
        });
        test('Runtime parameters from view Config should be part of app_init payload when excludeRuntimeParametsfromURL is true', async () => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.APP_INIT,
                data: {},
            };
            const mockRuntimeParameters = [
                {
                    name: 'color',
                    value: 'blue',
                },
            ];
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                excludeRuntimeParametersfromURL: true,
                runtimeParameters: mockRuntimeParameters,
            });
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockPort.postMessage).toHaveBeenCalledWith(getMockAppInitPayload({
                    runtimeParameterParams: 'param1=color&paramVal1=blue',
                }));
            });
        });
        test('Runtime filters from view Config should be part of app_init payload when excludeRuntimeFiltersfromURL is true', async () => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.APP_INIT,
                data: {},
            };
            const mockRuntimeFilters = [
                {
                    columnName: 'color',
                    operator: types_1.RuntimeFilterOp.EQ,
                    values: ['blue'],
                },
            ];
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                excludeRuntimeFiltersfromURL: true,
                runtimeFilters: mockRuntimeFilters,
            });
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockPort.postMessage).toHaveBeenCalledWith(getMockAppInitPayload({
                    runtimeFilterParams: 'col1=color&op1=EQ&val1=blue',
                }));
            });
        });
        test('Runtime filters from view Config should be not part of app_init payload when excludeRuntimeFiltersfromURL is undefined', async () => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.APP_INIT,
                data: {},
            };
            const mockRuntimeFilters = [
                {
                    columnName: 'color',
                    operator: types_1.RuntimeFilterOp.EQ,
                    values: ['blue'],
                },
            ];
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                runtimeFilters: mockRuntimeFilters,
                excludeRuntimeFiltersfromURL: undefined,
            });
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockPort.postMessage).toHaveBeenCalledWith(getMockAppInitPayload({}));
            });
        });
        test('Runtime filters from view Config should not be part of app_init payload when excludeRuntimeFiltersfromURL is false', async () => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.APP_INIT,
                data: {},
            };
            const mockRuntimeFilters = [
                {
                    columnName: 'color',
                    operator: types_1.RuntimeFilterOp.EQ,
                    values: ['blue'],
                },
            ];
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                excludeRuntimeFiltersfromURL: false,
                runtimeFilters: mockRuntimeFilters,
            });
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockPort.postMessage).toHaveBeenCalledWith(getMockAppInitPayload({}));
            });
        });
        test('homeLeftNav from view Config should be part of app_init payload', async () => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.APP_INIT,
                data: {},
            };
            const mockedHiddenHomeLeftNavItems = [
                types_1.HomeLeftNavItem.Home,
                types_1.HomeLeftNavItem.MonitorSubscription,
            ];
            const searchEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                hiddenHomeLeftNavItems: mockedHiddenHomeLeftNavItems,
            });
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockPort.postMessage).toHaveBeenCalledWith(getMockAppInitPayload({
                    hiddenHomeLeftNavItems: [
                        types_1.HomeLeftNavItem.Home,
                        types_1.HomeLeftNavItem.MonitorSubscription,
                    ],
                }));
            });
        });
        test.each([
            ['not set', undefined, true],
            ['false', false, false],
            ['true', true, true],
        ])('embedExpiryInAuthToken is %s when refreshAuthTokenOnNearExpiry is %s', async (_label, refreshAuthTokenOnNearExpiry, expectedEmbedExpiry) => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.APP_INIT,
                data: {},
            };
            const searchEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                refreshAuthTokenOnNearExpiry,
            });
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockPort.postMessage).toHaveBeenCalledWith(getMockAppInitPayload({ embedExpiryInAuthToken: expectedEmbedExpiry }));
            });
        });
        test('when Embed event status have start status', (done) => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.Save,
                data: { answerId: '123' },
                status: 'start',
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            searchEmbed
                .on(index_1.EmbedEvent.Save, (payload) => {
                expect(payload).toEqual(mockEmbedEventPayload);
                done();
            }, { start: true })
                .render();
            (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload);
            });
        });
        test('should not called post message, when Embed event status have start and start option as false', () => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.Save,
                data: { answerId: '123' },
                status: 'start',
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            searchEmbed
                .on(index_1.EmbedEvent.Save, () => {
                logger_1.logger.log('non callable');
            })
                .render();
            (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                iframe.contentWindow.postMessage = jest.fn();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload);
                expect(iframe.contentWindow.postMessage).toHaveBeenCalledTimes(0);
            });
        });
        test('when Embed event status have end status', (done) => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.Save,
                data: { answerId: '123' },
                status: 'end',
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            searchEmbed
                .on(index_1.EmbedEvent.Save, (payload) => {
                expect(payload).toEqual(mockEmbedEventPayload);
                done();
            })
                .render();
            (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload);
            }, 1000);
        });
        test('should not called post message, when Embed event status have end status and start is true', () => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.Save,
                data: { answerId: '123' },
                status: 'end',
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            searchEmbed
                .on(index_1.EmbedEvent.Save, () => {
                logger_1.logger.log('non callable');
            }, { start: true })
                .render();
            (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                iframe.contentWindow.postMessage = jest.fn();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload);
                expect(iframe.contentWindow.postMessage).toHaveBeenCalledTimes(0);
            }, 1000);
        });
        test('should remove event listener when called off method', async () => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.Save,
                data: { answerId: '123' },
                status: 'end',
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            const mockFn = jest.fn();
            searchEmbed.on(index_1.EmbedEvent.Save, mockFn).render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload);
            });
            searchEmbed.off(index_1.EmbedEvent.Save, mockFn);
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload);
            });
            expect(mockFn).toHaveBeenCalledTimes(1);
        });
    });
    describe('Appinit embedEvent in cookieless authentication authType', () => {
        beforeAll(() => {
            jest.spyOn(authInstance, 'doCookielessTokenAuth').mockResolvedValueOnce(true);
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                customizations: customisations,
                authType: index_1.AuthType.TrustedAuthTokenCookieless,
                getAuthToken: () => Promise.resolve('test_auth_token1'),
            });
        });
        afterEach(() => {
            baseInstance.reset();
        });
        test('check for authToken based on getAuthToken function', async () => {
            const a = jest.spyOn(authService, 'verifyTokenService');
            a.mockResolvedValue(true);
            // authVerifyMock.mockResolvedValue(true);
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.APP_INIT,
                data: {},
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockPort.postMessage).toHaveBeenCalledWith(getMockAppInitPayload({
                    authToken: 'test_auth_token1',
                    customVariablesForThirdPartyTools: {},
                }));
            });
            jest.spyOn(authService, 'verifyTokenService').mockClear();
        });
    });
    describe('StringIDs and StringIDsUrl in customisations', () => {
        const customisationWithStringIds = {
            style: {
                customCSS: {},
            },
            content: {
                strings: {
                    Liveboard: 'Dashboard',
                },
                stringIDsUrl: 'https://sample-string-ids-url.com',
                stringIDs: {
                    'liveboard.header.title': 'Dashboard name',
                },
            },
        };
        beforeEach(() => {
            jest.spyOn(authInstance, 'doCookielessTokenAuth').mockResolvedValueOnce(true);
            jest.spyOn(authService, 'verifyTokenService').mockResolvedValue(true);
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                customizations: customisationWithStringIds,
                authType: index_1.AuthType.TrustedAuthTokenCookieless,
                getAuthToken: () => Promise.resolve('test_auth_token1'),
            });
        });
        afterEach(() => {
            baseInstance.reset();
            jest.clearAllMocks();
        });
        test('should pass stringIDsUrl and stringIDs in customisations during APP_INIT', async () => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.APP_INIT,
                data: {},
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                expect(iframe.src).toContain('overrideStringIDsUrl=https://sample-string-ids-url.com');
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockPort.postMessage).toHaveBeenCalledWith(getMockAppInitPayload({
                    customisations: {
                        content: {
                            strings: {
                                Liveboard: 'Dashboard',
                            },
                            stringIDsUrl: 'https://sample-string-ids-url.com',
                            stringIDs: {
                                'liveboard.header.title': 'Dashboard name',
                            },
                        },
                        style: {
                            customCSS: {},
                            customCSSUrl: undefined,
                        },
                    },
                    authToken: 'test_auth_token1',
                    customVariablesForThirdPartyTools: {},
                }));
                const customisationContent = mockPort.postMessage.mock.calls[0][0].data.customisations.content;
                expect(customisationContent.stringIDsUrl).toBe('https://sample-string-ids-url.com');
                expect(customisationContent.stringIDs).toEqual({
                    'liveboard.header.title': 'Dashboard name',
                });
            });
        });
        test('should allow passing exposeTranslationIDs in viewConfig', async () => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.APP_INIT,
                data: {},
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                exposeTranslationIDs: true,
            });
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                expect(iframe.src).toContain('exposeTranslationIDs=true');
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
        });
    });
    describe('getDefaultAppInitData with CustomActionsValidationResult', () => {
        beforeEach(() => {
            jest.spyOn(authInstance, 'doCookielessTokenAuth').mockResolvedValueOnce(true);
            jest.spyOn(authService, 'verifyTokenService').mockResolvedValue(true);
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.TrustedAuthTokenCookieless,
                getAuthToken: () => Promise.resolve('test_auth_token1'),
            });
        });
        afterEach(() => {
            baseInstance.reset();
            jest.clearAllMocks();
        });
        test('should handle valid custom actions and sort them by name in getDefaultAppInitData', async () => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.APP_INIT,
                data: {},
            };
            // Create a SearchEmbed with valid custom actions to test
            // CustomActionsValidationResult
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                customActions: [
                    {
                        id: 'action1',
                        name: 'Valid Action',
                        target: types_1.CustomActionTarget.LIVEBOARD,
                        position: types_1.CustomActionsPosition.PRIMARY,
                        metadataIds: { liveboardIds: ['lb123'] },
                    },
                    {
                        id: 'action2',
                        name: 'Another Valid Action',
                        target: types_1.CustomActionTarget.VIZ,
                        position: types_1.CustomActionsPosition.MENU,
                        metadataIds: { vizIds: ['viz456'] },
                    },
                ],
            });
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockPort.postMessage).toHaveBeenCalledWith(getMockAppInitPayload({
                    customisations: {
                        content: {},
                        style: {
                            customCSS: {},
                            customCSSUrl: undefined,
                        },
                    },
                    authToken: 'test_auth_token1',
                    customActions: [
                        {
                            id: 'action2',
                            name: 'Another Valid Action',
                            target: types_1.CustomActionTarget.VIZ,
                            position: types_1.CustomActionsPosition.MENU,
                            metadataIds: { vizIds: ['viz456'] },
                        },
                        {
                            id: 'action1',
                            name: 'Valid Action',
                            target: types_1.CustomActionTarget.LIVEBOARD,
                            position: types_1.CustomActionsPosition.PRIMARY,
                            metadataIds: { liveboardIds: ['lb123'] },
                        },
                    ],
                    customVariablesForThirdPartyTools: {},
                }));
                // Verify that CustomActionsValidationResult structure is
                // correct
                const appInitData = mockPort.postMessage.mock.calls[0][0].data;
                expect(appInitData.customActions).toHaveLength(2);
                expect(appInitData.customActions).toEqual(expect.arrayContaining([
                    expect.objectContaining({
                        id: 'action1',
                        name: 'Valid Action',
                        target: types_1.CustomActionTarget.LIVEBOARD,
                        position: types_1.CustomActionsPosition.PRIMARY,
                    }),
                    expect.objectContaining({
                        id: 'action2',
                        name: 'Another Valid Action',
                        target: types_1.CustomActionTarget.VIZ,
                        position: types_1.CustomActionsPosition.MENU,
                    }),
                ]));
                // Verify actions are sorted by name (alphabetically)
                expect(appInitData.customActions[0].name).toBe('Another Valid Action');
                expect(appInitData.customActions[1].name).toBe('Valid Action');
            });
        });
    });
    describe('Token fetch fails in cookieless authentication authType', () => {
        beforeEach(() => {
            jest.spyOn(authInstance, 'doCookielessTokenAuth').mockResolvedValueOnce(true);
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                customizations: customisations,
                authType: index_1.AuthType.TrustedAuthTokenCookieless,
                getAuthToken: () => Promise.reject(),
            });
            jest.spyOn(logger_1.logger, 'error').mockImplementation(() => { });
        });
        afterEach(() => {
            jest.clearAllMocks();
            baseInstance.reset();
        });
        test('should show login failure message if token failed during app_init', async () => {
            const a = jest.spyOn(authService, 'verifyTokenService');
            a.mockResolvedValue(true);
            // authVerifyMock.mockResolvedValue(true);
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.APP_INIT,
                data: {},
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockPort.postMessage).not.toHaveBeenCalled();
                expect((0, test_utils_1.getRootEl)().innerHTML).toContain('Not logged in');
            });
            jest.spyOn(authService, 'verifyTokenService').mockClear();
        });
        test('should show login failure message if token failed during app_init prerender', async () => {
            const a = jest.spyOn(authService, 'verifyTokenService');
            a.mockResolvedValue(true);
            // authVerifyMock.mockResolvedValue(true);
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.APP_INIT,
                data: {},
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                preRenderId: 'test',
            });
            searchEmbed.preRender();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            const preRenderWrapper = document.getElementById('tsEmbed-pre-render-wrapper-test');
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockPort.postMessage).not.toHaveBeenCalled();
                expect(preRenderWrapper.innerHTML).toContain('Not logged in');
            });
            jest.spyOn(authService, 'verifyTokenService').mockClear();
        });
        test('should show login failure message if update token failed', async () => {
            const a = jest.spyOn(authService, 'verifyTokenService');
            a.mockResolvedValue(true);
            // authVerifyMock.mockResolvedValue(true);
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.AuthExpire,
                data: {},
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            jest.spyOn(baseInstance, 'notifyAuthFailure');
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            const loggerSpy = jest.spyOn(logger_1.logger, 'error').mockImplementation(() => { });
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect((0, test_utils_1.getRootEl)().innerHTML).toContain('Not logged in');
                expect(baseInstance.notifyAuthFailure).toHaveBeenCalledWith(authInstance.AuthFailureType.EXPIRY);
                expect(loggerSpy).toHaveBeenCalledTimes(1);
            });
            jest.spyOn(authService, 'verifyTokenService').mockClear();
            jest.spyOn(baseInstance, 'notifyAuthFailure').mockClear();
        });
        test('should show login failure message if update token failed prerender', async () => {
            const a = jest.spyOn(authService, 'verifyTokenService');
            a.mockResolvedValue(true);
            // authVerifyMock.mockResolvedValue(true);
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.AuthExpire,
                data: {},
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                preRenderId: 'test',
            });
            jest.spyOn(baseInstance, 'notifyAuthFailure');
            searchEmbed.preRender();
            const loggerSpy = jest.spyOn(logger_1.logger, 'error').mockImplementation(() => { });
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            const preRenderWrapper = document.getElementById('tsEmbed-pre-render-wrapper-test');
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(preRenderWrapper.innerHTML).toContain('Not logged in');
                expect(baseInstance.notifyAuthFailure).toHaveBeenCalledWith(authInstance.AuthFailureType.EXPIRY);
                expect(loggerSpy).toHaveBeenCalledTimes(1);
            });
            jest.spyOn(authService, 'verifyTokenService').mockClear();
            jest.spyOn(baseInstance, 'notifyAuthFailure').mockClear();
        });
    });
    describe('AuthExpire embedEvent in TrustedAuthToken authType', () => {
        afterEach(() => {
            // clearAllMocks leaves these spies installed, so the next
            // test's init() call to handleAuth would be recorded on them.
            // Guarded: a test that fails before spying would otherwise
            // throw here and hide the real failure.
            if (jest.isMockFunction(baseInstance.handleAuth)) {
                jest.mocked(baseInstance.handleAuth).mockRestore();
            }
            if (jest.isMockFunction(baseInstance.notifyAuthFailure)) {
                jest.mocked(baseInstance.notifyAuthFailure).mockRestore();
            }
        });
        test('AutoLogin true scenario', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                customizations: customisations,
                authType: index_1.AuthType.TrustedAuthToken,
                username: 'tsadmin',
                getAuthToken: () => Promise.resolve('test_auth_token3'),
                autoLogin: true,
            });
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.AuthExpire,
                data: {},
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            jest.spyOn(baseInstance, 'notifyAuthFailure');
            jest.spyOn(baseInstance, 'handleAuth');
            searchEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(baseInstance.notifyAuthFailure).toHaveBeenCalledWith(authInstance.AuthFailureType.EXPIRY);
                expect(baseInstance.handleAuth).toHaveBeenCalled();
            });
        });
        test('AutoLogin false scenario', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                customizations: customisations,
                authType: index_1.AuthType.TrustedAuthToken,
                username: 'tsadmin',
                getAuthToken: () => Promise.resolve('test_auth_token4'),
            });
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.AuthExpire,
                data: {},
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            jest.spyOn(baseInstance, 'notifyAuthFailure');
            jest.spyOn(baseInstance, 'handleAuth');
            searchEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(baseInstance.notifyAuthFailure).toHaveBeenCalledWith(authInstance.AuthFailureType.EXPIRY);
                expect(baseInstance.handleAuth).not.toHaveBeenCalled();
            });
        });
    });
    describe('when thoughtSpotHost have value and authPromise return response true/false', () => {
        beforeAll(() => {
            (0, index_1.init)({
                thoughtSpotHost,
                authType: index_1.AuthType.None,
                loginFailedMessage: 'Failed to Login',
            });
        });
        const setup = async (isLoggedIn = false) => {
            jest.spyOn(window, 'addEventListener').mockImplementationOnce((event, handler, options) => {
                handler({
                    data: { type: 'xyz' },
                    ports: [3000],
                    source: null,
                });
            });
            const iFrame = document.createElement('div');
            jest.spyOn(baseInstance, 'getAuthPromise').mockResolvedValueOnce(isLoggedIn);
            const tsEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {});
            iFrame.contentWindow = null;
            tsEmbed.on(index_1.EmbedEvent.CustomAction, jest.fn());
            jest.spyOn(iFrame, 'addEventListener').mockImplementationOnce((event, handler, options) => {
                handler({});
            });
            jest.spyOn(document, 'createElement').mockReturnValueOnce(iFrame);
            await tsEmbed.render();
        };
        test('mixpanel should call with VISUAL_SDK_RENDER_COMPLETE', async () => {
            await setup(true);
            expect(mockMixPanelEvent).toHaveBeenCalledWith(mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_RENDER_START);
            expect(mockMixPanelEvent).toHaveBeenCalledWith(mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_RENDER_COMPLETE, expect.objectContaining({
                elWidth: 0,
                elHeight: 0,
            }));
        });
        test('should send visual-sdk-init-actions with configured actions, [] when unused', async () => {
            await new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
                hiddenActions: [types_1.Action.Download],
                disabledActions: [types_1.Action.Edit],
            }).render();
            expect(mockMixPanelEvent).toHaveBeenCalledWith(mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_INIT_ACTIONS, expect.objectContaining({
                hiddenActions: [types_1.Action.Download],
                visibleActions: [],
                disabledActions: [types_1.Action.Edit],
            }));
            mockMixPanelEvent.mockClear();
            await new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
                visibleActions: [types_1.Action.Save],
            }).render();
            expect(mockMixPanelEvent).toHaveBeenCalledWith(mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_INIT_ACTIONS, expect.objectContaining({
                hiddenActions: [],
                visibleActions: [types_1.Action.Save],
                disabledActions: [],
            }));
        });
        test('should send visual-sdk-customizations with the customization keys', async () => {
            await new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
                customizations: {
                    style: { customCSS: { variables: { '--ts-var-root-background': '#f6f6f6' } } },
                },
            }).render();
            expect(mockMixPanelEvent).toHaveBeenCalledWith(mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_CUSTOMIZATIONS, expect.objectContaining({
                cssVariableKeys: ['--ts-var-root-background'],
                stringKeys: [],
            }));
        });
        test('Should remove prefetch iframe', async () => {
            await setup(true);
            const prefetchIframe = document.querySelectorAll('.prefetchIframe');
            expect(prefetchIframe.length).toBe(0);
        });
        test('Should render failure when login fails', async () => {
            await setup(false);
            expect((0, test_utils_1.getRootEl)().innerHTML).toContain('Failed to Login');
        });
    });
    describe('Trigger infoSuccess event on iframe load', () => {
        beforeAll(() => {
            jest.clearAllMocks();
            (0, index_1.init)({
                thoughtSpotHost,
                authType: index_1.AuthType.None,
                loginFailedMessage: 'Failed to Login',
            });
        });
        const setup = async (isLoggedIn = false, overrideOrgId = undefined) => {
            jest.spyOn(window, 'addEventListener').mockImplementationOnce((event, handler, options) => {
                handler({
                    data: { type: 'xyz' },
                    ports: [3000],
                    source: null,
                });
            });
            mockProcessTrigger.mockResolvedValueOnce({ session: 'test' });
            // resetCachedPreauthInfo();
            let mockGetPreauthInfo = null;
            if (overrideOrgId) {
                mockGetPreauthInfo = jest
                    .spyOn(sessionInfoService, 'getPreauthInfo')
                    .mockImplementation(jest.fn());
            }
            const mockPreauthInfoFetch = jest
                .spyOn(authService, 'fetchPreauthInfoService')
                .mockResolvedValueOnce({
                ok: true,
                headers: new Headers({ 'content-type': 'application/json' }),
                json: async () => ({
                    info: {
                        configInfo: {
                            mixpanelConfig: {
                                devSdkKey: 'devSdkKey',
                            },
                        },
                        userGUID: 'userGUID',
                    },
                }), // Mock JSON response
            });
            const iFrame = document.createElement('div');
            jest.spyOn(baseInstance, 'getAuthPromise').mockResolvedValueOnce(isLoggedIn);
            const tsEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
                overrideOrgId,
            });
            iFrame.contentWindow = {
                postMessage: jest.fn(),
            };
            tsEmbed.on(index_1.EmbedEvent.CustomAction, jest.fn());
            jest.spyOn(iFrame, 'addEventListener').mockImplementationOnce((event, handler, options) => {
                handler({});
            });
            jest.spyOn(document, 'createElement').mockReturnValueOnce(iFrame);
            await tsEmbed.render();
            return {
                mockPreauthInfoFetch,
                mockGetPreauthInfo,
                iFrame,
            };
        };
        test('should call InfoSuccess Event on preauth call success', async () => {
            const { mockPreauthInfoFetch, iFrame } = await setup(true);
            expect(mockPreauthInfoFetch).toHaveBeenCalledTimes(1);
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockProcessTrigger).toHaveBeenCalledWith(iFrame, types_1.HostEvent.InfoSuccess, 'http://tshost', expect.objectContaining({ info: expect.any(Object) }), undefined);
            });
        });
        test('sends EmbedContext and sets its URL flag for SearchEmbed', async () => {
            const { iFrame } = await setup(true);
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockProcessTrigger).toHaveBeenCalledWith(iFrame, types_1.HostEvent.InfoSuccess, 'http://tshost', expect.anything(), undefined);
            });
            const pushed = iFrame.contentWindow.postMessage.mock.calls.filter(([message]) => (message === null || message === void 0 ? void 0 : message.type) === types_1.HostEvent.EmbedContext);
            expect(pushed).toHaveLength(1);
            expect(new URL(iFrame.src).searchParams.get(types_1.Param.EmbedContext)).toBe('true');
        });
        test('should not call InfoSuccess Event if overrideOrgId is true', async () => {
            const { mockGetPreauthInfo } = await setup(true, 123);
            expect(mockGetPreauthInfo).toHaveBeenCalledTimes(0);
        });
        test('should NOT trigger InfoSuccess when getPreauthInfo resolves with no .info field', async () => {
            jest.spyOn(window, 'addEventListener').mockImplementationOnce((event, handler) => {
                handler({
                    data: { type: 'xyz' },
                    ports: [3000],
                    source: null,
                });
            });
            mockProcessTrigger.mockResolvedValueOnce({ session: 'test' });
            jest.spyOn(authService, 'fetchPreauthInfoService').mockResolvedValueOnce({
                ok: true,
                headers: new Headers({ 'content-type': 'application/json' }),
                json: async () => ({}), // no .info field
            });
            const iFrame = document.createElement('div');
            jest.spyOn(baseInstance, 'getAuthPromise').mockResolvedValueOnce(true);
            const tsEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {});
            iFrame.contentWindow = { postMessage: jest.fn() };
            jest.spyOn(iFrame, 'addEventListener').mockImplementationOnce((event, handler) => { handler({}); });
            jest.spyOn(document, 'createElement').mockReturnValueOnce(iFrame);
            await tsEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const infoSuccessCall = mockProcessTrigger.mock.calls.find((call) => call[1] === types_1.HostEvent.InfoSuccess);
                expect(infoSuccessCall).toBeUndefined();
            });
        });
    });
    describe('Preauth Cache for FullAppEmbed with PrimaryNavBar', () => {
        beforeAll(() => {
            jest.clearAllMocks();
            (0, index_1.init)({
                thoughtSpotHost,
                authType: index_1.AuthType.None,
            });
        });
        afterEach(() => {
            jest.clearAllMocks();
        });
        afterAll(() => {
            jest.clearAllMocks();
        });
        const setupPreauthTest = async (embedType, showPrimaryNavbar, overrideOrgId, disablePreauthCache) => {
            jest.spyOn(window, 'addEventListener').mockImplementationOnce((event, handler, options) => {
                handler({
                    data: { type: 'xyz' },
                    ports: [3000],
                    source: null,
                });
            });
            mockProcessTrigger.mockResolvedValueOnce({ session: 'test' });
            jest.spyOn(baseInstance, 'getAuthPromise').mockResolvedValueOnce(true);
            let mockGetPreauthInfo = null;
            // Determine if preauth cache should be enabled
            const isAppEmbedWithPrimaryNavbar = embedType === 'AppEmbed' && showPrimaryNavbar === true;
            const shouldDisableCache = overrideOrgId || disablePreauthCache || isAppEmbedWithPrimaryNavbar;
            if (shouldDisableCache) {
                mockGetPreauthInfo = jest
                    .spyOn(sessionInfoService, 'getPreauthInfo')
                    .mockImplementation(jest.fn());
            }
            else {
                mockGetPreauthInfo = jest
                    .spyOn(sessionInfoService, 'getPreauthInfo')
                    .mockResolvedValue({ info: { test: 'data' } });
            }
            const mockPreauthInfoFetch = jest
                .spyOn(authService, 'fetchPreauthInfoService')
                .mockResolvedValueOnce({
                ok: true,
                headers: new Headers({ 'content-type': 'application/json' }),
                json: async () => ({
                    info: { test: 'data' },
                }),
            });
            const viewConfig = {
                frameParams: { width: 1280, height: 720 },
            };
            if (showPrimaryNavbar !== undefined) {
                viewConfig.showPrimaryNavbar = showPrimaryNavbar;
            }
            if (overrideOrgId !== undefined) {
                viewConfig.overrideOrgId = overrideOrgId;
            }
            // Mock getEmbedConfig for disablePreauthCache
            if (disablePreauthCache !== undefined) {
                jest.spyOn(embedConfig, 'getEmbedConfig').mockReturnValueOnce({
                    thoughtSpotHost,
                    authType: index_1.AuthType.None,
                    disablePreauthCache,
                });
            }
            let embed;
            if (embedType === 'AppEmbed') {
                embed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), viewConfig);
            }
            else {
                embed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), viewConfig);
            }
            const iFrame = document.createElement('div');
            iFrame.contentWindow = {
                postMessage: jest.fn(),
            };
            jest.spyOn(iFrame, 'addEventListener').mockImplementationOnce((event, handler, options) => {
                handler({});
            });
            jest.spyOn(document, 'createElement').mockReturnValueOnce(iFrame);
            await embed.render();
            return {
                embed,
                mockGetPreauthInfo,
                mockPreauthInfoFetch,
                iFrame,
            };
        };
        test('should disable preauth cache for FullAppEmbed with showPrimaryNavbar = true (default)', async () => {
            const { mockGetPreauthInfo } = await setupPreauthTest('AppEmbed', true);
            // Wait for any async operations
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockGetPreauthInfo).toHaveBeenCalledTimes(0);
            });
        });
        test('should enable preauth cache for FullAppEmbed with showPrimaryNavbar = undefined (no longer defaults to true)', async () => {
            const { mockGetPreauthInfo } = await setupPreauthTest('AppEmbed', undefined);
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockGetPreauthInfo).toHaveBeenCalledTimes(1);
                expect(mockProcessTrigger).toHaveBeenCalledWith(expect.any(Object), types_1.HostEvent.InfoSuccess, 'http://tshost', expect.objectContaining({ info: expect.any(Object) }), undefined);
            });
        });
        test('should enable preauth cache for FullAppEmbed with showPrimaryNavbar = false', async () => {
            const { mockGetPreauthInfo } = await setupPreauthTest('AppEmbed', false);
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockGetPreauthInfo).toHaveBeenCalledTimes(1);
                expect(mockProcessTrigger).toHaveBeenCalledWith(expect.any(Object), types_1.HostEvent.InfoSuccess, 'http://tshost', expect.objectContaining({ info: expect.any(Object) }), undefined);
            });
        });
        test('should enable preauth cache for SearchEmbed regardless of showPrimaryNavbar', async () => {
            const { mockGetPreauthInfo } = await setupPreauthTest('SearchEmbed', true);
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockGetPreauthInfo).toHaveBeenCalledTimes(1);
                expect(mockProcessTrigger).toHaveBeenCalledWith(expect.any(Object), types_1.HostEvent.InfoSuccess, 'http://tshost', expect.objectContaining({ info: expect.any(Object) }), undefined);
            });
        });
        test('should enable preauth cache for SearchEmbed (verifies fix for embed type regression)', async () => {
            const { mockGetPreauthInfo } = await setupPreauthTest('SearchEmbed', false);
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockGetPreauthInfo).toHaveBeenCalledTimes(1);
                expect(mockProcessTrigger).toHaveBeenCalledWith(expect.any(Object), types_1.HostEvent.InfoSuccess, 'http://tshost', expect.objectContaining({ info: expect.any(Object) }), undefined);
            });
        });
        test('should disable preauth cache for FullAppEmbed with overrideOrgId (combined condition)', async () => {
            const { mockGetPreauthInfo } = await setupPreauthTest('AppEmbed', false, 123);
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockGetPreauthInfo).toHaveBeenCalledTimes(0);
            });
        });
        test('should disable preauth cache for FullAppEmbed with disablePreauthCache = true', async () => {
            const { mockGetPreauthInfo } = await setupPreauthTest('AppEmbed', false, undefined, true);
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockGetPreauthInfo).toHaveBeenCalledTimes(0);
            });
        });
    });
    describe('isFullAppEmbedWithVisiblePrimaryNavbar helper method', () => {
        beforeAll(() => {
            (0, index_1.init)({
                thoughtSpotHost,
                authType: index_1.AuthType.None,
            });
        });
        afterEach(() => {
            jest.clearAllMocks();
        });
        test('should return true for AppEmbed with showPrimaryNavbar = true', () => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), { showPrimaryNavbar: true });
            expect(appEmbed['isFullAppEmbedWithVisiblePrimaryNavbar']()).toBe(true);
        });
        test('should return false for AppEmbed with showPrimaryNavbar = undefined (no longer defaults to true)', () => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {});
            expect(appEmbed['isFullAppEmbedWithVisiblePrimaryNavbar']()).toBe(false);
        });
        test('should return false for AppEmbed with showPrimaryNavbar = false', () => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), { showPrimaryNavbar: false });
            expect(appEmbed['isFullAppEmbedWithVisiblePrimaryNavbar']()).toBe(false);
        });
        test('should return false for SearchEmbed (not FullAppEmbed)', () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {});
            expect(searchEmbed['isFullAppEmbedWithVisiblePrimaryNavbar']()).toBe(false);
        });
        test('should return false for LiveboardEmbed (not FullAppEmbed)', () => {
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), { liveboardId: 'test-id' });
            expect(liveboardEmbed['isFullAppEmbedWithVisiblePrimaryNavbar']()).toBe(false);
        });
    });
    describe('when thoughtSpotHost have value and authPromise return error', () => {
        beforeAll(() => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
            });
        });
        beforeEach(async () => {
            jest.spyOn(baseInstance, 'getAuthPromise').mockRejectedValueOnce(false);
            const tsEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {});
            const iFrame = document.createElement('div');
            iFrame.contentWindow = null;
            jest.spyOn(document, 'createElement').mockReturnValueOnce(iFrame);
            jest.spyOn(logger_1.logger, 'error');
            await tsEmbed.render();
        });
        test('mixpanel should call with VISUAL_SDK_RENDER_FAILED', () => {
            expect(mockMixPanelEvent).toHaveBeenCalledWith(mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_RENDER_START);
            expect(mockMixPanelEvent).toHaveBeenCalledWith(mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_RENDER_FAILED, {
                error: 'false',
            });
        });
    });
    describe('when thoughtSpotHost have value and authPromise resolves false', () => {
        beforeEach(() => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
            });
            jest.spyOn(logger_1.logger, 'error').mockImplementation(jest.fn());
        });
        test('should fire EmbedEvent.Error with LOGIN_FAILED', async () => {
            jest.spyOn(baseInstance, 'getAuthPromise').mockResolvedValueOnce(false);
            const tsEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {});
            const onError = jest.fn();
            tsEmbed.on(index_1.EmbedEvent.Error, onError);
            await tsEmbed.render();
            expect(onError).toHaveBeenCalledWith(expect.objectContaining({
                errorType: types_1.ErrorDetailsTypes.API,
                code: types_1.EmbedErrorCodes.LOGIN_FAILED,
                severity: types_1.EmbedErrorSeverity.SEV1,
                message: errors_1.ERROR_MESSAGE.LOGIN_FAILED,
            }), expect.anything());
            expect((0, test_utils_1.getIFrameEl)()).toBeFalsy();
        });
        test('should release the render queue when queueMultiRenders is enabled', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
                queueMultiRenders: true,
            });
            const authSpy = jest
                .spyOn(baseInstance, 'getAuthPromise')
                .mockResolvedValueOnce(false)
                .mockResolvedValueOnce(false);
            const firstEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {});
            const secondEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl2)(), {});
            const onSecondError = jest.fn();
            secondEmbed.on(index_1.EmbedEvent.Error, onSecondError);
            let timer;
            const timeout = new Promise((res) => {
                timer = setTimeout(() => res('timeout'), 1000);
            });
            const result = await Promise.race([
                Promise.all([firstEmbed.render(), secondEmbed.render()]),
                timeout,
            ]);
            clearTimeout(timer);
            authSpy.mockRestore();
            expect(result).not.toBe('timeout');
            expect(onSecondError).toHaveBeenCalledWith(expect.objectContaining({ code: types_1.EmbedErrorCodes.LOGIN_FAILED }), expect.anything());
        });
    });
    describe('when visible actions are set', () => {
        test('should throw error when there are both visible and hidden actions - pinboard', async () => {
            jest.spyOn(logger_1.logger, 'error');
            const pinboardEmbed = new index_1.PinboardEmbed((0, test_utils_1.getRootEl)(), {
                hiddenActions: [types_1.Action.DownloadAsCsv],
                visibleActions: [types_1.Action.DownloadAsCsv],
                ...defaultViewConfig,
                pinboardId,
            });
            await pinboardEmbed.render();
            expect(pinboardEmbed['isError']).toBe(true);
            expect(logger_1.logger.error).toHaveBeenCalledWith({
                errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
                message: errors_1.ERROR_MESSAGE.CONFLICTING_ACTIONS_CONFIG,
                code: types_1.EmbedErrorCodes.CONFLICTING_ACTIONS_CONFIG,
                error: errors_1.ERROR_MESSAGE.CONFLICTING_ACTIONS_CONFIG,
            });
        });
        test('should not throw error when there are only visible or hidden actions - pinboard', async () => {
            const pinboardEmbed = new index_1.PinboardEmbed((0, test_utils_1.getRootEl)(), {
                hiddenActions: [types_1.Action.DownloadAsCsv],
                ...defaultViewConfig,
                pinboardId,
            });
            pinboardEmbed.render();
            expect(pinboardEmbed['isError']).toBe(false);
        });
        /**
         *
         * @param hiddenActions
         * @param visibleActions
         */
        async function testActionsForLiveboards(hiddenActions, visibleActions) {
            jest.spyOn(logger_1.logger, 'error');
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                hiddenActions,
                visibleActions,
                ...defaultViewConfig,
                liveboardId,
            });
            await liveboardEmbed.render();
            expect(liveboardEmbed['isError']).toBe(true);
            expect(logger_1.logger.error).toHaveBeenCalledWith({
                errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
                message: errors_1.ERROR_MESSAGE.CONFLICTING_ACTIONS_CONFIG,
                code: types_1.EmbedErrorCodes.CONFLICTING_ACTIONS_CONFIG,
                error: errors_1.ERROR_MESSAGE.CONFLICTING_ACTIONS_CONFIG,
            });
        }
        test('should throw error when there are both visible and hidden action arrays', async () => {
            await testActionsForLiveboards([types_1.Action.DownloadAsCsv], [types_1.Action.DownloadAsCsv]);
        });
        test('should throw error when there are both visible and hidden actions arrays as empty', async () => {
            await testActionsForLiveboards([], []);
        });
        test('should throw error when there are both visible and hidden actions - one of them is an empty array', async () => {
            await testActionsForLiveboards([], [types_1.Action.DownloadAsCsv]);
        });
        test('should not throw error when there are only visible or hidden actions', async () => {
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                hiddenActions: [types_1.Action.DownloadAsCsv],
                ...defaultViewConfig,
                liveboardId,
            });
            liveboardEmbed.render();
            expect(liveboardEmbed['isError']).toBe(false);
        });
        test('should not throw error when there are only visible or hidden actions', async () => {
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                visibleActions: [types_1.Action.DownloadAsCsv],
                ...defaultViewConfig,
                liveboardId,
            });
            liveboardEmbed.render();
            expect(liveboardEmbed['isError']).toBe(false);
        });
    });
    describe('when visible Tabs are set', () => {
        test('should throw error when there are both visible and hidden Tabs - pinboard', async () => {
            jest.spyOn(logger_1.logger, 'error');
            const pinboardEmbed = new index_1.PinboardEmbed((0, test_utils_1.getRootEl)(), {
                visibleTabs: [tabId1],
                hiddenTabs: [tabId2],
                ...defaultViewConfig,
                pinboardId,
            });
            await pinboardEmbed.render();
            expect(pinboardEmbed['isError']).toBe(true);
            expect(logger_1.logger.error).toHaveBeenCalledWith({
                errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
                message: errors_1.ERROR_MESSAGE.CONFLICTING_TABS_CONFIG,
                code: types_1.EmbedErrorCodes.CONFLICTING_TABS_CONFIG,
                error: errors_1.ERROR_MESSAGE.CONFLICTING_TABS_CONFIG,
            });
        });
        test('should not throw error when there are only visible or hidden Tabs - pinboard', async () => {
            const pinboardEmbed = new index_1.PinboardEmbed((0, test_utils_1.getRootEl)(), {
                hiddenTabs: [tabId1],
                ...defaultViewConfig,
                pinboardId,
            });
            pinboardEmbed.render();
            expect(pinboardEmbed['isError']).toBe(false);
        });
        /**
         *
         * @param hiddenTabs
         * @param visibleTabs
         */
        async function testTabsForLiveboards(hiddenTabs, visibleTabs) {
            jest.spyOn(logger_1.logger, 'error');
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                hiddenTabs,
                visibleTabs,
                ...defaultViewConfig,
                liveboardId,
            });
            await liveboardEmbed.render();
            expect(liveboardEmbed['isError']).toBe(true);
            expect(logger_1.logger.error).toHaveBeenCalledWith({
                errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
                message: errors_1.ERROR_MESSAGE.CONFLICTING_TABS_CONFIG,
                code: types_1.EmbedErrorCodes.CONFLICTING_TABS_CONFIG,
                error: errors_1.ERROR_MESSAGE.CONFLICTING_TABS_CONFIG,
            });
        }
        test('should throw error when there are both visible and hidden Tab arrays', async () => {
            await testTabsForLiveboards([tabId1], [tabId2]);
        });
        test('should throw error when there are both visible and hidden Tab arrays as empty', async () => {
            await testTabsForLiveboards([], []);
        });
        test('should throw error when there are both visible and hidden Tabs - one of them is an empty array', async () => {
            await testTabsForLiveboards([], [tabId2]);
        });
        test('should not throw error when there are only visible or hidden Tab', async () => {
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                hiddenTabs: [tabId2],
                ...defaultViewConfig,
                liveboardId,
            });
            liveboardEmbed.render();
            expect(liveboardEmbed['isError']).toBe(false);
        });
        test('should not throw error when there are only visible or hidden Tabs', async () => {
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                visibleTabs: [tabId1],
                ...defaultViewConfig,
                liveboardId,
            });
            liveboardEmbed.render();
            expect(liveboardEmbed['isError']).toBe(false);
        });
    });
    describe('when thoughtSpotHost is empty', () => {
        beforeAll(() => {
            jest.spyOn(config, 'getThoughtSpotHost').mockImplementation(() => '');
            (0, index_1.init)({
                thoughtSpotHost: '',
                authType: index_1.AuthType.None,
            });
        });
        test('Error should be true', async () => {
            jest.spyOn(logger_1.logger, 'error');
            const tsEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {});
            await tsEmbed.render();
            expect(tsEmbed['isError']).toBe(true);
            expect(logger_1.logger.error).toHaveBeenCalledWith({
                errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
                message: errors_1.ERROR_MESSAGE.INIT_SDK_REQUIRED,
                code: types_1.EmbedErrorCodes.INIT_ERROR,
                severity: types_1.EmbedErrorSeverity.SEV1,
                error: errors_1.ERROR_MESSAGE.INIT_SDK_REQUIRED,
            });
        });
        test('a missing init is reported to the host as SEV1', async () => {
            const errorHandler = jest.fn();
            const tsEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {});
            tsEmbed.on(index_1.EmbedEvent.Error, errorHandler);
            await tsEmbed.render();
            expect(errorHandler.mock.calls[0][0]).toEqual(expect.objectContaining({
                code: types_1.EmbedErrorCodes.INIT_ERROR,
                severity: types_1.EmbedErrorSeverity.SEV1,
            }));
        });
    });
    describe('error severity', () => {
        beforeEach(() => {
            jest.spyOn(config, 'getThoughtSpotHost').mockImplementation(() => 'http://tshost');
        });
        test('defaults to SEV3 when the raising site does not set one', () => {
            const errorHandler = jest.fn();
            const tsEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {});
            tsEmbed.on(index_1.EmbedEvent.Error, errorHandler);
            tsEmbed.handleError({
                errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
                message: 'no severity set',
                code: types_1.EmbedErrorCodes.HOST_EVENT_VALIDATION,
            });
            expect(errorHandler.mock.calls[0][0]).toEqual(expect.objectContaining({ severity: types_1.EmbedErrorSeverity.SEV3 }));
        });
        test('does not override a severity the raising site set', () => {
            const errorHandler = jest.fn();
            const tsEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {});
            tsEmbed.on(index_1.EmbedEvent.Error, errorHandler);
            tsEmbed.handleError({
                errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
                message: 'explicitly fatal',
                code: types_1.EmbedErrorCodes.HOST_EVENT_VALIDATION,
                severity: types_1.EmbedErrorSeverity.SEV1,
            });
            expect(errorHandler.mock.calls[0][0]).toEqual(expect.objectContaining({ severity: types_1.EmbedErrorSeverity.SEV1 }));
        });
    });
    describe('V1Embed ', () => {
        beforeEach(() => {
            jest.spyOn(config, 'getThoughtSpotHost').mockImplementation(() => 'http://tshost');
        });
        test('when isRendered is true than isError will be true', async () => {
            jest.spyOn(logger_1.logger, 'warn');
            const viEmbedIns = new tsEmbedInstance.V1Embed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            expect(viEmbedIns['isError']).toBe(false);
            await viEmbedIns.render();
            viEmbedIns.on(index_1.EmbedEvent.CustomAction, jest.fn()).render();
            expect(logger_1.logger.warn).toHaveBeenCalledWith('Please register event handlers before calling render');
        });
        test('Generates the correct url for V1Embed when V2 shell is enabled', async () => {
            const v1Embed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId: '123',
                enableV2Shell_experimental: true,
            });
            await v1Embed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect((0, test_utils_1.getIFrameSrc)()).toContain('/v2/?');
            });
        });
    });
    describe('Navigate to Page API', () => {
        const path = 'viz/e0836cad-4fdf-42d4-bd97-567a6b2a6058';
        beforeEach(() => {
            jest.spyOn(config, 'getThoughtSpotHost').mockImplementation(() => 'http://tshost');
        });
        test('when app is PinboardEmbed after navigateToPage function call, new path should be set to iframe', async () => {
            const pinboardEmbed = new index_1.PinboardEmbed((0, test_utils_1.getRootEl)(), {
                pinboardId: 'e0836cad-4fdf-42d4-bd97-567a6b2a6058',
            });
            await pinboardEmbed.render();
            // pinboardEmbed.navigateToPage(path);
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&${test_utils_1.defaultParamsForPinboardEmbed}&isLiveboardEmbed=true${defaultParamsPost}#/embed/${path}`);
        });
        test('when app is AppEmbed after navigateToPage function call, new path should be set to iframe', async () => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
            });
            await appEmbed.render();
            appEmbed.navigateToPage(path, false);
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&${test_utils_1.defaultParamsForPinboardEmbed}${defaultParamsPost}#/${path}`);
        });
        test('navigateToPage function use before render', async () => {
            jest.spyOn(logger_1.logger, 'log');
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
            });
            appEmbed.navigateToPage(path, false);
            await appEmbed.render();
            expect(logger_1.logger.log).toHaveBeenCalledWith('Please call render before invoking this method');
        });
    });
    describe('Navigate to Page API - Pinboard', () => {
        const path = 'pinboard/e0836cad-4fdf-42d4-bd97-567a6b2a6058';
        beforeEach(() => {
            jest.spyOn(config, 'getThoughtSpotHost').mockImplementation(() => 'http://tshost');
        });
        test('when app is AppEmbed after navigateToPage function call, new path should be set to iframe', async () => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
            });
            await appEmbed.render();
            appEmbed.navigateToPage(path, false);
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&${test_utils_1.defaultParamsForPinboardEmbed}${defaultParamsPost}#/${path}`);
        });
    });
    describe('get Encoded query param string', () => {
        beforeAll(() => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
                shouldEncodeUrlQueryParams: true,
            });
        });
        afterAll(() => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
                shouldEncodeUrlQueryParams: false,
            });
        });
        it('should return the correct encoded query params string', async () => {
            const tsEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
            });
            tsEmbed.render();
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)()).then(() => {
                expect((0, test_utils_1.getIFrameSrc)()).toContain('?base64UrlEncodedFlags');
            });
        });
        it('should return the correct encoded query params string when app is embeded', async () => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
            });
            appEmbed.render();
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)()).then(() => {
                expect((0, test_utils_1.getIFrameSrc)()).toContain('?base64UrlEncodedFlags');
            });
        });
    });
    describe('Iframe flags', () => {
        beforeEach(() => {
            jest.spyOn(config, 'getThoughtSpotHost').mockImplementation(() => 'http://tshost');
        });
        test('Set Frame params to the iframe as attributes', async () => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                    allowtransparency: true,
                },
            });
            await appEmbed.render();
            const iframe = (0, test_utils_1.getIFrameEl)();
            expect(iframe.getAttribute('allowtransparency')).toBe('true');
        });
        it('should set the additional flags correctly on the iframe src', async () => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
                additionalFlags: {
                    foo: 'bar',
                    baz: 1,
                    bool: true,
                },
            });
            await appEmbed.render();
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&${test_utils_1.defaultParamsForPinboardEmbed}` +
                `&foo=bar&baz=1&bool=true${defaultParamsPost}#/home`);
        });
        it('should set the additional flags correctly on the iframe src from init and view config', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'http://tshost',
                authType: index_1.AuthType.None,
                additionalFlags: {
                    foo: 'bar1',
                    foo2: 'bar2',
                    foo3: false,
                },
            });
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
                additionalFlags: {
                    foo: 'bar',
                    baz: 1,
                    bool: true,
                },
            });
            await appEmbed.render();
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&${test_utils_1.defaultParamsForPinboardEmbed}` +
                `&foo=bar&foo2=bar2&foo3=false&baz=1&bool=true${defaultParamsPost}#/home`);
        });
        it('Sets the showAlerts param', async () => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
                showAlerts: true,
            });
            await appEmbed.render();
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&${test_utils_1.defaultParamsForPinboardEmbed}` +
                `&showAlerts=true${defaultParamsPost}#/home`);
        });
        it('Sets the locale param', async () => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
                locale: 'ja-JP',
            });
            await appEmbed.render();
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&${test_utils_1.defaultParamsForPinboardEmbed}` +
                `&locale=ja-JP${defaultParamsPost}#/home`);
        });
        it('Sets both params when enableLinkOverridesV2 is set', async () => {
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
                liveboardId: 'test-lb',
                enableLinkOverridesV2: true,
            });
            await liveboardEmbed.render();
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&${test_utils_1.defaultParamsForPinboardEmbed}&enableLinkOverridesV2=true&linkOverride=true${defaultParamsPost}#/embed/viz/test-lb`);
        });
        it('Auto-upgrades V1 linkOverride to V2 (sends both flags)', async () => {
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
                liveboardId: 'test-lb',
                linkOverride: true,
            });
            await liveboardEmbed.render();
            const src = (0, test_utils_1.getIFrameSrc)();
            expect(src).toContain('linkOverride=true');
            expect(src).toContain('enableLinkOverridesV2=true');
        });
        it('Auto-disables V2 link overrides when disableRedirectionLinksInNewTab is true', async () => {
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
                liveboardId: 'test-lb',
                enableLinkOverridesV2: true,
                disableRedirectionLinksInNewTab: true,
            });
            await liveboardEmbed.render();
            const src = (0, test_utils_1.getIFrameSrc)();
            expect(src).not.toContain('enableLinkOverridesV2=true');
            expect(src).not.toContain('linkOverride=true');
            expect(src).toContain('disableRedirectionLinksInNewTab=true');
        });
        it('Auto-disables V1 link override when disableRedirectionLinksInNewTab is true', async () => {
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
                liveboardId: 'test-lb',
                linkOverride: true,
                disableRedirectionLinksInNewTab: true,
            });
            await liveboardEmbed.render();
            const src = (0, test_utils_1.getIFrameSrc)();
            expect(src).not.toContain('linkOverride=true');
            expect(src).toContain('disableRedirectionLinksInNewTab=true');
        });
        it('Sets the iconSprite url', async () => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
                customizations: {
                    iconSpriteUrl: 'https://iconSprite.com',
                },
            });
            await appEmbed.render();
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&${test_utils_1.defaultParamsForPinboardEmbed}` +
                `&iconSprite=iconSprite.com${defaultParamsPost}#/home`);
        });
        it('inserts as sibling of root node if configured', async () => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
                insertAsSibling: true,
            });
            await appEmbed.render();
            expect((0, test_utils_1.getRootEl)().nextSibling).toBe((0, test_utils_1.getIFrameEl)());
        });
        it('Should remove existing embed when rerendering', async () => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
                insertAsSibling: true,
            });
            await appEmbed.render();
            expect((0, test_utils_1.getRootEl)().nextSibling).toBe((0, test_utils_1.getIFrameEl)());
            await appEmbed.render();
            expect((0, test_utils_1.getRootEl)().nextSibling.nextSibling).not.toBe((0, test_utils_1.getIFrameEl)());
        });
        it('Should set the pendo tracking key when specified', async () => {
            jest.spyOn(baseInstance, 'getAuthPromise').mockResolvedValue(true);
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
                pendoTrackingKey: '1234',
            });
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
            });
            await appEmbed.render();
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&additionalPendoKey=1234${defaultParamsPost}#/home`);
        });
        it('Sets the forceSAMLAutoRedirect param', async () => {
            jest.spyOn(baseInstance, 'getAuthPromise').mockResolvedValue(true);
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.EmbeddedSSO,
            });
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
            });
            await appEmbed.render();
            expect((0, test_utils_1.getIFrameSrc)()).toContain('authType=EmbeddedSSO');
            expect((0, test_utils_1.getIFrameSrc)()).toContain('forceSAMLAutoRedirect=true');
        });
        it('Should set the override locale for number/date and currency format', async () => {
            jest.spyOn(baseInstance, 'getAuthPromise').mockResolvedValue(true);
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
                numberFormatLocale: 'en-US',
                dateFormatLocale: 'en-IN',
                currencyFormat: 'USD',
            });
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
            });
            await appEmbed.render();
            (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true&primaryNavHidden=true&profileAndHelpInNavBarHidden=false&numberFormatLocale=en-US&dateFormatLocale=en-IN&currencyFormat=USD${defaultParamsPost}#/home`);
        });
        it('Sets the overrideOrgId param', async () => {
            const overrideOrgId = 142536;
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
                overrideOrgId,
            });
            await appEmbed.render();
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                orgId: overrideOrgId,
            });
        });
        it('Sets the overrideHistoryState param', async () => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
                overrideHistoryState: true,
            });
            await appEmbed.render();
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                overrideHistoryState: true,
            });
        });
        it('Sets the overrideHistoryState param to false', async () => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
                overrideHistoryState: false,
            });
            await appEmbed.render();
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), {
                overrideHistoryState: false,
            });
        });
        it('Should not add overrideHistoryState param when it is undefined', async () => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
            });
            await appEmbed.render();
            const url = (0, test_utils_1.getIFrameSrc)();
            expect(url).not.toContain('overrideHistoryState');
        });
        it('Should not add contextMenuEnabledOnWhichClick flag to the iframe src when it is not passed', async () => {
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
            });
            liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${exports.defaultParams}#/embed/viz/${liveboardId}`);
            });
        });
        it('Should add contextMenuEnabledOnWhichClick flag to the iframe with left value', async () => {
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                contextMenuTrigger: types_1.ContextMenuTriggerOptions.LEFT_CLICK,
            });
            liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${exports.defaultParams}&contextMenuEnabledOnWhichClick=left#/embed/viz/${liveboardId}`);
            });
        });
        it('Should add contextMenuEnabledOnWhichClick flag to the iframe with right value', async () => {
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                contextMenuTrigger: types_1.ContextMenuTriggerOptions.RIGHT_CLICK,
            });
            liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${exports.defaultParams}&contextMenuEnabledOnWhichClick=right#/embed/viz/${liveboardId}`);
            });
        });
        it('Should add contextMenuEnabledOnWhichClick flag to the iframe with both value', async () => {
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId,
                contextMenuTrigger: types_1.ContextMenuTriggerOptions.BOTH_CLICKS,
            });
            liveboardEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/?embedApp=true${exports.defaultParams}&contextMenuEnabledOnWhichClick=both#/embed/viz/${liveboardId}`);
            });
        });
    });
    describe('validate getThoughtSpotPostUrlParams', () => {
        const { location } = window;
        beforeAll(() => {
            delete window.location;
            window.location = {
                assign: jest.fn(),
            };
        });
        beforeEach(() => {
            jest.spyOn(config, 'getThoughtSpotHost').mockImplementation(() => 'http://tshost');
        });
        afterAll(() => {
            window.location = location;
        });
        it('get url params for TS', () => {
            const tsEmbed = new tsEmbedInstance.TsEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            const urlHash = '#/analyze?ts-app=thoughtspot&ts-id=123&title=embed-sdk';
            window.location.hash = urlHash;
            const postHashParams = '?ts-app=thoughtspot&ts-id=123';
            expect(tsEmbed.getThoughtSpotPostUrlParams()).toBe(postHashParams);
        });
        it('validate query params and postHash params for TS', () => {
            const tsEmbed = new tsEmbedInstance.TsEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            const urlHash = '#/analyze?ts-app=thoughtspot&ts-id=123&title=embed-sdk';
            window.location.hash = urlHash;
            const urlSearch = '?ts-type=subscribe&search-title=abc';
            window.location.search = urlSearch;
            const postHashParams = '?ts-type=subscribe&ts-app=thoughtspot&ts-id=123';
            expect(tsEmbed.getThoughtSpotPostUrlParams()).toBe(postHashParams);
        });
    });
    describe('Block full app access while naviagting from embed app', () => {
        it('should contain blockNonEmbedFullAppAccess as false in query params', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
                blockNonEmbedFullAppAccess: false,
            });
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
            });
            appEmbed.render();
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)()).then(() => {
                expect((0, test_utils_1.getIFrameSrc)()).toContain('blockNonEmbedFullAppAccess=false');
            });
        });
        it('should contain blockNonEmbedFullAppAccess as true in query params', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
            });
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
            });
            appEmbed.render();
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)()).then(() => {
                expect((0, test_utils_1.getIFrameSrc)()).toContain('blockNonEmbedFullAppAccess=true');
            });
        });
    });
    describe('isDarkMode', () => {
        const renderAppEmbed = async (viewConfig = {}) => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
                ...viewConfig,
            });
            appEmbed.render();
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
            return (0, test_utils_1.getIFrameSrc)();
        };
        it('sends the appearance the host asked for in init, with the radiant theme', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
                isDarkMode: true,
            });
            (0, test_utils_1.expectUrlToHaveParamsWithValues)(await renderAppEmbed(), {
                isDarkMode: true,
                radiantThemeEnabled: true,
            });
        });
        it('sends an explicit false', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
                isDarkMode: false,
            });
            const src = await renderAppEmbed();
            (0, test_utils_1.expectUrlToHaveParamsWithValues)(src, { isDarkMode: false });
            // `false` leaves the radiant theme to the cluster.
            expect(src).not.toContain('radiantThemeEnabled=');
        });
        it('omits the param when the host says nothing', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
            });
            // Absent rather than `isDarkMode=false`: an omitted param keeps the
            // URL short, and the app treats a missing param like `false`.
            const src = await renderAppEmbed();
            expect(src).not.toContain('isDarkMode=');
            expect(src).not.toContain('radiantThemeEnabled=');
        });
        it('lets the view config override the value set in init', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
                isDarkMode: true,
            });
            const src = await renderAppEmbed({ isDarkMode: false });
            (0, test_utils_1.expectUrlToHaveParamsWithValues)(src, { isDarkMode: false });
            expect(src).not.toContain('radiantThemeEnabled=');
        });
        it('lets additionalFlags override the radiant theme it turns on', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
                isDarkMode: true,
            });
            (0, test_utils_1.expectUrlToHaveParamsWithValues)(await renderAppEmbed({ additionalFlags: { radiantThemeEnabled: false } }), { isDarkMode: true, radiantThemeEnabled: false });
        });
    });
    describe('validate preRender flow', () => {
        beforeAll(() => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
            });
        });
        afterAll(() => {
            const rootEle = document.getElementById('myRoot');
            rootEle === null || rootEle === void 0 ? void 0 : rootEle.remove();
            jest.clearAllMocks();
        });
        it('should preRender and hide the iframe', async () => {
            (0, test_utils_1.createRootEleForEmbed)();
            const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                preRenderId: 'i-am-preRendered',
                liveboardId: 'myLiveboardId',
            });
            libEmbed.preRender();
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
            const preRenderIds = libEmbed.getPreRenderIds();
            const preRenderWrapper = document.getElementById(preRenderIds.wrapper);
            expect(preRenderWrapper.style.opacity).toBe('0');
            expect(preRenderWrapper.style.pointerEvents).toBe('none');
            expect(preRenderWrapper.style.zIndex).toBe('-1000');
            const preRenderChild = document.getElementById(preRenderIds.child);
            expect(preRenderWrapper.children[0]).toEqual(preRenderChild);
            expect(preRenderChild).toBeInstanceOf(HTMLIFrameElement);
            expect(preRenderChild.src).toMatch(/^http:\/\/tshost.*\/myLiveboardId/);
            const tsEmbedDiv = document.getElementById('tsEmbedDiv');
            tsEmbedDiv.style.width = '100px';
            tsEmbedDiv.style.height = '100px';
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
            // show preRender
            const warnSpy = jest.spyOn(logger_1.logger, 'warn');
            libEmbed.showPreRender();
            expect(warnSpy).toHaveBeenCalledTimes(1);
            // The ResizeObserver now tracks the placeholder inside this.el,
            // not this.el itself, so pass it as the target.
            const preRenderPlaceholder = tsEmbedDiv.firstElementChild;
            preRenderPlaceholder.getBoundingClientRect = jest.fn().mockReturnValue({
                x: 0, y: 0, width: 987, height: 297,
                top: 0, left: 0, bottom: 297, right: 987,
            });
            resizeObserverCb([
                {
                    target: preRenderPlaceholder,
                    contentRect: { height: 297, width: 987 },
                },
            ]);
            expect(preRenderWrapper.style.height).toEqual(`${297}px`);
            expect(preRenderWrapper.style.width).toEqual(`${987}px`);
            expect(preRenderWrapper.style.opacity).toBe('');
            expect(preRenderWrapper.style.pointerEvents).toBe('auto');
            expect(preRenderWrapper.style.zIndex).toBe('');
            libEmbed.hidePreRender();
            expect(preRenderWrapper.style.opacity).toBe('0');
            expect(preRenderWrapper.style.pointerEvents).toBe('none');
            expect(preRenderWrapper.style.zIndex).toBe('-1000');
            libEmbed.destroy();
            expect(document.getElementById(preRenderIds.wrapper)).toBe(null);
        });
        it('preRender called without preRenderId should log error ', () => {
            (0, test_utils_1.createRootEleForEmbed)();
            jest.spyOn(logger_1.logger, 'error');
            const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                liveboardId: 'myLiveboardId',
            });
            libEmbed.preRender();
            expect(logger_1.logger.error).toHaveBeenCalledWith('PreRender ID is required for preRender');
        });
        it('showPreRender should preRender if not available', async () => {
            (0, test_utils_1.createRootEleForEmbed)();
            const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                preRenderId: 'i-am-preRendered',
                liveboardId: 'myLiveboardId',
            });
            const preRenderIds = libEmbed.getPreRenderIds();
            libEmbed.showPreRender();
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
            const preRenderWrapper = document.getElementById(preRenderIds.wrapper);
            expect(preRenderWrapper.style.opacity).toBe('');
            expect(preRenderWrapper.style.pointerEvents).toBe('auto');
            expect(preRenderWrapper.style.zIndex).toBe('');
        });
        it('hidePreRender should not preRender if not available', async () => {
            (0, test_utils_1.createRootEleForEmbed)();
            const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                preRenderId: 'i-am-preRendered',
                liveboardId: 'myLiveboardId',
            });
            jest.spyOn(libEmbed, 'preRender');
            libEmbed.hidePreRender();
            expect(libEmbed.preRender).toHaveBeenCalledTimes(0);
        });
        it('should set overflow:hidden when hidePreRender and remove when showPreRender', async () => {
            (0, test_utils_1.createRootEleForEmbed)();
            window.ResizeObserver =
                window.ResizeObserver ||
                    jest.fn().mockImplementation(() => ({
                        disconnect: jest.fn(),
                        observe: jest.fn(),
                        unobserve: jest.fn(),
                    }));
            const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                preRenderId: 'overflow-test',
                liveboardId: 'myLiveboardId',
            });
            await libEmbed.preRender();
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
            const preRenderIds = libEmbed.getPreRenderIds();
            const preRenderWrapper = document.getElementById(preRenderIds.wrapper);
            // After preRender (calls hidePreRender by default)
            // should have overflow:hidden
            expect(preRenderWrapper.style.overflow).toBe('hidden');
            expect(preRenderWrapper.style.opacity).toBe('0');
            // After showPreRender, overflow should be removed
            // to inherit from CSS
            libEmbed.showPreRender();
            expect(preRenderWrapper.style.overflow).toBe('');
            expect(preRenderWrapper.style.opacity).toBe('');
            // After hidePreRender again, overflow should be hidden
            libEmbed.hidePreRender();
            expect(preRenderWrapper.style.overflow).toBe('hidden');
            expect(preRenderWrapper.style.opacity).toBe('0');
        });
        it('it should connect with another object', async () => {
            (0, test_utils_1.createRootEleForEmbed)();
            (0, test_utils_1.mockMessageChannel)();
            window.ResizeObserver =
                window.ResizeObserver ||
                    jest.fn().mockImplementation(() => ({
                        disconnect: jest.fn(),
                        observe: jest.fn(),
                        unobserve: jest.fn(),
                    }));
            const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                preRenderId: 'i-am-preRendered',
                liveboardId: 'myLiveboardId',
            });
            libEmbed.preRender();
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
            const newEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                preRenderId: 'i-am-preRendered',
                liveboardId: 'awdawda',
                hiddenActions: [types_1.Action.AddFilter],
                frameParams: { height: 90 },
            });
            await newEmbed.showPreRender();
            // Verify newEmbed successfully connected to the existing preRender
            expect(newEmbed.preRenderController.isConnected()).toBe(true);
        });
        it('showPreRender should not preRender if not available', async () => {
            (0, test_utils_1.createRootEleForEmbed)();
            const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                liveboardId: 'myLiveboardId',
            });
            jest.spyOn(libEmbed, 'preRender');
            jest.spyOn(logger_1.logger, 'error');
            libEmbed.showPreRender();
            expect(libEmbed.preRender).toHaveBeenCalledTimes(0);
            expect(logger_1.logger.error).toHaveBeenCalledTimes(1);
        });
        it('should get underlying iframe', async () => {
            (0, test_utils_1.createRootEleForEmbed)();
            const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                liveboardId: 'myLiveboardId',
            });
            libEmbed.render();
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
            expect(libEmbed.getUnderlyingFrameElement()).toEqual((0, test_utils_1.getIFrameEl)());
        });
        it('should render error message properly', async () => {
            jest.spyOn(baseInstance, 'getAuthPromise').mockResolvedValueOnce(false);
            const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                liveboardId: 'myLiveboardId',
                preRenderId: 'test',
            });
            await libEmbed.preRender();
            expect(document.getElementById('tsEmbed-pre-render-child-test').innerHTML).toBe('Not logged in');
        });
        it('should log error if sync is called before preRender', async () => {
            jest.spyOn(logger_1.logger, 'error').mockImplementation(jest.fn());
            const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                liveboardId: 'myLiveboardId',
                preRenderId: 'test',
            });
            await libEmbed.syncPreRenderStyle();
            expect(logger_1.logger.error).toHaveBeenCalledWith('PreRender should be called before using syncPreRenderStyle');
            logger_1.logger.error.mockClear();
        });
        it('should skip syncing styles when the placeholder is detached', async () => {
            (0, test_utils_1.createRootEleForEmbed)();
            jest.spyOn(logger_1.logger, 'debug').mockImplementation(jest.fn());
            const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                liveboardId: 'myLiveboardId',
                preRenderId: 'placeholder-detached',
                doNotTrackPreRenderSize: true,
            });
            libEmbed.preRender();
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
            await libEmbed.showPreRender();
            const preRenderIds = libEmbed.getPreRenderIds();
            const wrapper = document.getElementById(preRenderIds.wrapper);
            const placeholder = document.getElementById(preRenderIds.placeHolder);
            const rectSpy = jest.spyOn(placeholder, 'getBoundingClientRect');
            wrapper.style.top = '42px';
            wrapper.style.height = '111px';
            logger_1.logger.debug.mockClear();
            // Simulate the host subtree being unmounted: the placeholder is no
            // longer connected to the document.
            placeholder.remove();
            libEmbed.syncPreRenderStyle();
            expect(logger_1.logger.debug).toHaveBeenCalledWith('syncPreRenderStyle skipped: placeholder is detached');
            // The detached node is never measured, so the wrapper keeps its
            // last known geometry instead of collapsing to a stale rect.
            expect(rectSpy).not.toHaveBeenCalled();
            expect(wrapper.style.top).toBe('42px');
            expect(wrapper.style.height).toBe('111px');
            libEmbed.destroy();
            logger_1.logger.debug.mockRestore();
        });
        describe('position tracking (SCAL-338563)', () => {
            /**
             * A host app whose page scrolls in an inner element rather than the
             * document — the shape both reported cases have. The placeholder's
             * rect is driven off that element's scrollTop, the way a real
             * layout would move it.
             */
            const mountInNestedScroller = () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const scroller = document.createElement('div');
                scroller.id = 'inner-scroller';
                document.body.appendChild(scroller);
                scroller.appendChild(document.getElementById('tsEmbedDiv'));
                let scrollTop = 0;
                Object.defineProperty(scroller, 'scrollTop', {
                    configurable: true,
                    get: () => scrollTop,
                    set: (value) => {
                        scrollTop = value;
                    },
                });
                scroller.getBoundingClientRect = () => ({
                    x: 0, y: 0, width: 800, height: 600,
                    top: 0, left: 0, bottom: 600, right: 800,
                });
                const placeholderTopAtRest = 400;
                const readPlaceholderTop = () => placeholderTopAtRest - scroller.scrollTop;
                return { scroller, readPlaceholderTop };
            };
            const stubPlaceholderRect = (embed, readTop) => {
                const placeholder = embed.getPreRenderPlaceHolderElement();
                placeholder.getBoundingClientRect = () => {
                    const top = readTop();
                    return {
                        x: 0, y: top, width: 800, height: 300,
                        top, left: 0, bottom: top + 300, right: 800,
                    };
                };
                return placeholder;
            };
            it('should stop observing the placeholder once the frame is hidden', async () => {
                const { scroller } = mountInNestedScroller();
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'observer-stops-on-hide',
                    liveboardId: 'myLiveboardId',
                });
                libEmbed.preRender();
                await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                await libEmbed.showPreRender();
                // Size is the only thing the browser will not handle for us, so
                // the observer is the one live resource a hide has to release.
                const observer = libEmbed.preRenderController.resizeObserver;
                expect(observer).toBeDefined();
                const disconnectSpy = jest.spyOn(observer, 'disconnect');
                libEmbed.hidePreRender();
                expect(disconnectSpy).toHaveBeenCalled();
                disconnectSpy.mockRestore();
                libEmbed.destroy();
                scroller.remove();
            });
            it('should default the container to the host scrolling ancestor', async () => {
                const { scroller } = mountInNestedScroller();
                scroller.style.overflowY = 'auto';
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'auto-scroll-container',
                    liveboardId: 'myLiveboardId',
                });
                libEmbed.preRender();
                await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                await libEmbed.showPreRender();
                const wrapper = document.getElementById(libEmbed.getPreRenderIds().wrapper);
                // In the scroller, so the browser moves it — no repositioning.
                expect(wrapper.parentElement).toBe(scroller);
                expect(libEmbed.preRenderController.container).toBe(scroller);
                libEmbed.destroy();
                scroller.remove();
            });
            it('should still use document.body when nothing scrolls', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'no-scroller-body',
                    liveboardId: 'myLiveboardId',
                });
                libEmbed.preRender();
                await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                await libEmbed.showPreRender();
                const wrapper = document.getElementById(libEmbed.getPreRenderIds().wrapper);
                expect(wrapper.parentElement).toBe(document.body);
                libEmbed.destroy();
            });
            it('should set pointer-events on show rather than dropping the property', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const container = document.createElement('div');
                container.id = 'parking-root';
                // Usual styling for a parking root: no swallowed clicks.
                container.style.pointerEvents = 'none';
                document.body.appendChild(container);
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'pointer-events-restored',
                    liveboardId: 'myLiveboardId',
                    preRenderContainer: '#parking-root',
                });
                libEmbed.preRender();
                await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                await libEmbed.showPreRender();
                const wrapper = document.getElementById(libEmbed.getPreRenderIds().wrapper);
                // Merely removing the property would leave the container's
                // inherited `none` in force, and the frame dead to input.
                expect(wrapper.style.pointerEvents).toBe('auto');
                libEmbed.destroy();
                container.remove();
            });
            it('should park a hidden wrapper out of the scrollable area', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'hidden-parked',
                    liveboardId: 'myLiveboardId',
                });
                libEmbed.preRender();
                await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                await libEmbed.showPreRender();
                const wrapper = document.getElementById(libEmbed.getPreRenderIds().wrapper);
                expect(wrapper.style.transform).toBe('');
                libEmbed.hidePreRender();
                // Detached from every scroll container (fixed, resolves to the
                // viewport), parked for the captured-fixed case, size
                // preserved.
                expect(wrapper.style.position).toBe('fixed');
                expect(wrapper.style.transform).toBe('translateY(-100%)');
                expect(wrapper.style.height).not.toBe('');
                await libEmbed.showPreRender();
                expect(wrapper.style.transform).toBe('');
                libEmbed.destroy();
            });
            it('should not seed the placeholder with the unmeasured wrapper height', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'unmeasured-height',
                    liveboardId: 'myLiveboardId',
                    fullHeight: true,
                    frameParams: { height: 420 },
                });
                libEmbed.preRender();
                await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                const wrapper = document.getElementById(libEmbed.getPreRenderIds().wrapper);
                // createWrapper() seeds 100vh, not a measurement.
                expect(wrapper.style.height).toBe('100vh');
                await libEmbed.showPreRender();
                const placeholder = libEmbed.getPreRenderPlaceHolderElement();
                expect(placeholder.style.height).toBe('420px');
                libEmbed.destroy();
            });
            it('should seed the placeholder with a height fullHeight has measured', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'measured-height',
                    liveboardId: 'myLiveboardId',
                    fullHeight: true,
                    frameParams: { height: 420 },
                });
                libEmbed.preRender();
                await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                libEmbed.setIFrameHeight(1180);
                await libEmbed.showPreRender();
                const placeholder = libEmbed.getPreRenderPlaceHolderElement();
                expect(placeholder.style.height).toBe('1180px');
                libEmbed.destroy();
            });
        });
        describe('preRenderContainer', () => {
            it('should append preRenderWrapper to document.body when preRenderContainer is not set', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'container-default',
                    liveboardId: 'myLiveboardId',
                });
                await libEmbed.preRender();
                const preRenderIds = libEmbed.getPreRenderIds();
                const preRenderWrapper = document.getElementById(preRenderIds.wrapper);
                expect(document.body.contains(preRenderWrapper)).toBe(true);
            });
            it('should append preRenderWrapper to the element matching a CSS selector string', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const customContainer = document.createElement('div');
                customContainer.id = 'custom-pre-render-container';
                document.body.appendChild(customContainer);
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'container-selector',
                    liveboardId: 'myLiveboardId',
                    preRenderContainer: '#custom-pre-render-container',
                });
                await libEmbed.preRender();
                const preRenderIds = libEmbed.getPreRenderIds();
                const preRenderWrapper = document.getElementById(preRenderIds.wrapper);
                expect(customContainer.contains(preRenderWrapper)).toBe(true);
                customContainer.remove();
            });
            it('should fall back to document.body when the CSS selector string matches nothing', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'container-selector-miss',
                    liveboardId: 'myLiveboardId',
                    preRenderContainer: '#does-not-exist',
                });
                await libEmbed.preRender();
                const preRenderIds = libEmbed.getPreRenderIds();
                const preRenderWrapper = document.getElementById(preRenderIds.wrapper);
                expect(document.body.contains(preRenderWrapper)).toBe(true);
            });
            it('should fall back to document.body and log an error when the CSS selector is invalid', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                jest.spyOn(logger_1.logger, 'error').mockImplementation(jest.fn());
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'container-selector-invalid',
                    liveboardId: 'myLiveboardId',
                    preRenderContainer: '###invalid###',
                });
                await libEmbed.preRender();
                const preRenderIds = libEmbed.getPreRenderIds();
                const preRenderWrapper = document.getElementById(preRenderIds.wrapper);
                expect(document.body.contains(preRenderWrapper)).toBe(true);
                expect(logger_1.logger.error).toHaveBeenCalledWith(expect.stringContaining('Invalid CSS selector for preRenderContainer'), expect.any(Error));
                logger_1.logger.error.mockClear();
            });
            it('should append preRenderWrapper to an Element passed directly as preRenderContainer', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const customContainer = document.createElement('div');
                customContainer.id = 'custom-pre-render-element';
                document.body.appendChild(customContainer);
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'container-element',
                    liveboardId: 'myLiveboardId',
                    preRenderContainer: customContainer,
                });
                await libEmbed.preRender();
                const preRenderIds = libEmbed.getPreRenderIds();
                const preRenderWrapper = document.getElementById(preRenderIds.wrapper);
                expect(customContainer.contains(preRenderWrapper)).toBe(true);
                customContainer.remove();
            });
            it('should set the container position to relative when it is static', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const customContainer = document.createElement('div');
                customContainer.id = 'custom-pre-render-static';
                customContainer.style.position = 'static';
                document.body.appendChild(customContainer);
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'container-position-static',
                    liveboardId: 'myLiveboardId',
                    preRenderContainer: customContainer,
                });
                await libEmbed.preRender();
                expect(customContainer.style.position).toBe('relative');
                customContainer.remove();
            });
            it('should restore the original container position on destroy', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const customContainer = document.createElement('div');
                customContainer.id = 'custom-pre-render-restore';
                customContainer.style.position = 'static';
                document.body.appendChild(customContainer);
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'container-position-restore',
                    liveboardId: 'myLiveboardId',
                    preRenderContainer: customContainer,
                });
                await libEmbed.preRender();
                expect(customContainer.style.position).toBe('relative');
                libEmbed.destroy();
                // Reverts to the exact value the container had before.
                expect(customContainer.style.position).toBe('static');
                // The custom container reference is dropped (back to the
                // default body) so a destroyed embed does not pin the (possibly
                // detached) element in memory.
                expect(libEmbed.preRenderController.container).toBe(document.body);
                customContainer.remove();
            });
            it('should not touch the container position when it is already positioned', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const customContainer = document.createElement('div');
                customContainer.id = 'custom-pre-render-positioned';
                customContainer.style.position = 'absolute';
                document.body.appendChild(customContainer);
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'container-position-positioned',
                    liveboardId: 'myLiveboardId',
                    preRenderContainer: customContainer,
                });
                await libEmbed.preRender();
                expect(customContainer.style.position).toBe('absolute');
                libEmbed.destroy();
                expect(customContainer.style.position).toBe('absolute');
                customContainer.remove();
            });
            it('should default preRenderContainerEl to document.body before rendering', () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    liveboardId: 'myLiveboardId',
                });
                // document.body is the "no custom container" sentinel, so the
                // field is never null and needs no null-guarding downstream.
                expect(libEmbed.preRenderController.container).toBe(document.body);
            });
            it('should leave document.body untouched on destroy when no custom container is set', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const originalBodyPosition = document.body.style.position;
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'container-body-destroy',
                    liveboardId: 'myLiveboardId',
                });
                await libEmbed.preRender();
                expect(libEmbed.preRenderController.container).toBe(document.body);
                libEmbed.destroy();
                // The body sentinel must never be treated as a custom
                // container: no position override to apply and none to restore.
                expect(document.body.style.position).toBe(originalBodyPosition);
                expect(document.body.dataset.tsEmbedOriginalPosition).toBeUndefined();
            });
            it('should keep the container positioned on destroy while another preRender wrapper remains', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const customContainer = document.createElement('div');
                customContainer.id = 'custom-pre-render-shared';
                customContainer.style.position = 'static';
                document.body.appendChild(customContainer);
                const firstEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'container-shared-first',
                    liveboardId: 'myLiveboardId',
                    preRenderContainer: customContainer,
                });
                await firstEmbed.preRender();
                const secondEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'container-shared-second',
                    liveboardId: 'myLiveboardId',
                    preRenderContainer: customContainer,
                });
                await secondEmbed.preRender();
                expect(customContainer.style.position).toBe('relative');
                // Destroying the first embed must not strip the positioning
                // context the second embed still relies on.
                firstEmbed.destroy();
                expect(customContainer.style.position).toBe('relative');
                // Once the last embed is destroyed, the override is reverted.
                secondEmbed.destroy();
                expect(customContainer.style.position).toBe('static');
                customContainer.remove();
            });
            it('should resolve a selector container inside the host shadow root', async () => {
                const host = document.createElement('div');
                document.body.appendChild(host);
                const shadow = host.attachShadow({ mode: 'open' });
                const hostEl = document.createElement('div');
                const shadowContainer = document.createElement('div');
                shadowContainer.id = 'shadow-pre-render-container';
                shadow.appendChild(hostEl);
                shadow.appendChild(shadowContainer);
                const libEmbed = new index_1.LiveboardEmbed(hostEl, {
                    preRenderId: 'container-shadow',
                    liveboardId: 'myLiveboardId',
                    preRenderContainer: '#shadow-pre-render-container',
                });
                await libEmbed.preRender();
                const preRenderIds = libEmbed.getPreRenderIds();
                const preRenderWrapper = shadow.querySelector(`#${preRenderIds.wrapper}`);
                // The wrapper lands in the shadow container, not the body.
                expect(shadowContainer.contains(preRenderWrapper)).toBe(true);
                expect(document.getElementById(preRenderIds.wrapper)).toBeNull();
                host.remove();
            });
            it('should re-attach the wrapper when a selector container is remounted', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const oldContainer = document.createElement('div');
                oldContainer.id = 'remount-container';
                document.body.appendChild(oldContainer);
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'container-remount',
                    liveboardId: 'myLiveboardId',
                    preRenderContainer: '#remount-container',
                    doNotTrackPreRenderSize: true,
                });
                libEmbed.preRender();
                await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                await libEmbed.showPreRender();
                const preRenderIds = libEmbed.getPreRenderIds();
                const wrapper = document.getElementById(preRenderIds.wrapper);
                expect(oldContainer.contains(wrapper)).toBe(true);
                // Simulate React remounting the container: the old node (with
                // our wrapper) is detached and a fresh node takes its place.
                oldContainer.remove();
                const newContainer = document.createElement('div');
                newContainer.id = 'remount-container';
                document.body.appendChild(newContainer);
                // A reposition (scroll/resize/re-show) heals the stale ref.
                libEmbed.syncPreRenderStyle();
                expect(newContainer.contains(wrapper)).toBe(true);
                expect(oldContainer.contains(wrapper)).toBe(false);
                libEmbed.destroy();
                newContainer.remove();
            });
            it('should position the newly resolved container after a remount, not the stale one', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const oldContainer = document.createElement('div');
                oldContainer.id = 'reposition-remount-container';
                oldContainer.style.position = 'static';
                document.body.appendChild(oldContainer);
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'container-remount-position',
                    liveboardId: 'myLiveboardId',
                    preRenderContainer: '#reposition-remount-container',
                    doNotTrackPreRenderSize: true,
                });
                libEmbed.preRender();
                await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                await libEmbed.showPreRender();
                expect(oldContainer.style.position).toBe('relative');
                oldContainer.remove();
                const newContainer = document.createElement('div');
                newContainer.id = 'reposition-remount-container';
                newContainer.style.position = 'static';
                document.body.appendChild(newContainer);
                libEmbed.syncPreRenderStyle();
                // applyPreRenderContainerPositioning() reads
                // preRenderContainerEl instead of taking the container as an
                // argument, so reconcile has to assign the field before calling
                // it — otherwise the override lands on the detached node and
                // the fresh one stays static.
                expect(libEmbed.preRenderController.container).toBe(newContainer);
                expect(newContainer.style.position).toBe('relative');
                expect(newContainer.dataset.tsEmbedOriginalPosition).toBe('static');
                libEmbed.destroy();
                newContainer.remove();
            });
            it('should leave an element-passed container untouched when it is detached', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const container = document.createElement('div');
                document.body.appendChild(container);
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'container-element-remount',
                    liveboardId: 'myLiveboardId',
                    preRenderContainer: container,
                    doNotTrackPreRenderSize: true,
                });
                libEmbed.preRender();
                await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                await libEmbed.showPreRender();
                const preRenderIds = libEmbed.getPreRenderIds();
                const wrapper = document.getElementById(preRenderIds.wrapper);
                expect(container.contains(wrapper)).toBe(true);
                // Detach the element container; it cannot be re-resolved, so
                // the wrapper stays with it (no crash, no body fallback).
                container.remove();
                libEmbed.syncPreRenderStyle();
                expect(container.contains(wrapper)).toBe(true);
                libEmbed.destroy();
            });
            describe('connect container init', () => {
                beforeEach(() => {
                    window.ResizeObserver = jest.fn().mockImplementation(() => ({
                        disconnect: jest.fn(),
                        observe: jest.fn(),
                        unobserve: jest.fn(),
                    }));
                });
                it('should resolve preRenderContainerEl when connecting to an existing pre-render', async () => {
                    (0, test_utils_1.createRootEleForEmbed)();
                    const firstEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                        preRenderId: 'connect-init-default',
                        liveboardId: 'myLiveboardId',
                    });
                    await firstEmbed.preRender();
                    await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                    const connectingEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                        preRenderId: 'connect-init-default',
                        liveboardId: 'myLiveboardId',
                    });
                    await connectingEmbed.showPreRender();
                    expect(connectingEmbed.preRenderController.container).not.toBeNull();
                    firstEmbed.destroy();
                });
                it('should fall back to document.body when no preRenderContainer is configured on the connecting embed', async () => {
                    (0, test_utils_1.createRootEleForEmbed)();
                    const firstEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                        preRenderId: 'connect-init-body',
                        liveboardId: 'myLiveboardId',
                    });
                    await firstEmbed.preRender();
                    await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                    const connectingEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                        preRenderId: 'connect-init-body',
                        liveboardId: 'myLiveboardId',
                    });
                    await connectingEmbed.showPreRender();
                    expect(connectingEmbed.preRenderController.container).toBe(document.body);
                    firstEmbed.destroy();
                });
                it('should resolve a custom preRenderContainer on the connecting embed', async () => {
                    (0, test_utils_1.createRootEleForEmbed)();
                    const customContainer = document.createElement('div');
                    customContainer.id = 'connect-custom-container';
                    document.body.appendChild(customContainer);
                    const firstEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                        preRenderId: 'connect-init-custom',
                        liveboardId: 'myLiveboardId',
                        preRenderContainer: customContainer,
                    });
                    await firstEmbed.preRender();
                    await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                    const connectingEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                        preRenderId: 'connect-init-custom',
                        liveboardId: 'myLiveboardId',
                        preRenderContainer: customContainer,
                    });
                    await connectingEmbed.showPreRender();
                    expect(connectingEmbed.preRenderController.container).toBe(customContainer);
                    firstEmbed.destroy();
                    customContainer.remove();
                });
                it('should apply container positioning when the connecting embed resolves a static container', async () => {
                    (0, test_utils_1.createRootEleForEmbed)();
                    const customContainer = document.createElement('div');
                    customContainer.id = 'connect-static-container';
                    customContainer.style.position = 'static';
                    document.body.appendChild(customContainer);
                    const firstEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                        preRenderId: 'connect-init-static',
                        liveboardId: 'myLiveboardId',
                        preRenderContainer: customContainer,
                    });
                    await firstEmbed.preRender();
                    await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                    // Reset position to static so the connecting embed also
                    // triggers the guard.
                    customContainer.style.position = 'static';
                    delete customContainer.dataset['preRenderContainerOriginalPosition'];
                    const connectingEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                        preRenderId: 'connect-init-static',
                        liveboardId: 'myLiveboardId',
                        preRenderContainer: customContainer,
                    });
                    await connectingEmbed.showPreRender();
                    expect(customContainer.style.position).toBe('relative');
                    firstEmbed.destroy();
                    connectingEmbed.destroy();
                    customContainer.remove();
                });
                it('should inherit the container from the pre-rendering embed instead of re-resolving it', async () => {
                    (0, test_utils_1.createRootEleForEmbed)();
                    const customContainer = document.createElement('div');
                    customContainer.id = 'connect-inherit-container';
                    document.body.appendChild(customContainer);
                    const firstEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                        preRenderId: 'connect-no-re-resolve',
                        liveboardId: 'myLiveboardId',
                        preRenderContainer: customContainer,
                    });
                    await firstEmbed.preRender();
                    await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                    // No preRenderContainer here: the container belongs to the
                    // PreRender component and is adopted as-is.
                    const connectingEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                        preRenderId: 'connect-no-re-resolve',
                        liveboardId: 'myLiveboardId',
                    });
                    const resolveSpy = jest.spyOn(connectingEmbed.preRenderController, 'resolveContainerTarget');
                    connectingEmbed.preRenderController.connect();
                    expect(connectingEmbed.preRenderController.container).toBe(customContainer);
                    expect(resolveSpy).not.toHaveBeenCalled();
                    firstEmbed.destroy();
                    customContainer.remove();
                });
                it('should warn and ignore a preRenderContainer passed on the connecting embed', async () => {
                    (0, test_utils_1.createRootEleForEmbed)();
                    const ownerContainer = document.createElement('div');
                    ownerContainer.id = 'connect-owner-container';
                    const otherContainer = document.createElement('div');
                    otherContainer.id = 'connect-other-container';
                    document.body.appendChild(ownerContainer);
                    document.body.appendChild(otherContainer);
                    const warnSpy = jest.spyOn(logger_1.logger, 'warn').mockImplementation(() => undefined);
                    const firstEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                        preRenderId: 'connect-container-warn',
                        liveboardId: 'myLiveboardId',
                        preRenderContainer: ownerContainer,
                    });
                    await firstEmbed.preRender();
                    await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                    const connectingEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                        preRenderId: 'connect-container-warn',
                        liveboardId: 'myLiveboardId',
                        preRenderContainer: otherContainer,
                    });
                    connectingEmbed.preRenderController.connect();
                    expect(connectingEmbed.preRenderController.container).toBe(ownerContainer);
                    expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('preRenderContainer is applied only by'));
                    warnSpy.mockRestore();
                    firstEmbed.destroy();
                    ownerContainer.remove();
                    otherContainer.remove();
                });
                it('should not warn when the connecting embed passes the same container element', async () => {
                    (0, test_utils_1.createRootEleForEmbed)();
                    const customContainer = document.createElement('div');
                    customContainer.id = 'connect-same-element-container';
                    document.body.appendChild(customContainer);
                    const warnSpy = jest.spyOn(logger_1.logger, 'warn').mockImplementation(() => undefined);
                    const firstEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                        preRenderId: 'connect-same-element',
                        liveboardId: 'myLiveboardId',
                        preRenderContainer: customContainer,
                    });
                    await firstEmbed.preRender();
                    await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                    // Same config on both components — the value is redundant
                    // but not wrong, so nagging about it would be noise.
                    const connectingEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                        preRenderId: 'connect-same-element',
                        liveboardId: 'myLiveboardId',
                        preRenderContainer: customContainer,
                    });
                    connectingEmbed.preRenderController.connect();
                    expect(connectingEmbed.preRenderController.container).toBe(customContainer);
                    expect(warnSpy).not.toHaveBeenCalledWith(expect.stringContaining('preRenderContainer is applied only by'));
                    warnSpy.mockRestore();
                    firstEmbed.destroy();
                    customContainer.remove();
                });
                it('should not warn when the connecting embed passes a selector for the same container', async () => {
                    (0, test_utils_1.createRootEleForEmbed)();
                    const customContainer = document.createElement('div');
                    customContainer.id = 'connect-same-selector-container';
                    document.body.appendChild(customContainer);
                    const warnSpy = jest.spyOn(logger_1.logger, 'warn').mockImplementation(() => undefined);
                    const firstEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                        preRenderId: 'connect-same-selector',
                        liveboardId: 'myLiveboardId',
                        preRenderContainer: customContainer,
                    });
                    await firstEmbed.preRender();
                    await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                    // A selector that resolves to the owner's element is the
                    // same container, so the comparison must be by resolved
                    // node.
                    const connectingEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                        preRenderId: 'connect-same-selector',
                        liveboardId: 'myLiveboardId',
                        preRenderContainer: '#connect-same-selector-container',
                    });
                    connectingEmbed.preRenderController.connect();
                    expect(connectingEmbed.preRenderController.container).toBe(customContainer);
                    expect(warnSpy).not.toHaveBeenCalledWith(expect.stringContaining('preRenderContainer is applied only by'));
                    warnSpy.mockRestore();
                    firstEmbed.destroy();
                    customContainer.remove();
                });
                it('should keep its own container when the same instance owns the pre-render', async () => {
                    (0, test_utils_1.createRootEleForEmbed)();
                    const customContainer = document.createElement('div');
                    customContainer.id = 'connect-self-container';
                    document.body.appendChild(customContainer);
                    const warnSpy = jest.spyOn(logger_1.logger, 'warn').mockImplementation(() => undefined);
                    const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                        preRenderId: 'connect-self',
                        liveboardId: 'myLiveboardId',
                        preRenderContainer: customContainer,
                    });
                    await libEmbed.preRender();
                    await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                    // preRender() then render() on one instance: it owns the
                    // wrapper, so there is nothing to inherit and its own
                    // preRenderContainer is entirely legitimate.
                    libEmbed.preRenderController.connect();
                    expect(libEmbed.preRenderController.container).toBe(customContainer);
                    expect(warnSpy).not.toHaveBeenCalledWith(expect.stringContaining('preRenderContainer is applied only by'));
                    warnSpy.mockRestore();
                    libEmbed.destroy();
                    customContainer.remove();
                });
                it('should stay on document.body when the wrapper has no owning embed', async () => {
                    (0, test_utils_1.createRootEleForEmbed)();
                    const customContainer = document.createElement('div');
                    customContainer.id = 'connect-unstamped-container';
                    document.body.appendChild(customContainer);
                    const warnSpy = jest.spyOn(logger_1.logger, 'warn').mockImplementation(() => undefined);
                    const firstEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                        preRenderId: 'connect-unstamped',
                        liveboardId: 'myLiveboardId',
                        preRenderContainer: customContainer,
                    });
                    await firstEmbed.preRender();
                    await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                    // Simulate a wrapper with no live embed behind it: the
                    // __tsEmbed stamp used to locate the owner is gone, so
                    // there is no container to inherit.
                    const wrapper = document.getElementById(firstEmbed.getPreRenderIds().wrapper);
                    delete wrapper.__tsEmbed;
                    const connectingEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                        preRenderId: 'connect-unstamped',
                        liveboardId: 'myLiveboardId',
                    });
                    connectingEmbed.preRenderController.connect();
                    // Falls back to the sentinel rather than crashing on the
                    // missing owner, and warns about nothing.
                    expect(connectingEmbed.preRenderController.container).toBe(document.body);
                    expect(warnSpy).not.toHaveBeenCalledWith(expect.stringContaining('preRenderContainer is applied only by'));
                    warnSpy.mockRestore();
                    firstEmbed.destroy();
                    customContainer.remove();
                });
            });
        });
        describe('preRenderConfig', () => {
            beforeEach(() => {
                window.ResizeObserver = jest.fn().mockImplementation(() => ({
                    disconnect: jest.fn(),
                    observe: jest.fn(),
                    unobserve: jest.fn(),
                }));
            });
            it('should use default z-index of -1000 when preRenderConfig is not set', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'pre-render-config-defaults',
                    liveboardId: 'myLiveboardId',
                });
                await libEmbed.preRender();
                await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                const preRenderIds = libEmbed.getPreRenderIds();
                const preRenderWrapper = document.getElementById(preRenderIds.wrapper);
                expect(preRenderWrapper.style.zIndex).toBe('-1000');
                libEmbed.destroy();
            });
            it('should apply custom zIndex from preRenderConfig when hidden', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'pre-render-config-custom-z-index',
                    liveboardId: 'myLiveboardId',
                    preRenderConfig: {
                        zIndex: -10,
                    },
                });
                await libEmbed.preRender();
                await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                const preRenderIds = libEmbed.getPreRenderIds();
                const preRenderWrapper = document.getElementById(preRenderIds.wrapper);
                expect(preRenderWrapper.style.zIndex).toBe('-10');
                libEmbed.destroy();
            });
            it('should clear z-index on showPreRender and restore custom zIndex on hidePreRender', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    preRenderId: 'pre-render-config-cycle',
                    liveboardId: 'myLiveboardId',
                    preRenderConfig: {
                        zIndex: -5,
                    },
                });
                await libEmbed.preRender();
                await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                const preRenderIds = libEmbed.getPreRenderIds();
                const preRenderWrapper = document.getElementById(preRenderIds.wrapper);
                expect(preRenderWrapper.style.zIndex).toBe('-5');
                libEmbed.showPreRender();
                expect(preRenderWrapper.style.zIndex).toBe('');
                libEmbed.hidePreRender();
                expect(preRenderWrapper.style.zIndex).toBe('-5');
                libEmbed.destroy();
            });
            it('should use preRenderConfig.id to identify the pre-render instance', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    liveboardId: 'myLiveboardId',
                    preRenderConfig: {
                        id: 'config-level-id',
                    },
                });
                await libEmbed.preRender();
                await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                const preRenderIds = libEmbed.getPreRenderIds();
                expect(preRenderIds.wrapper).toContain('config-level-id');
                expect(document.getElementById(preRenderIds.wrapper)).not.toBeNull();
                libEmbed.destroy();
            });
            it('should prefer preRenderConfig.id over top-level preRenderId', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    liveboardId: 'myLiveboardId',
                    preRenderId: 'top-level-id',
                    preRenderConfig: {
                        id: 'config-level-id',
                    },
                });
                await libEmbed.preRender();
                await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                const preRenderIds = libEmbed.getPreRenderIds();
                expect(preRenderIds.wrapper).toContain('config-level-id');
                expect(preRenderIds.wrapper).not.toContain('top-level-id');
                libEmbed.destroy();
            });
            it('should mount the wrapper into preRenderConfig.containerSelector', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const customContainer = document.createElement('div');
                customContainer.id = 'config-level-container';
                document.body.appendChild(customContainer);
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    liveboardId: 'myLiveboardId',
                    preRenderConfig: {
                        id: 'container-via-config',
                        containerSelector: '#config-level-container',
                    },
                });
                await libEmbed.preRender();
                await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                const preRenderIds = libEmbed.getPreRenderIds();
                const preRenderWrapper = document.getElementById(preRenderIds.wrapper);
                expect(customContainer.contains(preRenderWrapper)).toBe(true);
                libEmbed.destroy();
                customContainer.remove();
            });
            it('should prefer preRenderConfig.containerSelector over top-level preRenderContainer', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const topContainer = document.createElement('div');
                topContainer.id = 'top-level-container';
                document.body.appendChild(topContainer);
                const configContainer = document.createElement('div');
                configContainer.id = 'config-level-container-2';
                document.body.appendChild(configContainer);
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    liveboardId: 'myLiveboardId',
                    preRenderContainer: '#top-level-container',
                    preRenderConfig: {
                        id: 'container-precedence',
                        containerSelector: '#config-level-container-2',
                    },
                });
                await libEmbed.preRender();
                await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                const preRenderIds = libEmbed.getPreRenderIds();
                const preRenderWrapper = document.getElementById(preRenderIds.wrapper);
                expect(configContainer.contains(preRenderWrapper)).toBe(true);
                expect(topContainer.contains(preRenderWrapper)).toBe(false);
                libEmbed.destroy();
                topContainer.remove();
                configContainer.remove();
            });
            it('should not attach ResizeObserver when preRenderConfig.doNotTrackSize is true', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const observeMock = jest.fn();
                window.ResizeObserver = jest.fn().mockImplementation(() => ({
                    disconnect: jest.fn(),
                    observe: observeMock,
                    unobserve: jest.fn(),
                }));
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    liveboardId: 'myLiveboardId',
                    preRenderConfig: {
                        id: 'no-track-via-config',
                        doNotTrackSize: true,
                    },
                });
                await libEmbed.preRender();
                await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                libEmbed.showPreRender();
                expect(observeMock).not.toHaveBeenCalled();
                libEmbed.destroy();
            });
            it('should prefer preRenderConfig.doNotTrackSize over top-level doNotTrackPreRenderSize', async () => {
                (0, test_utils_1.createRootEleForEmbed)();
                const observeMock = jest.fn();
                window.ResizeObserver = jest.fn().mockImplementation(() => ({
                    disconnect: jest.fn(),
                    observe: observeMock,
                    unobserve: jest.fn(),
                }));
                const libEmbed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                    liveboardId: 'myLiveboardId',
                    doNotTrackPreRenderSize: false,
                    preRenderConfig: {
                        id: 'no-track-precedence',
                        doNotTrackSize: true,
                    },
                });
                await libEmbed.preRender();
                await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
                libEmbed.showPreRender();
                expect(observeMock).not.toHaveBeenCalled();
                libEmbed.destroy();
            });
        });
        // Customers subclass the embeds, so the public pre-render hooks that
        // remain on the embed must keep working after the move into
        // PreRenderController.
        it('should keep syncPreRenderStyle overridable by subclasses', async () => {
            (0, test_utils_1.createRootEleForEmbed)();
            const syncSpy = jest.fn();
            class CustomEmbed extends index_1.LiveboardEmbed {
                syncPreRenderStyle() {
                    syncSpy();
                    super.syncPreRenderStyle();
                }
            }
            const libEmbed = new CustomEmbed('#tsEmbedDiv', {
                preRenderId: 'subclassed-pre-render',
                liveboardId: 'myLiveboardId',
            });
            await libEmbed.preRender();
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
            libEmbed.showPreRender();
            expect(syncSpy).toHaveBeenCalled();
            libEmbed.destroy();
        });
    });
    describe('IdleSessionTimeout embedEvent for TrustedAuthTokenCookieless authType with autoLogin true', () => {
        beforeAll(() => {
            jest.spyOn(authInstance, 'doCookielessTokenAuth').mockResolvedValueOnce(true);
            jest.spyOn(authService, 'verifyTokenService').mockResolvedValueOnce(true);
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                customizations: customisations,
                authType: index_1.AuthType.TrustedAuthTokenCookieless,
                getAuthToken: () => Promise.resolve('test_auth_token2'),
                autoLogin: true,
            });
        });
        test('should handle idle session timeout and send updated auth token', async () => {
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.IdleSessionTimeout,
                data: {},
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            jest.spyOn(baseInstance, 'handleAuth');
            jest.spyOn(baseInstance, 'notifyAuthFailure');
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(baseInstance.notifyAuthFailure).toHaveBeenCalledWith(authInstance.AuthFailureType.IDLE_SESSION_TIMEOUT);
                expect(baseInstance.handleAuth).toHaveBeenCalled();
                expect(mockPort.postMessage).toHaveBeenCalledWith({
                    type: index_1.EmbedEvent.IdleSessionTimeout,
                    data: { authToken: 'test_auth_token2' },
                });
            });
        });
        test('should handle idle session timeout and show login failure message if token fetch fails', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                customizations: customisations,
                authType: index_1.AuthType.TrustedAuthTokenCookieless,
                getAuthToken: () => Promise.reject(),
                autoLogin: true,
            });
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.IdleSessionTimeout,
                data: {},
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            jest.spyOn(baseInstance, 'notifyAuthFailure');
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            const loggerSpy = jest.spyOn(logger_1.logger, 'error').mockImplementation(() => { });
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect((0, test_utils_1.getRootEl)().innerHTML).toContain('Not logged in');
                expect(baseInstance.notifyAuthFailure).toHaveBeenCalledWith(authInstance.AuthFailureType.IDLE_SESSION_TIMEOUT);
                expect(loggerSpy).toHaveBeenCalledTimes(1);
            });
            jest.spyOn(authService, 'verifyTokenService').mockClear();
            jest.spyOn(baseInstance, 'notifyAuthFailure').mockClear();
        });
        test('should handle idle session timeout and show login failure message if handleAuth fails', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                customizations: customisations,
                authType: index_1.AuthType.TrustedAuthTokenCookieless,
                getAuthToken: () => Promise.resolve('test_auth_token2'),
                autoLogin: true,
            });
            const mockEmbedEventPayload = {
                type: index_1.EmbedEvent.IdleSessionTimeout,
                data: {},
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            jest.spyOn(baseInstance, 'notifyAuthFailure');
            jest.spyOn(authInstance, 'authenticate').mockResolvedValue(false);
            searchEmbed.render();
            const mockPort = {
                postMessage: jest.fn(),
            };
            const loggerSpy = jest.spyOn(logger_1.logger, 'error').mockImplementation(() => { });
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(baseInstance.notifyAuthFailure).toHaveBeenCalledWith(authInstance.AuthFailureType.IDLE_SESSION_TIMEOUT);
                expect(loggerSpy).toHaveBeenCalledTimes(0);
            });
            jest.spyOn(authService, 'verifyTokenService').mockClear();
            jest.spyOn(baseInstance, 'notifyAuthFailure').mockClear();
        });
    });
    describe('Renders should wait for init to completed', () => {
        const errorSpy = jest.spyOn(logger_1.logger, 'error').mockImplementation(() => { });
        beforeEach(() => {
            errorSpy.mockClear();
            (0, utils_1.resetValueFromWindow)('initFlagKey');
            baseInstance.createAndSetInitPromise();
            document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
        });
        test('Pre-render should wait for init to complete', async () => {
            const lib = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                preRenderId: 'test',
                liveboardId: 'test',
            });
            lib.preRender();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(errorSpy).toHaveBeenCalledWith(errors_1.ERROR_MESSAGE.RENDER_CALLED_BEFORE_INIT);
                expect((0, test_utils_1.getRootEl)().innerHTML).toContain('');
            });
            const iframeBeforeInit = (0, test_utils_1.getIFrameEl)();
            expect(iframeBeforeInit).toBe(null);
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
            });
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
            const preRenderId = lib.getPreRenderIds().wrapper;
            expect(document.getElementById(preRenderId)).not.toBe(null);
            const iframeAfterInit = (0, test_utils_1.getIFrameEl)();
            expect(iframeAfterInit).not.toBe(null);
        });
        test('Render should wait for init to complete', async () => {
            const lib = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), { liveboardId: 'test' });
            lib.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(errorSpy).toHaveBeenCalledWith(errors_1.ERROR_MESSAGE.RENDER_CALLED_BEFORE_INIT);
                expect((0, test_utils_1.getRootEl)().innerHTML).toContain('');
            });
            const iframeBeforeInit = (0, test_utils_1.getIFrameEl)();
            expect(iframeBeforeInit).toBe(null);
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
            });
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
            expect((0, test_utils_1.getRootEl)()).not.toBe(null);
            const iframeAfterInit = (0, test_utils_1.getIFrameEl)();
            expect(iframeAfterInit).not.toBe(null);
        });
        test('Pre Render Generic should wait for init to complete', async () => {
            const lib = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {});
            lib.prerenderGeneric();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(errorSpy).toHaveBeenCalledWith(errors_1.ERROR_MESSAGE.RENDER_CALLED_BEFORE_INIT);
                expect((0, test_utils_1.getRootEl)().innerHTML).toContain('');
            });
            const iframeBeforeInit = (0, test_utils_1.getIFrameEl)();
            expect(iframeBeforeInit).toBe(null);
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
            });
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
            expect((0, test_utils_1.getRootEl)()).not.toBe(null);
            const iframeAfterInit = (0, test_utils_1.getIFrameEl)();
            expect(iframeAfterInit).not.toBe(null);
        });
    });
    describe('AutoLogin behavior in updateAuthToken', () => {
        const mockPort = { postMessage: jest.fn() };
        const mockEmbedEventPayload = { type: index_1.EmbedEvent.AuthExpire, data: {} };
        beforeEach(() => {
            jest.clearAllMocks();
            document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
            mockPort.postMessage.mockClear();
            jest.spyOn(authToken, 'getAuthenticationToken').mockResolvedValue('mock-test-token-placeholder');
            jest.spyOn(baseInstance, 'handleAuth').mockImplementation(() => Promise.resolve(true));
            jest.spyOn(baseInstance, 'notifyAuthFailure').mockImplementation(() => { });
        });
        const renderAndTriggerAuthExpire = async () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            await searchEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
        };
        test('Cookieless with autoLogin undefined should default to true', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.TrustedAuthTokenCookieless,
                // autoLogin undefined
            });
            await renderAndTriggerAuthExpire();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(authToken.getAuthenticationToken).toHaveBeenCalled();
                expect(baseInstance.handleAuth).toHaveBeenCalledTimes(1);
                expect(mockPort.postMessage).toHaveBeenCalledWith({
                    type: index_1.EmbedEvent.AuthExpire,
                    data: { authToken: 'mock-test-token-placeholder' },
                });
            });
        });
        test('Cookieless with autoLogin false should not get auth token', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.TrustedAuthTokenCookieless,
                autoLogin: false,
            });
            await renderAndTriggerAuthExpire();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(authToken.getAuthenticationToken).not.toHaveBeenCalled();
                expect(baseInstance.handleAuth).toHaveBeenCalledTimes(1);
                expect(mockPort.postMessage).not.toHaveBeenCalled();
            });
        });
        test('Cookieless with autoLogin true should get auth token', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.TrustedAuthTokenCookieless,
                autoLogin: true,
            });
            await renderAndTriggerAuthExpire();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(authToken.getAuthenticationToken).toHaveBeenCalled();
                expect(baseInstance.handleAuth).toHaveBeenCalledTimes(1);
                expect(mockPort.postMessage).toHaveBeenCalledWith({
                    type: index_1.EmbedEvent.AuthExpire,
                    data: { authToken: 'mock-test-token-placeholder' },
                });
            });
        });
        test('Other authType with autoLogin undefined should default to false', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
                // autoLogin undefined
            });
            await renderAndTriggerAuthExpire();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(authToken.getAuthenticationToken).not.toHaveBeenCalled();
                expect(baseInstance.handleAuth).toHaveBeenCalledTimes(1);
            });
        });
        test('Other authType with autoLogin true should call handleAuth', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
                autoLogin: true,
            });
            await renderAndTriggerAuthExpire();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(authToken.getAuthenticationToken).not.toHaveBeenCalled();
                expect(baseInstance.handleAuth).toHaveBeenCalledTimes(2);
            });
        });
        test('Other authType with autoLogin false should not call handleAuth', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
                autoLogin: false,
            });
            await renderAndTriggerAuthExpire();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(authToken.getAuthenticationToken).not.toHaveBeenCalled();
                expect(baseInstance.handleAuth).toHaveBeenCalledTimes(1);
            });
        });
        afterEach(() => {
            expect(baseInstance.notifyAuthFailure).toHaveBeenCalledWith(authInstance.AuthFailureType.EXPIRY);
        });
    });
    describe('AutoLogin behavior in tokenRefresh', () => {
        const mockPort = { postMessage: jest.fn() };
        const mockEmbedEventPayload = { type: index_1.EmbedEvent.RefreshAuthToken, data: {} };
        beforeEach(() => {
            jest.clearAllMocks();
            document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
            mockPort.postMessage.mockClear();
            jest.spyOn(authToken, 'getAuthenticationToken').mockResolvedValue('mock-test-token-placeholder');
            jest.spyOn(processData, 'processAuthFailure').mockImplementation(() => ({}));
            jest.spyOn(logger_1.logger, 'error').mockImplementation(() => { });
        });
        const renderAndTriggerRefreshAuthToken = async () => {
            const spotterEmbed = new index_1.SpotterEmbed((0, test_utils_1.getRootEl)(), {
                worksheetId: 'test-worksheet',
                searchOptions: {
                    searchQuery: 'test query',
                },
            });
            await spotterEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEmbedEventPayload, mockPort);
            });
        };
        test('Cookieless with autoLogin undefined should default to true and refresh token', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.TrustedAuthTokenCookieless,
                // autoLogin undefined
            });
            await renderAndTriggerRefreshAuthToken();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(authToken.getAuthenticationToken).toHaveBeenCalledWith(expect.any(Object), true);
            });
        });
        test('Cookieless with autoLogin true should refresh token', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.TrustedAuthTokenCookieless,
                autoLogin: true,
            });
            await renderAndTriggerRefreshAuthToken();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(authToken.getAuthenticationToken).toHaveBeenCalledWith(expect.any(Object), true);
            });
        });
        test('Cookieless with autoLogin false should not refresh token', async () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.TrustedAuthTokenCookieless,
                autoLogin: false,
            });
            await renderAndTriggerRefreshAuthToken();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(authToken.getAuthenticationToken).not.toHaveBeenCalled();
                expect(mockPort.postMessage).not.toHaveBeenCalled();
            });
        });
        test('Should handle error when getAuthenticationToken fails', async () => {
            const error = new Error('Token fetch failed');
            jest.spyOn(authToken, 'getAuthenticationToken').mockRejectedValue(error);
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.TrustedAuthTokenCookieless,
                autoLogin: true,
            });
            await renderAndTriggerRefreshAuthToken();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(authToken.getAuthenticationToken).toHaveBeenCalledWith(expect.any(Object), true);
                // Check that logger.error was called with the token refresh
                // error
                const errorCalls = logger_1.logger.error.mock.calls.filter((call) => {
                    var _a, _b;
                    return ((_a = call[0]) === null || _a === void 0 ? void 0 : _a.includes(errors_1.ERROR_MESSAGE.INVALID_TOKEN_ERROR)) &&
                        ((_b = call[0]) === null || _b === void 0 ? void 0 : _b.includes('Token fetch failed'));
                });
                expect(errorCalls.length).toBeGreaterThan(0);
                expect(processData.processAuthFailure).toHaveBeenCalledWith(error, expect.any(Element));
                expect(mockPort.postMessage).not.toHaveBeenCalled();
            });
        });
    });
    describe('Fullscreen Change Handler', () => {
        beforeEach(() => {
            document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
                disableFullscreenPresentation: false,
            });
        });
        test('should have setupFullscreenChangeHandler method', () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            expect(typeof searchEmbed['setupFullscreenChangeHandler']).toBe('function');
        });
        test('should have removeFullscreenChangeHandler method', () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            expect(typeof searchEmbed['removeFullscreenChangeHandler']).toBe('function');
        });
        test('should call setupFullscreenChangeHandler without errors', () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            expect(() => {
                searchEmbed['setupFullscreenChangeHandler']();
            }).not.toThrow();
        });
        test('should call removeFullscreenChangeHandler without errors', () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            expect(() => {
                searchEmbed['removeFullscreenChangeHandler']();
            }).not.toThrow();
        });
        test('should handle fullscreen change when feature flag is disabled', () => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
                disableFullscreenPresentation: true,
            });
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            expect(() => {
                searchEmbed['setupFullscreenChangeHandler']();
            }).not.toThrow();
        });
    });
    describe('Embed Container Loading', () => {
        beforeEach(() => {
            document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
            });
            jest.spyOn(sessionInfoService, 'getSessionInfo').mockResolvedValue({
                releaseVersion: '1.0.0',
                userGUID: '1234567890',
                currentOrgId: 1,
                privileges: [],
                mixpanelToken: '1234567890',
                isPublicUser: false,
                clusterId: 'cluster1',
                clusterName: 'Test Cluster',
            });
        });
        test('should initialize with isEmbedContainerLoaded as false', () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            expect(searchEmbed.isEmbedContainerLoaded).toBe(false);
        });
        test('should have empty embedContainerReadyCallbacks array initially', () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            expect(searchEmbed['embedContainerReadyCallbacks']).toEqual([]);
        });
        test('should execute callback immediately if embed container is already loaded', () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            searchEmbed.isEmbedContainerLoaded = true;
            const callback = jest.fn();
            searchEmbed['executeAfterEmbedContainerLoaded'](callback);
            expect(callback).toHaveBeenCalledTimes(1);
        });
        test('should queue callback if embed container is not loaded', () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            searchEmbed.isEmbedContainerLoaded = false;
            const callback = jest.fn();
            searchEmbed['executeAfterEmbedContainerLoaded'](callback);
            expect(callback).not.toHaveBeenCalled();
            expect(searchEmbed['embedContainerReadyCallbacks']).toContain(callback);
        });
        test('should execute all queued callbacks when embed container becomes ready', () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            searchEmbed.isEmbedContainerLoaded = false;
            const callback1 = jest.fn();
            const callback2 = jest.fn();
            const callback3 = jest.fn();
            searchEmbed['executeAfterEmbedContainerLoaded'](callback1);
            searchEmbed['executeAfterEmbedContainerLoaded'](callback2);
            searchEmbed['executeAfterEmbedContainerLoaded'](callback3);
            expect(callback1).not.toHaveBeenCalled();
            expect(callback2).not.toHaveBeenCalled();
            expect(callback3).not.toHaveBeenCalled();
            // Simulate embed container becoming ready
            searchEmbed['executeEmbedContainerReadyCallbacks']();
            expect(callback1).toHaveBeenCalledTimes(1);
            expect(callback2).toHaveBeenCalledTimes(1);
            expect(callback3).toHaveBeenCalledTimes(1);
        });
        test('should handle AuthInit event and set embed container as loaded after timeout', async () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            searchEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                expect(iframe).toBeTruthy();
            });
            const iframe = (0, test_utils_1.getIFrameEl)();
            const callback = jest.fn();
            searchEmbed['executeAfterEmbedContainerLoaded'](callback);
            // Simulate AuthInit event
            (0, test_utils_1.postMessageToParent)(iframe.contentWindow, {
                type: index_1.EmbedEvent.AuthInit,
            });
            expect(callback).not.toHaveBeenCalled();
            expect(searchEmbed.isEmbedContainerLoaded).toBe(false);
            // Wait for the 1-second timeout
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(searchEmbed.isEmbedContainerLoaded).toBe(true);
                expect(callback).toHaveBeenCalledTimes(1);
            }, 1100);
        });
        test('should handle EmbedListenerReady event and set embed container as loaded immediately', async () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            searchEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                expect(iframe).toBeTruthy();
            });
            const iframe = (0, test_utils_1.getIFrameEl)();
            const callback = jest.fn();
            searchEmbed['executeAfterEmbedContainerLoaded'](callback);
            // Simulate EmbedListenerReady event
            (0, test_utils_1.postMessageToParent)(iframe.contentWindow, {
                type: index_1.EmbedEvent.EmbedListenerReady,
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(searchEmbed.isEmbedContainerLoaded).toBe(true);
                expect(callback).toHaveBeenCalledTimes(1);
            });
        });
        test('should check prerendered object for embed container loaded state', () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            // Mock a prerendered object with loaded state
            const mockPreRenderObj = {
                isEmbedContainerLoaded: true,
            };
            jest.spyOn(searchEmbed, 'getPreRenderObj').mockReturnValue(mockPreRenderObj);
            const result = searchEmbed['checkEmbedContainerLoaded']();
            expect(result).toBe(true);
            expect(searchEmbed.isEmbedContainerLoaded).toBe(true);
        });
        test('should return getPreRenderObj and log if same object', () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            // debug, not info: the wrapper points at the embed being shown, so
            // this is now the common case rather than a rare diagnostic.
            const loggerSpy = jest.spyOn(logger_1.logger, 'debug');
            // getPreRenderObj reads the embed reference from the wrapper
            searchEmbed.preRenderController.wrapper = {
                [searchEmbed['embedNodeKey']]: searchEmbed,
            };
            const result = searchEmbed['getPreRenderObj']();
            expect(result).toBe(searchEmbed);
            expect(loggerSpy).toHaveBeenCalledWith('embedObj is same as this');
        });
        test('should handle null/undefined callbacks gracefully', () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            expect(() => {
                searchEmbed['executeAfterEmbedContainerLoaded'](null);
                searchEmbed['executeAfterEmbedContainerLoaded'](undefined);
            }).not.toThrow();
        });
        test('should handle multiple callback executions correctly', () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            const callback1 = jest.fn();
            const callback2 = jest.fn();
            // Add callbacks when container is not loaded
            searchEmbed['executeAfterEmbedContainerLoaded'](callback1);
            searchEmbed['executeAfterEmbedContainerLoaded'](callback2);
            // Execute callbacks
            searchEmbed['executeEmbedContainerReadyCallbacks']();
            expect(callback1).toHaveBeenCalledTimes(1);
            expect(callback2).toHaveBeenCalledTimes(1);
            // Add another callback after container is loaded
            searchEmbed.isEmbedContainerLoaded = true;
            const callback3 = jest.fn();
            searchEmbed['executeAfterEmbedContainerLoaded'](callback3);
            expect(callback3).toHaveBeenCalledTimes(1);
        });
        describe('getCurrentContext', () => {
            const mockContext = {
                stack: [
                    {
                        name: 'Liveboard',
                        type: 'Liveboard',
                        objectIds: { liveboardId: 'lb-123' },
                    },
                ],
                currentContext: {
                    name: 'Liveboard',
                    type: 'Liveboard',
                    objectIds: { liveboardId: 'lb-123' },
                },
            };
            test('should return context when embed container is already loaded', async () => {
                const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
                searchEmbed.isEmbedContainerLoaded = true;
                const triggerSpy = jest
                    .spyOn(searchEmbed, 'trigger')
                    .mockResolvedValue(mockContext);
                const context = await searchEmbed.getCurrentContext();
                expect(context).toEqual(mockContext);
                expect(triggerSpy).toHaveBeenCalledWith(types_1.HostEvent.GetPageContext, {});
            });
            test('should wait for embed container to load before returning context', async () => {
                const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
                searchEmbed.isEmbedContainerLoaded = false;
                const triggerSpy = jest
                    .spyOn(searchEmbed, 'trigger')
                    .mockResolvedValue(mockContext);
                const contextPromise = searchEmbed.getCurrentContext();
                // Context should not be resolved yet
                await (0, test_utils_1.executeAfterWait)(() => {
                    expect(triggerSpy).not.toHaveBeenCalled();
                }, 10);
                // Simulate embed container becoming ready
                searchEmbed['executeEmbedContainerReadyCallbacks']();
                const context = await contextPromise;
                expect(context).toEqual(mockContext);
                expect(triggerSpy).toHaveBeenCalledWith(types_1.HostEvent.GetPageContext, {});
            });
        });
        test('should register embed container event handlers during construction', () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            // Check that the event handlers are registered
            const eventHandlerMap = searchEmbed['eventHandlerMap'];
            expect(eventHandlerMap.has(index_1.EmbedEvent.AuthInit)).toBe(true);
            expect(eventHandlerMap.has(index_1.EmbedEvent.EmbedListenerReady)).toBe(true);
        });
        test('should handle handleEmbedContainerLoaded with AuthInit source', () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            jest.useFakeTimers();
            const handler = searchEmbed['createEmbedContainerHandler'](index_1.EmbedEvent.AuthInit);
            expect(searchEmbed.isEmbedContainerLoaded).toBe(false);
            handler();
            expect(searchEmbed.isEmbedContainerLoaded).toBe(false);
            // Fast-forward time
            jest.advanceTimersByTime(1000);
            expect(searchEmbed.isEmbedContainerLoaded).toBe(true);
            jest.useRealTimers();
        });
        test('should handle handleEmbedContainerLoaded with EmbedListenerReady source', () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            const handler = searchEmbed['createEmbedContainerHandler'](index_1.EmbedEvent.EmbedListenerReady);
            expect(searchEmbed.isEmbedContainerLoaded).toBe(false);
            handler();
            expect(searchEmbed.isEmbedContainerLoaded).toBe(true);
        });
    });
    describe('Online event listener registration after auth failure', () => {
        beforeAll(() => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
                loginFailedMessage: 'Not logged in',
            });
        });
        test('should register online event listener when authentication fails', async () => {
            const addEventListenerSpy = jest.spyOn(window, 'addEventListener');
            jest.spyOn(baseInstance, 'getAuthPromise').mockRejectedValueOnce(new Error('Auth failed'));
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            addEventListenerSpy.mockClear();
            await searchEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect((0, test_utils_1.getRootEl)().innerHTML).toContain('Not logged in');
                const onlineListenerCalls = addEventListenerSpy.mock.calls.filter((call) => call[0] === 'online');
                expect(onlineListenerCalls).toHaveLength(1);
                const offlineListenerCalls = addEventListenerSpy.mock.calls.filter((call) => call[0] === 'offline');
                expect(offlineListenerCalls).toHaveLength(1);
                const messageListenerCalls = addEventListenerSpy.mock.calls.filter((call) => call[0] === 'message');
                expect(messageListenerCalls).toHaveLength(0);
            });
            addEventListenerSpy.mockRestore();
        });
        test('should attempt to trigger reload when online event occurs after auth failure', async () => {
            jest.spyOn(baseInstance, 'getAuthPromise').mockRejectedValueOnce(new Error('Auth failed'));
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            const triggerSpy = jest.spyOn(searchEmbed, 'trigger').mockResolvedValue(null);
            await searchEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect((0, test_utils_1.getRootEl)().innerHTML).toContain('Not logged in');
                triggerSpy.mockClear();
                const onlineEvent = new Event('online');
                window.dispatchEvent(onlineEvent);
                expect(triggerSpy).toHaveBeenCalledWith(types_1.HostEvent.Reload);
            });
            triggerSpy.mockReset();
        });
        test('should handle online event gracefully when no iframe exists', async () => {
            jest.spyOn(baseInstance, 'getAuthPromise').mockRejectedValueOnce(new Error('Auth failed'));
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => { });
            await searchEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect((0, test_utils_1.getRootEl)().innerHTML).toContain('Not logged in');
                const onlineEvent = new Event('online');
                expect(() => {
                    window.dispatchEvent(onlineEvent);
                }).not.toThrow();
            });
            errorSpy.mockReset();
        });
        test('should register all event listeners when authentication succeeds', async () => {
            const addEventListenerSpy = jest.spyOn(window, 'addEventListener');
            jest.spyOn(baseInstance, 'getAuthPromise').mockResolvedValueOnce(true);
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            addEventListenerSpy.mockClear();
            await searchEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                const onlineListenerCalls = addEventListenerSpy.mock.calls.filter((call) => call[0] === 'online');
                expect(onlineListenerCalls).toHaveLength(1);
                const offlineListenerCalls = addEventListenerSpy.mock.calls.filter((call) => call[0] === 'offline');
                expect(offlineListenerCalls).toHaveLength(1);
                const messageListenerCalls = addEventListenerSpy.mock.calls.filter((call) => call[0] === 'message');
                expect(messageListenerCalls).toHaveLength(1);
            });
            addEventListenerSpy.mockRestore();
        });
        test('should successfully trigger reload when online event occurs after auth success', async () => {
            jest.spyOn(baseInstance, 'getAuthPromise').mockResolvedValueOnce(true);
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            const triggerSpy = jest.spyOn(searchEmbed, 'trigger').mockResolvedValue({});
            await searchEmbed.render();
            await (0, test_utils_1.executeAfterWait)(() => {
                triggerSpy.mockClear();
                const onlineEvent = new Event('online');
                window.dispatchEvent(onlineEvent);
                expect(triggerSpy).toHaveBeenCalledWith(types_1.HostEvent.Reload);
            });
            triggerSpy.mockReset();
        });
    });
    describe('When destroyed', () => {
        it('should remove the iframe', async () => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
            });
            await appEmbed.render();
            expect((0, test_utils_1.getIFrameEl)()).toBeTruthy();
            appEmbed.destroy();
            expect((0, test_utils_1.getIFrameEl)()).toBeFalsy();
        });
        it('should remove the iframe when insertAsSibling is true', async () => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
                insertAsSibling: true,
            });
            await appEmbed.render();
            expect((0, test_utils_1.getIFrameEl)()).toBeTruthy();
            appEmbed.destroy();
            expect((0, test_utils_1.getIFrameEl)()).toBeFalsy();
        });
        it("Should remove the error message on destroy if it's present", async () => {
            jest.spyOn(baseInstance, 'getAuthPromise').mockResolvedValueOnce(false);
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: {
                    width: '100%',
                    height: '100%',
                },
                insertAsSibling: true,
            });
            await appEmbed.render();
            expect((0, test_utils_1.getRootEl)().nextElementSibling.innerHTML).toContain('Not logged in');
            appEmbed.destroy();
            expect((0, test_utils_1.getRootEl)().nextElementSibling.innerHTML).toBe('');
        });
        it('should not call trigger or remove DOM if destroy is called before render', () => {
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: { width: '100%', height: '100%' },
            });
            const triggerSpy = jest.spyOn(appEmbed, 'trigger');
            const removeChildSpy = jest.spyOn(Node.prototype, 'removeChild');
            appEmbed.destroy();
            expect(triggerSpy).not.toHaveBeenCalled();
            expect(removeChildSpy).not.toHaveBeenCalled();
        });
        it('should still remove DOM element when trigger rejects (waitForCleanupOnDestroy: true)', async () => {
            const originalEmbedConfig = embedConfig.getEmbedConfig();
            embedConfig.setEmbedConfig({
                ...originalEmbedConfig,
                waitForCleanupOnDestroy: true,
                cleanupTimeout: 1000,
            });
            const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                frameParams: { width: '100%', height: '100%' },
            });
            await appEmbed.render();
            jest.spyOn(appEmbed, 'trigger').mockRejectedValue(new Error('trigger failed'));
            const removeChildSpy = jest
                .spyOn(Node.prototype, 'removeChild')
                .mockImplementation(() => (0, test_utils_1.getRootEl)());
            appEmbed.destroy();
            await new Promise((resolve) => setTimeout(resolve, 50));
            expect(removeChildSpy).toHaveBeenCalled();
            embedConfig.setEmbedConfig(originalEmbedConfig);
        });
        describe('with waitForCleanupOnDestroy configuration', () => {
            let originalEmbedConfig;
            beforeEach(() => {
                originalEmbedConfig = embedConfig.getEmbedConfig();
            });
            afterEach(() => {
                embedConfig.setEmbedConfig(originalEmbedConfig);
            });
            it('should trigger DestroyEmbed event immediately when waitForCleanupOnDestroy is false', async () => {
                embedConfig.setEmbedConfig({
                    ...originalEmbedConfig,
                    waitForCleanupOnDestroy: false,
                });
                const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                    frameParams: {
                        width: '100%',
                        height: '100%',
                    },
                });
                await appEmbed.render();
                const triggerSpy = jest.spyOn(appEmbed, 'trigger').mockResolvedValue(null);
                const removeChildSpy = jest
                    .spyOn(Node.prototype, 'removeChild')
                    .mockImplementation(() => (0, test_utils_1.getRootEl)());
                appEmbed.destroy();
                expect(triggerSpy).toHaveBeenCalledWith(types_1.HostEvent.DestroyEmbed);
                expect(removeChildSpy).toHaveBeenCalled();
            });
            it('should trigger DestroyEmbed event and wait for cleanup when waitForCleanupOnDestroy is true', async () => {
                embedConfig.setEmbedConfig({
                    ...originalEmbedConfig,
                    waitForCleanupOnDestroy: true,
                    cleanupTimeout: 1000,
                });
                const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                    frameParams: {
                        width: '100%',
                        height: '100%',
                    },
                });
                await appEmbed.render();
                const triggerSpy = jest.spyOn(appEmbed, 'trigger').mockResolvedValue(null);
                const removeChildSpy = jest
                    .spyOn(Node.prototype, 'removeChild')
                    .mockImplementation(() => (0, test_utils_1.getRootEl)());
                appEmbed.destroy();
                // Should be called immediately when config is enabled
                expect(triggerSpy).toHaveBeenCalledWith(types_1.HostEvent.DestroyEmbed);
                // Wait for the timeout to complete
                await new Promise((resolve) => setTimeout(resolve, 1100));
                expect(removeChildSpy).toHaveBeenCalled();
            });
            it('should handle Promise.race with successful cleanup completion', async () => {
                embedConfig.setEmbedConfig({
                    ...originalEmbedConfig,
                    waitForCleanupOnDestroy: true,
                    cleanupTimeout: 2000,
                });
                const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                    frameParams: {
                        width: '100%',
                        height: '100%',
                    },
                });
                await appEmbed.render();
                // Mock trigger to resolve quickly (before timeout)
                const triggerSpy = jest
                    .spyOn(appEmbed, 'trigger')
                    .mockImplementation(() => new Promise((resolve) => setTimeout(() => resolve(null), 100)));
                const removeChildSpy = jest
                    .spyOn(Node.prototype, 'removeChild')
                    .mockImplementation(() => (0, test_utils_1.getRootEl)());
                appEmbed.destroy();
                // Wait for the trigger to complete
                await new Promise((resolve) => setTimeout(resolve, 200));
                expect(triggerSpy).toHaveBeenCalledWith(types_1.HostEvent.DestroyEmbed);
                expect(removeChildSpy).toHaveBeenCalled();
            });
            it('should handle Promise.race with timeout when cleanup takes too long', async () => {
                embedConfig.setEmbedConfig({
                    ...originalEmbedConfig,
                    waitForCleanupOnDestroy: true,
                    cleanupTimeout: 100,
                });
                const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
                    frameParams: {
                        width: '100%',
                        height: '100%',
                    },
                });
                await appEmbed.render();
                // Mock trigger to take longer than timeout
                const triggerSpy = jest
                    .spyOn(appEmbed, 'trigger')
                    .mockImplementation(() => new Promise((resolve) => setTimeout(() => resolve(null), 500)));
                const removeChildSpy = jest
                    .spyOn(Node.prototype, 'removeChild')
                    .mockImplementation(() => (0, test_utils_1.getRootEl)());
                appEmbed.destroy();
                // Wait for the timeout to complete
                await new Promise((resolve) => setTimeout(resolve, 200));
                expect(triggerSpy).toHaveBeenCalledWith(types_1.HostEvent.DestroyEmbed);
                expect(removeChildSpy).toHaveBeenCalled();
            });
        });
    });
    describe('handleApiInterceptEvent', () => {
        beforeEach(() => {
            document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
            });
            jest.clearAllMocks();
            mockHandleInterceptEvent.mockClear();
        });
        test('should call handleInterceptEvent with correct parameters', async () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            await searchEmbed.render();
            const mockEventData = {
                type: index_1.EmbedEvent.ApiIntercept,
                data: JSON.stringify({
                    input: '/prism/?op=GetChartWithData',
                    init: {
                        method: 'POST',
                        body: JSON.stringify({
                            variables: {
                                session: { sessionId: 'session-123' },
                                contextBookId: 'viz-456',
                            },
                        }),
                    },
                }),
            };
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEventData, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockHandleInterceptEvent).toHaveBeenCalledTimes(1);
                const call = mockHandleInterceptEvent.mock.calls[0][0];
                expect(call.eventData).toEqual(mockEventData);
                expect(call.executeEvent).toBeInstanceOf(Function);
                expect(call.getUnsavedAnswerTml).toBeInstanceOf(Function);
                expect(call.viewConfig).toMatchObject(defaultViewConfig);
            });
        });
        test('should execute callbacks through executeEvent function', async () => {
            let capturedExecuteEvent;
            mockHandleInterceptEvent.mockImplementation(async (params) => {
                capturedExecuteEvent = params.executeEvent;
            });
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            const mockCallback = jest.fn();
            searchEmbed.on(index_1.EmbedEvent.CustomAction, mockCallback);
            await searchEmbed.render();
            const mockEventData = {
                type: index_1.EmbedEvent.ApiIntercept,
                data: JSON.stringify({
                    input: '/prism/?op=GetChartWithData',
                    init: {},
                }),
            };
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEventData, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(capturedExecuteEvent).toBeDefined();
                // Simulate executeEvent being called by handleInterceptEvent
                const testData = { test: 'data' };
                capturedExecuteEvent(index_1.EmbedEvent.CustomAction, testData);
                // executeEvent passes data as first param to callback
                expect(mockCallback).toHaveBeenCalled();
                expect(mockCallback.mock.calls[0][0]).toEqual(testData);
            });
        });
        test('should call triggerUIPassThrough through getUnsavedAnswerTml function', async () => {
            let capturedGetUnsavedAnswerTml;
            mockHandleInterceptEvent.mockImplementation(async (params) => {
                capturedGetUnsavedAnswerTml = params.getUnsavedAnswerTml;
            });
            const mockTmlResponse = { tml: 'test-tml-content' };
            mockProcessTrigger.mockResolvedValue([{ value: mockTmlResponse }]);
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            await searchEmbed.render();
            const mockEventData = {
                type: index_1.EmbedEvent.ApiIntercept,
                data: JSON.stringify({
                    input: '/prism/?op=GetChartWithData',
                    init: {},
                }),
            };
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEventData, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(async () => {
                expect(capturedGetUnsavedAnswerTml).toBeDefined();
                // Clear previous calls
                mockProcessTrigger.mockClear();
                // Simulate getUnsavedAnswerTml being called by
                // handleInterceptEvent
                const result = await capturedGetUnsavedAnswerTml({
                    sessionId: 'session-123',
                    vizId: 'viz-456',
                });
                expect(mockProcessTrigger).toHaveBeenCalled();
                const callArgs = mockProcessTrigger.mock.calls[0];
                // Verify UIPassthrough event is triggered with the right params
                expect(callArgs[1]).toBe('UiPassthrough');
                expect(callArgs[3]).toMatchObject({
                    type: 'getUnsavedAnswerTML',
                    parameters: {
                        sessionId: 'session-123',
                        vizId: 'viz-456',
                    },
                });
                expect(result).toEqual(mockTmlResponse);
            });
        });
        test('should pass viewConfig to handleInterceptEvent', async () => {
            const customViewConfig = {
                ...defaultViewConfig,
                interceptUrls: ['/api/test'],
                interceptTimeout: 5000,
            };
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), customViewConfig);
            await searchEmbed.render();
            const mockEventData = {
                type: index_1.EmbedEvent.ApiIntercept,
                data: JSON.stringify({
                    input: '/api/test',
                    init: {},
                }),
            };
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEventData, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                const call = mockHandleInterceptEvent.mock.calls[0][0];
                expect(call.viewConfig).toMatchObject({
                    interceptUrls: ['/api/test'],
                    interceptTimeout: 5000,
                });
            });
        });
        test('should handle ApiIntercept event with eventPort', async () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            await searchEmbed.render();
            const mockEventData = {
                type: index_1.EmbedEvent.ApiIntercept,
                data: JSON.stringify({
                    input: '/prism/?op=GetChartWithData',
                    init: {},
                }),
            };
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEventData, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockHandleInterceptEvent).toHaveBeenCalled();
                // Verify the executeEvent function uses the port
                const executeEventFn = mockHandleInterceptEvent.mock.calls[0][0].executeEvent;
                expect(executeEventFn).toBeDefined();
            });
        });
        test('should not process non-ApiIntercept events through handleApiInterceptEvent', async () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            await searchEmbed.render();
            const mockEventData = {
                type: index_1.EmbedEvent.Save,
                data: { answerId: '123' },
            };
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEventData, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockHandleInterceptEvent).not.toHaveBeenCalled();
            });
        });
        test('should handle multiple ApiIntercept events', async () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            await searchEmbed.render();
            const mockEventData1 = {
                type: index_1.EmbedEvent.ApiIntercept,
                data: JSON.stringify({
                    input: '/prism/?op=GetChartWithData',
                    init: {},
                }),
            };
            const mockEventData2 = {
                type: index_1.EmbedEvent.ApiIntercept,
                data: JSON.stringify({
                    input: '/prism/?op=LoadContextBook',
                    init: {},
                }),
            };
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEventData1, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                (0, test_utils_1.postMessageToParent)((0, test_utils_1.getIFrameEl)().contentWindow, mockEventData2, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockHandleInterceptEvent).toHaveBeenCalledTimes(2);
            });
        });
        test('should pass eventPort to executeCallbacks', async () => {
            let capturedExecuteEvent;
            mockHandleInterceptEvent.mockImplementation(async (params) => {
                capturedExecuteEvent = params.executeEvent;
            });
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            const mockCallback = jest.fn();
            searchEmbed.on(index_1.EmbedEvent.ApiIntercept, mockCallback);
            await searchEmbed.render();
            const mockEventData = {
                type: index_1.EmbedEvent.ApiIntercept,
                data: JSON.stringify({
                    input: '/prism/?op=GetChartWithData',
                    init: {},
                }),
            };
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEventData, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(capturedExecuteEvent).toBeDefined();
                // Call executeEvent with a response
                const responseData = { execute: true };
                capturedExecuteEvent(index_1.EmbedEvent.ApiIntercept, responseData);
                // Verify the callback was invoked with the data
                expect(mockCallback).toHaveBeenCalled();
                expect(mockCallback.mock.calls[0][0]).toEqual(responseData);
            });
        });
        test('should handle getUnsavedAnswerTml with empty response', async () => {
            let capturedGetUnsavedAnswerTml;
            mockHandleInterceptEvent.mockImplementation(async (params) => {
                capturedGetUnsavedAnswerTml = params.getUnsavedAnswerTml;
            });
            mockProcessTrigger.mockResolvedValue([]);
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            await searchEmbed.render();
            const mockEventData = {
                type: index_1.EmbedEvent.ApiIntercept,
                data: JSON.stringify({
                    input: '/prism/?op=GetChartWithData',
                    init: {},
                }),
            };
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEventData, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(async () => {
                expect(capturedGetUnsavedAnswerTml).toBeDefined();
                const result = await capturedGetUnsavedAnswerTml({
                    sessionId: 'session-123',
                    vizId: 'viz-456',
                });
                expect(result).toBeUndefined();
            });
        });
        test('should work with LiveboardEmbed', async () => {
            const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                liveboardId: 'test-liveboard-id',
            });
            await liveboardEmbed.render();
            const mockEventData = {
                type: index_1.EmbedEvent.ApiIntercept,
                data: JSON.stringify({
                    input: '/prism/?op=LoadContextBook',
                    init: {},
                }),
            };
            const mockPort = {
                postMessage: jest.fn(),
            };
            await (0, test_utils_1.executeAfterWait)(() => {
                const iframe = (0, test_utils_1.getIFrameEl)();
                (0, test_utils_1.postMessageToParent)(iframe.contentWindow, mockEventData, mockPort);
            });
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(mockHandleInterceptEvent).toHaveBeenCalledTimes(1);
                expect(mockHandleInterceptEvent).toHaveBeenCalledWith(expect.objectContaining({
                    eventData: mockEventData,
                }));
            });
        });
    });
});
describe('Additional Coverage Tests', () => {
    beforeAll(() => {
        (0, index_1.init)({
            thoughtSpotHost: 'tshost',
            authType: index_1.AuthType.None,
        });
    });
    test('should handle getAuthTokenForCookielessInit with non-cookieless auth', async () => {
        const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
        const token = await searchEmbed['getAuthTokenForCookielessInit']();
        expect(token).toBe('');
    });
    test('should call setIFrameHeight', async () => {
        const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
        await searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            searchEmbed['setIFrameHeight'](500);
            expect((0, test_utils_1.getIFrameEl)().style.height).toBe('500px');
        });
    });
    test('should handle preRender with replaceExistingPreRender=true', async () => {
        (0, test_utils_1.createRootEleForEmbed)();
        const embed1 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'test-replace',
            liveboardId: 'lb1',
        });
        await embed1.preRender();
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'test-replace',
            liveboardId: 'lb2',
        });
        await embed2.preRender(false, true);
        expect(document.getElementById('tsEmbed-pre-render-wrapper-test-replace')).toBeTruthy();
    });
    test('should test getIframeSrc base implementation', () => {
        const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
        expect(searchEmbed.getIframeSrc()).toBe('');
    });
    test('should handle createEmbedEventResponder with OnBeforeGetVizDataIntercept', async () => {
        const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
        const mockPort = { postMessage: jest.fn() };
        const responder = searchEmbed['createEmbedEventResponder'](mockPort, index_1.EmbedEvent.OnBeforeGetVizDataIntercept);
        responder({ data: 'test' });
        expect(mockPort.postMessage).toHaveBeenCalled();
    });
    test('should clean up message event listeners', async () => {
        const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');
        const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
        await searchEmbed.render();
        searchEmbed['unsubscribeToMessageEvents']();
        expect(removeEventListenerSpy).toHaveBeenCalledWith('message', expect.any(Function));
    });
});
describe('Trigger method edge cases', () => {
    beforeAll(() => {
        (0, index_1.init)({
            thoughtSpotHost: 'tshost',
            authType: index_1.AuthType.None,
        });
    });
    beforeEach(() => {
        document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
    });
    test('should handle error when trigger is called with undefined messageType', async () => {
        const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
        jest.spyOn(logger_1.logger, 'error');
        await searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(async () => {
            const result = await searchEmbed.trigger(undefined);
            expect(result).toBeNull();
            expect(logger_1.logger.error).toHaveBeenCalledWith(expect.objectContaining({
                errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
                code: types_1.EmbedErrorCodes.HOST_EVENT_TYPE_UNDEFINED,
            }));
        });
    });
    test('should return null when trigger is called before iframe is ready', async () => {
        jest.spyOn(baseInstance, 'getAuthPromise').mockRejectedValueOnce(new Error('Auth failed'));
        const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
        jest.spyOn(logger_1.logger, 'debug');
        await searchEmbed.render();
        await (0, test_utils_1.executeAfterWait)(async () => {
            const result = await searchEmbed.trigger(types_1.HostEvent.Reload);
            expect(result).toBeNull();
        });
    });
    test('isValidationError catch: handleError called with embedErrorDetails and error is rethrown', async () => {
        const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
        const handleErrorSpy = jest.spyOn(searchEmbed, 'handleError').mockImplementation(() => { });
        await searchEmbed.render();
        // First processTrigger call is getAvailableUIPassthroughKeys for
        // DrillDown
        mockProcessTrigger.mockResolvedValueOnce([
            { value: { keys: Object.values(ui_passthrough_contracts_1.UIPassthroughEvent) } },
        ]);
        // DrillDown with no points → throwDrillDownValidationError →
        // isValidationError=true
        await expect(searchEmbed.trigger(types_1.HostEvent.DrillDown, {})).rejects.toThrow('DrillDown requires a valid points object');
        expect(handleErrorSpy).toHaveBeenCalledWith(expect.objectContaining({
            data: expect.objectContaining({ code: types_1.EmbedErrorCodes.HOST_EVENT_VALIDATION }),
        }));
    });
});
describe('PreRender replaceExistingPreRender scenarios', () => {
    beforeAll(() => {
        (0, index_1.init)({
            thoughtSpotHost: 'tshost',
            authType: index_1.AuthType.None,
        });
    });
    beforeEach(() => {
        document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
    });
    afterEach(() => {
        const rootEle = document.getElementById('myRoot');
        rootEle === null || rootEle === void 0 ? void 0 : rootEle.remove();
    });
    test('should skip re-rendering when preRender already exists and replaceExistingPreRender is false', async () => {
        (0, test_utils_1.createRootEleForEmbed)();
        const embed1 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'no-replace-test',
            liveboardId: 'lb1',
        });
        await embed1.preRender();
        await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'no-replace-test',
            liveboardId: 'lb2',
        });
        const result = await embed2.preRender(false, false);
        expect(result).toBe(embed2);
        // The original iframe should still have lb1
        const iframe = (0, test_utils_1.getIFrameEl)();
        expect(iframe.src).toContain('lb1');
    });
});
describe('Destroy error handling', () => {
    beforeAll(() => {
        (0, index_1.init)({
            thoughtSpotHost: 'tshost',
            authType: index_1.AuthType.None,
        });
    });
    beforeEach(() => {
        document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
    });
    test('should handle error gracefully when destroy fails', async () => {
        const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            frameParams: { width: '100%', height: '100%' },
        });
        await appEmbed.render();
        const logSpy = jest.spyOn(logger_1.logger, 'log').mockImplementation(() => { });
        jest.spyOn(Node.prototype, 'removeChild').mockImplementationOnce(() => {
            throw new Error('Remove failed');
        });
        expect(() => {
            appEmbed.destroy();
        }).not.toThrow();
        expect(logSpy).toHaveBeenCalledWith('Error destroying TS Embed', expect.any(Error));
        logSpy.mockReset();
    });
});
describe('Fullscreen change handler behavior', () => {
    beforeAll(() => {
        (0, index_1.init)({
            thoughtSpotHost: 'tshost',
            authType: index_1.AuthType.None,
            disableFullscreenPresentation: false,
        });
    });
    beforeEach(() => {
        document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
    });
    test('should trigger ExitPresentMode when exiting fullscreen', async () => {
        const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId: 'test-lb',
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            const iframe = (0, test_utils_1.getIFrameEl)();
            expect(iframe).toBeTruthy();
        });
        mockProcessTrigger.mockResolvedValue({});
        liveboardEmbed['setupFullscreenChangeHandler']();
        Object.defineProperty(document, 'fullscreenElement', {
            value: null,
            writable: true,
            configurable: true,
        });
        const event = new Event('fullscreenchange');
        document.dispatchEvent(event);
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockProcessTrigger).toHaveBeenLastCalledWith(expect.any(Object), types_1.HostEvent.ExitPresentMode, expect.any(String), expect.any(Object), undefined);
        });
    });
    test('should not trigger ExitPresentMode when entering fullscreen', async () => {
        const liveboardEmbed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            liveboardId: 'test-lb-fullscreen',
        });
        await liveboardEmbed.render();
        await (0, test_utils_1.executeAfterWait)(() => {
            const iframe = (0, test_utils_1.getIFrameEl)();
            expect(iframe).toBeTruthy();
        });
        mockProcessTrigger.mockClear();
        mockProcessTrigger.mockResolvedValue({});
        liveboardEmbed['setupFullscreenChangeHandler']();
        Object.defineProperty(document, 'fullscreenElement', {
            value: (0, test_utils_1.getIFrameEl)(),
            writable: true,
            configurable: true,
        });
        const event = new Event('fullscreenchange');
        document.dispatchEvent(event);
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockProcessTrigger).not.toHaveBeenCalledWith(expect.any(Object), types_1.HostEvent.ExitPresentMode, expect.any(String), expect.any(Object));
        });
    });
    test('disableFullscreenPresentation undefined defaults to true — no fullscreenchange listener registered', () => {
        (0, index_1.init)({
            thoughtSpotHost: 'tshost',
            authType: index_1.AuthType.None,
            // disableFullscreenPresentation not set → defaults to true via ??
            // true
        });
        const embed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
        const addEventListenerSpy = jest.spyOn(document, 'addEventListener');
        embed['setupFullscreenChangeHandler']();
        expect(addEventListenerSpy).not.toHaveBeenCalledWith('fullscreenchange', expect.any(Function));
        addEventListenerSpy.mockRestore();
        // Restore for other tests in this describe
        (0, index_1.init)({ thoughtSpotHost: 'tshost', authType: index_1.AuthType.None, disableFullscreenPresentation: false });
    });
    test('fullscreenchange fires but iFrame.contentWindow is null — trigger NOT called, debug log emitted', () => {
        const embed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
        // Give the embed a fake iFrame with null contentWindow
        embed.iFrame = { contentWindow: null };
        const addEventListenerSpy = jest.spyOn(document, 'addEventListener');
        const loggerDebugSpy = jest.spyOn(logger_1.logger, 'debug').mockImplementation(() => { });
        const triggerSpy = jest.spyOn(embed, 'trigger').mockImplementation(() => Promise.resolve(null));
        embed['setupFullscreenChangeHandler']();
        // Capture the registered handler directly instead of dispatching to
        // document
        const fullscreenCall = addEventListenerSpy.mock.calls.find((c) => c[0] === 'fullscreenchange');
        expect(fullscreenCall).toBeTruthy();
        const handler = fullscreenCall[1];
        Object.defineProperty(document, 'fullscreenElement', { value: null, writable: true, configurable: true });
        handler(new Event('fullscreenchange'));
        expect(triggerSpy).not.toHaveBeenCalled();
        expect(loggerDebugSpy).toHaveBeenCalledWith(expect.stringContaining('Skipping ExitPresentMode'));
        addEventListenerSpy.mockRestore();
        loggerDebugSpy.mockRestore();
        triggerSpy.mockRestore();
    });
});
describe('ShowPreRender with UpdateEmbedParams', () => {
    const setupPreRenderTest = async (preRenderId, initialConfig) => {
        (0, test_utils_1.createRootEleForEmbed)();
        (0, test_utils_1.mockMessageChannel)();
        window.ResizeObserver =
            window.ResizeObserver ||
                jest.fn().mockImplementation(() => ({
                    disconnect: jest.fn(),
                    observe: jest.fn(),
                    unobserve: jest.fn(),
                }));
        const embed1 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId,
            ...initialConfig,
        });
        await embed1.preRender();
        await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
        embed1.isEmbedContainerLoaded = true;
        mockProcessTrigger.mockClear();
        mockProcessTrigger.mockResolvedValue({});
        return embed1;
    };
    beforeAll(() => {
        (0, index_1.init)({
            thoughtSpotHost: 'tshost',
            authType: index_1.AuthType.None,
        });
    });
    afterEach(() => {
        const rootEle = document.getElementById('myRoot');
        rootEle === null || rootEle === void 0 ? void 0 : rootEle.remove();
    });
    test('should trigger UpdateEmbedParams when showPreRender connects to existing prerendered component', async () => {
        await setupPreRenderTest('update-params-test', { liveboardId: 'original-lb' });
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'update-params-test',
            liveboardId: 'updated-lb',
        });
        embed2.showPreRender();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockProcessTrigger).toHaveBeenLastCalledWith(expect.any(Object), types_1.HostEvent.UpdateEmbedParams, expect.any(String), expect.objectContaining({
                liveboardId: 'updated-lb',
            }), undefined);
        });
    });
    test('should trigger UpdateEmbedParams with runtime filters and visible vizs', async () => {
        await setupPreRenderTest('url-param-test', { liveboardId: 'original-lb' });
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'url-param-test',
            liveboardId: 'original-lb',
            visibleVizs: ['viz-1'],
            runtimeFilters: [
                {
                    columnName: 'Color',
                    operator: types_1.RuntimeFilterOp.IN,
                    values: ['red', 'blue'],
                },
                {
                    columnName: 'Region',
                    operator: types_1.RuntimeFilterOp.EQ,
                    values: ['North'],
                },
            ],
        });
        embed2.showPreRender();
        await (0, test_utils_1.executeAfterWait)(() => {
            // Not LastCalledWith: LiveboardEmbed fires Navigate after this.
            expect(mockProcessTrigger).toHaveBeenCalledWith(expect.any(Object), types_1.HostEvent.UpdateEmbedParams, expect.any(String), expect.objectContaining({
                liveboardId: 'original-lb',
                visibleVizs: ['viz-1'],
                runtimeFilters: [
                    {
                        columnName: 'Color',
                        operator: types_1.RuntimeFilterOp.IN,
                        values: ['red', 'blue'],
                    },
                    {
                        columnName: 'Region',
                        operator: types_1.RuntimeFilterOp.EQ,
                        values: ['North'],
                    },
                ],
            }), undefined);
        });
    });
    test('should trigger UpdateEmbedParams with updated config', async () => {
        await setupPreRenderTest('preserve-config-test', {
            liveboardId: 'original-lb',
            runtimeFilters: [
                {
                    columnName: 'Color',
                    operator: types_1.RuntimeFilterOp.IN,
                    values: ['red', 'blue'],
                },
            ],
        });
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'preserve-config-test',
            liveboardId: 'original-lb',
            visibleVizs: ['viz-1', 'viz-2'],
            runtimeFilters: [
                {
                    columnName: 'Region',
                    operator: types_1.RuntimeFilterOp.EQ,
                    values: ['North'],
                },
            ],
        });
        embed2.showPreRender();
        await (0, test_utils_1.executeAfterWait)(() => {
            // Not LastCalledWith: LiveboardEmbed fires Navigate after this.
            expect(mockProcessTrigger).toHaveBeenCalledWith(expect.any(Object), types_1.HostEvent.UpdateEmbedParams, expect.any(String), expect.objectContaining({
                liveboardId: 'original-lb',
                visibleVizs: ['viz-1', 'viz-2'],
                runtimeFilters: [
                    {
                        columnName: 'Region',
                        operator: types_1.RuntimeFilterOp.EQ,
                        values: ['North'],
                    },
                ],
            }), undefined);
        });
    });
    test('should carry a disabledActionReason map in UpdateEmbedParams', async () => {
        await setupPreRenderTest('params-disabled-reason', { liveboardId: 'original-lb' });
        jest.spyOn(logger_1.logger, 'warn').mockImplementation(() => { });
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'params-disabled-reason',
            liveboardId: 'original-lb',
            disabledActions: [types_1.Action.Download, types_1.Action.Save],
            disabledActionReason: {
                [types_1.Action.Download]: 'Downloads require a Pro license',
                GENERIC_REASON: 'Not available for your account',
                notAnAction: 'dropped',
            },
        });
        embed2.showPreRender();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockProcessTrigger).toHaveBeenCalledWith(expect.any(Object), types_1.HostEvent.UpdateEmbedParams, expect.any(String), expect.objectContaining({
                // Parsed back from JSON, with the unknown key already
                // dropped.
                [types_1.Param.DisableActionReason]: {
                    [types_1.Action.Download]: 'Downloads require a Pro license',
                    GENERIC_REASON: 'Not available for your account',
                },
            }), undefined);
        });
    });
    test('should carry the new config filters in UpdateEmbedParams', async () => {
        await setupPreRenderTest('params-new-filters', { liveboardId: 'original-lb' });
        const runtimeFilters = [
            {
                columnName: 'Color',
                operator: types_1.RuntimeFilterOp.IN,
                values: ['red', 'blue'],
            },
        ];
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'params-new-filters',
            liveboardId: 'original-lb',
            runtimeFilters,
        });
        embed2.showPreRender();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockProcessTrigger).toHaveBeenCalledWith(expect.any(Object), types_1.HostEvent.UpdateEmbedParams, expect.any(String), expect.objectContaining({
                runtimeFilters,
                // The serialized form is the one the container reads.
                runtimeFilterParams: 'col1=Color&op1=IN&val1=red&val1=blue',
            }), undefined);
            // Everything rides in the params payload; nothing follows it.
            const runtimeFilterCalls = mockProcessTrigger.mock.calls.filter((call) => call[1] === types_1.HostEvent.UpdateRuntimeFilters);
            expect(runtimeFilterCalls).toHaveLength(0);
        });
    });
    test('should serialize the filters when they are not excluded from the URL', async () => {
        await setupPreRenderTest('params-url-filters', { liveboardId: 'original-lb' });
        // With the flag off, getDefaultAppInitData leaves runtimeFilterParams
        // null and a URL render carries the filters in the iframe's query
        // string. A show cycle has no URL, so the payload has to carry them.
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'params-url-filters',
            liveboardId: 'original-lb',
            excludeRuntimeFiltersfromURL: false,
            runtimeFilters: [
                {
                    columnName: 'Color',
                    operator: types_1.RuntimeFilterOp.IN,
                    values: ['red'],
                },
            ],
        });
        embed2.showPreRender();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockProcessTrigger).toHaveBeenCalledWith(expect.any(Object), types_1.HostEvent.UpdateEmbedParams, expect.any(String), expect.objectContaining({
                runtimeFilterParams: 'col1=Color&op1=IN&val1=red',
            }), undefined);
        });
    });
    test('should trigger Navigate only after UpdateEmbedParams has settled', async () => {
        const embed1 = await setupPreRenderTest('navigate-after-params', {
            liveboardId: 'original-lb',
            runtimeFilters: [
                {
                    columnName: 'Color',
                    operator: types_1.RuntimeFilterOp.IN,
                    values: ['red'],
                },
            ],
        });
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'navigate-after-params',
            liveboardId: 'updated-lb',
        });
        embed2.showPreRender();
        // Earlier tests' pre-renders can still be navigating, so only look at
        // the calls aimed at this pre-render's iframe
        const getEventTypes = () => mockProcessTrigger.mock.calls
            .filter((call) => call[0] === embed1.iFrame)
            .map((call) => call[1]);
        // Inside the settle window the params are already out
        // and Navigate is not.
        await (0, test_utils_1.executeAfterWait)(() => {
            const eventTypes = getEventTypes();
            expect(eventTypes).toContain(types_1.HostEvent.UpdateEmbedParams);
            expect(eventTypes).not.toContain(types_1.HostEvent.Navigate);
        }, 50);
        await (0, test_utils_1.executeAfterWait)(() => {
            const eventTypes = getEventTypes();
            // A Navigate that beat the params would make the container load
            // `updated-lb` while still holding `original-lb`'s runtime filters,
            // and drop the params that then arrive mid-load (SCAL-336321).
            expect(eventTypes).toContain(types_1.HostEvent.Navigate);
            expect(eventTypes.indexOf(types_1.HostEvent.UpdateEmbedParams)).toBeLessThan(eventTypes.indexOf(types_1.HostEvent.Navigate));
        }, 300);
    });
    test('should mark the params empty when the config declares no filters', async () => {
        await setupPreRenderTest('params-clear-filters', {
            liveboardId: 'original-lb',
            runtimeFilters: [
                {
                    columnName: 'Color',
                    operator: types_1.RuntimeFilterOp.IN,
                    values: ['red', 'blue'],
                },
            ],
        });
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'params-clear-filters',
            liveboardId: 'original-lb',
        });
        embed2.showPreRender();
        await (0, test_utils_1.executeAfterWait)(() => {
            // Not null and not '': the container only reads this field when it
            // is truthy, so either would leave the previous embed's filters in
            // place. A lone separator passes that gate and parses to {}.
            expect(mockProcessTrigger).toHaveBeenCalledWith(expect.any(Object), types_1.HostEvent.UpdateEmbedParams, expect.any(String), expect.objectContaining({ runtimeFilterParams: '&' }), undefined);
            const runtimeFilterCalls = mockProcessTrigger.mock.calls.filter((call) => call[1] === types_1.HostEvent.UpdateRuntimeFilters);
            expect(runtimeFilterCalls).toHaveLength(0);
        });
    });
    test('should mark the params empty for an explicitly empty filter array', async () => {
        await setupPreRenderTest('params-empty-array', {
            liveboardId: 'original-lb',
            runtimeFilters: [
                {
                    columnName: 'Color',
                    operator: types_1.RuntimeFilterOp.IN,
                    values: ['red'],
                },
            ],
        });
        // `runtimeFilters: []` is the shape the customer reported as not
        // resetting anything.
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'params-empty-array',
            liveboardId: 'original-lb',
            runtimeFilters: [],
        });
        embed2.showPreRender();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockProcessTrigger).toHaveBeenCalledWith(expect.any(Object), types_1.HostEvent.UpdateEmbedParams, expect.any(String), expect.objectContaining({ runtimeFilterParams: '&' }), undefined);
        });
    });
    test('should mark the params empty when no config in the chain has filters', async () => {
        await setupPreRenderTest('params-no-filters', { liveboardId: 'original-lb' });
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'params-no-filters',
            liveboardId: 'updated-lb',
        });
        embed2.showPreRender();
        await (0, test_utils_1.executeAfterWait)(() => {
            const paramsCall = mockProcessTrigger.mock.calls.find((call) => call[1] === types_1.HostEvent.UpdateEmbedParams);
            expect(paramsCall === null || paramsCall === void 0 ? void 0 : paramsCall[3]).not.toHaveProperty('runtimeFilters');
            expect(paramsCall === null || paramsCall === void 0 ? void 0 : paramsCall[3].runtimeFilterParams).toBe('&');
        });
    });
    test('should state each embed filters as the pre-render is handed along', async () => {
        await setupPreRenderTest('params-chain', {
            liveboardId: 'original-lb',
            runtimeFilters: [
                {
                    columnName: 'Color',
                    operator: types_1.RuntimeFilterOp.IN,
                    values: ['red', 'blue'],
                },
            ],
        });
        // Second in the chain declares none, so it empties the field rather
        // than letting the creator's filters stand.
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'params-chain',
            liveboardId: 'second-lb',
        });
        await embed2.showPreRender();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockProcessTrigger).toHaveBeenCalledWith(expect.any(Object), types_1.HostEvent.UpdateEmbedParams, expect.any(String), expect.objectContaining({ runtimeFilterParams: '&' }), undefined);
        });
        mockProcessTrigger.mockClear();
        // Third declares its own, and states them without reference to either
        // embed before it.
        const embed3 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'params-chain',
            liveboardId: 'third-lb',
            runtimeFilters: [
                {
                    columnName: 'Region',
                    operator: types_1.RuntimeFilterOp.EQ,
                    values: ['North'],
                },
            ],
        });
        await embed3.showPreRender();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockProcessTrigger).toHaveBeenCalledWith(expect.any(Object), types_1.HostEvent.UpdateEmbedParams, expect.any(String), expect.objectContaining({
                runtimeFilterParams: 'col1=Region&op1=EQ&val1=North',
            }), undefined);
        });
    });
    test('should carry the new config runtime parameters in UpdateEmbedParams', async () => {
        await setupPreRenderTest('params-parameters', {
            liveboardId: 'original-lb',
            runtimeParameters: [{ name: 'Region Param', value: 'East' }],
        });
        const runtimeParameters = [{ name: 'Region Param', value: 'West' }];
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'params-parameters',
            liveboardId: 'original-lb',
            runtimeParameters,
        });
        embed2.showPreRender();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockProcessTrigger).toHaveBeenCalledWith(expect.any(Object), types_1.HostEvent.UpdateEmbedParams, expect.any(String), expect.objectContaining({
                runtimeParameters,
                runtimeParameterParams: 'param1=Region%20Param&paramVal1=West',
            }), undefined);
            // A parameter always carries a value, so the payload says
            // everything there is to say — no follow-up event.
            const parameterCalls = mockProcessTrigger.mock.calls.filter((call) => call[1] === types_1.HostEvent.UpdateParameters);
            expect(parameterCalls).toHaveLength(0);
        });
    });
    test('should mark the params empty when the config declares no parameters', async () => {
        await setupPreRenderTest('params-clear-parameters', {
            liveboardId: 'original-lb',
            runtimeParameters: [{ name: 'Region Param', value: 'East' }],
        });
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'params-clear-parameters',
            liveboardId: 'original-lb',
        });
        embed2.showPreRender();
        await (0, test_utils_1.executeAfterWait)(() => {
            // Same gate as the filters: the container only reads this field
            // when it is truthy, so null would leave 'East' standing.
            expect(mockProcessTrigger).toHaveBeenCalledWith(expect.any(Object), types_1.HostEvent.UpdateEmbedParams, expect.any(String), expect.objectContaining({ runtimeParameterParams: '&' }), undefined);
        });
    });
    test('should keep an empty string parameter value distinct from having none', async () => {
        await setupPreRenderTest('params-empty-value', { liveboardId: 'original-lb' });
        // `paramVal1=` is that parameter's value, not an absence — so it must
        // not collapse to the empty marker.
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'params-empty-value',
            liveboardId: 'original-lb',
            runtimeParameters: [{ name: 'Region Param', value: '' }],
        });
        embed2.showPreRender();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(mockProcessTrigger).toHaveBeenCalledWith(expect.any(Object), types_1.HostEvent.UpdateEmbedParams, expect.any(String), expect.objectContaining({
                runtimeParameterParams: 'param1=Region%20Param&paramVal1=',
            }), undefined);
        });
    });
    test('should hand the pre-render over to the embed being shown', async () => {
        const embed1 = await setupPreRenderTest('take-over-state', { liveboardId: 'original-lb' });
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'take-over-state',
            liveboardId: 'second-lb',
        });
        await embed2.showPreRender();
        // It connected to embed1's pre-render and is now what the wrapper
        // points at, so getPreRenderObj() means "what is showing".
        expect(embed2.getPreRenderObj()).toBe(embed2);
        expect(embed1.getPreRenderObj()).toBe(embed2);
    });
    test('should not strand callbacks when the container loads after the shown embed was hidden', async () => {
        // The creator is subscribed but the container has NOT announced itself
        // yet, which is the state a real pre-render starts in.
        const embed1 = await setupPreRenderTest('loaded-after-hide', { liveboardId: 'original-lb' });
        embed1.isEmbedContainerLoaded = false;
        // Second embed shows, takes the pre-render over, then is hidden — which
        // unsubscribes it, so it will never hear EmbedListenerReady itself.
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'loaded-after-hide',
            liveboardId: 'second-lb',
        });
        await embed2.showPreRender();
        embed2.hidePreRender();
        expect(embed2.isEmbedContainerLoaded).toBe(false);
        // Container comes up and the creator hears it.
        embed1.createEmbedContainerHandler(index_1.EmbedEvent.EmbedListenerReady)();
        mockProcessTrigger.mockClear();
        mockProcessTrigger.mockResolvedValue({});
        // A third embed reads the state off embed2, which owns the wrapper and
        // never learned the container was up. Reading a per-instance snapshot
        // here leaves UpdateEmbedParams queued forever and the pre-render stuck
        // on the previous liveboard.
        const embed3 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'loaded-after-hide',
            liveboardId: 'third-lb',
        });
        await embed3.showPreRender();
        expect(embed3.isEmbedContainerLoaded).toBe(true);
        await (0, test_utils_1.executeAfterWait)(() => {
            const eventTypes = mockProcessTrigger.mock.calls.map((call) => call[1]);
            expect(eventTypes).toContain(types_1.HostEvent.UpdateEmbedParams);
        }, 300);
    });
    test('should not reconcile runtime filters unless the view config opts in', async () => {
        await setupPreRenderTest('reconcile-flag-off', {
            liveboardId: 'original-lb',
            runtimeFilters: [
                {
                    columnName: 'Color',
                    operator: types_1.RuntimeFilterOp.IN,
                    values: ['red', 'blue'],
                },
            ],
        });
        // Same shape as the clear-filters case above, minus the flag: the
        // previous config left filters on the shared pre-render and this one
        // declares none. Without preRenderConfig.reconcileRuntimeParams the SDK
        // leaves that to the container, so no UpdateRuntimeFilters goes out.
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'reconcile-flag-off',
            liveboardId: 'original-lb',
        });
        embed2.showPreRender();
        await (0, test_utils_1.executeAfterWait)(() => {
            const eventTypes = mockProcessTrigger.mock.calls.map((call) => call[1]);
            expect(eventTypes).toContain(types_1.HostEvent.UpdateEmbedParams);
            expect(eventTypes).not.toContain(types_1.HostEvent.UpdateRuntimeFilters);
        });
    });
    test('should handle error when getUpdateEmbedParamsObject fails during showPreRender', async () => {
        await setupPreRenderTest('error-test', { liveboardId: 'original-lb' });
        const handleErrorSpy = jest.spyOn(index_1.LiveboardEmbed.prototype, 'handleError');
        const embed2 = new index_1.LiveboardEmbed('#tsEmbedDiv', {
            preRenderId: 'error-test',
            liveboardId: 'updated-lb',
        });
        const mockError = new Error('Failed to get params');
        jest.spyOn(embed2, 'getUpdateEmbedParamsObject').mockRejectedValue(mockError);
        embed2.showPreRender();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(handleErrorSpy).toHaveBeenCalledWith(expect.objectContaining({
                errorType: types_1.ErrorDetailsTypes.API,
                message: 'Failed to get params',
                code: types_1.EmbedErrorCodes.UPDATE_PARAMS_FAILED,
                error: 'Failed to get params',
            }));
            expect(mockProcessTrigger).not.toHaveBeenCalledWith(expect.any(Object), types_1.HostEvent.UpdateEmbedParams, expect.any(String), expect.any(Object));
        });
        handleErrorSpy.mockRestore();
    });
    test('should set allow "local-network-access" correctly on the iframe', async () => {
        const appEmbed = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            frameParams: { width: '100%', height: '100%' },
        });
        await appEmbed.render();
        const iframe = (0, test_utils_1.getIFrameEl)();
        expect(iframe.allow).toContain('local-network-access');
        expect(iframe.allow).toContain('fullscreen');
        expect(iframe.allow).toContain('clipboard-read');
        expect(iframe.allow).toContain('clipboard-write');
    });
    describe('shouldSkipEvent', () => {
        beforeAll(() => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
            });
        });
        // Matches the structure produced by createValidationError /
        // embedErrorDetails
        const makeNestedValidationData = (message = 'invalid payload') => ({
            type: index_1.EmbedEvent.Error,
            data: {
                errorType: 'VALIDATION_ERROR',
                message,
                code: types_1.EmbedErrorCodes.HOST_EVENT_VALIDATION,
                error: message,
            },
        });
        // Matches the flat structure where errorType sits at the top level of
        // data
        const makeFlatValidationData = (message = 'invalid payload') => ({
            errorType: types_1.EmbedErrorCodes.HOST_EVENT_VALIDATION,
            message,
            code: types_1.EmbedErrorCodes.HOST_EVENT_VALIDATION,
        });
        const makeEmbed = (viewConfig) => {
            const embed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                ...viewConfig,
            });
            return embed;
        };
        test('skips Error event and logs warning when useHostEventsV2 is true and shouldBypassPayloadValidation is true', () => {
            jest.spyOn(logger_1.logger, 'warn');
            const errorHandler = jest.fn();
            const embed = makeEmbed({ useHostEventsV2: true, shouldBypassPayloadValidation: true });
            embed.on(index_1.EmbedEvent.Error, errorHandler);
            embed.executeCallbacks(index_1.EmbedEvent.Error, makeNestedValidationData());
            expect(errorHandler).not.toHaveBeenCalled();
            expect(logger_1.logger.warn).toHaveBeenCalledWith('Host Event Validation failed: invalid payload');
        });
        test('skips Error event when errorType is resolved from data.data.code (nested format)', () => {
            jest.spyOn(logger_1.logger, 'warn');
            const errorHandler = jest.fn();
            const embed = makeEmbed({ useHostEventsV2: true, shouldBypassPayloadValidation: true });
            embed.on(index_1.EmbedEvent.Error, errorHandler);
            embed.executeCallbacks(index_1.EmbedEvent.Error, makeNestedValidationData('nested error'));
            expect(errorHandler).not.toHaveBeenCalled();
            expect(logger_1.logger.warn).toHaveBeenCalledWith('Host Event Validation failed: nested error');
        });
        test('skips Error event when errorType is resolved from data.errorType (flat format)', () => {
            jest.spyOn(logger_1.logger, 'warn');
            const errorHandler = jest.fn();
            const embed = makeEmbed({ useHostEventsV2: true, shouldBypassPayloadValidation: true });
            embed.on(index_1.EmbedEvent.Error, errorHandler);
            embed.executeCallbacks(index_1.EmbedEvent.Error, makeFlatValidationData());
            expect(errorHandler).not.toHaveBeenCalled();
        });
        test('delivers Error event to handler when useHostEventsV2 is true and shouldBypassPayloadValidation is undefined', () => {
            const errorHandler = jest.fn();
            const embed = makeEmbed({
                useHostEventsV2: true,
                shouldBypassPayloadValidation: undefined,
            });
            embed.on(index_1.EmbedEvent.Error, errorHandler);
            embed.executeCallbacks(index_1.EmbedEvent.Error, makeNestedValidationData());
            expect(errorHandler).toHaveBeenCalled();
        });
        test('delivers Error event to handler when useHostEventsV2 is true and shouldBypassPayloadValidation is false', () => {
            const errorHandler = jest.fn();
            const embed = makeEmbed({
                useHostEventsV2: true,
                shouldBypassPayloadValidation: false,
            });
            embed.on(index_1.EmbedEvent.Error, errorHandler);
            embed.executeCallbacks(index_1.EmbedEvent.Error, makeNestedValidationData());
            expect(errorHandler).toHaveBeenCalled();
        });
        test('skips Error event when useHostEventsV2 is false regardless of shouldBypassPayloadValidation', () => {
            jest.spyOn(logger_1.logger, 'warn');
            const errorHandler = jest.fn();
            const embed = makeEmbed({
                useHostEventsV2: false,
                shouldBypassPayloadValidation: undefined,
            });
            embed.on(index_1.EmbedEvent.Error, errorHandler);
            embed.executeCallbacks(index_1.EmbedEvent.Error, makeNestedValidationData());
            expect(errorHandler).not.toHaveBeenCalled();
            expect(logger_1.logger.warn).toHaveBeenCalledWith('Host Event Validation failed: invalid payload');
        });
        test('logs warning with undefined message when flat format has no nested data', () => {
            jest.spyOn(logger_1.logger, 'warn');
            const embed = makeEmbed({ useHostEventsV2: true, shouldBypassPayloadValidation: true });
            embed.on(index_1.EmbedEvent.Error, jest.fn());
            embed.executeCallbacks(index_1.EmbedEvent.Error, makeFlatValidationData());
            expect(logger_1.logger.warn).toHaveBeenCalledWith('Host Event Validation failed: undefined');
        });
        test('skips Error event when useHostEventsV2 is false and shouldBypassPayloadValidation is true', () => {
            jest.spyOn(logger_1.logger, 'warn');
            const errorHandler = jest.fn();
            const embed = makeEmbed({
                useHostEventsV2: false,
                shouldBypassPayloadValidation: true,
            });
            embed.on(index_1.EmbedEvent.Error, errorHandler);
            embed.executeCallbacks(index_1.EmbedEvent.Error, makeNestedValidationData());
            expect(errorHandler).not.toHaveBeenCalled();
            expect(logger_1.logger.warn).toHaveBeenCalledWith('Host Event Validation failed: invalid payload');
        });
        test('skips via handleError when shouldBypassPayloadValidation is true', () => {
            jest.spyOn(logger_1.logger, 'warn');
            const errorHandler = jest.fn();
            const embed = makeEmbed({ useHostEventsV2: true, shouldBypassPayloadValidation: true });
            embed.on(index_1.EmbedEvent.Error, errorHandler);
            embed.handleError({
                type: index_1.EmbedEvent.Error,
                data: {
                    errorType: 'VALIDATION_ERROR',
                    message: 'bad payload',
                    code: types_1.EmbedErrorCodes.HOST_EVENT_VALIDATION,
                    error: 'bad payload',
                },
            });
            expect(errorHandler).not.toHaveBeenCalled();
            expect(logger_1.logger.warn).toHaveBeenCalledWith('Host Event Validation failed: bad payload');
        });
        test('delivers Error event to EmbedEvent.ALL handler when not skipped', () => {
            const allHandler = jest.fn();
            const embed = makeEmbed({
                useHostEventsV2: true,
                shouldBypassPayloadValidation: false,
            });
            embed.on(index_1.EmbedEvent.ALL, allHandler);
            embed.executeCallbacks(index_1.EmbedEvent.Error, makeNestedValidationData());
            expect(allHandler).toHaveBeenCalled();
        });
        test('does not skip non-Error events even with HOST_EVENT_VALIDATION error code', () => {
            const customActionHandler = jest.fn();
            const embed = makeEmbed({
                useHostEventsV2: true,
                shouldBypassPayloadValidation: false,
            });
            embed.on(index_1.EmbedEvent.CustomAction, customActionHandler);
            embed.executeCallbacks(index_1.EmbedEvent.CustomAction, {
                data: { code: types_1.EmbedErrorCodes.HOST_EVENT_VALIDATION },
            });
            expect(customActionHandler).toHaveBeenCalled();
        });
        test('does not skip Error events with unrelated error codes', () => {
            const errorHandler = jest.fn();
            const embed = makeEmbed({
                useHostEventsV2: true,
                shouldBypassPayloadValidation: false,
            });
            embed.on(index_1.EmbedEvent.Error, errorHandler);
            embed.executeCallbacks(index_1.EmbedEvent.Error, {
                errorType: 'SOME_OTHER_ERROR',
                message: 'something else failed',
            });
            expect(errorHandler).toHaveBeenCalled();
        });
    });
    describe('constructor init-path branching (SCAL-315058)', () => {
        beforeEach(() => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
            });
        });
        it('sets hostElement from domSelector', () => {
            const embed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            expect(embed.hostElement).toBe((0, test_utils_1.getRootEl)());
        });
        it('skips isReadyForRenderPromise when init already completed', () => {
            jest.spyOn(baseInstance, 'getIsInitCompleted').mockReturnValue(true);
            const embed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            expect(embed.shouldWaitForRenderPromise).toBe(false);
            expect(embed.isReadyForRenderPromise).toBeUndefined();
        });
        it('sets isReadyForRenderPromise when init not yet completed', () => {
            jest.spyOn(baseInstance, 'getIsInitCompleted').mockReturnValue(false);
            const embed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            expect(embed.shouldWaitForRenderPromise).toBe(true);
            expect(embed.isReadyForRenderPromise).toBeInstanceOf(Promise);
        });
        it('afterInit runs synchronously when init already completed', () => {
            jest.spyOn(baseInstance, 'getIsInitCompleted').mockReturnValue(true);
            const embed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            // thoughtSpotHost is set by afterInit;
            // must be non-empty after constructor
            expect(embed.thoughtSpotHost).toBeTruthy();
        });
        it('does not set isReadyForRenderPromise when shouldWaitForRenderPromise is false', () => {
            jest.spyOn(baseInstance, 'getIsInitCompleted').mockReturnValue(true);
            const embed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            expect(embed.shouldWaitForRenderPromise).toBe(false);
            // isReadyForRenderPromise must be undefined
            //  so no unnecessary await occurs
            expect(embed.isReadyForRenderPromise).toBeUndefined();
        });
        it('shouldWaitForRenderPromise flips to false after promise settles', async () => {
            jest.spyOn(baseInstance, 'getIsInitCompleted').mockReturnValue(false);
            const embed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            expect(embed.shouldWaitForRenderPromise).toBe(true);
            await embed.isReadyForRenderPromise;
            expect(embed.shouldWaitForRenderPromise).toBe(false);
        });
        it('calls throwInitError when getInitPromise rejects', async () => {
            jest.spyOn(baseInstance, 'getIsInitCompleted').mockReturnValue(false);
            jest.spyOn(baseInstance, 'getInitPromise').mockReturnValue(Promise.reject(new Error('init failed')));
            const embed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            const throwInitErrorSpy = jest.spyOn(embed, 'throwInitError');
            await embed.isReadyForRenderPromise;
            expect(throwInitErrorSpy).toHaveBeenCalled();
        });
        it('shouldWaitForRenderPromise flips to false even when getInitPromise rejects', async () => {
            jest.spyOn(baseInstance, 'getIsInitCompleted').mockReturnValue(false);
            jest.spyOn(baseInstance, 'getInitPromise').mockReturnValue(Promise.reject(new Error('init failed')));
            const embed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            await embed.isReadyForRenderPromise;
            expect(embed.shouldWaitForRenderPromise).toBe(false);
        });
    });
    describe('preRender ID object includes placeHolder (SCAL-315058)', () => {
        beforeAll(() => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
            });
        });
        it('getPreRenderIds returns placeHolder key', () => {
            (0, test_utils_1.createRootEleForEmbed)();
            const embed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                preRenderId: 'ph-test',
                liveboardId: 'lb-id',
            });
            const ids = embed.getPreRenderIds();
            expect(ids.placeHolder).toBe('tsEmbed-pre-render-placeholder-ph-test');
        });
    });
    describe('pre-render connection logic (SCAL-315058)', () => {
        beforeAll(() => {
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
            });
        });
        it('returns false when the wrapper is absent', () => {
            (0, test_utils_1.createRootEleForEmbed)();
            const embed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                preRenderId: 'conn-test',
                liveboardId: 'lb-id',
            });
            expect(embed.preRenderController.isConnected()).toBe(false);
        });
        it('returns true once the wrapper and child are set', () => {
            (0, test_utils_1.createRootEleForEmbed)();
            const embed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                preRenderId: 'conn-test-2',
                liveboardId: 'lb-id',
            });
            embed.preRenderController.wrapper = document.createElement('div');
            embed.preRenderController.child = document.createElement('div');
            expect(embed.preRenderController.isConnected()).toBe(true);
        });
    });
    describe('showPreRender inserts placeholder into hostElement (SCAL-315058)', () => {
        beforeAll(() => {
            // Clear spy implementations that may have leaked from prior
            // describe blocks (e.g. getIsInitCompleted/getInitPromise mocks set
            // in 'constructor init-path branching' persist across describes
            // because clearAllMocks only clears call history, not
            // implementations).
            jest.restoreAllMocks();
            jest.spyOn(authInstance, 'postLoginService').mockResolvedValue(undefined);
            (0, index_1.init)({
                thoughtSpotHost: 'tshost',
                authType: index_1.AuthType.None,
            });
            window.ResizeObserver = jest.fn().mockImplementation(() => ({
                disconnect: jest.fn(),
                observe: jest.fn(),
                unobserve: jest.fn(),
            }));
        });
        it('showPreRender creates a placeholder element with the correct id', async () => {
            (0, test_utils_1.createRootEleForEmbed)();
            const embed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                preRenderId: 'ph-lifecycle-test',
                liveboardId: 'lb-id',
            });
            await embed.preRender();
            await (0, test_utils_1.waitFor)(() => !!document.querySelector('#tsEmbed-pre-render-child-ph-lifecycle-test'));
            await embed.showPreRender();
            const placeholderEle = embed.getPreRenderPlaceHolderElement();
            expect(placeholderEle).not.toBeNull();
            expect(placeholderEle.id).toBe('tsEmbed-pre-render-placeholder-ph-lifecycle-test');
            // placeholder is attached to a parent element (inside hostElement)
            expect(placeholderEle.parentElement).not.toBeNull();
            embed.destroy();
        });
        // showPreRender located the stale placeholder with a subtree-wide
        // querySelector but removed it with hostElement.removeChild(), which
        // only accepts direct children. With fullHeight the placeholder can be
        // nested deeper than a direct child, so removeChild threw
        // "NotFoundError: Failed to execute 'removeChild' on 'Node'".
        it('showPreRender removes a placeholder nested below a direct child without throwing', async () => {
            (0, test_utils_1.createRootEleForEmbed)();
            const embed = new index_1.LiveboardEmbed('#tsEmbedDiv', {
                preRenderId: 'ph-nested-test',
                liveboardId: 'lb-id',
                fullHeight: true,
            });
            await embed.preRender();
            await (0, test_utils_1.waitFor)(() => !!document.querySelector('#tsEmbed-pre-render-child-ph-nested-test'));
            const hostElement = document.querySelector('#tsEmbedDiv');
            const placeHolderId = 'tsEmbed-pre-render-placeholder-ph-nested-test';
            // Simulate the fullHeight layout where the placeholder ends up as
            // a grandchild of the host element rather than a direct child.
            const intermediateWrapper = document.createElement('div');
            const staleNestedPlaceholder = document.createElement('div');
            staleNestedPlaceholder.id = placeHolderId;
            intermediateWrapper.appendChild(staleNestedPlaceholder);
            hostElement.appendChild(intermediateWrapper);
            expect(hostElement.querySelector(`#${placeHolderId}`)).toBe(staleNestedPlaceholder);
            // Before the fix this threw NotFoundError.
            await expect(embed.showPreRender()).resolves.toBeDefined();
            // The stale nested placeholder is gone; the fresh one is a direct
            // child.
            expect(staleNestedPlaceholder.isConnected).toBe(false);
            const currentPlaceholder = embed.getPreRenderPlaceHolderElement();
            expect(currentPlaceholder.parentElement).toBe(hostElement);
            embed.destroy();
        });
    });
    describe('trigger typing contracts (compile-time)', () => {
        it('infers typed response for no-payload calls on the base trigger', () => {
            const searchEmbed = new index_1.SearchEmbed((0, test_utils_1.getRootEl)(), defaultViewConfig);
            const getTabs = () => searchEmbed.trigger(types_1.HostEvent.GetTabs);
            const tabsIsTyped = false;
            const tabsHasContractFields = true;
            const probeUnknownField = (r) => 
            // @ts-expect-error — field not on the GetTabs contract (was
            // silent when `any`)
            r.tabCount;
            void probeUnknownField;
            const reload = () => searchEmbed.trigger(types_1.HostEvent.Reload);
            const reloadStaysAny = true;
            expect([tabsIsTyped, tabsHasContractFields, reloadStaysAny])
                .toEqual([false, true, true]);
        });
    });
});
describe('excludeConfigFromURL', () => {
    const lbConfig = {
        liveboardId,
        hiddenActions: [types_1.Action.Download],
        additionalFlags: { internalBlinkFlag: true },
        liveboardV2: true,
    };
    const withPostMessage = (viewConfig) => ({
        ...viewConfig,
        additionalFlags: { ...viewConfig.additionalFlags, excludeConfigFromURL: true },
    });
    const renderAndGetSrc = async (viewConfig) => {
        const embed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), { ...defaultViewConfig, ...viewConfig });
        await embed.render();
        await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
        return { embed, src: (0, test_utils_1.getIFrameSrc)() };
    };
    const signalFrameReady = () => {
        (0, test_utils_1.postMessageToParent)((0, test_utils_1.getIFrameEl)().contentWindow, {
            type: index_1.EmbedEvent.EmbedListenerReady,
        });
    };
    beforeEach(() => {
        document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
        mockProcessTrigger.mockReset();
        mockProcessTrigger.mockResolvedValue({});
        (0, index_1.init)({
            thoughtSpotHost,
            authType: index_1.AuthType.None,
        });
    });
    test('leaves the URL untouched when the flag is not set', async () => {
        const { src } = await renderAndGetSrc(lbConfig);
        expect(src).toContain('hideAction=');
        expect(src).toContain('internalBlinkFlag=true');
        expect(src).toContain('isPinboardV2Enabled=true');
    });
    test('keeps only the bootstrap params on the URL when the flag is set', async () => {
        const { src } = await renderAndGetSrc(withPostMessage(lbConfig));
        // Boot and auth handshake stays on the URL.
        expect(src).toContain('hostAppUrl=');
        expect(src).toContain(`authType=${index_1.AuthType.None}`);
        expect(src).toContain(`sdkVersion=${package_json_1.version}`);
        expect(src).toContain('blockNonEmbedFullAppAccess=true');
        expect(src).toContain('viewPortHeight=');
        // View configuration and internal flags do not.
        expect(src).not.toContain('hideAction=');
        expect(src).not.toContain('internalBlinkFlag');
    });
    describe('BOOTSTRAP_URL_PARAMS', () => {
        test('keeps the auth and origin params', () => {
            [types_1.Param.EmbedApp, types_1.Param.HostAppUrl, types_1.Param.Version, types_1.Param.AuthType].forEach((param) => {
                expect(ts_embed_1.BOOTSTRAP_URL_PARAMS.has(param)).toBe(true);
            });
        });
        test('leaves the layout flags to the APP_INIT payload', () => {
            [
                types_1.Param.LiveboardV2Enabled,
                types_1.Param.PrimaryNavHidden,
                types_1.Param.HideSearchBar,
                types_1.Param.SpotterExperienceVersion,
            ].forEach((param) => {
                expect(ts_embed_1.BOOTSTRAP_URL_PARAMS.has(param)).toBe(false);
            });
        });
    });
    describe('params held back from the URL go in the APP_INIT payload', () => {
        const renderEmbed = async (EmbedClass, viewConfig, excludeConfig = true) => {
            const embed = new EmbedClass((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                ...viewConfig,
                additionalFlags: {
                    ...viewConfig.additionalFlags,
                    ...(excludeConfig && { excludeConfigFromURL: true }),
                },
            });
            await embed.render();
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
            return embed;
        };
        const requestAppInit = async () => {
            const mockPort = { postMessage: jest.fn() };
            (0, test_utils_1.postMessageToParent)((0, test_utils_1.getIFrameEl)().contentWindow, { type: index_1.EmbedEvent.APP_INIT, data: {} }, mockPort);
            await (0, test_utils_1.waitFor)(() => mockPort.postMessage.mock.calls.length > 0);
            return mockPort.postMessage.mock.calls[0][0].data;
        };
        const getAppInitFor = async (EmbedClass, viewConfig) => {
            await renderEmbed(EmbedClass, viewConfig);
            return requestAppInit();
        };
        test('sends the app navigation and page version flags', async () => {
            const { embedParams } = await getAppInitFor(index_1.AppEmbed, {
                showPrimaryNavbar: false,
                hideHamburger: true,
                hideNotification: true,
                hideObjectSearch: true,
                hideOrgSwitcher: true,
                hideApplicationSwitcher: true,
                disableProfileAndHelp: true,
                hideHomepageLeftNav: true,
                hideTagFilterChips: true,
                modularHomeExperience: true,
                liveboardV2: true,
            });
            expect(embedParams).toEqual(expect.objectContaining({
                [types_1.Param.PrimaryNavHidden]: true,
                [types_1.Param.HideHamburger]: true,
                [types_1.Param.HideNotification]: true,
                [types_1.Param.HideObjectSearch]: true,
                [types_1.Param.HideOrgSwitcher]: true,
                [types_1.Param.HideApplicationSwitcher]: true,
                [types_1.Param.HideProfleAndHelp]: true,
                [types_1.Param.HideHomepageLeftNav]: true,
                [types_1.Param.HideTagFilterChips]: true,
                [types_1.Param.ModularHomeExperienceEnabled]: true,
                [types_1.Param.LiveboardV2Enabled]: true,
                [types_1.Param.NavigationVersion]: expect.any(String),
                [types_1.Param.HomepageVersion]: expect.any(String),
            }));
        });
        test('sends a disabledActionReason map in the APP_INIT payload, not the URL', async () => {
            jest.spyOn(logger_1.logger, 'warn').mockImplementation(() => { });
            await renderEmbed(index_1.LiveboardEmbed, {
                liveboardId,
                disabledActions: [types_1.Action.Download, types_1.Action.Share],
                disabledActionReason: {
                    [types_1.Action.Download]: 'Downloads require a Pro license',
                    GENERIC_REASON: 'Not available for your account',
                    notAnAction: 'dropped',
                },
            });
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain(`${types_1.Param.DisableActionReason}=`);
            const { embedParams } = await requestAppInit();
            // Parsed back to an object, with the unknown key already dropped.
            expect(embedParams[types_1.Param.DisableActionReason]).toEqual({
                [types_1.Action.Download]: 'Downloads require a Pro license',
                GENERIC_REASON: 'Not available for your account',
            });
        });
        test('sends a disabledActionReason map in the APP_INIT payload without excludeConfigFromURL', async () => {
            const reason = {
                [types_1.Action.Download]: 'Downloads require a Pro license',
                GENERIC_REASON: 'Not available for your account',
            };
            await renderEmbed(index_1.LiveboardEmbed, { liveboardId, disabledActions: [types_1.Action.Download], disabledActionReason: reason }, false);
            const iframeSrc = new URL((0, test_utils_1.getIFrameSrc)());
            // Only the map moves; the rest of the config stays on the URL.
            expect(iframeSrc.searchParams.has(types_1.Param.DisableActionReason)).toBe(false);
            expect(iframeSrc.searchParams.has(types_1.Param.DisableActions)).toBe(true);
            const { embedParams } = await requestAppInit();
            expect(embedParams[types_1.Param.DisableActionReason]).toEqual(reason);
            expect(embedParams[types_1.Param.DisableActions]).toBeUndefined();
        });
        test('keeps a string disabledActionReason on the URL without excludeConfigFromURL', async () => {
            await renderEmbed(index_1.LiveboardEmbed, {
                liveboardId,
                disabledActions: [types_1.Action.Download],
                disabledActionReason: 'Action denied',
            }, false);
            expect(new URL((0, test_utils_1.getIFrameSrc)()).searchParams.get(types_1.Param.DisableActionReason))
                .toBe('Action denied');
            const { embedParams } = await requestAppInit();
            expect(embedParams === null || embedParams === void 0 ? void 0 : embedParams[types_1.Param.DisableActionReason]).toBeUndefined();
        });
        test('sends a string disabledActionReason unchanged in the APP_INIT payload', async () => {
            const { embedParams } = await getAppInitFor(index_1.LiveboardEmbed, {
                liveboardId,
                disabledActions: [types_1.Action.Download],
                disabledActionReason: 'Action denied',
            });
            expect(embedParams[types_1.Param.DisableActionReason]).toBe('Action denied');
        });
        test('sends the Liveboard layout flags', async () => {
            const { embedParams } = await getAppInitFor(index_1.LiveboardEmbed, {
                liveboardId,
                visibleVizs: ['viz-1'],
                hideLiveboardHeader: true,
                showLiveboardTitle: true,
                showLiveboardDescription: true,
                hideTabPanel: true,
                enable2ColumnLayout: true,
                isLiveboardHeaderSticky: true,
                showLiveboardVerifiedBadge: true,
            });
            expect(embedParams).toEqual(expect.objectContaining({
                [types_1.Param.visibleVizs]: ['viz-1'],
                [types_1.Param.HideLiveboardHeader]: true,
                [types_1.Param.ShowLiveboardTitle]: true,
                [types_1.Param.ShowLiveboardDescription]: true,
                [types_1.Param.HideTabPanel]: true,
                [types_1.Param.Enable2ColumnLayout]: true,
                [types_1.Param.LiveboardHeaderSticky]: true,
                [types_1.Param.ShowLiveboardVerifiedBadge]: true,
            }));
        });
        test('sends the search layout flags and the initial query', async () => {
            const { embedParams } = await getAppInitFor(index_1.SearchEmbed, {
                dataSource: 'ds-1',
                searchOptions: {
                    searchTokenString: '[revenue]',
                    executeSearch: true,
                },
                hideResults: true,
                hideSearchBar: true,
                collapseSearchBarInitially: true,
                enableSearchAssist: true,
            });
            expect(embedParams).toEqual(expect.objectContaining({
                [types_1.Param.HideResult]: true,
                [types_1.Param.HideSearchBar]: true,
                [types_1.Param.CollapseSearchBarInitially]: true,
                [types_1.Param.EnableSearchAssist]: true,
                [types_1.Param.executeSearch]: true,
                [types_1.Param.DataSourceMode]: expect.anything(),
            }));
            expect(embedParams).not.toHaveProperty(types_1.Param.searchTokenString);
        });
        test('sends the Spotter empty-screen flags', async () => {
            const { embedParams } = await getAppInitFor(index_1.SpotterEmbed, {
                worksheetId: 'worksheet-1',
                hideSampleQuestions: true,
                hideSourceSelection: true,
                disableSourceSelection: true,
                showSpotterLimitations: true,
                showSpotterRadiance: true,
                updatedSpotterChatPrompt: true,
                spotterChatConfig: { enableStarterPrompts: true },
            });
            expect(embedParams).toEqual(expect.objectContaining({
                [types_1.Param.HideSampleQuestions]: true,
                [types_1.Param.HideSourceSelection]: true,
                [types_1.Param.DisableSourceSelection]: true,
                [types_1.Param.ShowSpotterLimitations]: true,
                [types_1.Param.ShowSpotterRadiance]: true,
                [types_1.Param.UpdatedSpotterChatPrompt]: true,
                [types_1.Param.IsStarterPromptsEnabled]: true,
            }));
        });
        test('sends the action and tab lists and the additionalFlags', async () => {
            await renderEmbed(index_1.LiveboardEmbed, {
                liveboardId,
                visibleActions: [types_1.Action.Download],
                visibleTabs: ['tab-1'],
                additionalFlags: { internalBlinkFlag: true },
            });
            const src = (0, test_utils_1.getIFrameSrc)();
            const { embedParams } = await requestAppInit();
            expect(src).not.toContain(`${types_1.Param.VisibleActions}=`);
            expect(src).not.toContain(`${types_1.Param.VisibleTabs}=`);
            expect(embedParams).toEqual(expect.objectContaining({
                [types_1.Param.VisibleActions]: [types_1.Action.Download],
                [types_1.Param.VisibleTabs]: ['tab-1'],
                internalBlinkFlag: true,
            }));
        });
        test('sends the feature flags only in embedParams', async () => {
            const appInitData = await getAppInitFor(index_1.AppEmbed, {
                showPrimaryNavbar: false,
                liveboardV2: true,
                dataPanelV2: true,
            });
            const featureFlags = {
                [types_1.Param.PrimaryNavHidden]: true,
                [types_1.Param.LiveboardV2Enabled]: true,
                [types_1.Param.DataPanelV2Enabled]: true,
            };
            // The app overrides its feature flags from embedParams.
            expect(appInitData.embedParams).toEqual(expect.objectContaining(featureFlags));
            Object.keys(featureFlags).forEach((flag) => {
                expect(appInitData).not.toHaveProperty(flag);
            });
        });
        test("lets the embed's own embedParams win over a param of the same name", async () => {
            const { embedParams } = await getAppInitFor(index_1.SpotterEmbed, {
                worksheetId: 'worksheet-1',
                spotterSidebarConfig: { enablePastConversationsSidebar: true },
                additionalFlags: { spotterSidebarConfig: 'from-flags' },
            });
            expect(embedParams.spotterSidebarConfig).toEqual(expect.objectContaining({ enablePastConversationsSidebar: true }));
        });
        test("keeps the embed's own embedParams alongside the params", async () => {
            const { embedParams } = await getAppInitFor(index_1.SpotterEmbed, {
                worksheetId: 'worksheet-1',
                hideSampleQuestions: true,
                spotterSidebarConfig: { enablePastConversationsSidebar: true },
            });
            expect(embedParams).toEqual(expect.objectContaining({
                [types_1.Param.HideSampleQuestions]: true,
                spotterSidebarConfig: expect.objectContaining({
                    enablePastConversationsSidebar: true,
                }),
            }));
        });
        test('keeps the search token on the URL', async () => {
            const { embedParams } = await getAppInitFor(index_1.SearchEmbed, {
                dataSource: 'ds-1',
                searchOptions: { searchTokenString: '[revenue] [region]' },
            });
            expect(new URL((0, test_utils_1.getIFrameSrc)()).searchParams.get(types_1.Param.searchTokenString)).toBe('[revenue] [region]');
            expect(embedParams).not.toHaveProperty(types_1.Param.searchTokenString);
        });
        test('sends the token in searchOptions when it is excluded from the URL', async () => {
            const appInitData = await getAppInitFor(index_1.SearchEmbed, {
                dataSource: 'ds-1',
                excludeSearchTokenStringFromURL: true,
                searchOptions: { searchTokenString: '[revenue]' },
            });
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain(types_1.Param.searchTokenString);
            // The app merges searchOptions.searchTokenString into embedParams.
            expect(appInitData.searchOptions).toEqual({ searchTokenString: '[revenue]' });
            expect(appInitData.embedParams).not.toHaveProperty(types_1.Param.searchTokenString);
        });
        test('sends a flag the caller set to false', async () => {
            const { embedParams } = await getAppInitFor(index_1.AppEmbed, {
                showPrimaryNavbar: true,
                liveboardV2: false,
                modularHomeExperience: false,
            });
            expect(embedParams).toEqual(expect.objectContaining({
                [types_1.Param.PrimaryNavHidden]: false,
                [types_1.Param.LiveboardV2Enabled]: false,
                [types_1.Param.ModularHomeExperienceEnabled]: false,
            }));
        });
        test('sends a flag only when the caller sets it', async () => {
            const { embedParams } = await getAppInitFor(index_1.AppEmbed, {});
            expect(embedParams).not.toHaveProperty(types_1.Param.HideHamburger);
            expect(embedParams).not.toHaveProperty(types_1.Param.HideNotification);
            expect(embedParams).not.toHaveProperty(types_1.Param.ModularHomeExperienceEnabled);
        });
        test('does not repeat the params that stay on the URL', async () => {
            const { embedParams } = await getAppInitFor(index_1.LiveboardEmbed, { liveboardId });
            Object.keys(embedParams).forEach((key) => {
                expect(ts_embed_1.BOOTSTRAP_URL_PARAMS.has(key)).toBe(false);
            });
        });
        test('leaves the APP_INIT payload unchanged when the flag is not set', async () => {
            await renderEmbed(index_1.LiveboardEmbed, { liveboardId, hideLiveboardHeader: true }, false);
            const appInitData = await requestAppInit();
            expect(appInitData).not.toHaveProperty('embedParams');
            expect(appInitData).not.toHaveProperty(types_1.Param.HideLiveboardHeader);
        });
        test('sends no embedParams when every param stays on the URL', async () => {
            const getParams = jest
                .spyOn(index_1.LiveboardEmbed.prototype, 'getEmbedParamsObject')
                .mockReturnValue({
                [types_1.Param.EmbedApp]: true,
                [types_1.Param.AuthType]: index_1.AuthType.None,
            });
            await renderEmbed(index_1.LiveboardEmbed, { liveboardId });
            const appInitData = await requestAppInit();
            getParams.mockRestore();
            expect(appInitData).not.toHaveProperty('embedParams');
        });
        test('sends the params when excludeConfigFromURL is set in init', async () => {
            (0, index_1.init)({
                thoughtSpotHost,
                authType: index_1.AuthType.None,
                additionalFlags: { excludeConfigFromURL: true },
            });
            await renderEmbed(index_1.LiveboardEmbed, { liveboardId, hideLiveboardHeader: true }, false);
            const { embedParams } = await requestAppInit();
            expect((0, test_utils_1.getIFrameSrc)()).not.toContain(`${types_1.Param.HideLiveboardHeader}=`);
            expect(embedParams).toEqual(expect.objectContaining({ [types_1.Param.HideLiveboardHeader]: true }));
        });
        test('sends the params for a pre-rendered embed', async () => {
            window.ResizeObserver =
                window.ResizeObserver ||
                    jest.fn().mockImplementation(() => ({
                        disconnect: jest.fn(),
                        observe: jest.fn(),
                        unobserve: jest.fn(),
                    }));
            const embed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                ...withPostMessage({ liveboardId, hideLiveboardHeader: true }),
                preRenderId: 'app-init-pre-render',
            });
            await embed.preRender();
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
            const { embedParams } = await requestAppInit();
            expect(embedParams).toEqual(expect.objectContaining({ [types_1.Param.HideLiveboardHeader]: true }));
        });
        test('does not add the APP_INIT copy to UpdateEmbedParams', async () => {
            (0, test_utils_1.mockMessageChannel)();
            window.ResizeObserver =
                window.ResizeObserver ||
                    jest.fn().mockImplementation(() => ({
                        disconnect: jest.fn(),
                        observe: jest.fn(),
                        unobserve: jest.fn(),
                    }));
            const embed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
                ...defaultViewConfig,
                ...withPostMessage({ liveboardId, hideLiveboardHeader: true }),
                preRenderId: 'app-init-copy-pre-render',
            });
            await embed.preRender();
            await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
            signalFrameReady();
            await (0, test_utils_1.executeAfterWait)(() => {
                expect(embed.isEmbedContainerLoaded).toBe(true);
            });
            // The show cycle is what sends UpdateEmbedParams.
            await embed.showPreRender();
            await (0, test_utils_1.executeAfterWait)(() => {
                const updateCall = mockProcessTrigger.mock.calls.find((call) => call[1] === types_1.HostEvent.UpdateEmbedParams);
                expect(updateCall[3]).toEqual(expect.objectContaining({ [types_1.Param.HideLiveboardHeader]: true }));
                expect(updateCall[3]).not.toHaveProperty('embedParams');
            });
        });
        // BOOTSTRAP_URL_PARAMS is the source of truth. Each param goes
        // through additionalFlags so it is checked on its own.
        test.each([...ts_embed_1.BOOTSTRAP_URL_PARAMS])('keeps %s on the URL', async (param) => {
            await renderEmbed(index_1.LiveboardEmbed, {
                liveboardId,
                additionalFlags: { [param]: 'bootstrap-value' },
            });
            expect(new URL((0, test_utils_1.getIFrameSrc)()).searchParams.has(param)).toBe(true);
        });
    });
    test('strips a non-bootstrap additionalFlag from the URL when the flag is set', async () => {
        const { src } = await renderAndGetSrc({
            ...lbConfig,
            additionalFlags: {
                internalBlinkFlag: true,
                someCustomFlag: 'abc',
                excludeConfigFromURL: true,
            },
        });
        expect(src).not.toContain('internalBlinkFlag');
        expect(src).not.toContain('someCustomFlag');
    });
    test('keeps an additionalFlag that overrides a bootstrap param on the URL', async () => {
        const { src } = await renderAndGetSrc({
            ...lbConfig,
            additionalFlags: { [types_1.Param.OverrideOrgId]: 42, excludeConfigFromURL: true },
        });
        expect(src).toContain(`${types_1.Param.OverrideOrgId}=42`);
    });
    test('keeps the dark mode params on the URL when the flag is set', async () => {
        const { src } = await renderAndGetSrc(withPostMessage({ ...lbConfig, isDarkMode: true }));
        expect(src).toContain(`${types_1.Param.IsDarkMode}=true`);
        expect(src).toContain(`${types_1.Param.RadiantThemeEnabled}=true`);
    });
    test('keeps the deep-link route on the URL when the flag is set', async () => {
        const { src } = await renderAndGetSrc(withPostMessage(lbConfig));
        expect(src).toContain(`/embed/viz/${liveboardId}`);
    });
    test('sends the config in APP_INIT, not UpdateEmbedParams, on the first load', async () => {
        await renderAndGetSrc(withPostMessage(lbConfig));
        const mockPort = { postMessage: jest.fn() };
        (0, test_utils_1.postMessageToParent)((0, test_utils_1.getIFrameEl)().contentWindow, { type: index_1.EmbedEvent.APP_INIT, data: {} }, mockPort);
        await (0, test_utils_1.waitFor)(() => mockPort.postMessage.mock.calls.length > 0);
        signalFrameReady();
        expect(mockPort.postMessage.mock.calls[0][0].data.embedParams).toEqual(expect.objectContaining({
            internalBlinkFlag: true,
            [types_1.Param.HideActions]: expect.arrayContaining([types_1.Action.Download]),
        }));
        await (0, test_utils_1.executeAfterWait)(() => {
            const updateCalls = mockProcessTrigger.mock.calls.filter((call) => call[1] === types_1.HostEvent.UpdateEmbedParams);
            expect(updateCalls).toHaveLength(0);
        });
    });
    test('does not send UpdateEmbedParams when the flag is not set', async () => {
        await renderAndGetSrc(lbConfig);
        signalFrameReady();
        await (0, test_utils_1.executeAfterWait)(() => {
            const updateCalls = mockProcessTrigger.mock.calls.filter((call) => call[1] === types_1.HostEvent.UpdateEmbedParams);
            expect(updateCalls).toHaveLength(0);
        });
    });
    test('does not double-send for a pre-rendered embed that is shown', async () => {
        (0, test_utils_1.mockMessageChannel)();
        window.ResizeObserver =
            window.ResizeObserver ||
                jest.fn().mockImplementation(() => ({
                    disconnect: jest.fn(),
                    observe: jest.fn(),
                    unobserve: jest.fn(),
                }));
        const embed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            ...defaultViewConfig,
            ...withPostMessage(lbConfig),
            preRenderId: 'send-config-post-message',
        });
        await embed.preRender();
        await (0, test_utils_1.waitFor)(() => !!(0, test_utils_1.getIFrameEl)());
        signalFrameReady();
        await (0, test_utils_1.executeAfterWait)(() => {
            expect(embed.isEmbedContainerLoaded).toBe(true);
        });
        // The frame being ready sends nothing; the config went in APP_INIT.
        expect(mockProcessTrigger.mock.calls.filter((call) => call[1] === types_1.HostEvent.UpdateEmbedParams)).toHaveLength(0);
        mockProcessTrigger.mockClear();
        await embed.showPreRender();
        await (0, test_utils_1.executeAfterWait)(() => {
            const updateCalls = mockProcessTrigger.mock.calls.filter((call) => call[1] === types_1.HostEvent.UpdateEmbedParams);
            expect(updateCalls).toHaveLength(1);
        });
    });
});
describe('visual-sdk-embed-create does not upload runtime filter or parameter data', () => {
    // Spied per test: an earlier suite calls jest.restoreAllMocks(), which
    // would unwire a spy created at collection time.
    let mockMixPanelEvent;
    const runtimeFilters = [
        {
            columnName: 'Patient SSN',
            operator: types_1.RuntimeFilterOp.EQ,
            values: ['123-45-6789'],
        },
    ];
    const runtimeParameters = [
        {
            name: 'Sales Region',
            value: 'EMEA',
        },
    ];
    beforeAll(() => {
        (0, index_1.init)({
            thoughtSpotHost: 'tshost',
            authType: index_1.AuthType.None,
        });
    });
    beforeEach(() => {
        document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
        mockMixPanelEvent = jest.spyOn(mixpanelInstance, 'uploadMixpanelEvent');
    });
    afterEach(() => {
        mockMixPanelEvent.mockRestore();
    });
    const getEmbedCreateProps = () => {
        const call = mockMixPanelEvent.mock.calls.find(([eventId]) => eventId === mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_EMBED_CREATE);
        expect(call).toBeDefined();
        return call[1];
    };
    test('uploads the summary instead of the filters and parameters', () => {
        new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            liveboardId: 'lb-guid',
            runtimeFilters,
            runtimeParameters,
        });
        expect(getEmbedCreateProps()).toEqual(expect.objectContaining({
            liveboardId: 'lb-guid',
            runtimeFilters: { count: 1, operators: ['EQ'] },
            runtimeParameters: { count: 1, applicabilityLevels: [] },
        }));
    });
    test('no column name, parameter name or operand reaches mixpanel', () => {
        new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            liveboardId: 'lb-guid',
            runtimeFilters,
            runtimeParameters,
        });
        const uploaded = JSON.stringify(getEmbedCreateProps());
        ['Patient SSN', '123-45-6789', 'Sales Region', 'EMEA'].forEach((customerValue) => {
            expect(uploaded).not.toContain(customerValue);
        });
    });
    test('an embed with no runtime filters is unchanged', () => {
        new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            liveboardId: 'lb-guid',
        });
        const props = getEmbedCreateProps();
        expect(props).toEqual({
            liveboardId: 'lb-guid',
            embedComponentType: 'LiveboardEmbed',
        });
    });
});
//# sourceMappingURL=ts-embed.spec.js.map