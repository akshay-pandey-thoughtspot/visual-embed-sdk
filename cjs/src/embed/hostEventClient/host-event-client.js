"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HostEventClient = void 0;
const types_1 = require("../../types");
const processTrigger_1 = require("../../utils/processTrigger");
const embedConfig_1 = require("../embedConfig");
const utils_1 = require("./utils");
const ui_passthrough_contracts_1 = require("../../contracts/ui-passthrough-contracts");
/**
 * Maps HostEvent to its corresponding UIPassthroughEvent.
 * Includes both custom-handler events (Pin, SaveAnswer, UpdateFilters, DrillDown)
 * and getter events (GetAnswerSession, GetFilters, etc.) that use
 * getDataWithPassthroughFallback.
 */
const PASSTHROUGH_MAP = {
    // Custom handlers (setters with special logic)
    [types_1.HostEvent.Pin]: ui_passthrough_contracts_1.UIPassthroughEvent.PinAnswerToLiveboard,
    [types_1.HostEvent.SaveAnswer]: ui_passthrough_contracts_1.UIPassthroughEvent.SaveAnswer,
    [types_1.HostEvent.UpdateFilters]: ui_passthrough_contracts_1.UIPassthroughEvent.UpdateFilters,
    [types_1.HostEvent.DrillDown]: ui_passthrough_contracts_1.UIPassthroughEvent.Drilldown,
    // Getters (use getDataWithPassthroughFallback)
    [types_1.HostEvent.GetAnswerSession]: ui_passthrough_contracts_1.UIPassthroughEvent.GetAnswerSession,
    [types_1.HostEvent.GetFilters]: ui_passthrough_contracts_1.UIPassthroughEvent.GetFilters,
    [types_1.HostEvent.GetIframeUrl]: ui_passthrough_contracts_1.UIPassthroughEvent.GetIframeUrl,
    [types_1.HostEvent.GetParameters]: ui_passthrough_contracts_1.UIPassthroughEvent.GetParameters,
    [types_1.HostEvent.GetTML]: ui_passthrough_contracts_1.UIPassthroughEvent.GetTML,
    [types_1.HostEvent.GetTabs]: ui_passthrough_contracts_1.UIPassthroughEvent.GetTabs,
    [types_1.HostEvent.GetGroups]: ui_passthrough_contracts_1.UIPassthroughEvent.GetGroups,
    [types_1.HostEvent.getExportRequestForCurrentPinboard]: ui_passthrough_contracts_1.UIPassthroughEvent.GetExportRequestForCurrentPinboard,
};
/**
 * Legacy message to send when a host event cannot go through UI passthrough.
 * The app has no legacy SaveAnswer handler; Save opens the same dialog.
 */
const LEGACY_FALLBACK = {
    [types_1.HostEvent.SaveAnswer]: types_1.HostEvent.Save,
};
const legacyEventFor = (hostEvent) => { var _a; return (_a = LEGACY_FALLBACK[hostEvent]) !== null && _a !== void 0 ? _a : hostEvent; };
class HostEventClient {
    constructor(iFrame) {
        /**
         * UI passthrough keys the embedded app last reported, or [] when it answered
         * without a list (no passthrough support). The app registers handlers as its
         * pages load, so a list can be partial: see getAvailableUIPassthroughKeys.
         */
        this.availablePassthroughKeysCache = null;
        this.iFrame = iFrame;
        this.customHandlers = {
            [types_1.HostEvent.Pin]: (p, c) => this.handlePinEvent(p, c),
            [types_1.HostEvent.SaveAnswer]: (p, c) => this.handleSaveAnswerEvent(p, c),
            [types_1.HostEvent.UpdateFilters]: (p, c) => this.handleUpdateFiltersEvent(p, c),
            [types_1.HostEvent.UpdateParameters]: (p, c) => this.handleUpdateParametersEvent(p, c),
            [types_1.HostEvent.DrillDown]: (p, c) => this.handleDrillDownEvent(p, c),
        };
    }
    /**
     * A wrapper over process trigger to
     * @param {HostEvent} message Host event to send
     * @param {any} data Data to send with the host event
     * @returns {Promise<any>} - the response from the process trigger
     */
    async processTrigger(message, data, context) {
        if (!this.iFrame) {
            throw new Error('Iframe element is not set');
        }
        const thoughtspotHost = (0, embedConfig_1.getEmbedConfig)().thoughtSpotHost;
        return (0, processTrigger_1.processTrigger)(this.iFrame, message, thoughtspotHost, data, context);
    }
    async handleHostEventWithParam(apiName, parameters, context) {
        var _a, _b, _c, _d;
        const response = (_b = (_a = (await this.triggerUIPassthroughApi(apiName, parameters, context))) === null || _a === void 0 ? void 0 : _a.find) === null || _b === void 0 ? void 0 : _b.call(_a, (r) => r.error || r.value);
        if (!response) {
            const error = `No answer found${parameters.vizId ? ` for vizId: ${parameters.vizId}` : ''}.`;
            throw { error };
        }
        const errors = response.error
            || ((_c = response.value) === null || _c === void 0 ? void 0 : _c.errors)
            || ((_d = response.value) === null || _d === void 0 ? void 0 : _d.error);
        if (errors) {
            const message = typeof errors === 'string' ? errors : JSON.stringify(errors);
            throw { error: message };
        }
        return { ...response.value };
    }
    async hostEventFallback(hostEvent, data, context) {
        return this.processTrigger(hostEvent, data, context);
    }
    /**
     * For getter events that return data. Tries UI passthrough first;
     * if the app doesn't support it (no response data), falls back to
     * the legacy host event channel. Real errors are thrown as-is.
     */
    async getDataWithPassthroughFallback(passthroughEvent, hostEvent, payload, context) {
        var _a, _b, _c;
        const response = await this.triggerUIPassthroughApi(passthroughEvent, payload || {}, context);
        const matched = (_a = response === null || response === void 0 ? void 0 : response.find) === null || _a === void 0 ? void 0 : _a.call(response, (r) => r.error || r.value);
        if (!matched) {
            return this.hostEventFallback(hostEvent, payload, context);
        }
        const errors = matched.error
            || ((_b = matched.value) === null || _b === void 0 ? void 0 : _b.errors)
            || ((_c = matched.value) === null || _c === void 0 ? void 0 : _c.error);
        if (errors) {
            const message = typeof errors === 'string' ? errors : JSON.stringify(errors);
            throw new Error(message);
        }
        return { ...matched.value };
    }
    /**
     * Setter for the iframe element used for host events
     * @param {HTMLIFrameElement} iFrame - the iframe element to set
     */
    setIframeElement(iFrame) {
        this.iFrame = iFrame;
    }
    /**
     * Returns the UI passthrough keys the embedded app supports.
     *
     * The cached list is reused when it has `requiredKey`, or is empty. A list
     * without the key may have been taken before the app registered that
     * handler, so the app is asked again rather than trusting it. An answer
     * without a list never replaces a list the app did report: a late timeout
     * of an earlier probe must not wipe a newer answer. Returns [] on failure.
     */
    async getAvailableUIPassthroughKeys(requiredKey, context) {
        var _a, _b, _c;
        const cached = this.availablePassthroughKeysCache;
        if (cached !== null && (cached.length === 0 || cached.includes(requiredKey))) {
            return cached;
        }
        try {
            const response = await this.triggerUIPassthroughApi(ui_passthrough_contracts_1.UIPassthroughEvent.GetAvailableUIPassthroughs, {}, context);
            const matched = (_a = response === null || response === void 0 ? void 0 : response.find) === null || _a === void 0 ? void 0 : _a.call(response, (r) => r.value && !r.error);
            const keys = (_b = matched === null || matched === void 0 ? void 0 : matched.value) === null || _b === void 0 ? void 0 : _b.keys;
            if (Array.isArray(keys) && keys.length > 0) {
                this.availablePassthroughKeysCache = keys;
            }
            else if (this.availablePassthroughKeysCache === null) {
                this.availablePassthroughKeysCache = [];
            }
            return this.availablePassthroughKeysCache;
        }
        catch {
            return (_c = this.availablePassthroughKeysCache) !== null && _c !== void 0 ? _c : [];
        }
    }
    async triggerUIPassthroughApi(apiName, parameters, context) {
        const res = await this.processTrigger(types_1.HostEvent.UIPassthrough, {
            type: apiName,
            parameters,
        }, context);
        return res;
    }
    async handlePinEvent(payload, context) {
        var _a, _b;
        if (!payload || !('newVizName' in payload)) {
            return this.hostEventFallback(types_1.HostEvent.Pin, payload, context);
        }
        const formattedPayload = {
            ...payload,
            pinboardId: (_a = payload.liveboardId) !== null && _a !== void 0 ? _a : payload.pinboardId,
            newPinboardName: (_b = payload.newLiveboardName) !== null && _b !== void 0 ? _b : payload.newPinboardName,
        };
        const data = await this.handleHostEventWithParam(ui_passthrough_contracts_1.UIPassthroughEvent.PinAnswerToLiveboard, formattedPayload, context);
        return {
            ...data,
            liveboardId: data.pinboardId,
        };
    }
    async handleSaveAnswerEvent(payload, context) {
        var _a, _b, _c, _d;
        if (!payload || !('name' in payload) || !('description' in payload)) {
            return this.hostEventFallback(legacyEventFor(types_1.HostEvent.SaveAnswer), payload, context);
        }
        const data = await this.handleHostEventWithParam(ui_passthrough_contracts_1.UIPassthroughEvent.SaveAnswer, payload, context);
        return {
            ...data,
            answerId: (_d = (_c = (_b = (_a = data === null || data === void 0 ? void 0 : data.saveResponse) === null || _a === void 0 ? void 0 : _a.data) === null || _b === void 0 ? void 0 : _b.Answer__save) === null || _c === void 0 ? void 0 : _c.answer) === null || _d === void 0 ? void 0 : _d.id,
        };
    }
    handleUpdateFiltersEvent(payload, context) {
        if (!(0, utils_1.isValidUpdateFiltersPayload)(payload)) {
            (0, utils_1.throwUpdateFiltersValidationError)();
        }
        // The shared contract accepts both current (columnName/operator) and
        // legacy (column/oper) filter field names, but only the legacy pair is
        // understood downstream, so the payload is rewritten before it is
        // forwarded — otherwise a columnName/operator filter passes validation
        // here and is then silently ignored by the app. The cast bridges the
        // UIPassthrough FilterUpdate type, which still declares only the legacy
        // names.
        const resolvedPayload = (0, utils_1.resolveUpdateFiltersAliases)(payload);
        return this.handleHostEventWithParam(ui_passthrough_contracts_1.UIPassthroughEvent.UpdateFilters, resolvedPayload, context);
    }
    handleUpdateParametersEvent(payload, context) {
        if (!(0, utils_1.isValidUpdateParametersPayload)(payload)) {
            (0, utils_1.throwUpdateParametersValidationError)();
        }
        // UpdateParameters has no UI passthrough contract; dispatch over the
        // legacy channel
        return this.hostEventFallback(types_1.HostEvent.UpdateParameters, payload, context);
    }
    handleDrillDownEvent(payload, context) {
        if (!(0, utils_1.isValidDrillDownPayload)(payload)) {
            (0, utils_1.throwDrillDownValidationError)();
        }
        return this.handleHostEventWithParam(ui_passthrough_contracts_1.UIPassthroughEvent.Drilldown, payload, context);
    }
    /**
     * Dispatches a host event using the appropriate channel:
     * 1. If the embedded app supports UI passthrough for this event, use it (custom
     * handler or getter). 2. Otherwise fall back to the legacy host event channel.
     *
     * @param hostEvent - The host event to trigger
     * @param payload - Optional payload for the event
     * @param context - Optional context (e.g. vizId) for scoped operations
     */
    async triggerHostEvent(hostEvent, payload, context) {
        const customHandler = this.customHandlers[hostEvent];
        const passthroughEvent = PASSTHROUGH_MAP[hostEvent];
        // If embedded app supports passthrough but not this event, use legacy
        // channel
        const keys = passthroughEvent
            ? await this.getAvailableUIPassthroughKeys(passthroughEvent, context)
            : [];
        if (passthroughEvent && keys.length > 0 && !keys.includes(passthroughEvent)) {
            return this.hostEventFallback(legacyEventFor(hostEvent), payload, context);
        }
        // Custom handler (setters) > getter passthrough > legacy fallback
        return (customHandler
            ? customHandler(payload, context)
            : passthroughEvent
                ? this.getDataWithPassthroughFallback(passthroughEvent, hostEvent, payload, context)
                : this.hostEventFallback(hostEvent, payload, context));
    }
}
exports.HostEventClient = HostEventClient;
//# sourceMappingURL=host-event-client.js.map