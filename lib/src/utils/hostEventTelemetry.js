import { RuntimeFilterOp } from '../types';
import { ApplicabilityLevel } from '../contracts/ui-passthrough-contracts';
import { MIXPANEL_EVENT, uploadMixpanelEvent } from '../mixpanel-service';
import { logger } from './logger';
import { version as sdkVersion } from './sdk-version';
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
    operator: Object.values(RuntimeFilterOp),
    oper: Object.values(RuntimeFilterOp),
    level: Object.values(ApplicabilityLevel),
};
export const MAX_ARRAY_TYPES = 10;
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
        return value.slice(0, MAX_ARRAY_TYPES).map((item) => describeValue(item, key));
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
export const describeParams = (payload) => {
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
        logger.debug('Could not describe host event payload', e);
        return {};
    }
    return isParamObject(params) ? describeValue(params, '') : {};
};
export const getHostEventTelemetryProps = ({ hostEvent, payload, context, embedComponentType, }) => {
    const params = describeParams(payload);
    return {
        hostEvent: String(hostEvent),
        contextType: context ? String(context) : 'none',
        embedComponentType: embedComponentType || 'unknown',
        sdkVersion,
        params,
        paramKeys: Object.keys(params),
    };
};
export const reportHostEvent = (params) => {
    try {
        uploadMixpanelEvent(`${MIXPANEL_EVENT.VISUAL_SDK_TRIGGER}-${params.hostEvent}`, getHostEventTelemetryProps(params));
    }
    catch (e) {
        logger.debug('Could not report host event telemetry', e);
    }
};
//# sourceMappingURL=hostEventTelemetry.js.map