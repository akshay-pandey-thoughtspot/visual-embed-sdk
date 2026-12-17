import { AllEmbedViewConfig, EmbedConfig, RuntimeFilter, RuntimeParameter } from '../types';
export declare const describeRuntimeFilters: (runtimeFilters: RuntimeFilter[]) => {
    count: number;
    operators: string[];
};
export declare const describeRuntimeParameters: (runtimeParameters: RuntimeParameter[]) => {
    count: number;
    applicabilityLevels: string[];
};
export declare const summarizeRuntimeDataForTelemetry: <T extends Record<string, any>>(viewConfig: T) => Record<string, any>;
export declare const summarizeCustomizationsForTelemetry: (embedConfig: EmbedConfig, viewConfig: AllEmbedViewConfig) => Record<string, unknown>;
//# sourceMappingURL=runtimeTelemetry.d.ts.map