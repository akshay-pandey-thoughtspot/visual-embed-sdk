"use strict";
/**
 * Copyright (c) 2026
 *
 * Utility to convert the payload emitted by `EmbedEvent.FilterChanged`
 * into the payload shape expected by `HostEvent.UpdateFilters`, so that
 * the current filter state of a Liveboard can be captured and re-applied
 * later without having to hand-parse the event payload.
 * @summary Filter payload converter
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.convertFilterChangedToUpdateFiltersPayload = void 0;
const tslib_1 = require("tslib");
const isNil_1 = tslib_1.__importDefault(require("lodash/isNil"));
const types_1 = require("../types");
const ui_passthrough_contracts_1 = require("../contracts/ui-passthrough-contracts");
/**
 * Coerces an epoch/count field to a number, returning `null` when the value is
 * absent or not a finite number. The payload arrives as JSON from the iframe,
 * so a missing field can be `null` as well as `undefined`, and `Number(null)`
 * or `Number('')` would otherwise silently become a valid-looking `0`
 * (i.e. the Unix epoch, or a zero-length period).
 * @param value Raw value from the date filter payload.
 */
function toFiniteNumber(value) {
    if ((0, isNil_1.default)(value) || value === '')
        return null;
    const numericValue = Number(value);
    return Number.isFinite(numericValue) ? numericValue : null;
}
const DATE_FILTER_VALUE_EXTRACTORS = {
    EXACT_DATE: (dateFilter) => {
        const epoch = toFiniteNumber(dateFilter.epoch);
        return epoch === null ? [] : [epoch];
    },
    EXACT_DATE_RANGE: (dateFilter) => {
        var _a;
        const { lowEpoch, highEpoch } = (_a = dateFilter.dateRange) !== null && _a !== void 0 ? _a : {};
        const low = toFiniteNumber(lowEpoch);
        const high = toFiniteNumber(highEpoch);
        return low === null || high === null ? [] : [low, high];
    },
    MONTH_YEAR: (dateFilter) => (dateFilter.monthName && dateFilter.yearName
        ? [dateFilter.monthName, dateFilter.yearName]
        : []),
    QUARTER_YEAR: (dateFilter) => (dateFilter.quarterName && dateFilter.yearName
        ? [dateFilter.quarterName, dateFilter.yearName]
        : []),
    YEAR_ONLY: (dateFilter) => (dateFilter.yearName ? [dateFilter.yearName] : []),
    LAST_N_PERIOD: (dateFilter) => {
        const count = toFiniteNumber(dateFilter.number);
        return count === null ? [] : [count];
    },
    NEXT_N_PERIOD: (dateFilter) => {
        const count = toFiniteNumber(dateFilter.number);
        return count === null ? [] : [count];
    },
};
// Date filter types with no `values` (e.g. TODAY needs no operand).
const PERIOD_ONLY_DATE_FILTER_TYPES = new Set([
    'THIS_PERIOD', 'PERIOD_TO_DATE', 'TODAY', 'YESTERDAY', 'TOMORROW',
]);
function convertDateFilterToParam(columnName, dateFilterContent) {
    var _a;
    const dateFilter = dateFilterContent === null || dateFilterContent === void 0 ? void 0 : dateFilterContent.dateFilter;
    if (!(dateFilter === null || dateFilter === void 0 ? void 0 : dateFilter.type))
        return null;
    let values;
    const getValues = DATE_FILTER_VALUE_EXTRACTORS[dateFilter.type];
    if (getValues) {
        values = getValues(dateFilter);
        // Required fields (e.g. epoch, yearName) are missing - the source data
        // can't be reconstructed faithfully, so skip rather than emit a filter
        // that would clear/corrupt this column when re-applied.
        if (values.length === 0)
            return null;
    }
    else if (PERIOD_ONLY_DATE_FILTER_TYPES.has(dateFilter.type)) {
        values = [];
    }
    else {
        // Unrecognized date filter type - skip rather than guess.
        return null;
    }
    const param = {
        columnName,
        operator: (_a = dateFilter.op) !== null && _a !== void 0 ? _a : types_1.RuntimeFilterOp.EQ,
        values,
        type: dateFilter.type,
    };
    if (dateFilter.datePeriod) {
        param.datePeriod = dateFilter.datePeriod;
    }
    if (!(0, isNil_1.default)(dateFilter.includeCurrentPeriod)) {
        param.includeCurrentPeriod = dateFilter.includeCurrentPeriod;
    }
    if (dateFilterContent.negate) {
        param.negate = true;
    }
    return param;
}
function convertFilterContentToParam(columnName, filterContent) {
    var _a;
    if (!(filterContent === null || filterContent === void 0 ? void 0 : filterContent.filterType))
        return null;
    const values = ((_a = filterContent.value) !== null && _a !== void 0 ? _a : [])
        .map((value) => value === null || value === void 0 ? void 0 : value.key)
        .filter((value) => !(0, isNil_1.default)(value));
    const param = {
        columnName,
        operator: filterContent.filterType,
        values,
    };
    if (filterContent.negate) {
        param.negate = true;
    }
    return param;
}
function convertFilterToParams(columnName, filter) {
    var _a, _b;
    const dateParams = ((_a = filter === null || filter === void 0 ? void 0 : filter.dateFilterContent) !== null && _a !== void 0 ? _a : [])
        .map((dateFilterContent) => convertDateFilterToParam(columnName, dateFilterContent));
    const contentParams = ((_b = filter === null || filter === void 0 ? void 0 : filter.filterContent) !== null && _b !== void 0 ? _b : [])
        .map((filterContent) => convertFilterContentToParam(columnName, filterContent));
    return [...dateParams, ...contentParams]
        .filter((param) => param !== null);
}
/**
 * Runtime filters need no reshaping, but they still come off the wire as JSON,
 * so a malformed entry is possible. Skip it rather than pass it through: an
 * entry missing a column, operator or values array fails
 * `isValidUpdateFiltersPayload`, and that rejects the *whole* `filters` array,
 * so one bad runtime filter would drop every other converted filter with it.
 * @param runtimeFilter A runtime filter from the `FilterChanged` payload.
 */
function convertRuntimeFilterToParam(runtimeFilter) {
    const { columnName, operator, values } = runtimeFilter !== null && runtimeFilter !== void 0 ? runtimeFilter : {};
    if (typeof columnName !== 'string' || !columnName)
        return null;
    if (typeof operator !== 'string' || !operator)
        return null;
    if (!Array.isArray(values))
        return null;
    return { columnName, operator, values };
}
/**
 * Mirrors `isValidApplicability` in `hostEventClient/utils`: a `TAB` or `GROUP`
 * scope is meaningless without a `targetId`, and `UpdateFilters` rejects the
 * whole `filters` array when any entry carries a malformed `applicability`.
 * @param applicability Scope taken from the `FilterChanged` payload.
 */
function isUsableApplicability(applicability) {
    const levels = Object.values(ui_passthrough_contracts_1.ApplicabilityLevel);
    if (!levels.includes(applicability.level))
        return false;
    if (applicability.level === ui_passthrough_contracts_1.ApplicabilityLevel.Liveboard)
        return true;
    return typeof applicability.targetId === 'string' && applicability.targetId.trim().length > 0;
}
function convertFilterGroupToParams(filterGroup) {
    var _a, _b;
    const columnName = (_a = filterGroup === null || filterGroup === void 0 ? void 0 : filterGroup.columnInfo) === null || _a === void 0 ? void 0 : _a.name;
    if (!columnName)
        return [];
    const { applicability } = filterGroup;
    // A filter scoped to a tab or group has to keep that scope. Replaying it
    // without `applicability` would silently widen it to the whole Liveboard,
    // changing what every other tab shows. If a scope is present but unusable,
    // skip the filter: widening is worse than dropping, and a malformed
    // applicability would fail validation for every other filter alongside it.
    if (!(0, isNil_1.default)(applicability) && !isUsableApplicability(applicability))
        return [];
    const params = ((_b = filterGroup.filters) !== null && _b !== void 0 ? _b : [])
        .flatMap((filter) => convertFilterToParams(columnName, filter));
    return (0, isNil_1.default)(applicability) ? params : params.map((param) => ({ ...param, applicability }));
}
/**
 * Converts the payload emitted by {@link EmbedEvent.FilterChanged} into the
 * payload shape expected by {@link HostEvent.UpdateFilters}, so the same
 * filter state can be captured and re-applied later, for example on a
 * subsequent page load.
 *
 * Both the Liveboard filters and the runtime filters present in the
 * `FilterChanged` payload are included in the returned `filters` array.
 *
 * Note: a column with multiple date-filter conditions (e.g. an OR of two
 * date ranges) is not guaranteed to round-trip losslessly - `HostEvent.UpdateFilters`
 * treats date filters as replace-not-merge per column, so only the last
 * converted entry for such a column will apply.
 * @param filterChangedPayload The filter state carried by the
 * `EmbedEvent.FilterChanged` callback, which is `payload.data` - the
 * callback argument is the event envelope, and the filters sit under its
 * `data` key.
 * @example
 * ```js
 * let savedFilters;
 * liveboardEmbed.on(EmbedEvent.FilterChanged, (payload) => {
 *     savedFilters = convertFilterChangedToUpdateFiltersPayload(payload.data);
 * });
 *
 * // later, e.g. after a fresh page load
 * liveboardEmbed.trigger(HostEvent.UpdateFilters, savedFilters);
 * ```
 */
function convertFilterChangedToUpdateFiltersPayload(filterChangedPayload) {
    var _a, _b;
    const liveboardFilterParams = ((_a = filterChangedPayload === null || filterChangedPayload === void 0 ? void 0 : filterChangedPayload.liveboardFilters) !== null && _a !== void 0 ? _a : [])
        .flatMap(convertFilterGroupToParams);
    const runtimeFilterParams = ((_b = filterChangedPayload === null || filterChangedPayload === void 0 ? void 0 : filterChangedPayload.runtimeFilters) !== null && _b !== void 0 ? _b : [])
        .map(convertRuntimeFilterToParam)
        .filter((param) => param !== null);
    return { filters: [...liveboardFilterParams, ...runtimeFilterParams] };
}
exports.convertFilterChangedToUpdateFiltersPayload = convertFilterChangedToUpdateFiltersPayload;
//# sourceMappingURL=filterConverter.js.map