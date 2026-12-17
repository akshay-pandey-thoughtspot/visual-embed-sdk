import { ContextType, HostEvent } from '../types';
export declare const MAX_ARRAY_TYPES = 10;
export type ParamTypes = string | ParamTypes[] | {
    [key: string]: ParamTypes;
};
export declare const describeParams: (payload: unknown) => Record<string, ParamTypes>;
export interface HostEventTelemetryParams {
    hostEvent: HostEvent;
    payload?: unknown;
    context?: ContextType;
    embedComponentType?: string;
}
export declare const getHostEventTelemetryProps: ({ hostEvent, payload, context, embedComponentType, }: HostEventTelemetryParams) => {
    hostEvent: string;
    contextType: string;
    embedComponentType: string;
    sdkVersion: string;
    params: Record<string, ParamTypes>;
    paramKeys: string[];
};
export declare const reportHostEvent: (params: HostEventTelemetryParams) => void;
//# sourceMappingURL=hostEventTelemetry.d.ts.map