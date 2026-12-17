/**
 * Copyright (c) 2025
 *
 * Pre-render support for the embed classes.
 * @summary Pre-render
 */
import { BaseViewConfig, FrameParams, PreRenderConfig } from './types';
/**
 * Dataset key used to stash a custom preRenderContainer's original inline
 * `position` while we override it to `relative`. Stored on the container (not
 * per-instance) so the override can be reverted on destroy even when multiple
 * pre-rendered embeds share the same container.
 */
export declare const PRERENDER_CONTAINER_ORIGINAL_POSITION_KEY = "tsEmbedOriginalPosition";
export declare const PRERENDER_WRAPPER_ID_PREFIX = "tsEmbed-pre-render-wrapper-";
/**
 * Returns a merged {@link PreRenderConfig} object where each key prefers the
 * value from `preRenderConfig` over its deprecated top-level `viewConfig`
 * counterpart (`id`/`preRenderId`, `containerSelector`/`preRenderContainer`,
 * `doNotTrackSize`/`doNotTrackPreRenderSize`) for backward compatibility.
 */
export declare function resolvePreRenderConfig(viewConfig: BaseViewConfig): PreRenderConfig;
export interface PreRenderIds {
    wrapper: string;
    child: string;
    placeHolder: string;
}
export interface PreRenderEmbedHost {
    getConfig: () => PreRenderConfig;
    getHostElement: () => HTMLElement | undefined;
    getFrameParams: () => FrameParams | undefined;
    isFullHeight: () => boolean;
    getPlaceholder: () => HTMLElement | undefined;
    getOwner: () => PreRenderController | undefined;
    syncStyle: () => void;
    getEmbed: () => unknown;
    getEmbedNodeKey: () => string;
    getContainerLoadedKey: () => string;
    getIframe: () => HTMLIFrameElement | undefined;
    setIframeElement: (iFrame: HTMLIFrameElement) => void;
    markRendered: () => void;
    showPreRender: () => void;
    hidePreRender: () => void;
}
export declare class PreRenderController {
    private readonly host;
    isPreRendered: boolean;
    showByDefault: boolean;
    private containerEl;
    private resizeObserver;
    private wrapperEl;
    private childEl;
    constructor(host: PreRenderEmbedHost);
    get container(): HTMLElement;
    get wrapper(): HTMLElement | undefined;
    set wrapper(wrapper: HTMLElement);
    get child(): HTMLElement | undefined;
    set child(child: HTMLElement);
    getIds(): PreRenderIds;
    isEnabled(): boolean;
    markPreRendering(showByDefault: boolean): void;
    /**
     * The element the embed is visibly rendered in: the wrapper once
     * pre-rendered, otherwise the fallback the embed renders into.
     */
    getRootElement(fallback: HTMLElement): HTMLElement | undefined;
    isConnected(): boolean;
    /**
     * Checks for an existing pre-rendered component and connects to it.
     *
     * If a matching pre-rendered component is found in the DOM, this method
     * sets the internal properties of the embed object to reference it.
     *
     * @returns True if a connection was successfully established, false otherwise.
     */
    connect(): boolean;
    insertIntoDOM(child: string | Node): void;
    getOwnerEmbed<T>(): T;
    takeOver(): void;
    markContainerLoaded(): void;
    isContainerLoaded(): boolean;
    attachToContainer(): void;
    insertPlaceholder(): HTMLDivElement | undefined;
    trackPlaceholder(): void;
    reveal(): void;
    conceal(): void;
    syncStyle(): void;
    applyHeight(height: string): boolean;
    destroy(): void;
    createWrapper(): HTMLDivElement;
    createChild(child: string | Node): HTMLElement;
    private createPlaceholder;
    /**
     * Resolves the configured preRenderContainer, or defaults to the host's
     * nearest scrolling ancestor (document.body if none). The absolutely
     * positioned wrapper only follows the page while it sits inside what
     * scrolls, so body is right only when the document itself scrolls — an inner
     * scroller left the frame pinned to the viewport (SCAL-338563). A string
     * selector is re-queried each call so a remounted container resolves fresh.
     */
    private resolveContainerTarget;
    private inheritContainer;
    private getCustomContainer;
    /**
     * Makes the resolved container a positioning context for the absolutely
     * positioned wrapper, stashing the original inline `position` on the element
     * (once) so destroy() can restore it exactly, leaving no trace. Recording it
     * on the element rather than per-instance lets the override be reverted even
     * when embeds share the same container.
     */
    private applyContainerPositioning;
    /**
     * Re-attaches the wrapper to a live container when the previously resolved
     * one has been detached or no longer holds the wrapper — e.g. the host app
     * remounted a custom preRenderContainer, which would otherwise leave a stale
     * reference and collapse the wrapper. Selectors and the auto-resolved
     * scrolling ancestor are both re-resolved; a container passed as an element
     * is left untouched, as there is nothing to re-query.
     */
    private reconcileContainer;
    /**
     * Reverts the custom container's `position` to the value it had before
     * we overrode it to `relative` (see applyContainerPositioning).
     *
     * We restore the original inline value rather than forcing `static`, and we
     * skip the restore if another pre-render wrapper is still mounted inside the
     * same container — a shared container still needs the positioning context.
     */
    private restoreContainerPosition;
    /**
     * Re-sizes the wrapper when its placeholder changes size.
     *
     * Position deliberately has no equivalent. An absolutely positioned wrapper
     * follows its containing block for free, so a correctly placed frame is the
     * browser's job and costs nothing; repositioning it on scroll would mean a
     * layout read and a style write per frame to compensate for placing it in
     * the wrong box. Size is the one thing the browser will not do for us: the
     * placeholder grows when the embedded app reports a new height, and the
     * wrapper has to be told.
     */
    private observeSize;
    private disconnectResizeObserver;
}
//# sourceMappingURL=pre-render.d.ts.map