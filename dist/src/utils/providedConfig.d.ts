/**
 * Login and auth information that must never leave the host page.
 */
export declare const RAW_CONFIG_STRIPPED_KEYS: readonly string[];
/**
 * Returns a shallow copy of a config with the top-level auth information
 * keys removed.
 * @param config - The config to copy.
 */
export declare const sanitizeProvidedConfig: (config?: Record<string, any>) => Record<string, any>;
/**
 * Stores a sanitized copy of the config passed to `init()`, before any
 * defaults are merged in. Kept on `window`, like the embed config, so it is
 * reachable when `init()` runs in a different SDK instance than the embed
 * (for example, separate micro-frontends).
 * @param config - The config exactly as the developer passed it.
 */
export declare const setProvidedInitConfig: (config?: Record<string, any>) => void;
/**
 * Returns the sanitized copy stored by {@link setProvidedInitConfig}.
 */
export declare const getProvidedInitConfig: () => Record<string, any> | undefined;
//# sourceMappingURL=providedConfig.d.ts.map