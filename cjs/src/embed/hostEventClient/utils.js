"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.throwUpdateParametersValidationError = exports.throwDrillDownValidationError = exports.throwUpdateFiltersValidationError = exports.createValidationError = exports.isValidDrillDownPayload = exports.isValidUpdateParametersPayload = exports.resolveUpdateFiltersAliases = exports.isValidUpdateFiltersPayload = void 0;
const tslib_1 = require("tslib");
const isNil_1 = tslib_1.__importDefault(require("lodash/isNil"));
const isPlainObject_1 = tslib_1.__importDefault(require("lodash/isPlainObject"));
const isString_1 = tslib_1.__importDefault(require("lodash/isString"));
const isUndefined_1 = tslib_1.__importDefault(require("lodash/isUndefined"));
const types_1 = require("../../types");
const errors_1 = require("../../errors");
const ui_passthrough_contracts_1 = require("../../contracts/ui-passthrough-contracts");
const utils_1 = require("../../utils");
const isValidApplicability = (a) => {
    if ((0, isUndefined_1.default)(a))
        return true;
    // targetId is not required at LIVEBOARD level, since the filter applies to
    // the whole Liveboard
    return (0, isPlainObject_1.default)(a)
        && Object.values(ui_passthrough_contracts_1.ApplicabilityLevel).includes(a.level)
        && (a.level === ui_passthrough_contracts_1.ApplicabilityLevel.Liveboard || ((0, isString_1.default)(a.targetId) && a.targetId.trim().length > 0));
};
function isValidUpdateFiltersPayload(payload) {
    if (!payload)
        return false;
    const isValidFilter = (f) => {
        const hasColumn = typeof f.column === 'string' || typeof f.columnName === 'string';
        const hasOperator = typeof f.oper === 'string' || typeof f.operator === 'string';
        const hasValues = Array.isArray(f.values);
        const validType = !f.type || typeof f.type === 'string';
        return hasColumn && hasOperator && hasValues && validType && isValidApplicability(f.applicability);
    };
    const hasValidFilter = payload.filter && isValidFilter(payload.filter);
    const hasValidFilters = Array.isArray(payload.filters) && payload.filters.length > 0 && payload.filters.every(isValidFilter);
    return !!(hasValidFilter || hasValidFilters);
}
exports.isValidUpdateFiltersPayload = isValidUpdateFiltersPayload;
/**
 * Rewrites one filter's `columnName`/`operator` to `column`/`oper`.
 *
 * Callers may use either spelling: `columnName`/`operator` match
 * {@link RuntimeFilter} and the `EmbedEvent.FilterChanged` payload, so a
 * converted payload can be replayed as-is. But the payload is forwarded to the
 * embedded app unchanged, and only `column`/`oper` are known to be understood
 * there - so the alias must be swapped here, or it would pass validation and
 * then be silently ignored.
 *
 * If a caller supplies both spellings of a field - which TypeScript rejects,
 * but JavaScript callers can still do - the documented `columnName`/`operator`
 * wins. Deferring to the deprecated spelling would quietly discard the value
 * the rest of the SDK tells people to use.
 * @param filter One entry from the UpdateFilters payload.
 */
function resolveFilterAliases(filter) {
    var _a, _b;
    if (!(0, isPlainObject_1.default)(filter))
        return filter;
    const column = (_a = filter.columnName) !== null && _a !== void 0 ? _a : filter.column;
    const oper = (_b = filter.operator) !== null && _b !== void 0 ? _b : filter.oper;
    const { columnName, operator, ...rest } = filter;
    return {
        ...rest,
        ...((0, isUndefined_1.default)(column) ? {} : { column }),
        ...((0, isUndefined_1.default)(oper) ? {} : { oper }),
    };
}
/**
 * Rewrites every filter in an UpdateFilters payload to use `column`/`oper`,
 * whichever spelling the caller supplied. Call after validation.
 * @param payload The UpdateFilters host event payload.
 */
function resolveUpdateFiltersAliases(payload) {
    if (!(0, isPlainObject_1.default)(payload))
        return payload;
    return {
        ...payload,
        ...(payload.filter ? { filter: resolveFilterAliases(payload.filter) } : {}),
        ...(Array.isArray(payload.filters) ? { filters: payload.filters.map(resolveFilterAliases) } : {}),
    };
}
exports.resolveUpdateFiltersAliases = resolveUpdateFiltersAliases;
function isValidUpdateParametersPayload(payload) {
    // Only validates the applicability of each parameter (null treated as
    // absent); the rest is forwarded as-is for backward compatibility.
    if (!Array.isArray(payload))
        return true;
    return payload.every((p) => {
        if (!(0, isPlainObject_1.default)(p))
            return true;
        const { applicability } = p;
        return (0, isNil_1.default)(applicability) || isValidApplicability(applicability);
    });
}
exports.isValidUpdateParametersPayload = isValidUpdateParametersPayload;
function isValidDrillDownPayload(payload) {
    if (!payload)
        return false;
    const points = payload.points;
    if (!points || typeof points !== 'object')
        return false;
    const hasClickedPoint = 'clickedPoint' in points && points.clickedPoint != null;
    const hasSelectedPoints = Array.isArray(points.selectedPoints) && points.selectedPoints.length > 0;
    return hasClickedPoint || hasSelectedPoints;
}
exports.isValidDrillDownPayload = isValidDrillDownPayload;
function createValidationError(message) {
    const err = new Error(message);
    err.isValidationError = true;
    err.embedErrorDetails = {
        type: types_1.EmbedEvent.Error,
        data: {
            errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
            message,
            code: types_1.EmbedErrorCodes.HOST_EVENT_VALIDATION,
            error: message
        },
        status: utils_1.embedEventStatus.END
    };
    throw err;
}
exports.createValidationError = createValidationError;
function throwUpdateFiltersValidationError() {
    createValidationError(errors_1.ERROR_MESSAGE.UPDATEFILTERS_INVALID_PAYLOAD);
}
exports.throwUpdateFiltersValidationError = throwUpdateFiltersValidationError;
function throwDrillDownValidationError() {
    createValidationError(errors_1.ERROR_MESSAGE.DRILLDOWN_INVALID_PAYLOAD);
}
exports.throwDrillDownValidationError = throwDrillDownValidationError;
function throwUpdateParametersValidationError() {
    createValidationError(errors_1.ERROR_MESSAGE.UPDATEPARAMETERS_INVALID_PAYLOAD);
}
exports.throwUpdateParametersValidationError = throwUpdateParametersValidationError;
//# sourceMappingURL=utils.js.map