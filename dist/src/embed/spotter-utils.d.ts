import { DefaultAppInitData } from '../types';
import type { SpotterSidebarViewConfig, SpotterShareConversationConfig, SpotterChatViewConfig, StarterPromptsConfig, SpotterAnalystConfig, SpotterUsageLimitConfig } from './conversation';
import type { VisualizationOverrides } from '../types';
/**
 * Resolves enablePastConversationsSidebar with
 * spotterSidebarConfig taking precedence over the
 * standalone flag.
 */
export declare const resolveEnablePastConversationsSidebar: (params: {
    spotterSidebarConfigValue?: boolean;
    standaloneValue?: boolean;
}) => boolean | undefined;
export declare function withEmbedParams<T extends DefaultAppInitData, P extends Record<string, unknown>>(initData: T, embedParams: P): T & {
    embedParams?: P;
};
export declare function buildSpotterSidebarAppInitData(viewConfig: {
    spotterSidebarConfig?: SpotterSidebarViewConfig;
    enablePastConversationsSidebar?: boolean;
    visualOverrides?: VisualizationOverrides;
}, handleError: (err: any) => void): {
    spotterSidebarConfig?: SpotterSidebarViewConfig;
    visualOverridesParams?: VisualizationOverrides | null;
    enableSpotterInstructionAndMoreSettings?: boolean;
};
export declare function buildSpotterShareConversationAppInitData(viewConfig: {
    spotterShareConversationConfig?: SpotterShareConversationConfig;
}): {
    spotterShareConversationConfig?: SpotterShareConversationConfig;
};
export declare function buildStarterPromptsAppInitData(viewConfig: {
    spotterChatConfig?: SpotterChatViewConfig;
}): {
    starterPrompts?: StarterPromptsConfig;
};
export declare function buildOpenPageViaSpotterAppInitData(viewConfig: {
    spotterChatConfig?: SpotterChatViewConfig;
}): {
    openPageViaSpotter?: boolean;
};
export declare function buildSpotterAnalystAppInitData(viewConfig: {
    spotterAnalystConfig?: SpotterAnalystConfig;
}): {
    spotterAnalystConfig?: SpotterAnalystConfig;
};
export declare function buildSpotterUsageLimitAppInitData(viewConfig: {
    spotterUsageLimitConfig?: SpotterUsageLimitConfig;
}): {
    spotterUsageLimitConfig?: SpotterUsageLimitConfig;
};
/**
 * The Spotter experience version to load in the embedded view.
 * @version SDK: 1.53.0 | ThoughtSpot Cloud: 26.11.0.cl
 * @group Embed components
 */
export declare enum SpotterExperienceVersion {
    /**
     * The Spotter experience version introduced in ThoughtSpot 26.11.
     */
    SPOTTER_2026_11 = "spotter_2026_11"
}
//# sourceMappingURL=spotter-utils.d.ts.map