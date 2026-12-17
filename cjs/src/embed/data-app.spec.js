"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const data_app_1 = require("./data-app");
const spotter_utils_1 = require("./spotter-utils");
const ts_embed_1 = require("./ts-embed");
const authInstance = tslib_1.__importStar(require("../auth"));
const processTriggerInstance = tslib_1.__importStar(require("../utils/processTrigger"));
const index_1 = require("../index");
const types_1 = require("../types");
const logger_1 = require("../utils/logger");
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
});
beforeEach(() => {
    document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
});
describe('DataAppEmbed', () => {
    it('loads the App embed route on the v2 shell, without enableDataApps', async () => {
        const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), { dataAppId: 'app-1' });
        await embed.render();
        (0, test_utils_1.expectUrlMatchesWithParams)((0, test_utils_1.getIFrameSrc)(), `http://${thoughtSpotHost}/v2/?${test_utils_1.defaultParamsWithoutHiddenActions}#/embed/insights/apps/app-1`);
    });
    it('URL-encodes the App id in the path', async () => {
        const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), { dataAppId: 'a/../b' });
        await embed.render();
        expect((0, test_utils_1.getIFrameSrc)()).toContain('#/embed/insights/apps/a%2F..%2Fb');
    });
    it('raises a validation error and renders no frame without an App id', async () => {
        const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), { dataAppId: '' });
        const handleError = jest.spyOn(embed, 'handleError').mockImplementation(() => undefined);
        await embed.render();
        expect(handleError).toHaveBeenCalledWith({
            errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
            message: errors_1.ERROR_MESSAGE.DATA_APP_ID_MISSING,
            code: types_1.EmbedErrorCodes.DATA_APP_ID_MISSING,
            severity: types_1.EmbedErrorSeverity.SEV1,
            error: errors_1.ERROR_MESSAGE.DATA_APP_ID_MISSING,
        });
        expect((0, test_utils_1.getIFrameEl)()).toBeNull();
        expect(embed.isRendered).toBeFalsy();
    });
    it('keeps the view config defaults set by the base class', () => {
        const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), { dataAppId: 'app-1' });
        expect(embed.viewConfig).toMatchObject({
            embedComponentType: 'dataApp',
            dataAppId: 'app-1',
            excludeRuntimeFiltersfromURL: true,
            excludeRuntimeParametersfromURL: true,
        });
    });
    it('sends runtime filters and parameters at init, never in the URL', async () => {
        const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), {
            dataAppId: 'app-1',
            runtimeFilters: [
                { columnName: 'Region', operator: types_1.RuntimeFilterOp.IN, values: ['West', 'East'] },
            ],
            runtimeParameters: [{ name: 'Discount', value: 10 }],
            // Asking for the URL is overridden: a URL would keep them in
            // history and logs.
            excludeRuntimeFiltersfromURL: false,
            excludeRuntimeParametersfromURL: false,
        });
        await embed.render();
        expect((0, test_utils_1.getIFrameSrc)()).not.toContain('col1');
        expect((0, test_utils_1.getIFrameSrc)()).not.toContain('param1');
        const initData = await embed.getAppInitData();
        expect(initData.runtimeFilterParams).toBe('col1=Region&op1=IN&val1=West&val1=East');
        expect(initData.runtimeParameterParams).toBe('param1=Discount&paramVal1=10');
    });
    it('sends the Spotter experience version the host opted in to', async () => {
        const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), {
            dataAppId: 'app-1',
            spotterExperienceVersion: spotter_utils_1.SpotterExperienceVersion.SPOTTER_2026_11,
        });
        await embed.render();
        expect(new URL((0, test_utils_1.getIFrameSrc)()).searchParams.get('spotterExperienceVersion')).toBe(spotter_utils_1.SpotterExperienceVersion.SPOTTER_2026_11);
    });
    it('sends no Spotter experience version when the host does not opt in', async () => {
        const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), { dataAppId: 'app-1' });
        await embed.render();
        expect(new URL((0, test_utils_1.getIFrameSrc)()).searchParams.has('spotterExperienceVersion')).toBe(false);
    });
    it('sends the Spotter panel options, with starter prompts at init only', async () => {
        const starterPrompts = {
            enable: true,
            dataAppEmbed: [{ label: 'Top regions', prompt: 'Which regions sold the most?' }],
        };
        const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), {
            dataAppId: 'app-1',
            showSpotterLimitations: true,
            spotterChatConfig: { starterPrompts },
        });
        await embed.render();
        const params = new URL((0, test_utils_1.getIFrameSrc)()).searchParams;
        expect(params.get('showSpotterLimitations')).toBe('true');
        // The switch travels with the prompts, not as the legacy URL flag.
        expect(params.has('enableStarterPrompts')).toBe(false);
        expect(decodeURIComponent((0, test_utils_1.getIFrameSrc)())).not.toContain('Which regions sold the most?');
        const initData = await embed.getAppInitData();
        expect(initData.embedParams.starterPrompts).toEqual(starterPrompts);
    });
    it('sends no Spotter panel options when the host sets none', async () => {
        var _a;
        const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), { dataAppId: 'app-1' });
        await embed.render();
        const params = new URL((0, test_utils_1.getIFrameSrc)()).searchParams;
        expect(params.has('showSpotterLimitations')).toBe(false);
        const initData = await embed.getAppInitData();
        expect((_a = initData.embedParams) === null || _a === void 0 ? void 0 : _a.starterPrompts).toBeUndefined();
    });
    it('opens in dark appearance when isDarkMode is set', async () => {
        const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), { dataAppId: 'app-1', isDarkMode: true });
        await embed.render();
        const params = new URL((0, test_utils_1.getIFrameSrc)()).searchParams;
        expect(params.get('isDarkMode')).toBe('true');
        expect(params.get('radiantThemeEnabled')).toBe('true');
    });
    it('ignores fullHeight with a warning', () => {
        const warn = jest.spyOn(logger_1.logger, 'warn').mockImplementation(() => undefined);
        const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), {
            dataAppId: 'app-1',
            fullHeight: true,
        });
        expect(warn).toHaveBeenCalledTimes(1);
        expect(embed.viewConfig.fullHeight).toBe(false);
        warn.mockRestore();
    });
    it('sends UpdateDataAppControls as given, with no App id or context', async () => {
        const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), { dataAppId: 'app-1' });
        await embed.render();
        const send = jest
            .spyOn(embed.hostEventClient, 'triggerHostEvent')
            .mockResolvedValue(undefined);
        const payload = {
            controls: [
                { id: 'depot', value: { op: 'in', values: ['Austin'] } },
                { id: 'region', value: null },
            ],
        };
        await embed.trigger(types_1.HostEvent.UpdateDataAppControls, payload);
        expect(send).toHaveBeenCalledWith('UpdateDataAppControls', payload, undefined);
    });
    describe('App header', () => {
        it.each([
            [true, 'true'],
            [false, 'false'],
        ])('puts hideDataAppHeader=%p in the frame URL', async (value, text) => {
            const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), {
                dataAppId: 'app-1',
                hideDataAppHeader: value,
            });
            await embed.render();
            expect(new URL((0, test_utils_1.getIFrameSrc)()).searchParams.get('hideDataAppHeader')).toBe(text);
        });
        it('leaves hideDataAppHeader out of the URL when unset', async () => {
            const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), { dataAppId: 'app-1' });
            await embed.render();
            expect(new URL((0, test_utils_1.getIFrameSrc)()).searchParams.has('hideDataAppHeader')).toBe(false);
        });
        // The payload also spreads the view config; a non-boolean value
        // shows that the param handling, which sends a boolean, ran.
        it.each([
            ['yes', true],
            [false, false],
            [undefined, undefined],
        ])('sends hideDataAppHeader=%p in UpdateEmbedParams as %p', async (value, expected) => {
            const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), {
                dataAppId: 'app-1',
                ...(value === undefined ? {} : { hideDataAppHeader: value }),
            });
            const params = await embed.getUpdateEmbedParamsObject();
            expect(params.hideDataAppHeader).toBe(expected);
            expect('hideDataAppHeader' in params).toBe(expected !== undefined);
        });
        it.each([
            [
                'hidden and disabled',
                {
                    hiddenActions: [types_1.Action.Remove, types_1.Action.MakeACopy],
                    disabledActions: [types_1.Action.Share],
                    disabledActionReason: 'Not here',
                },
                {
                    hideAction: JSON.stringify([types_1.Action.ReportError, types_1.Action.Remove, types_1.Action.MakeACopy]),
                    disableAction: JSON.stringify([types_1.Action.Share]),
                    disableHint: 'Not here',
                },
            ],
            [
                'visible',
                { visibleActions: [types_1.Action.Share, types_1.Action.Present] },
                { visibleAction: JSON.stringify([types_1.Action.Share, types_1.Action.Present]) },
            ],
        ])('sends the %s header actions to the App page as JSON', async (_, options, expected) => {
            const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), { dataAppId: 'app-1', ...options });
            await embed.render();
            (0, test_utils_1.expectUrlToHaveParamsWithValues)((0, test_utils_1.getIFrameSrc)(), expected);
        });
        it('raises CONFLICTING_ACTIONS_CONFIG and loads no App with hidden and visible actions', async () => {
            const loggerError = jest.spyOn(logger_1.logger, 'error').mockImplementation(() => undefined);
            const onError = jest.fn();
            const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), {
                dataAppId: 'app-1',
                hiddenActions: [types_1.Action.Remove],
                visibleActions: [types_1.Action.Share],
            });
            embed.on(types_1.EmbedEvent.Error, onError);
            try {
                await embed.render();
                expect(onError).toHaveBeenCalledWith(expect.objectContaining({
                    errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
                    code: types_1.EmbedErrorCodes.CONFLICTING_ACTIONS_CONFIG,
                }), expect.anything());
                expect((0, test_utils_1.getIFrameEl)()).toBeNull();
            }
            finally {
                loggerError.mockRestore();
            }
        });
        it('passes a rejected UpdateDataAppName on as Error', () => {
            const onError = jest.fn();
            const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), { dataAppId: 'app-1' });
            embed.on(types_1.EmbedEvent.Error, onError);
            embed.executeCallbacks(types_1.EmbedEvent.Error, {
                type: types_1.EmbedEvent.Error,
                data: {
                    errorType: 'VALIDATION_ERROR',
                    code: 'HOST_EVENT_VALIDATION',
                    message: 'UpdateDataAppName needs a name that is not empty.',
                },
            });
            expect(onError).toHaveBeenCalledTimes(1);
        });
        it('sends UpdateDataAppName with the name only, and no App id', async () => {
            const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), { dataAppId: 'app-1' });
            await embed.render();
            const send = jest
                .spyOn(embed.hostEventClient, 'triggerHostEvent')
                .mockResolvedValue(undefined);
            await embed.trigger(types_1.HostEvent.UpdateDataAppName, { name: 'Regional sales' });
            expect(send).toHaveBeenCalledWith(types_1.HostEvent.UpdateDataAppName, { name: 'Regional sales' }, undefined);
        });
    });
    it.each([
        [
            types_1.HostEvent.UpdateRuntimeFilters,
            [{ columnName: 'Region', operator: types_1.RuntimeFilterOp.EQ, values: ['West'] }],
            'UPDATE_RUNTIME_FILTERS_VALIDATION',
        ],
        [types_1.HostEvent.UpdateParameters, [{ name: 'Discount', value: 10 }], 'UPDATE_PARAMETERS_VALIDATION'],
        [
            types_1.HostEvent.UpdateDataAppControls,
            { controls: [{ id: 'depot', value: null }] },
            'UPDATE_DATA_APP_CONTROLS_VALIDATION',
        ],
    ])('resolves a refused %s with success false, without rejecting', async (event, payload, code) => {
        const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), { dataAppId: 'app-1' });
        await embed.render();
        const refusal = {
            success: false,
            errorType: 'VALIDATION_ERROR',
            code,
            message: 'No App session was open.',
        };
        const send = jest.spyOn(processTriggerInstance, 'processTrigger').mockResolvedValue(refusal);
        await expect(embed.trigger(event, payload)).resolves.toEqual(refusal);
        expect(send).toHaveBeenCalledWith(expect.anything(), event, expect.anything(), payload, undefined);
        send.mockRestore();
    });
    describe('navigateToDataApp', () => {
        it('navigates to the App and keeps the filters and parameters', async () => {
            const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), {
                dataAppId: 'app-1',
                runtimeFilters: [{ columnName: 'Region', operator: types_1.RuntimeFilterOp.EQ, values: ['West'] }],
            });
            await embed.render();
            const trigger = jest.spyOn(embed, 'trigger').mockResolvedValue(undefined);
            await embed.navigateToDataApp('app/2');
            // Like navigateToLiveboard(): Navigate only, no UpdateEmbedParams.
            expect(trigger).toHaveBeenCalledTimes(1);
            expect(trigger).toHaveBeenCalledWith(types_1.HostEvent.Navigate, 'embed/insights/apps/app%2F2');
            expect(embed.viewConfig.runtimeFilters).toHaveLength(1);
        });
        it('opens a shown pre-render\'s App once its filters and parameters apply', async () => {
            const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), { dataAppId: 'app-2' });
            const navigate = jest.spyOn(embed, 'navigateToDataApp').mockResolvedValue(undefined);
            let applyParams = () => undefined;
            const base = jest
                .spyOn(ts_embed_1.TsEmbed.prototype, 'beforePrerenderVisible')
                .mockImplementation(function () {
                this.preRenderParamsApplied = new Promise((resolve) => {
                    applyParams = resolve;
                });
            });
            embed.isEmbedContainerLoaded = true;
            embed.beforePrerenderVisible();
            await Promise.resolve();
            expect(navigate).not.toHaveBeenCalled();
            applyParams();
            await embed.preRenderParamsApplied;
            await Promise.resolve();
            expect(navigate).toHaveBeenCalledWith('app-2');
            base.mockRestore();
        });
        it('renders the App when the embed is not rendered yet', async () => {
            const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), { dataAppId: 'app-1' });
            await embed.navigateToDataApp('app-2');
            expect((0, test_utils_1.getIFrameSrc)()).toContain('#/embed/insights/apps/app-2');
        });
        it('raises a validation error instead of navigating without an App id', async () => {
            const embed = new data_app_1.DataAppEmbed((0, test_utils_1.getRootEl)(), { dataAppId: 'app-1' });
            await embed.render();
            const handleError = jest.spyOn(embed, 'handleError').mockImplementation(() => undefined);
            const trigger = jest.spyOn(embed, 'trigger').mockResolvedValue(undefined);
            await embed.navigateToDataApp('');
            expect(handleError).toHaveBeenCalledWith(expect.objectContaining({ code: types_1.EmbedErrorCodes.DATA_APP_ID_MISSING }));
            expect(trigger).not.toHaveBeenCalled();
            expect(embed.viewConfig.dataAppId).toBe('app-1');
        });
    });
});
//# sourceMappingURL=data-app.spec.js.map