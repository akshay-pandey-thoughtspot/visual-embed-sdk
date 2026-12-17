import { DisabledActionReasonMap } from '../types';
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
export declare const getDisabledActionReasonParam: (reason: string | DisabledActionReasonMap | undefined) => string | Record<string, string> | undefined;
//# sourceMappingURL=actions.d.ts.map