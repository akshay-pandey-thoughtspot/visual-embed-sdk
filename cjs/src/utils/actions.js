"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDisabledActionReasonParam = void 0;
const tslib_1 = require("tslib");
const isPlainObject_1 = tslib_1.__importDefault(require("lodash/isPlainObject"));
const isString_1 = tslib_1.__importDefault(require("lodash/isString"));
const isEmpty_1 = tslib_1.__importDefault(require("lodash/isEmpty"));
const pickBy_1 = tslib_1.__importDefault(require("lodash/pickBy"));
const types_1 = require("../types");
const errors_1 = require("../errors");
const logger_1 = require("./logger");
const VALID_REASON_KEYS = new Set([
    ...Object.values(types_1.Action),
    'GENERIC_REASON',
]);
/**
 * Builds the `disableHint` param value from `disabledActionReason`.
 *
 * A string is returned unchanged and goes on the iframe URL. A map keeps only the
 * keys that are an {@link Action} or `GENERIC_REASON` and have a string
 * value, and is returned as an object, which is sent in the APP_INIT payload
 * rather than the URL. Anything ignored is logged as a warning and never fails the
 * embed.
 * @param reason - The `disabledActionReason` view config value
 * @returns The param value, or `undefined` when there is nothing to send, which
 * is the same as leaving `disabledActionReason` unset.
 * @hidden
 */
const getDisabledActionReasonParam = (reason) => {
    if (!reason) {
        return undefined;
    }
    if ((0, isString_1.default)(reason)) {
        return reason;
    }
    // False for arrays, Maps, Dates and other built-ins.
    if (!(0, isPlainObject_1.default)(reason)) {
        logger_1.logger.warn(errors_1.DISABLED_ACTION_REASON_WARNING.INVALID_TYPE);
        return undefined;
    }
    const validReasons = (0, pickBy_1.default)(reason, (value, key) => {
        if (!VALID_REASON_KEYS.has(key)) {
            logger_1.logger.warn(errors_1.DISABLED_ACTION_REASON_WARNING.UNKNOWN_KEY(key));
            return false;
        }
        if (!(0, isString_1.default)(value)) {
            logger_1.logger.warn(errors_1.DISABLED_ACTION_REASON_WARNING.NON_STRING_REASON(key));
            return false;
        }
        // An empty reason sends nothing, the same as the string form.
        return value !== '';
    });
    return (0, isEmpty_1.default)(validReasons) ? undefined : validReasons;
};
exports.getDisabledActionReasonParam = getDisabledActionReasonParam;
//# sourceMappingURL=actions.js.map