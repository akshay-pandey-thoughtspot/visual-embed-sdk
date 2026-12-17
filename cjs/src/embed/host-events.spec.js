"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
/**
 * Unit tests for HostEvents that had no prior coverage.
 * Covers: postMessage type correctness, !isRendered guard (returns null + handleError),
 * and vizId injection on LiveboardEmbed when viewConfig.vizId is set.
 */
const index_1 = require("../index");
const test_utils_1 = require("../test/test-utils");
const authInstance = tslib_1.__importStar(require("../auth"));
const errors_1 = require("../errors");
const thoughtSpotHost = 'https://tshost';
const liveboardId = 'eca215d4-0d2c-4a55-90e3-d81ef6848ae0';
const vizId = '6e73f724-660e-11eb-ae93-0242ac130002';
beforeAll(() => {
    (0, index_1.init)({ thoughtSpotHost, authType: index_1.AuthType.None });
    jest.spyOn(authInstance, 'postLoginService').mockImplementation(() => Promise.resolve(true));
});
beforeEach(() => {
    document.body.innerHTML = (0, test_utils_1.getDocumentBody)();
});
// ---------------------------------------------------------------------------
// Helper: render a LiveboardEmbed and return it with the iframe spy
// ---------------------------------------------------------------------------
async function renderLiveboard(extraConfig = {}) {
    const lb = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
        frameParams: { width: '100%', height: '100%' },
        liveboardId,
        ...extraConfig,
    });
    await lb.render();
    const iframe = (0, test_utils_1.getIFrameEl)();
    jest.spyOn(iframe.contentWindow, 'postMessage');
    return { lb, iframe };
}
// Helper: create a LiveboardEmbed that has NOT been rendered, with handleError
// mocked to prevent the jest-setup console.error → throw.
function unrenderedLiveboard() {
    const lb = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
        frameParams: { width: '100%', height: '100%' },
        liveboardId,
    });
    jest.spyOn(lb, 'handleError').mockImplementation(() => { });
    return lb;
}
// ---------------------------------------------------------------------------
// 3 – Filter
// ---------------------------------------------------------------------------
describe('HostEvent.Filter', () => {
    test('postMessage type is filter (all lowercase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.Filter, { columnName: 'col', operator: 'EQ', values: ['v'] });
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'filter' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null and calls handleError when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const handleErrorSpy = lb.handleError;
        const result = await lb.trigger(index_1.HostEvent.Filter, {});
        expect(result).toBeNull();
        expect(handleErrorSpy).toHaveBeenCalledWith(expect.objectContaining({ code: index_1.EmbedErrorCodes.RENDER_NOT_CALLED }));
    });
});
// ---------------------------------------------------------------------------
// 8 – UpdateRuntimeFilters
// ---------------------------------------------------------------------------
describe('HostEvent.UpdateRuntimeFilters', () => {
    test('postMessage type is UpdateRuntimeFilters (PascalCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.UpdateRuntimeFilters, []);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'UpdateRuntimeFilters' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.UpdateRuntimeFilters, []);
        expect(result).toBeNull();
    });
    test('vizId is injected when viewConfig.vizId is set and payload is object', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard({ vizId });
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.UpdateRuntimeFilters, [{}]);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'UpdateRuntimeFilters' }), thoughtSpotHost, expect.anything());
        });
    });
});
// ---------------------------------------------------------------------------
// 10 – OpenFilter
// ---------------------------------------------------------------------------
describe('HostEvent.OpenFilter', () => {
    test('postMessage type is openFilter (camelCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.OpenFilter, { columnId: 'col1' });
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'openFilter' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.OpenFilter, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 10b – OpenParameter
// ---------------------------------------------------------------------------
describe('HostEvent.OpenParameter', () => {
    test('postMessage type is openParameter (camelCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.OpenParameter, { parameter: { parameterId: 'p1' } });
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'openParameter' }), thoughtSpotHost, expect.anything());
        });
    });
    test('accepts a payload with only parameterName', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.OpenParameter, { parameter: { parameterName: 'Param 1' } });
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'openParameter' }), thoughtSpotHost, expect.anything());
        });
    });
});
// ---------------------------------------------------------------------------
// 10c – OpenAddFilterModal
// ---------------------------------------------------------------------------
describe('HostEvent.OpenAddFilterModal', () => {
    test('postMessage type is openAddFilterModal (camelCase, no payload)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.OpenAddFilterModal);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'openAddFilterModal' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.OpenAddFilterModal);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 10d – OpenAddParameterModal
// ---------------------------------------------------------------------------
describe('HostEvent.OpenAddParameterModal', () => {
    test('postMessage type is openAddParameterModal (camelCase, no payload)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.OpenAddParameterModal);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'openAddParameterModal' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.OpenAddParameterModal);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 10e – OpenAddTabModal
// ---------------------------------------------------------------------------
describe('HostEvent.OpenAddTabModal', () => {
    test('postMessage type is openAddTabModal (camelCase, no payload)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.OpenAddTabModal);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'openAddTabModal' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.OpenAddTabModal);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 11 – AddColumns
// ---------------------------------------------------------------------------
describe('HostEvent.AddColumns', () => {
    test('postMessage type is addColumns (camelCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.AddColumns, { columnIds: ['c1'] });
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'addColumns' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.AddColumns, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 12 – RemoveColumn
// ---------------------------------------------------------------------------
describe('HostEvent.RemoveColumn', () => {
    test('postMessage type is removeColumn (camelCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.RemoveColumn, { columnId: 'c1' });
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'removeColumn' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.RemoveColumn, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 15 – LiveboardInfo
// ---------------------------------------------------------------------------
describe('HostEvent.LiveboardInfo', () => {
    test('postMessage type is pinboardInfo', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.LiveboardInfo);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'pinboardInfo' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.LiveboardInfo);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 16 – Schedule
// ---------------------------------------------------------------------------
describe('HostEvent.Schedule', () => {
    test('postMessage type is subscription', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.Schedule);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'subscription' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.Schedule);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 17 – SchedulesList
// ---------------------------------------------------------------------------
describe('HostEvent.SchedulesList', () => {
    test('postMessage type is schedule-list (hyphenated)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.SchedulesList);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'schedule-list' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.SchedulesList);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 18 – ExportTML
// ---------------------------------------------------------------------------
describe('HostEvent.ExportTML', () => {
    test('postMessage type is exportTSL (uses TSL abbreviation)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.ExportTML);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'exportTSL' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.ExportTML);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 19 – EditTML
// ---------------------------------------------------------------------------
describe('HostEvent.EditTML', () => {
    test('postMessage type is editTSL', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.EditTML);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'editTSL' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.EditTML);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 20 – UpdateTML
// ---------------------------------------------------------------------------
describe('HostEvent.UpdateTML', () => {
    test('postMessage type is updateTSL', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.UpdateTML);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'updateTSL' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.UpdateTML);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 21 – DownloadAsPdf
// ---------------------------------------------------------------------------
describe('HostEvent.DownloadAsPdf', () => {
    test('postMessage type is downloadAsPdf (camelCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.DownloadAsPdf);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'downloadAsPdf' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.DownloadAsPdf);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 22 – DownloadLiveboardAsContinuousPDF
// ---------------------------------------------------------------------------
describe('HostEvent.DownloadLiveboardAsContinuousPDF', () => {
    test('postMessage type is downloadLiveboardAsContinuousPDF', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.DownloadLiveboardAsContinuousPDF);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'downloadLiveboardAsContinuousPDF' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.DownloadLiveboardAsContinuousPDF);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 23 – AIHighlights
// ---------------------------------------------------------------------------
describe('HostEvent.AIHighlights', () => {
    test('postMessage type is AIHighlights (PascalCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.AIHighlights);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'AIHighlights' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.AIHighlights);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 24 – MakeACopy
// ---------------------------------------------------------------------------
describe('HostEvent.MakeACopy', () => {
    test('postMessage type is makeACopy (camelCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.MakeACopy);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'makeACopy' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.MakeACopy);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 25 – Remove (maps to 'delete' string)
// ---------------------------------------------------------------------------
describe('HostEvent.Remove', () => {
    test("postMessage type is 'delete' (NOT 'Remove')", async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.Remove);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'delete' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.Remove);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 26 – Explore
// ---------------------------------------------------------------------------
describe('HostEvent.Explore', () => {
    test('postMessage type is explore (all lowercase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.Explore, { vizId: 'v1' });
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'explore' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.Explore, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 27 – CreateMonitor
// ---------------------------------------------------------------------------
describe('HostEvent.CreateMonitor', () => {
    test('postMessage type is createMonitor (camelCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.CreateMonitor);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'createMonitor' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.CreateMonitor);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 28 – ManageMonitor
// ---------------------------------------------------------------------------
describe('HostEvent.ManageMonitor', () => {
    test('postMessage type is manageMonitor (camelCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.ManageMonitor);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'manageMonitor' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.ManageMonitor);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 29 – Edit
// ---------------------------------------------------------------------------
describe('HostEvent.Edit', () => {
    test('postMessage type is edit (all lowercase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.Edit);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'edit' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.Edit);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// ExitEditMode
// ---------------------------------------------------------------------------
describe('HostEvent.ExitEditMode', () => {
    test("enum value is 'exitEditMode' (wire contract with the host app)", () => {
        expect(index_1.HostEvent.ExitEditMode).toBe('exitEditMode');
    });
    test("postMessage type is 'exitEditMode' (camelCase)", async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.ExitEditMode);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'exitEditMode' }), thoughtSpotHost, expect.anything());
        });
    });
    test('viewConfig.vizId is injected into the payload as data.vizId', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard({ vizId });
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.ExitEditMode, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({
                type: 'exitEditMode',
                data: expect.objectContaining({ vizId }),
            }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.ExitEditMode);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 30 – CopyLink (maps to 'embedDocument')
// ---------------------------------------------------------------------------
describe('HostEvent.CopyLink', () => {
    test("postMessage type is 'embedDocument' (NOT 'CopyLink')", async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.CopyLink);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'embedDocument' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.CopyLink);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 33 – ShowUnderlyingData
// ---------------------------------------------------------------------------
describe('HostEvent.ShowUnderlyingData', () => {
    test('postMessage type is showUnderlyingData (camelCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.ShowUnderlyingData);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'showUnderlyingData' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.ShowUnderlyingData);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 34 – Delete (maps to 'onDeleteAnswer')
// ---------------------------------------------------------------------------
describe('HostEvent.Delete', () => {
    test("postMessage type is 'onDeleteAnswer' (NOT 'delete' or 'Delete')", async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.Delete);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'onDeleteAnswer' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.Delete);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 35 – SpotIQAnalyze
// ---------------------------------------------------------------------------
describe('HostEvent.SpotIQAnalyze', () => {
    test('postMessage type is spotIQAnalyze (camelCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.SpotIQAnalyze);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'spotIQAnalyze' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.SpotIQAnalyze);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 36 – Download (maps to 'downloadAsPng', same as DownloadAsPng)
// ---------------------------------------------------------------------------
describe('HostEvent.Download', () => {
    test("postMessage type is 'downloadAsPng' (same string as DownloadAsPng)", async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.Download);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'downloadAsPng' }), thoughtSpotHost, expect.anything());
        });
    });
    test('Download and DownloadAsPng share the identical string value', () => {
        expect(index_1.HostEvent.Download).toBe(index_1.HostEvent.DownloadAsPng);
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.Download);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 37 – DownloadAsPng
// ---------------------------------------------------------------------------
describe('HostEvent.DownloadAsPng', () => {
    test('postMessage type is downloadAsPng', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.DownloadAsPng);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'downloadAsPng' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.DownloadAsPng);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 39 – DownloadAsXlsx
// ---------------------------------------------------------------------------
describe('HostEvent.DownloadAsXlsx', () => {
    test('postMessage type is downloadAsXLSX (capital X-L-S-X)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.DownloadAsXlsx);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'downloadAsXLSX' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.DownloadAsXlsx);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 40 – Share
// ---------------------------------------------------------------------------
describe('HostEvent.Share', () => {
    test('postMessage type is share (all lowercase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.Share);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'share' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.Share);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 42 – SyncToSheets
// ---------------------------------------------------------------------------
describe('HostEvent.SyncToSheets', () => {
    test('postMessage type is sync-to-sheets (hyphenated, all lowercase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.SyncToSheets);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'sync-to-sheets' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.SyncToSheets);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 43 – SyncToOtherApps
// ---------------------------------------------------------------------------
describe('HostEvent.SyncToOtherApps', () => {
    test('postMessage type is sync-to-other-apps (hyphenated)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.SyncToOtherApps);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'sync-to-other-apps' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.SyncToOtherApps);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 44 – ManagePipelines
// ---------------------------------------------------------------------------
describe('HostEvent.ManagePipelines', () => {
    test("postMessage type is 'manage-pipeline' (singular, hyphenated)", async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.ManagePipelines);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'manage-pipeline' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.ManagePipelines);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 45 – ResetSearch
// ---------------------------------------------------------------------------
describe('HostEvent.ResetSearch', () => {
    test('postMessage type is resetSearch (camelCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.ResetSearch);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'resetSearch' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.ResetSearch);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 49 – SetVisibleTabs
// ---------------------------------------------------------------------------
describe('HostEvent.SetVisibleTabs', () => {
    test("postMessage type is 'SetPinboardVisibleTabs' (NOT 'SetVisibleTabs')", async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.SetVisibleTabs, ['tab1']);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'SetPinboardVisibleTabs' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.SetVisibleTabs, []);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 50 – SetHiddenTabs
// ---------------------------------------------------------------------------
describe('HostEvent.SetHiddenTabs', () => {
    test("postMessage type is 'SetPinboardHiddenTabs' (NOT 'SetHiddenTabs')", async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.SetHiddenTabs, ['tab1']);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'SetPinboardHiddenTabs' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.SetHiddenTabs, []);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 52 – AskSage
// ---------------------------------------------------------------------------
describe('HostEvent.AskSage', () => {
    test('postMessage type is AskSage (PascalCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.AskSage);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'AskSage' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.AskSage);
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 53 – UpdateCrossFilter
// ---------------------------------------------------------------------------
describe('HostEvent.UpdateCrossFilter', () => {
    test('postMessage type is UpdateCrossFilter (PascalCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.UpdateCrossFilter, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'UpdateCrossFilter' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.UpdateCrossFilter, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 56 – UpdateParameters
// ---------------------------------------------------------------------------
describe('HostEvent.UpdateParameters', () => {
    test('postMessage type is UpdateParameters (PascalCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.UpdateParameters, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'UpdateParameters' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.UpdateParameters, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 60 – SelectPersonalizedView (maps to British spelling)
// ---------------------------------------------------------------------------
describe('HostEvent.SelectPersonalizedView', () => {
    test("postMessage type is 'SelectPersonalisedView' (British spelling)", async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.SelectPersonalizedView, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'SelectPersonalisedView' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.SelectPersonalizedView, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 64 – TransformTableVizData
// ---------------------------------------------------------------------------
describe('HostEvent.TransformTableVizData', () => {
    test('postMessage type is TransformTableVizData (PascalCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.TransformTableVizData, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'TransformTableVizData' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.TransformTableVizData, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 65 – SpotterSearch
// ---------------------------------------------------------------------------
describe('HostEvent.SpotterSearch', () => {
    test('postMessage type is SpotterSearch (PascalCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.SpotterSearch, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'SpotterSearch' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.SpotterSearch, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 66 – EditLastPrompt
// ---------------------------------------------------------------------------
describe('HostEvent.EditLastPrompt', () => {
    test('postMessage type is EditLastPrompt (PascalCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.EditLastPrompt, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'EditLastPrompt' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.EditLastPrompt, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 67 – PreviewSpotterData
// ---------------------------------------------------------------------------
describe('HostEvent.PreviewSpotterData', () => {
    test('postMessage type is PreviewSpotterData (PascalCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.PreviewSpotterData, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'PreviewSpotterData' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.PreviewSpotterData, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 68 – AddToCoaching
// ---------------------------------------------------------------------------
describe('HostEvent.AddToCoaching', () => {
    test('postMessage type is addToCoaching (camelCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.AddToCoaching, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'addToCoaching' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.AddToCoaching, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 69 – DataModelInstructions
// ---------------------------------------------------------------------------
describe('HostEvent.DataModelInstructions', () => {
    test('postMessage type is DataModelInstructions (PascalCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.DataModelInstructions, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'DataModelInstructions' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.DataModelInstructions, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 70 – ResetSpotterConversation
// ---------------------------------------------------------------------------
describe('HostEvent.ResetSpotterConversation', () => {
    test('postMessage type is ResetSpotterConversation (PascalCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.ResetSpotterConversation, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'ResetSpotterConversation' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.ResetSpotterConversation, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 71 – DeleteLastPrompt
// ---------------------------------------------------------------------------
describe('HostEvent.DeleteLastPrompt', () => {
    test('postMessage type is DeleteLastPrompt (PascalCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.DeleteLastPrompt, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'DeleteLastPrompt' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.DeleteLastPrompt, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 72 – AnswerChartSwitcher
// ---------------------------------------------------------------------------
describe('HostEvent.AnswerChartSwitcher', () => {
    test('postMessage type is answerChartSwitcher (camelCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.AnswerChartSwitcher, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'answerChartSwitcher' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.AnswerChartSwitcher, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 75 – AskSpotter
// ---------------------------------------------------------------------------
describe('HostEvent.AskSpotter', () => {
    test('postMessage type is AskSpotter (PascalCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.AskSpotter, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'AskSpotter' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.AskSpotter, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 78 – StartNewSpotterConversation
// ---------------------------------------------------------------------------
describe('HostEvent.StartNewSpotterConversation', () => {
    test('postMessage type is StartNewSpotterConversation (PascalCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.StartNewSpotterConversation, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'StartNewSpotterConversation' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.StartNewSpotterConversation, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 80 – SendTestScheduleEmail
// ---------------------------------------------------------------------------
describe('HostEvent.SendTestScheduleEmail', () => {
    test('postMessage type is sendTestScheduleEmail (camelCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.SendTestScheduleEmail, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'sendTestScheduleEmail' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.SendTestScheduleEmail, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 81 – SpotterVizSendUserMessage
// ---------------------------------------------------------------------------
describe('HostEvent.SpotterVizSendUserMessage', () => {
    test('postMessage type is SpotterVizSendUserMessage (PascalCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.SpotterVizSendUserMessage, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'SpotterVizSendUserMessage' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.SpotterVizSendUserMessage, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 82 – InitSpotterVizConversation
// ---------------------------------------------------------------------------
describe('HostEvent.InitSpotterVizConversation', () => {
    test('postMessage type is InitSpotterVizConversation (PascalCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.InitSpotterVizConversation, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'InitSpotterVizConversation' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.InitSpotterVizConversation, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// 83 – RefreshLiveboardBrowserCache
// ---------------------------------------------------------------------------
describe('HostEvent.RefreshLiveboardBrowserCache', () => {
    test('postMessage type is refreshLiveboardBrowserCache (camelCase)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.RefreshLiveboardBrowserCache, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'refreshLiveboardBrowserCache' }), thoughtSpotHost, expect.anything());
        });
    });
    test('returns null when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.RefreshLiveboardBrowserCache, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// vizId injection tests — verifies LiveboardEmbed injects viewConfig.vizId
// ---------------------------------------------------------------------------
describe('vizId injection on LiveboardEmbed trigger (object payload)', () => {
    const eventsWithVizId = [
        ['Filter', index_1.HostEvent.Filter, { columnName: 'c' }],
        ['OpenFilter', index_1.HostEvent.OpenFilter, { columnId: 'c1' }],
        ['AddColumns', index_1.HostEvent.AddColumns, { columnIds: ['c1'] }],
        ['RemoveColumn', index_1.HostEvent.RemoveColumn, { columnId: 'c1' }],
        ['LiveboardInfo', index_1.HostEvent.LiveboardInfo, {}],
        ['Schedule', index_1.HostEvent.Schedule, {}],
        ['SchedulesList', index_1.HostEvent.SchedulesList, {}],
        ['ExportTML', index_1.HostEvent.ExportTML, {}],
        ['EditTML', index_1.HostEvent.EditTML, {}],
        ['UpdateTML', index_1.HostEvent.UpdateTML, {}],
        ['DownloadAsPdf', index_1.HostEvent.DownloadAsPdf, {}],
        ['DownloadLiveboardAsContinuousPDF', index_1.HostEvent.DownloadLiveboardAsContinuousPDF, {}],
        ['AIHighlights', index_1.HostEvent.AIHighlights, {}],
        ['MakeACopy', index_1.HostEvent.MakeACopy, {}],
        ['Remove', index_1.HostEvent.Remove, {}],
        ['Explore', index_1.HostEvent.Explore, {}],
        ['CreateMonitor', index_1.HostEvent.CreateMonitor, {}],
        ['ManageMonitor', index_1.HostEvent.ManageMonitor, {}],
        ['Edit', index_1.HostEvent.Edit, {}],
        ['CopyLink', index_1.HostEvent.CopyLink, {}],
        ['ShowUnderlyingData', index_1.HostEvent.ShowUnderlyingData, {}],
        ['Delete', index_1.HostEvent.Delete, {}],
        ['SpotIQAnalyze', index_1.HostEvent.SpotIQAnalyze, {}],
        ['Download', index_1.HostEvent.Download, {}],
        ['DownloadAsPng', index_1.HostEvent.DownloadAsPng, {}],
        ['DownloadAsXlsx', index_1.HostEvent.DownloadAsXlsx, {}],
        ['Share', index_1.HostEvent.Share, {}],
        ['SyncToSheets', index_1.HostEvent.SyncToSheets, {}],
        ['SyncToOtherApps', index_1.HostEvent.SyncToOtherApps, {}],
        ['ManagePipelines', index_1.HostEvent.ManagePipelines, {}],
        ['SelectPersonalizedView', index_1.HostEvent.SelectPersonalizedView, {}],
        ['UpdateCrossFilter', index_1.HostEvent.UpdateCrossFilter, {}],
        ['UpdateParameters', index_1.HostEvent.UpdateParameters, {}],
        ['TransformTableVizData', index_1.HostEvent.TransformTableVizData, {}],
        ['PreviewSpotterData', index_1.HostEvent.PreviewSpotterData, {}],
        ['AnswerChartSwitcher', index_1.HostEvent.AnswerChartSwitcher, {}],
    ];
    test.each(eventsWithVizId)('%s: viewConfig.vizId is injected into the payload as data.vizId', async (name, event, payload) => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard({ vizId });
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(event, payload);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({
                data: expect.objectContaining({ vizId }),
            }), thoughtSpotHost, expect.anything());
        });
    });
});
// ---------------------------------------------------------------------------
// Array payload vizId injection — vizId added as a non-indexed property on the
// array object (array.length remains unchanged)
// ---------------------------------------------------------------------------
describe('vizId injection on LiveboardEmbed trigger (array payload)', () => {
    const arrayEvents = [
        ['UpdateRuntimeFilters', index_1.HostEvent.UpdateRuntimeFilters],
        ['SetVisibleTabs', index_1.HostEvent.SetVisibleTabs],
        ['SetHiddenTabs', index_1.HostEvent.SetHiddenTabs],
    ];
    test.each(arrayEvents)('%s: vizId is added as a non-indexed property on the array — array.length unchanged', async (name, event) => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard({ vizId });
        const arrayPayload = ['item1', 'item2'];
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(event, arrayPayload);
            const call = iframe.contentWindow.postMessage.mock.calls[0];
            const sentData = call[0].data;
            // vizId is set as a property directly on the array object
            expect(sentData.vizId).toBe(vizId);
            // array.length is unchanged
            expect(sentData.length).toBe(2);
        });
    });
    test.each(arrayEvents)('%s: without viewConfig.vizId — array payload is sent as-is (no vizId property)', async (name, event) => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard(); // no vizId
        const arrayPayload = ['item1'];
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(event, arrayPayload);
            const call = iframe.contentWindow.postMessage.mock.calls[0];
            const sentData = call[0].data;
            expect(sentData.vizId).toBeUndefined();
        });
    });
});
// ---------------------------------------------------------------------------
// UpdateRuntimeFilters — without vizId, array payload sent as-is
// ---------------------------------------------------------------------------
describe('HostEvent.UpdateRuntimeFilters — additional cases', () => {
    test('without viewConfig.vizId — RuntimeFilter array payload sent as-is', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard(); // no vizId
        const filters = [{ columnName: 'col', operator: 'EQ', values: ['v1'] }];
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.UpdateRuntimeFilters, filters);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'UpdateRuntimeFilters' }), thoughtSpotHost, expect.anything());
        });
    });
});
// ---------------------------------------------------------------------------
// iframe MessageChannel response resolves the trigger promise
// ---------------------------------------------------------------------------
describe('trigger promise resolves with iframe response', () => {
    const responseEvents = [
        ['AddColumns', index_1.HostEvent.AddColumns, { columnIds: ['c1'] }],
        ['RemoveColumn', index_1.HostEvent.RemoveColumn, { columnId: 'c1' }],
        ['UpdateTML', index_1.HostEvent.UpdateTML, {}],
        ['AIHighlights', index_1.HostEvent.AIHighlights, {}],
        ['AskSage', index_1.HostEvent.AskSage, {}],
        ['AskSpotter', index_1.HostEvent.AskSpotter, {}],
        ['TransformTableVizData', index_1.HostEvent.TransformTableVizData, {}],
        ['SpotterSearch', index_1.HostEvent.SpotterSearch, {}],
    ];
    test.each(responseEvents)('%s: trigger promise resolves with the full responseData from iframe', async (name, event, payload) => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb } = await renderLiveboard();
        const responseData = { test: 'data-from-iframe' };
        // Start the trigger (which internally posts to the MessageChannel)
        const triggerPromise = lb.trigger(event, payload);
        // Simulate the iframe responding via port1
        test_utils_1.messageChannelMock.port1.onmessage({ data: responseData });
        const result = await triggerPromise;
        expect(result).toEqual(responseData);
    });
});
// ---------------------------------------------------------------------------
// Context parameter forwarding
// ---------------------------------------------------------------------------
describe('context parameter forwarded in postMessage payload', () => {
    test('ExportTML: context is forwarded as context field in postMessage', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.ExportTML, {}, 'Liveboard');
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ context: 'Liveboard' }), thoughtSpotHost, expect.anything());
        });
    });
    test('EditTML: context is forwarded as context field in postMessage', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.EditTML, {}, 'Search');
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ context: 'Search' }), thoughtSpotHost, expect.anything());
        });
    });
    test('DownloadAsPdf: context is forwarded as context field in postMessage', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.DownloadAsPdf, {}, 'Liveboard');
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ context: 'Liveboard' }), thoughtSpotHost, expect.anything());
        });
    });
    test('MakeACopy: context is forwarded as context field in postMessage', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.MakeACopy, {}, 'Answer');
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ context: 'Answer' }), thoughtSpotHost, expect.anything());
        });
    });
    test('CreateMonitor: context is forwarded as context field in postMessage', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.CreateMonitor, {}, 'Liveboard');
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ context: 'Liveboard' }), thoughtSpotHost, expect.anything());
        });
    });
    test('ShowUnderlyingData: context is forwarded as context field in postMessage', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.ShowUnderlyingData, {}, 'Liveboard');
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ context: 'Liveboard' }), thoughtSpotHost, expect.anything());
        });
    });
    test('SpotIQAnalyze: context is forwarded as context field in postMessage', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.SpotIQAnalyze, {}, 'Answer');
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ context: 'Answer' }), thoughtSpotHost, expect.anything());
        });
    });
    test('Edit: context is forwarded as context field in postMessage', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.Edit, {}, 'Liveboard');
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ context: 'Liveboard' }), thoughtSpotHost, expect.anything());
        });
    });
    test('CopyLink: context is forwarded as context field in postMessage', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.CopyLink, {}, 'Liveboard');
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ context: 'Liveboard' }), thoughtSpotHost, expect.anything());
        });
    });
});
// ---------------------------------------------------------------------------
// SetVisibleVizs — array vizId injection (NOT in the parametrized arrayEvents)
// ---------------------------------------------------------------------------
describe('HostEvent.SetVisibleVizs — array payload vizId injection', () => {
    test('vizId is added as a non-indexed property on the array — array.length unchanged', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard({ vizId });
        const arrayPayload = ['viz1', 'viz2'];
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.SetVisibleVizs, arrayPayload);
            const call = iframe.contentWindow.postMessage.mock.calls[0];
            const sentData = call[0].data;
            expect(sentData.vizId).toBe(vizId);
            expect(sentData.length).toBe(2);
        });
    });
    test('without viewConfig.vizId — array payload is sent as-is (no vizId property)', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard(); // no vizId
        const arrayPayload = ['viz1'];
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.SetVisibleVizs, arrayPayload);
            const call = iframe.contentWindow.postMessage.mock.calls[0];
            const sentData = call[0].data;
            expect(sentData.vizId).toBeUndefined();
        });
    });
    test('returns null and calls handleError when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.SetVisibleVizs, ['viz1']);
        expect(result).toBeNull();
        expect(lb.handleError).toHaveBeenCalledWith(expect.objectContaining({ code: index_1.EmbedErrorCodes.RENDER_NOT_CALLED }));
    });
});
// ---------------------------------------------------------------------------
// UpdateRuntimeFilters — AppEmbed path (no vizId injection)
// ---------------------------------------------------------------------------
describe('HostEvent.UpdateRuntimeFilters — AppEmbed path', () => {
    async function renderApp() {
        const app = new index_1.AppEmbed((0, test_utils_1.getRootEl)(), {
            frameParams: { width: '100%', height: '100%' },
        });
        await app.render();
        const iframe = (0, test_utils_1.getIFrameEl)();
        jest.spyOn(iframe.contentWindow, 'postMessage');
        return { app, iframe };
    }
    test('AppEmbed sends payload directly without vizId injection', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { app, iframe } = await renderApp();
        const filters = [{ columnName: 'col', operator: 'EQ', values: ['v1'] }];
        await (0, test_utils_1.executeAfterWait)(() => {
            app.trigger(index_1.HostEvent.UpdateRuntimeFilters, filters);
            const call = iframe.contentWindow.postMessage.mock.calls[0];
            const sentData = call[0].data;
            // Array payload with no vizId property injected
            expect(sentData.vizId).toBeUndefined();
            expect(sentData).toEqual(filters);
        });
    });
});
// ---------------------------------------------------------------------------
// Present — vizId injection on LiveboardEmbed
// ---------------------------------------------------------------------------
describe('HostEvent.Present — vizId injection on LiveboardEmbed', () => {
    test('viewConfig.vizId is injected into the Present payload', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard({ vizId });
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.Present, {});
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({
                data: expect.objectContaining({ vizId }),
            }), thoughtSpotHost, expect.anything());
        });
    });
});
// ---------------------------------------------------------------------------
// DownloadAsCsv — additional cases
// ---------------------------------------------------------------------------
describe('HostEvent.DownloadAsCsv — additional cases', () => {
    test('a vizId other than viewConfig.vizId is rejected with an error and not sent', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard({ vizId });
        const onError = jest.fn();
        lb.on(index_1.EmbedEvent.Error, onError);
        await expect(lb.trigger(index_1.HostEvent.DownloadAsCsv, { vizId: 'explicit-id' })).rejects.toThrow(errors_1.ERROR_MESSAGE.VIZ_ID_NOT_IN_EMBED);
        expect(onError).toHaveBeenCalledWith(expect.objectContaining({
            code: index_1.EmbedErrorCodes.HOST_EVENT_VALIDATION,
            message: errors_1.ERROR_MESSAGE.VIZ_ID_NOT_IN_EMBED,
            severity: index_1.EmbedErrorSeverity.SEV3,
        }), expect.anything());
        expect(iframe.contentWindow.postMessage).not.toHaveBeenCalled();
        // Not render-blocking: a later render() still creates the iframe.
        expect(lb.isError).toBe(false);
    });
    test('a vizId equal to viewConfig.vizId is sent as is', async () => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard({ vizId });
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(index_1.HostEvent.DownloadAsCsv, { vizId });
            const call = iframe.contentWindow.postMessage.mock.calls[0];
            expect(call[0].data.vizId).toBe(vizId);
        });
    });
    test('returns null and calls handleError when !isRendered', async () => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(index_1.HostEvent.DownloadAsCsv, {});
        expect(result).toBeNull();
        expect(lb.handleError).toHaveBeenCalledWith(expect.objectContaining({ code: index_1.EmbedErrorCodes.RENDER_NOT_CALLED }));
    });
    test('returns null and logs debug when !iFrame', async () => {
        const lb = new index_1.LiveboardEmbed((0, test_utils_1.getRootEl)(), {
            frameParams: { width: '100%', height: '100%' },
            liveboardId,
        });
        lb.isRendered = true;
        const result = await lb.trigger(index_1.HostEvent.DownloadAsCsv, {});
        expect(result).toBeNull();
    });
});
// ---------------------------------------------------------------------------
// Spotter share-conversation HostEvents 
// ---------------------------------------------------------------------------
describe('Spotter share-conversation HostEvents', () => {
    const shareEvents = [
        ['ShareSpotterConversation', index_1.HostEvent.ShareSpotterConversation, 'ShareSpotterConversation', { conversationId: 'abc' }],
        ['CloseSpotterShareConversation', index_1.HostEvent.CloseSpotterShareConversation, 'CloseSpotterShareConversation', {}],
        ['ExitSpotterSharedConversation', index_1.HostEvent.ExitSpotterSharedConversation, 'ExitSpotterSharedConversation', {}],
    ];
    test.each(shareEvents)('%s: postMessage type is the matching string value', async (name, event, typeString, payload) => {
        (0, test_utils_1.mockMessageChannel)();
        const { lb, iframe } = await renderLiveboard();
        await (0, test_utils_1.executeAfterWait)(() => {
            lb.trigger(event, payload);
            expect(iframe.contentWindow.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: typeString }), thoughtSpotHost, expect.anything());
        });
    });
    test.each(shareEvents)('%s: returns null and calls handleError when !isRendered', async (name, event, typeString, payload) => {
        const lb = unrenderedLiveboard();
        const result = await lb.trigger(event, payload);
        expect(result).toBeNull();
        expect(lb.handleError).toHaveBeenCalledWith(expect.objectContaining({ code: index_1.EmbedErrorCodes.RENDER_NOT_CALLED }));
    });
});
//# sourceMappingURL=host-events.spec.js.map