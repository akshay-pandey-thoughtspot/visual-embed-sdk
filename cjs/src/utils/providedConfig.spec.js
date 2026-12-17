"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("../utils");
const providedConfig_1 = require("./providedConfig");
describe('sanitizeProvidedConfig', () => {
    test('removes top-level auth information and keeps everything else', () => {
        const customizations = { style: { customCSS: { variables: { '--a': '#fff' } } } };
        const input = {
            thoughtSpotHost: 'https://ts.example.com',
            authType: 'Basic',
            username: 'user',
            password: 'pass',
            authToken: 'tok',
            getAuthToken: () => Promise.resolve('tok'),
            customizations,
        };
        expect((0, providedConfig_1.sanitizeProvidedConfig)(input)).toEqual({
            thoughtSpotHost: 'https://ts.example.com',
            customizations,
        });
    });
    test('does not mutate the input', () => {
        const input = { password: 'p', a: 1 };
        (0, providedConfig_1.sanitizeProvidedConfig)(input);
        expect(input).toEqual({ password: 'p', a: 1 });
    });
    test('returns an empty object for a missing config', () => {
        expect((0, providedConfig_1.sanitizeProvidedConfig)(undefined)).toEqual({});
    });
});
describe('raw init config store', () => {
    afterEach(() => (0, utils_1.resetValueFromWindow)('providedInitConfig'));
    test('stores a sanitized copy', () => {
        (0, providedConfig_1.setProvidedInitConfig)({ thoughtSpotHost: 'h', password: 'p' });
        expect((0, providedConfig_1.getProvidedInitConfig)()).toEqual({ thoughtSpotHost: 'h' });
    });
    test('clears the copy when set to undefined', () => {
        (0, providedConfig_1.setProvidedInitConfig)({ a: 1 });
        (0, providedConfig_1.setProvidedInitConfig)(undefined);
        expect((0, providedConfig_1.getProvidedInitConfig)()).toBeUndefined();
    });
});
//# sourceMappingURL=providedConfig.spec.js.map