import { EmbedErrorCodes, EmbedEvent, ErrorDetailsTypes, HostEvent } from '../../types';
import { HostEventRequest } from '../../contracts/host-event-contracts';
import { embedEventStatus } from '../../utils';
export declare function isValidUpdateFiltersPayload(payload: HostEventRequest<HostEvent.UpdateFilters> | undefined): boolean;
/**
 * Rewrites every filter in an UpdateFilters payload to use `column`/`oper`,
 * whichever spelling the caller supplied. Call after validation.
 * @param payload The UpdateFilters host event payload.
 */
export declare function resolveUpdateFiltersAliases<T extends {
    filter?: any;
    filters?: any[];
}>(payload: T): T;
export declare function isValidUpdateParametersPayload(payload: unknown): boolean;
export declare function isValidDrillDownPayload(payload: HostEventRequest<HostEvent.DrillDown> | undefined): boolean;
export type ValidationError = Error & {
    isValidationError?: boolean;
    embedErrorDetails?: {
        type: EmbedEvent.Error;
        data: {
            errorType: ErrorDetailsTypes;
            message: string;
            code: EmbedErrorCodes;
            error: string;
        };
        status: typeof embedEventStatus.END;
    };
};
export declare function createValidationError(message: string): never;
export declare function throwUpdateFiltersValidationError(): never;
export declare function throwDrillDownValidationError(): never;
export declare function throwUpdateParametersValidationError(): never;
//# sourceMappingURL=utils.d.ts.map