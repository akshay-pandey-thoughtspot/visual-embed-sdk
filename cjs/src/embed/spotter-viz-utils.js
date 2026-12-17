"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSpotterVizAppInitData = void 0;
function buildSpotterVizAppInitData(viewConfig) {
    const { spotterViz } = viewConfig;
    return spotterViz ? { spotterVizConfig: spotterViz } : {};
}
exports.buildSpotterVizAppInitData = buildSpotterVizAppInitData;
//# sourceMappingURL=spotter-viz-utils.js.map