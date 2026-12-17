"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProvidedInitConfig = exports.setProvidedInitConfig = exports.sanitizeProvidedConfig = exports.RAW_CONFIG_STRIPPED_KEYS = void 0;
const utils_1 = require("../utils");
const providedInitConfigKey = 'providedInitConfig';
/**
 * Login and auth information that must never leave the host page.
 */
exports.RAW_CONFIG_STRIPPED_KEYS = [
    'authType',
    'username',
    'password',
    'authToken',
    'getAuthToken',
];
/**
 * Returns a shallow copy of a config with the top-level auth information
 * keys removed.
 * @param config - The config to copy.
 */
const sanitizeProvidedConfig = (config) => {
    const copy = { ...(config || {}) };
    exports.RAW_CONFIG_STRIPPED_KEYS.forEach((key) => {
        delete copy[key];
    });
    return copy;
};
exports.sanitizeProvidedConfig = sanitizeProvidedConfig;
/**
 * Stores a sanitized copy of the config passed to `init()`, before any
 * defaults are merged in. Kept on `window`, like the embed config, so it is
 * reachable when `init()` runs in a different SDK instance than the embed
 * (for example, separate micro-frontends).
 * @param config - The config exactly as the developer passed it.
 */
const setProvidedInitConfig = (config) => {
    (0, utils_1.storeValueInWindow)(providedInitConfigKey, config === undefined ? undefined : (0, exports.sanitizeProvidedConfig)(config));
};
exports.setProvidedInitConfig = setProvidedInitConfig;
/**
 * Returns the sanitized copy stored by {@link setProvidedInitConfig}.
 */
const getProvidedInitConfig = () => (0, utils_1.getValueFromWindow)(providedInitConfigKey);
exports.getProvidedInitConfig = getProvidedInitConfig;
//# sourceMappingURL=providedConfig.js.map