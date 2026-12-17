"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reportHostEvent = exports.getHostEventTelemetryProps = exports.describeParams = exports.MAX_ARRAY_TYPES = void 0;
const types_1 = require("../types");
const ui_passthrough_contracts_1 = require("../contracts/ui-passthrough-contracts");
const mixpanel_service_1 = require("../mixpanel-service");
const logger_1 = require("./logger");
const sdk_version_1 = require("./sdk-version");
/*
 * The only keys whose value may be reported. A value is kept only when it is
 * an exact member of the enum, so a free-form string under the same key still
 * degrades to its type.
 *
 * TODO: hand-maintained, so an enum parameter nobody adds here silently
 * reports `string`. Generating it, or reading members off the contract
 * types, would be better.
 */
const ENUM_PARAMS = {
    operator: Object.values(types_1.RuntimeFilterOp),
    oper: Object.values(types_1.RuntimeFilterOp),
    level: Object.values(ui_passthrough_contracts_1.ApplicabilityLevel),
};
exports.MAX_ARRAY_TYPES = 10;
const isParamObject = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);
/*
 * RuntimeFilter.values accepts bigint, which JSON.stringify throws on. Without
 * this the whole trigger would report no parameters at all.
 */
const BIGINT_MARKER = '__vesdk_bigint__';
const serialiseBigInt = (_key, value) => (typeof value === 'bigint' ? BIGINT_MARKER : value);
/*
 * Assumes an already-serialised value, which is what makes the absence of a
 * cycle guard safe: describeParams clones first, and a clone cannot hold a
 * cycle. Do not export this or call it with a raw payload.
 */
const describeValue = (value, key) => {
    var _a;
    if (value === null) {
        return 'null';
    }
    if (value === BIGINT_MARKER) {
        return 'bigint';
    }
    if (typeof value === 'string' && ((_a = ENUM_PARAMS[key]) === null || _a === void 0 ? void 0 : _a.includes(value))) {
        return value;
    }
    if (Array.isArray(value)) {
        return value.slice(0, exports.MAX_ARRAY_TYPES).map((item) => describeValue(item, key));
    }
    if (isParamObject(value)) {
        const described = {};
        Object.keys(value).forEach((paramKey) => {
            described[paramKey] = describeValue(value[paramKey], paramKey);
        });
        return described;
    }
    return typeof value;
};
const describeParams = (payload) => {
    const target = Array.isArray(payload) ? payload[0] : payload;
    if (target === null || target === undefined) {
        return {};
    }
    let params;
    try {
        /*
         * The round trip drops functions and undefined, and cannot produce a
         * cycle, so the walk below needs no cycle guard. It throws instead on a
         * circular payload or a throwing getter, which is what the catch is
         * for: no parameters are reported, and the reason is logged.
         */
        params = JSON.parse(JSON.stringify(target, serialiseBigInt));
    }
    catch (e) {
        logger_1.logger.debug('Could not describe host event payload', e);
        return {};
    }
    return isParamObject(params) ? describeValue(params, '') : {};
};
exports.describeParams = describeParams;
const getHostEventTelemetryProps = ({ hostEvent, payload, context, embedComponentType, }) => {
    const params = (0, exports.describeParams)(payload);
    return {
        hostEvent: String(hostEvent),
        contextType: context ? String(context) : 'none',
        embedComponentType: embedComponentType || 'unknown',
        sdkVersion: sdk_version_1.version,
        params,
        paramKeys: Object.keys(params),
    };
};
exports.getHostEventTelemetryProps = getHostEventTelemetryProps;
const reportHostEvent = (params) => {
    try {
        (0, mixpanel_service_1.uploadMixpanelEvent)(`${mixpanel_service_1.MIXPANEL_EVENT.VISUAL_SDK_TRIGGER}-${params.hostEvent}`, (0, exports.getHostEventTelemetryProps)(params));
    }
    catch (e) {
        logger_1.logger.debug('Could not report host event telemetry', e);
    }
};
exports.reportHostEvent = reportHostEvent;
//# sourceMappingURL=hostEventTelemetry.js.map