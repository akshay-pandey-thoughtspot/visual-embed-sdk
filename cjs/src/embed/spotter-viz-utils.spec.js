"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const spotter_viz_utils_1 = require("./spotter-viz-utils");
describe('buildSpotterVizAppInitData', () => {
    it('returns no fragment when spotterViz is not provided', () => {
        const result = (0, spotter_viz_utils_1.buildSpotterVizAppInitData)({});
        expect(result).toEqual({});
    });
    it('returns spotterViz as spotterVizConfig', () => {
        const spotterViz = { brandName: 'MyBrand', description: 'Desc', inputChatPlaceholder: 'Ask...' };
        const result = (0, spotter_viz_utils_1.buildSpotterVizAppInitData)({ spotterViz });
        expect(result.spotterVizConfig).toEqual(spotterViz);
    });
    it('passes brandHeadline through spotterVizConfig', () => {
        var _a;
        const spotterViz = { brandName: 'MyBrand', brandHeadline: "Hi, there! I'm" };
        const result = (0, spotter_viz_utils_1.buildSpotterVizAppInitData)({ spotterViz });
        expect((_a = result.spotterVizConfig) === null || _a === void 0 ? void 0 : _a.brandHeadline).toBe("Hi, there! I'm");
    });
    it('passes liveboardBrandName, spotterBrandName, insightTileBrandName, insightTileViewPlanLabel and insightTileLoaderText through spotterVizConfig', () => {
        var _a, _b, _c, _d, _e;
        const spotterViz = {
            brandName: 'MyBrand',
            liveboardBrandName: 'Reports',
            spotterBrandName: 'Analyst',
            insightTileBrandName: 'Insight card',
            insightTileViewPlanLabel: 'View plan',
            insightTileLoaderText: 'Generating insight',
        };
        const result = (0, spotter_viz_utils_1.buildSpotterVizAppInitData)({ spotterViz });
        expect((_a = result.spotterVizConfig) === null || _a === void 0 ? void 0 : _a.liveboardBrandName).toBe('Reports');
        expect((_b = result.spotterVizConfig) === null || _b === void 0 ? void 0 : _b.spotterBrandName).toBe('Analyst');
        expect((_c = result.spotterVizConfig) === null || _c === void 0 ? void 0 : _c.insightTileBrandName).toBe('Insight card');
        expect((_d = result.spotterVizConfig) === null || _d === void 0 ? void 0 : _d.insightTileViewPlanLabel).toBe('View plan');
        expect((_e = result.spotterVizConfig) === null || _e === void 0 ? void 0 : _e.insightTileLoaderText).toBe('Generating insight');
    });
    it('passes fileUploadEnabled and fileUploadFileTypes through spotterVizConfig', () => {
        var _a, _b;
        const spotterViz = {
            brandName: 'MyBrand',
            fileUploadEnabled: false,
            fileUploadFileTypes: ['csv', '.pdf'],
        };
        const result = (0, spotter_viz_utils_1.buildSpotterVizAppInitData)({ spotterViz });
        expect((_a = result.spotterVizConfig) === null || _a === void 0 ? void 0 : _a.fileUploadEnabled).toBe(false);
        expect((_b = result.spotterVizConfig) === null || _b === void 0 ? void 0 : _b.fileUploadFileTypes).toEqual(['csv', '.pdf']);
    });
    it('passes terms through spotterVizConfig', () => {
        var _a;
        const terms = { liveboard: 'Dashboard', answer: 'Tile', support_contact: 'Acme Support' };
        const result = (0, spotter_viz_utils_1.buildSpotterVizAppInitData)({ spotterViz: { terms } });
        expect((_a = result.spotterVizConfig) === null || _a === void 0 ? void 0 : _a.terms).toEqual(terms);
    });
});
//# sourceMappingURL=spotter-viz-utils.spec.js.map