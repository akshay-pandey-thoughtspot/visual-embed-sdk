"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const index_1 = require("../index");
const test_utils_1 = require("../test/test-utils");
const authInstance = tslib_1.__importStar(require("../auth"));
const mixpanelInstance = tslib_1.__importStar(require("../mixpanel-service"));
const mixpanel_service_1 = require("../mixpanel-service");
const processTriggerInstance = tslib_1.__importStar(require("../utils/processTrigger"));
describe('Host event parameter telemetry', () => {
    let mockUploadMixpanelEvent;
    beforeEach(() => {
        document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
        jest.spyOn(authInstance, 'postLoginService').mockImplementation(() => Promise.resolve(true));
        jest.spyOn(processTriggerInstance, 'processTrigger').mockResolvedValue({ session: 'ok' });
        mockUploadMixpanelEvent = jest.spyOn(mixpanelInstance, 'uploadMixpanelEvent');
    });
    afterEach(() => {
        jest.restoreAllMocks();
    });
    const renderLiveboard = async () => {
        (0, index_1.init)({ thoughtSpotHost: 'https://tshost', authType: index_1.AuthType.None });
        const embed = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            frameParams: { width: '100%', height: '100%' },
            liveboardId: '4c8a1b2e-0000-0000-0000-000000000001',
        });
        await embed.render();
        return embed;
    };
    const triggerProps = (hostEvent) => {
        const uploads = mockUploadMixpanelEvent.mock.calls.filter(([id]) => id === `${mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_TRIGGER}-${hostEvent}`);
        expect(uploads).toHaveLength(1);
        return uploads[0][1];
    };
    test('reports which host event was triggered and which parameters it used', async () => {
        const embed = await renderLiveboard();
        mockUploadMixpanelEvent.mockClear();
        await embed.trigger(index_1.HostEvent.DownloadAsCsv, { vizId: 'd0a1' });
        expect(triggerProps(index_1.HostEvent.DownloadAsCsv)).toEqual(expect.objectContaining({
            hostEvent: index_1.HostEvent.DownloadAsCsv,
            embedComponentType: 'LiveboardEmbed',
            contextType: 'none',
            params: { vizId: 'string' },
            paramKeys: ['vizId'],
        }));
    });
    test('keeps the existing event name, so existing reports still work', async () => {
        const embed = await renderLiveboard();
        mockUploadMixpanelEvent.mockClear();
        await embed.trigger(index_1.HostEvent.DownloadAsCsv, { vizId: 'd0a1' });
        expect(mockUploadMixpanelEvent.mock.calls.map(([id]) => id)).toEqual([
            `${mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_TRIGGER}-${index_1.HostEvent.DownloadAsCsv}`,
        ]);
    });
    test('a payload it cannot describe never breaks the trigger', async () => {
        const embed = await renderLiveboard();
        mockUploadMixpanelEvent.mockClear();
        const hostile = {
            get vizId() {
                throw new Error('no telemetry for you');
            },
        };
        await expect(embed.trigger(index_1.HostEvent.DownloadAsCsv, hostile)).resolves.toEqual({ session: 'ok' });
    });
    test('a failing upload never breaks the trigger', async () => {
        const embed = await renderLiveboard();
        mockUploadMixpanelEvent.mockClear();
        mockUploadMixpanelEvent.mockImplementation(() => {
            throw new Error('mixpanel is down');
        });
        await expect(embed.trigger(index_1.HostEvent.DownloadAsCsv, { vizId: 'd0a1' })).resolves.toEqual({ session: 'ok' });
    });
    test('reports parameter names and enum members, never customer values', async () => {
        const embed = await renderLiveboard();
        mockUploadMixpanelEvent.mockClear();
        await embed.trigger(index_1.HostEvent.UpdateRuntimeFilters, [
            { columnName: 'Region', operator: index_1.RuntimeFilterOp.EQ, values: ['west'] },
        ]);
        const serialized = JSON.stringify(mockUploadMixpanelEvent.mock.calls);
        ['Region', 'west'].forEach((value) => expect(serialized).not.toContain(value));
        expect(triggerProps(index_1.HostEvent.UpdateRuntimeFilters).params).toEqual({
            columnName: 'string',
            operator: 'EQ',
            values: ['string'],
        });
    });
});
//# sourceMappingURL=host-event-telemetry.spec.js.map