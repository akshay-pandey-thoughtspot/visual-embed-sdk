"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const spotter_utils_1 = require("./spotter-utils");
const types_1 = require("../types");
const errors_1 = require("../errors");
const conversation_1 = require("./conversation");
describe('resolveEnablePastConversationsSidebar', () => {
    it('prefers spotterSidebarConfig value over standalone', () => {
        expect((0, spotter_utils_1.resolveEnablePastConversationsSidebar)({ spotterSidebarConfigValue: true, standaloneValue: false })).toBe(true);
        expect((0, spotter_utils_1.resolveEnablePastConversationsSidebar)({ spotterSidebarConfigValue: false, standaloneValue: true })).toBe(false);
    });
    it('falls back to standalone when spotterSidebarConfig value is absent', () => {
        expect((0, spotter_utils_1.resolveEnablePastConversationsSidebar)({ standaloneValue: true })).toBe(true);
    });
    it('returns undefined when both are absent', () => {
        expect((0, spotter_utils_1.resolveEnablePastConversationsSidebar)({})).toBeUndefined();
    });
});
describe('withEmbedParams', () => {
    const base = { type: 'APP_INIT' };
    it('returns the payload unchanged when there are no fragments', () => {
        expect((0, spotter_utils_1.withEmbedParams)(base, {})).toBe(base);
    });
    it('adds the fragments under embedParams, keeping existing keys', () => {
        const withExisting = { ...base, embedParams: { existing: 'keep' } };
        const result = (0, spotter_utils_1.withEmbedParams)(withExisting, {
            starterPrompts: { quick: { label: 'Quick' } },
            spotterAnalystConfig: { analystId: 'analyst-id-1234' },
        });
        expect(result).toEqual({
            type: 'APP_INIT',
            embedParams: {
                existing: 'keep',
                starterPrompts: { quick: { label: 'Quick' } },
                spotterAnalystConfig: { analystId: 'analyst-id-1234' },
            },
        });
    });
});
describe('buildSpotterSidebarAppInitData', () => {
    const noopError = jest.fn();
    it('returns no fragment when no sidebar config or standalone flag', () => {
        const result = (0, spotter_utils_1.buildSpotterSidebarAppInitData)({}, noopError);
        expect(result).toEqual({});
    });
    it('returns the resolved spotterSidebarConfig', () => {
        const result = (0, spotter_utils_1.buildSpotterSidebarAppInitData)({
            spotterSidebarConfig: {
                enablePastConversationsSidebar: true,
                spotterSidebarTitle: 'Chats',
                enableSchedules: true,
            },
        }, noopError);
        expect(result.spotterSidebarConfig).toEqual({
            enablePastConversationsSidebar: true,
            spotterSidebarTitle: 'Chats',
            enableSchedules: true,
        });
    });
    it('forwards a nested spotterChatPinConfig object through untouched', () => {
        var _a;
        const spotterChatPinConfig = {
            enabled: true,
            pinLabel: 'Pin to top',
            unpinLabel: 'Unpin',
        };
        const result = (0, spotter_utils_1.buildSpotterSidebarAppInitData)({
            spotterSidebarConfig: {
                enablePastConversationsSidebar: true,
                spotterChatPinConfig,
            },
        }, noopError);
        expect((_a = result.spotterSidebarConfig) === null || _a === void 0 ? void 0 : _a.spotterChatPinConfig)
            .toEqual(spotterChatPinConfig);
    });
    it('lifts enableSpotterInstructionAndMoreSettings out of the sidebar config', () => {
        const result = (0, spotter_utils_1.buildSpotterSidebarAppInitData)({
            spotterSidebarConfig: {
                enablePastConversationsSidebar: true,
                enableSpotterInstructionAndMoreSettings: false,
            },
        }, noopError);
        expect(result.enableSpotterInstructionAndMoreSettings).toBe(false);
        expect(result.spotterSidebarConfig).toEqual({
            enablePastConversationsSidebar: true,
        });
    });
    it('omits enableSpotterInstructionAndMoreSettings when it is not set', () => {
        const result = (0, spotter_utils_1.buildSpotterSidebarAppInitData)({
            spotterSidebarConfig: { enablePastConversationsSidebar: true },
        }, noopError);
        expect(result).not.toHaveProperty('enableSpotterInstructionAndMoreSettings');
    });
    it('promotes standalone flag into spotterSidebarConfig.enablePastConversationsSidebar', () => {
        var _a;
        const result = (0, spotter_utils_1.buildSpotterSidebarAppInitData)({ enablePastConversationsSidebar: true }, noopError);
        expect((_a = result.spotterSidebarConfig) === null || _a === void 0 ? void 0 : _a.enablePastConversationsSidebar).toBe(true);
    });
    it('calls handleError and strips spotterDocumentationUrl when invalid', () => {
        var _a;
        const handleError = jest.fn();
        const result = (0, spotter_utils_1.buildSpotterSidebarAppInitData)({
            spotterSidebarConfig: { spotterDocumentationUrl: 'not-a-url' },
        }, handleError);
        expect(handleError).toHaveBeenCalledWith(expect.objectContaining({
            errorType: types_1.ErrorDetailsTypes.VALIDATION_ERROR,
            message: errors_1.ERROR_MESSAGE.INVALID_SPOTTER_DOCUMENTATION_URL,
            code: types_1.EmbedErrorCodes.INVALID_URL,
        }));
        expect((_a = result.spotterSidebarConfig) === null || _a === void 0 ? void 0 : _a.spotterDocumentationUrl).toBeUndefined();
    });
    it('returns only visualOverridesParams when only visualOverrides is provided', () => {
        const visualOverrides = {
            chart: {
                legend: { show: true, position: 'bottom' },
            },
        };
        const result = (0, spotter_utils_1.buildSpotterSidebarAppInitData)({
            visualOverrides,
        }, noopError);
        expect(result).toEqual({ visualOverridesParams: visualOverrides });
    });
    it('includes visualOverridesParams with spotterSidebarConfig', () => {
        var _a;
        const visualOverrides = {
            table: {
                display: { tableTheme: 'ZEBRA' },
            },
        };
        const result = (0, spotter_utils_1.buildSpotterSidebarAppInitData)({
            spotterSidebarConfig: { enablePastConversationsSidebar: true },
            visualOverrides,
        }, noopError);
        expect((_a = result.spotterSidebarConfig) === null || _a === void 0 ? void 0 : _a.enablePastConversationsSidebar).toBe(true);
        expect(result.visualOverridesParams).toEqual(visualOverrides);
    });
    it('includes visualOverridesParams with standalone enablePastConversationsSidebar flag', () => {
        var _a;
        const visualOverrides = {
            chart: {
                legend: { show: false },
            },
        };
        const result = (0, spotter_utils_1.buildSpotterSidebarAppInitData)({
            enablePastConversationsSidebar: true,
            visualOverrides,
        }, noopError);
        expect((_a = result.spotterSidebarConfig) === null || _a === void 0 ? void 0 : _a.enablePastConversationsSidebar).toBe(true);
        expect(result.visualOverridesParams).toEqual(visualOverrides);
    });
    it('does not include visualOverridesParams when it is undefined', () => {
        var _a;
        const result = (0, spotter_utils_1.buildSpotterSidebarAppInitData)({
            spotterSidebarConfig: { enablePastConversationsSidebar: true },
            visualOverrides: undefined,
        }, noopError);
        expect(result.visualOverridesParams).toBeUndefined();
        expect((_a = result.spotterSidebarConfig) === null || _a === void 0 ? void 0 : _a.enablePastConversationsSidebar).toBe(true);
    });
});
describe('buildSpotterShareConversationAppInitData', () => {
    it('returns no fragment when no spotterShareConversationConfig', () => {
        const result = (0, spotter_utils_1.buildSpotterShareConversationAppInitData)({});
        expect(result).toEqual({});
    });
    it('returns spotterShareConversationConfig', () => {
        const result = (0, spotter_utils_1.buildSpotterShareConversationAppInitData)({
            spotterShareConversationConfig: { enableShareConversation: true },
        });
        expect(result.spotterShareConversationConfig).toEqual({
            enableShareConversation: true,
        });
    });
    it('passes label override fields through untouched', () => {
        const spotterShareConversationConfig = {
            enableShareConversation: true,
            spotterShareLabel: 'Share',
            spotterShareModalTitle: 'Share conversation',
            spotterShareConfirmLabel: 'Share',
            spotterShareCancelLabel: 'Cancel',
            spotterShareAddUsersLabel: 'Add users or groups',
            spotterShareEmptyTitle: 'No users added yet',
            spotterShareEmptySubtitle: 'Not shared with any user',
            spotterShareIncludeNewMessagesLabel: 'Include new messages',
            spotterShareUpToCurrentLabel: 'Share up to current moment',
            spotterShareStaleInfoLabel: 'This snapshot may be stale',
        };
        const result = (0, spotter_utils_1.buildSpotterShareConversationAppInitData)({
            spotterShareConversationConfig,
        });
        expect(result.spotterShareConversationConfig).toEqual(spotterShareConversationConfig);
    });
});
describe('buildOpenPageViaSpotterAppInitData', () => {
    it('forwards the flag only when it is set', () => {
        expect((0, spotter_utils_1.buildOpenPageViaSpotterAppInitData)({})).toEqual({});
        expect((0, spotter_utils_1.buildOpenPageViaSpotterAppInitData)({ spotterChatConfig: {} })).toEqual({});
        expect((0, spotter_utils_1.buildOpenPageViaSpotterAppInitData)({ spotterChatConfig: { openPageViaSpotter: true } }))
            .toEqual({ openPageViaSpotter: true });
        expect((0, spotter_utils_1.buildOpenPageViaSpotterAppInitData)({ spotterChatConfig: { openPageViaSpotter: false } }))
            .toEqual({ openPageViaSpotter: false });
    });
});
describe('buildStarterPromptsAppInitData', () => {
    it('returns no fragment when starterPrompts is absent', () => {
        expect((0, spotter_utils_1.buildStarterPromptsAppInitData)({})).toEqual({});
        expect((0, spotter_utils_1.buildStarterPromptsAppInitData)({ spotterChatConfig: {} })).toEqual({});
    });
    it('returns starterPrompts', () => {
        const result = (0, spotter_utils_1.buildStarterPromptsAppInitData)({
            spotterChatConfig: { starterPrompts: { quick: { label: 'Quick' } } },
        });
        expect(result.starterPrompts).toEqual({ quick: { label: 'Quick' } });
    });
    it('forwards the enable feature flag', () => {
        const enabled = (0, spotter_utils_1.buildStarterPromptsAppInitData)({
            spotterChatConfig: { starterPrompts: { enable: true, quick: { label: 'Quick' } } },
        });
        expect(enabled.starterPrompts).toEqual({ enable: true, quick: { label: 'Quick' } });
        const disabled = (0, spotter_utils_1.buildStarterPromptsAppInitData)({
            spotterChatConfig: { starterPrompts: { enable: false } },
        });
        expect(disabled.starterPrompts).toEqual({ enable: false });
    });
    it('forwards every category as configured', () => {
        const starterPrompts = {
            enable: true,
            quick: {
                label: 'Quick',
                questions: Array.from({ length: 6 }, (_, i) => ({
                    label: `q${i}`,
                    prompt: `prompt ${i}`,
                })),
            },
            research: { label: 'Research', questions: [{ prompt: 'Why did revenue drop?' }] },
            previewData: { label: 'Explore' },
            liveboard: [
                { label: 'Top products', prompt: 'What are the top products by revenue?' },
                { prompt: 'How did revenue trend last quarter?' },
            ],
        };
        const result = (0, spotter_utils_1.buildStarterPromptsAppInitData)({
            spotterChatConfig: { starterPrompts },
        });
        expect(result.starterPrompts).toEqual(starterPrompts);
    });
    it('forwards the liveboard questions on their own', () => {
        const liveboard = [{ label: 'Top products', prompt: 'What are the top products by revenue?' }];
        const result = (0, spotter_utils_1.buildStarterPromptsAppInitData)({
            spotterChatConfig: { starterPrompts: { enable: true, liveboard } },
        });
        expect(result.starterPrompts).toEqual({ enable: true, liveboard });
    });
});
describe('buildSpotterAnalystAppInitData', () => {
    it('returns no fragment when analystId is absent', () => {
        expect((0, spotter_utils_1.buildSpotterAnalystAppInitData)({})).toEqual({});
        expect((0, spotter_utils_1.buildSpotterAnalystAppInitData)({ spotterAnalystConfig: {} })).toEqual({});
    });
    it('returns spotterAnalystConfig', () => {
        const result = (0, spotter_utils_1.buildSpotterAnalystAppInitData)({
            spotterAnalystConfig: { analystId: 'analyst-id-1234' },
        });
        expect(result.spotterAnalystConfig).toEqual({ analystId: 'analyst-id-1234' });
    });
});
describe('buildSpotterUsageLimitAppInitData', () => {
    it('returns no fragment when the config is absent or empty', () => {
        expect((0, spotter_utils_1.buildSpotterUsageLimitAppInitData)({})).toEqual({});
        expect((0, spotter_utils_1.buildSpotterUsageLimitAppInitData)({ spotterUsageLimitConfig: {} })).toEqual({});
    });
    it('returns the config as spotterUsageLimitConfig', () => {
        const spotterUsageLimitConfig = {
            isEnabled: true,
            isHostManaged: false,
            isUpgradeButtonVisible: false,
            isWarningBannerEnabled: false,
            isLimitBannerEnabled: true,
            usageCounterDisplayMode: conversation_1.SpotterUsageCounterDisplayMode.VisibleAfterWarning,
        };
        const result = (0, spotter_utils_1.buildSpotterUsageLimitAppInitData)({ spotterUsageLimitConfig });
        expect(result).toEqual({ spotterUsageLimitConfig });
    });
});
//# sourceMappingURL=spotter-utils.spec.js.map