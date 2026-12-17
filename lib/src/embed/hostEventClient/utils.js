import isNil from 'lodash/isNil';
import isPlainObject from 'lodash/isPlainObject';
import isString from 'lodash/isString';
import isUndefined from 'lodash/isUndefined';
import { EmbedErrorCodes, EmbedEvent, ErrorDetailsTypes } from '../../types';
import { ERROR_MESSAGE } from '../../errors';
import { ApplicabilityLevel } from '../../contracts/ui-passthrough-contracts';
import { embedEventStatus } from '../../utils';
const isValidApplicability = (a) => {
    if (isUndefined(a))
        return true;
    // targetId is not required at LIVEBOARD level, since the filter applies to
    // the whole Liveboard
    return isPlainObject(a)
        && Object.values(ApplicabilityLevel).includes(a.level)
        && (a.level === ApplicabilityLevel.Liveboard || (isString(a.targetId) && a.targetId.trim().length > 0));
};
export function isValidUpdateFiltersPayload(payload) {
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
    if (!isPlainObject(filter))
        return filter;
    const column = (_a = filter.columnName) !== null && _a !== void 0 ? _a : filter.column;
    const oper = (_b = filter.operator) !== null && _b !== void 0 ? _b : filter.oper;
    const { columnName, operator, ...rest } = filter;
    return {
        ...rest,
        ...(isUndefined(column) ? {} : { column }),
        ...(isUndefined(oper) ? {} : { oper }),
    };
}
/**
 * Rewrites every filter in an UpdateFilters payload to use `column`/`oper`,
 * whichever spelling the caller supplied. Call after validation.
 * @param payload The UpdateFilters host event payload.
 */
export function resolveUpdateFiltersAliases(payload) {
    if (!isPlainObject(payload))
        return payload;
    return {
        ...payload,
        ...(payload.filter ? { filter: resolveFilterAliases(payload.filter) } : {}),
        ...(Array.isArray(payload.filters) ? { filters: payload.filters.map(resolveFilterAliases) } : {}),
    };
}
export function isValidUpdateParametersPayload(payload) {
    // Only validates the applicability of each parameter (null treated as
    // absent); the rest is forwarded as-is for backward compatibility.
    if (!Array.isArray(payload))
        return true;
    return payload.every((p) => {
        if (!isPlainObject(p))
            return true;
        const { applicability } = p;
        return isNil(applicability) || isValidApplicability(applicability);
    });
}
export function isValidDrillDownPayload(payload) {
    if (!payload)
        return false;
    const points = payload.points;
    if (!points || typeof points !== 'object')
        return false;
    const hasClickedPoint = 'clickedPoint' in points && points.clickedPoint != null;
    const hasSelectedPoints = Array.isArray(points.selectedPoints) && points.selectedPoints.length > 0;
    return hasClickedPoint || hasSelectedPoints;
}
export function createValidationError(message) {
    const err = new Error(message);
    err.isValidationError = true;
    err.embedErrorDetails = {
        type: EmbedEvent.Error,
        data: {
            errorType: ErrorDetailsTypes.VALIDATION_ERROR,
            message,
            code: EmbedErrorCodes.HOST_EVENT_VALIDATION,
            error: message
        },
        status: embedEventStatus.END
    };
    throw err;
}
export function throwUpdateFiltersValidationError() {
    createValidationError(ERROR_MESSAGE.UPDATEFILTERS_INVALID_PAYLOAD);
}
export function throwDrillDownValidationError() {
    createValidationError(ERROR_MESSAGE.DRILLDOWN_INVALID_PAYLOAD);
}
export function throwUpdateParametersValidationError() {
    createValidationError(ERROR_MESSAGE.UPDATEPARAMETERS_INVALID_PAYLOAD);
}
//# sourceMappingURL=utils.js.map