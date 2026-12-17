"use strict";
/**
 * Copyright (c) 2025
 *
 * Pre-render support for the embed classes.
 * @summary Pre-render
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.PreRenderController = exports.resolvePreRenderConfig = exports.PRERENDER_WRAPPER_ID_PREFIX = exports.PRERENDER_CONTAINER_ORIGINAL_POSITION_KEY = void 0;
const utils_1 = require("./utils");
const logger_1 = require("./utils/logger");
const errors_1 = require("./errors");
const config_1 = require("./config");
/**
 * Dataset key used to stash a custom preRenderContainer's original inline
 * `position` while we override it to `relative`. Stored on the container (not
 * per-instance) so the override can be reverted on destroy even when multiple
 * pre-rendered embeds share the same container.
 */
exports.PRERENDER_CONTAINER_ORIGINAL_POSITION_KEY = 'tsEmbedOriginalPosition';
exports.PRERENDER_WRAPPER_ID_PREFIX = 'tsEmbed-pre-render-wrapper-';
const PRERENDER_PARKED_TRANSFORM = 'translateY(-100%)';
/** The height createWrapper() seeds before anything is measured. */
const UNMEASURED_WRAPPER_HEIGHT = '100vh';
/**
 * Returns a merged {@link PreRenderConfig} object where each key prefers the
 * value from `preRenderConfig` over its deprecated top-level `viewConfig`
 * counterpart (`id`/`preRenderId`, `containerSelector`/`preRenderContainer`,
 * `doNotTrackSize`/`doNotTrackPreRenderSize`) for backward compatibility.
 */
function resolvePreRenderConfig(viewConfig) {
    var _a, _b, _c, _d;
    const preRenderCfg = (_a = viewConfig.preRenderConfig) !== null && _a !== void 0 ? _a : {};
    return {
        ...preRenderCfg,
        id: (_b = preRenderCfg.id) !== null && _b !== void 0 ? _b : viewConfig.preRenderId,
        containerSelector: (_c = preRenderCfg.containerSelector) !== null && _c !== void 0 ? _c : viewConfig.preRenderContainer,
        doNotTrackSize: (_d = preRenderCfg.doNotTrackSize) !== null && _d !== void 0 ? _d : viewConfig.doNotTrackPreRenderSize,
    };
}
exports.resolvePreRenderConfig = resolvePreRenderConfig;
class PreRenderController {
    constructor(host) {
        this.host = host;
        this.isPreRendered = false;
        this.showByDefault = false;
        this.containerEl = document.body;
    }
    get container() {
        return this.containerEl;
    }
    get wrapper() {
        return this.wrapperEl;
    }
    set wrapper(wrapper) {
        this.wrapperEl = wrapper;
    }
    get child() {
        return this.childEl;
    }
    set child(child) {
        this.childEl = child;
    }
    getIds() {
        const { id } = this.host.getConfig();
        return {
            wrapper: `${exports.PRERENDER_WRAPPER_ID_PREFIX}${id}`,
            child: `tsEmbed-pre-render-child-${id}`,
            placeHolder: `tsEmbed-pre-render-placeholder-${id}`,
        };
    }
    isEnabled() {
        return !!this.host.getConfig().id;
    }
    markPreRendering(showByDefault) {
        this.isPreRendered = true;
        this.showByDefault = showByDefault;
    }
    /**
     * The element the embed is visibly rendered in: the wrapper once
     * pre-rendered, otherwise the fallback the embed renders into.
     */
    getRootElement(fallback) {
        return this.isPreRendered ? this.wrapper : fallback;
    }
    isConnected() {
        return Boolean(this.wrapper && this.child);
    }
    /**
     * Checks for an existing pre-rendered component and connects to it.
     *
     * If a matching pre-rendered component is found in the DOM, this method
     * sets the internal properties of the embed object to reference it.
     *
     * @returns True if a connection was successfully established, false otherwise.
     */
    connect() {
        const ids = this.getIds();
        this.wrapper = this.wrapper || document.getElementById(ids.wrapper);
        this.child = this.child || document.getElementById(ids.child);
        if (this.isConnected()) {
            this.isPreRendered = true;
            this.inheritContainer();
            if (this.child instanceof HTMLIFrameElement) {
                this.host.setIframeElement(this.child);
            }
            this.host.markRendered();
        }
        return this.isConnected();
    }
    insertIntoDOM(child) {
        const preRenderChild = this.createChild(child);
        const preRenderWrapper = this.createWrapper();
        preRenderWrapper.appendChild(preRenderChild);
        this.child = preRenderChild;
        this.wrapper = preRenderWrapper;
        if (preRenderChild instanceof HTMLIFrameElement) {
            this.host.setIframeElement(preRenderChild);
        }
        const iFrame = this.host.getIframe();
        if (iFrame) {
            iFrame.style.height = '100%';
            iFrame.style.width = '100%';
            iFrame.style.minHeight = '100%';
        }
        // Runs before the wrapper is attached, as it always has: a show here
        // lets syncStyle() attach the wrapper to its container.
        if (this.showByDefault) {
            this.host.showPreRender();
        }
        else {
            this.host.hidePreRender();
        }
        this.attachToContainer();
    }
    getOwnerEmbed() {
        var _a;
        const embedObj = (_a = this.wrapper) === null || _a === void 0 ? void 0 : _a[this.host.getEmbedNodeKey()];
        if (embedObj === this.host.getEmbed()) {
            logger_1.logger.debug('embedObj is same as this');
        }
        return embedObj;
    }
    takeOver() {
        if (!this.wrapper) {
            return;
        }
        this.wrapper[this.host.getEmbedNodeKey()] = this.host.getEmbed();
    }
    // The flag lives on the wrapper because it describes the iframe: an
    // instance hidden when the container announced itself would otherwise
    // report false forever.
    markContainerLoaded() {
        if (!this.wrapper) {
            return;
        }
        this.wrapper[this.host.getContainerLoadedKey()] = true;
    }
    isContainerLoaded() {
        var _a;
        return !!((_a = this.wrapper) === null || _a === void 0 ? void 0 : _a[this.host.getContainerLoadedKey()]);
    }
    attachToContainer() {
        const targetContainer = this.resolveContainerTarget();
        this.containerEl = targetContainer;
        this.applyContainerPositioning();
        targetContainer.appendChild(this.wrapper);
    }
    insertPlaceholder() {
        var _a;
        const hostElement = this.host.getHostElement();
        const { wrapper } = this;
        if (!hostElement || !wrapper) {
            return undefined;
        }
        const placeholder = this.createPlaceholder();
        // Carry a height fullHeight has already measured onto the fresh
        // placeholder, so a re-show does not flash at frameParams height.
        // UNMEASURED_WRAPPER_HEIGHT is what createWrapper() seeds before
        // anything has been measured; treating that as a measurement is what
        // made a first reveal overshoot to a full viewport.
        const wrapperHeight = wrapper.style.height;
        if (this.host.isFullHeight()
            && wrapperHeight
            && wrapperHeight !== UNMEASURED_WRAPPER_HEIGHT) {
            placeholder.style.height = wrapperHeight;
        }
        // Remove any stale placeholder from a previous cycle. It is located
        // via a subtree-wide querySelector, so it may be nested deeper than a
        // direct child (E.g.: with fullHeight the host app can wrap it). Use
        // Element.remove() — which detaches from whatever the real parent is —
        // rather than hostElement.removeChild(), which throws NotFoundError
        // when the match is not a direct child.
        (_a = hostElement.querySelector(`#${this.getIds().placeHolder}`)) === null || _a === void 0 ? void 0 : _a.remove();
        hostElement.appendChild(placeholder);
        return placeholder;
    }
    trackPlaceholder() {
        this.host.syncStyle();
        this.observeSize();
    }
    reveal() {
        (0, utils_1.removeStyleProperties)(this.wrapper, ['z-index', 'opacity', 'overflow', 'transform']);
        // Set rather than removed: a container that carries `pointer-events:
        // none` — the usual styling for a parking root that must not swallow
        // clicks — passes it down, and dropping the property here would leave
        // the inherited `none` in force and the frame dead to input.
        (0, utils_1.setStyleProperties)(this.wrapper, { pointerEvents: 'auto' });
    }
    conceal() {
        var _a;
        const { zIndex } = this.host.getConfig();
        // A hidden pre-render frame must add no scroll space to the host page.
        (0, utils_1.setStyleProperties)(this.wrapper, {
            opacity: '0',
            pointerEvents: 'none',
            zIndex: zIndex !== undefined ? String(zIndex) : '-1000',
            // Resolves to the viewport, so the hidden frame belongs to no
            // scroll container's overflow; syncStyle restores absolute on show.
            position: 'fixed',
            top: '0',
            left: '0',
            overflow: 'hidden',
            // The one exception: a transformed or contained ancestor captures
            // `fixed`; parking above the top edge keeps it out of that
            // overflow.
            transform: PRERENDER_PARKED_TRANSFORM,
        });
        this.disconnectResizeObserver();
        (_a = this.host.getPlaceholder()) === null || _a === void 0 ? void 0 : _a.remove();
    }
    syncStyle() {
        var _a;
        const placeholder = this.host.getPlaceholder();
        if (!this.isConnected() || !placeholder) {
            logger_1.logger.error(errors_1.ERROR_MESSAGE.SYNC_STYLE_CALLED_BEFORE_RENDER);
            return;
        }
        if (!placeholder.isConnected) {
            logger_1.logger.debug('syncPreRenderStyle skipped: placeholder is detached');
            return;
        }
        // Self-heal if the resolved container was remounted/detached, so we
        // never measure a stale node (which would collapse the wrapper).
        this.reconcileContainer();
        const elBoundingClient = placeholder.getBoundingClientRect();
        const containerEl = this.getCustomContainer();
        const containerRect = (_a = containerEl === null || containerEl === void 0 ? void 0 : containerEl.getBoundingClientRect()) !== null && _a !== void 0 ? _a : { x: 0, y: 0 };
        const scrollX = containerEl ? containerEl.scrollLeft : window.scrollX;
        const scrollY = containerEl ? containerEl.scrollTop : window.scrollY;
        (0, utils_1.setStyleProperties)(this.wrapper, {
            top: `${elBoundingClient.y - containerRect.y + scrollY}px`,
            left: `${elBoundingClient.x - containerRect.x + scrollX}px`,
            width: `${elBoundingClient.width}px`,
            height: `${elBoundingClient.height}px`,
            position: 'absolute',
        });
    }
    applyHeight(height) {
        if (!this.isPreRendered) {
            return false;
        }
        const target = this.host.getPlaceholder() || this.wrapper;
        if (target) {
            target.style.height = height;
        }
        return true;
    }
    destroy() {
        var _a;
        this.disconnectResizeObserver();
        (_a = this.wrapper) === null || _a === void 0 ? void 0 : _a.remove();
        this.restoreContainerPosition();
    }
    createWrapper() {
        var _a;
        const ids = this.getIds();
        (_a = document.getElementById(ids.wrapper)) === null || _a === void 0 ? void 0 : _a.remove();
        const preRenderWrapper = document.createElement('div');
        preRenderWrapper.id = ids.wrapper;
        (0, utils_1.setStyleProperties)(preRenderWrapper, {
            position: 'absolute',
            top: '0',
            left: '0',
            width: '100vw',
            height: UNMEASURED_WRAPPER_HEIGHT,
        });
        return preRenderWrapper;
    }
    createChild(child) {
        var _a;
        const ids = this.getIds();
        (_a = document.getElementById(ids.child)) === null || _a === void 0 ? void 0 : _a.remove();
        if (child instanceof HTMLElement) {
            child.id = ids.child;
            return child;
        }
        const divChildNode = document.createElement('div');
        (0, utils_1.setStyleProperties)(divChildNode, { width: '100%', height: '100%' });
        divChildNode.id = ids.child;
        if (typeof child === 'string') {
            divChildNode.innerHTML = child;
        }
        else {
            divChildNode.appendChild(child);
        }
        return divChildNode;
    }
    createPlaceholder() {
        const placeholder = document.createElement('div');
        const { width: frameWidth, height: frameHeight } = this.host.getFrameParams() || {};
        placeholder.style.width = (0, utils_1.getCssDimension)(frameWidth || config_1.DEFAULT_EMBED_WIDTH);
        placeholder.style.height = (0, utils_1.getCssDimension)(frameHeight || config_1.DEFAULT_EMBED_HEIGHT);
        placeholder.id = this.getIds().placeHolder;
        return placeholder;
    }
    /**
     * Resolves the configured preRenderContainer, or defaults to the host's
     * nearest scrolling ancestor (document.body if none). The absolutely
     * positioned wrapper only follows the page while it sits inside what
     * scrolls, so body is right only when the document itself scrolls — an inner
     * scroller left the frame pinned to the viewport (SCAL-338563). A string
     * selector is re-queried each call so a remounted container resolves fresh.
     */
    resolveContainerTarget() {
        var _a;
        const containerConfig = this.host.getConfig().containerSelector;
        let container = null;
        if (typeof containerConfig === 'string') {
            try {
                // Resolve against the host's shadow root too, so a selector can
                // target a container inside the same shadow DOM as the embed —
                // document.querySelector alone cannot pierce shadow boundaries.
                container = (0, utils_1.querySelectorAcrossShadowRoot)(containerConfig, this.host.getHostElement());
            }
            catch (e) {
                logger_1.logger.error(`Invalid CSS selector for preRenderContainer: ${containerConfig}`, e);
            }
        }
        else if (containerConfig) {
            container = containerConfig;
        }
        if (container) {
            return container;
        }
        const hostElement = this.host.getHostElement();
        if (!hostElement) {
            return document.body;
        }
        return (_a = (0, utils_1.getScrollableAncestors)(hostElement)[0]) !== null && _a !== void 0 ? _a : document.body;
    }
    inheritContainer() {
        var _a;
        const owner = this.host.getOwner();
        if (!owner || owner === this) {
            return;
        }
        const ownerContainer = (_a = owner.container) !== null && _a !== void 0 ? _a : document.body;
        if (this.host.getConfig().containerSelector
            && this.resolveContainerTarget() !== ownerContainer) {
            logger_1.logger.warn('preRenderContainer is applied only by the component that creates the preRender; '
                + 'the one passed here is ignored. Set it on the PreRender component instead.');
        }
        this.containerEl = ownerContainer;
        this.applyContainerPositioning();
    }
    getCustomContainer() {
        const container = this.containerEl;
        return container && container !== document.body ? container : null;
    }
    /**
     * Makes the resolved container a positioning context for the absolutely
     * positioned wrapper, stashing the original inline `position` on the element
     * (once) so destroy() can restore it exactly, leaving no trace. Recording it
     * on the element rather than per-instance lets the override be reverted even
     * when embeds share the same container.
     */
    applyContainerPositioning() {
        const container = this.getCustomContainer();
        if (!container) {
            return;
        }
        if (window.getComputedStyle(container).position !== 'static') {
            return;
        }
        if (container.dataset[exports.PRERENDER_CONTAINER_ORIGINAL_POSITION_KEY] === undefined) {
            container.dataset[exports.PRERENDER_CONTAINER_ORIGINAL_POSITION_KEY] = container.style.position;
        }
        container.style.position = 'relative';
    }
    /**
     * Re-attaches the wrapper to a live container when the previously resolved
     * one has been detached or no longer holds the wrapper — e.g. the host app
     * remounted a custom preRenderContainer, which would otherwise leave a stale
     * reference and collapse the wrapper. Selectors and the auto-resolved
     * scrolling ancestor are both re-resolved; a container passed as an element
     * is left untouched, as there is nothing to re-query.
     */
    reconcileContainer() {
        const { wrapper } = this;
        const stored = this.containerEl;
        // Nothing to reconcile until this instance resolved its container.
        if (!wrapper || !stored) {
            return;
        }
        const storedIsLive = stored === document.body || document.contains(stored);
        if (storedIsLive && stored.contains(wrapper)) {
            return;
        }
        const resolved = this.resolveContainerTarget();
        // Re-resolution yielded the same (still stale) element — nothing we can
        // do, e.g. a detached container passed as an HTMLElement.
        if (resolved === stored && stored.contains(wrapper)) {
            return;
        }
        this.containerEl = resolved;
        this.applyContainerPositioning();
        if (wrapper.parentNode !== resolved) {
            resolved.appendChild(wrapper);
        }
    }
    /**
     * Reverts the custom container's `position` to the value it had before
     * we overrode it to `relative` (see applyContainerPositioning).
     *
     * We restore the original inline value rather than forcing `static`, and we
     * skip the restore if another pre-render wrapper is still mounted inside the
     * same container — a shared container still needs the positioning context.
     */
    restoreContainerPosition() {
        const container = this.containerEl;
        if (!container || container === document.body) {
            return;
        }
        // Drop our reference up front so a destroyed embed never pins a
        // detached container in memory; restoration uses the local handle.
        this.containerEl = document.body;
        const originalPosition = container.dataset[exports.PRERENDER_CONTAINER_ORIGINAL_POSITION_KEY];
        if (originalPosition === undefined) {
            // We never overrode this container's position; nothing to restore.
            return;
        }
        // This instance's own wrapper has already been removed by now, so any
        // match here belongs to another embed still sharing the container — it
        // continues to rely on the positioning context, so leave it in place.
        const hasOtherWrapper = container.querySelector(`[id^="${exports.PRERENDER_WRAPPER_ID_PREFIX}"]`);
        if (hasOtherWrapper) {
            return;
        }
        container.style.position = originalPosition;
        delete container.dataset[exports.PRERENDER_CONTAINER_ORIGINAL_POSITION_KEY];
    }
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
    observeSize() {
        if (this.host.getConfig().doNotTrackSize || typeof ResizeObserver === 'undefined') {
            return;
        }
        const placeholder = this.host.getPlaceholder();
        if (!placeholder) {
            return;
        }
        this.disconnectResizeObserver();
        this.resizeObserver = new ResizeObserver(() => this.host.syncStyle());
        this.resizeObserver.observe(placeholder);
    }
    disconnectResizeObserver() {
        var _a;
        (_a = this.resizeObserver) === null || _a === void 0 ? void 0 : _a.disconnect();
        this.resizeObserver = undefined;
    }
}
exports.PreRenderController = PreRenderController;
//# sourceMappingURL=pre-render.js.map