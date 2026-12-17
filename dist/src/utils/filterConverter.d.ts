/**
 * Copyright (c) 2026
 *
 * Utility to convert the payload emitted by `EmbedEvent.FilterChanged`
 * into the payload shape expected by `HostEvent.UpdateFilters`, so that
 * the current filter state of a Liveboard can be captured and re-applied
 * later without having to hand-parse the event payload.
 * @summary Filter payload converter
 */
import { RuntimeFilter } from '../types';
import { Applicability } from '../contracts/ui-passthrough-contracts';
export interface FilterChangedFilterContentValue {
    key?: string | number | boolean | null;
}
export interface FilterChangedFilterContent {
    filterType?: string;
    negate?: boolean;
    value?: FilterChangedFilterContentValue[];
}
export interface FilterChangedDateFilterValue {
    type?: string;
    op?: string;
    epoch?: string | number | null;
    dateRange?: {
        lowEpoch?: string | number | null;
        highEpoch?: string | number | null;
    };
    monthName?: string;
    quarterName?: string;
    yearName?: string;
    number?: number | null;
    datePeriod?: string;
    includeCurrentPeriod?: boolean | null;
}
export interface FilterChangedDateFilterContent {
    negate?: boolean;
    dateFilter?: FilterChangedDateFilterValue;
}
export interface FilterChangedFilter {
    filterContent?: FilterChangedFilterContent[];
    dateFilterContent?: FilterChangedDateFilterContent[];
}
export interface FilterChangedFilterGroup {
    columnInfo?: {
        name?: string;
    };
    filters?: FilterChangedFilter[];
    /**
     * Scope of the filter - `LIVEBOARD`, `TAB` or `GROUP`. Present from
     * SDK 1.53.0 / ThoughtSpot 26.10.0.cl. Omitted means Liveboard level.
     */
    applicability?: Applicability;
}
/**
 * Shape of the payload received via `LiveboardEmbed.on(EmbedEvent.FilterChanged, ...)`.
 */
export interface FilterChangedPayload {
    liveboardFilters?: FilterChangedFilterGroup[];
    runtimeFilters?: RuntimeFilter[];
}
export interface UpdateFiltersFilterParam {
    columnName: string;
    operator: string;
    values: (string | number | boolean | bigint)[];
    type?: string;
    datePeriod?: string;
    negate?: boolean;
    includeCurrentPeriod?: boolean;
    applicability?: Applicability;
}
/**
 * Shape expected by `liveboardEmbed.trigger(HostEvent.UpdateFilters, ...)`.
 */
export interface UpdateFiltersPayload {
    filters: UpdateFiltersFilterParam[];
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
export declare function convertFilterChangedToUpdateFiltersPayload(filterChangedPayload: FilterChangedPayload): UpdateFiltersPayload;
//# sourceMappingURL=filterConverter.d.ts.map