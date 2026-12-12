// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles

(function (
  modules,
  entry,
  mainEntry,
  parcelRequireName,
  externals,
  distDir,
  publicUrl,
  devServer
) {
  /* eslint-disable no-undef */
  var globalObject =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof self !== 'undefined'
      ? self
      : typeof window !== 'undefined'
      ? window
      : typeof global !== 'undefined'
      ? global
      : {};
  /* eslint-enable no-undef */

  // Save the require from previous bundle to this closure if any
  var previousRequire =
    typeof globalObject[parcelRequireName] === 'function' &&
    globalObject[parcelRequireName];

  var importMap = previousRequire.i || {};
  var cache = previousRequire.cache || {};
  // Do not use `require` to prevent Webpack from trying to bundle this call
  var nodeRequire =
    typeof module !== 'undefined' &&
    typeof module.require === 'function' &&
    module.require.bind(module);

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        if (externals[name]) {
          return externals[name];
        }
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire =
          typeof globalObject[parcelRequireName] === 'function' &&
          globalObject[parcelRequireName];
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error("Cannot find module '" + name + "'");
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = (cache[name] = new newRequire.Module(name));

      modules[name][0].call(
        module.exports,
        localRequire,
        module,
        module.exports,
        globalObject
      );
    }

    return cache[name].exports;

    function localRequire(x) {
      var res = localRequire.resolve(x);
      if (res === false) {
        return {};
      }
      // Synthesize a module to follow re-exports.
      if (Array.isArray(res)) {
        var m = {__esModule: true};
        res.forEach(function (v) {
          var key = v[0];
          var id = v[1];
          var exp = v[2] || v[0];
          var x = newRequire(id);
          if (key === '*') {
            Object.keys(x).forEach(function (key) {
              if (
                key === 'default' ||
                key === '__esModule' ||
                Object.prototype.hasOwnProperty.call(m, key)
              ) {
                return;
              }

              Object.defineProperty(m, key, {
                enumerable: true,
                get: function () {
                  return x[key];
                },
              });
            });
          } else if (exp === '*') {
            Object.defineProperty(m, key, {
              enumerable: true,
              value: x,
            });
          } else {
            Object.defineProperty(m, key, {
              enumerable: true,
              get: function () {
                if (exp === 'default') {
                  return x.__esModule ? x.default : x;
                }
                return x[exp];
              },
            });
          }
        });
        return m;
      }
      return newRequire(res);
    }

    function resolve(x) {
      var id = modules[name][1][x];
      return id != null ? id : x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.require = nodeRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.distDir = distDir;
  newRequire.publicUrl = publicUrl;
  newRequire.devServer = devServer;
  newRequire.i = importMap;
  newRequire.register = function (id, exports) {
    modules[id] = [
      function (require, module) {
        module.exports = exports;
      },
      {},
    ];
  };

  // Only insert newRequire.load when it is actually used.
  // The code in this file is linted against ES5, so dynamic import is not allowed.
  function $parcel$resolve(url) {  url = importMap[url] || url;  return import.meta.resolve(distDir + url);}newRequire.resolve = $parcel$resolve;

  Object.defineProperty(newRequire, 'root', {
    get: function () {
      return globalObject[parcelRequireName];
    },
  });

  globalObject[parcelRequireName] = newRequire;

  for (var i = 0; i < entry.length; i++) {
    newRequire(entry[i]);
  }

  if (mainEntry) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(mainEntry);

    // CommonJS
    if (typeof exports === 'object' && typeof module !== 'undefined') {
      module.exports = mainExports;

      // RequireJS
    } else if (typeof define === 'function' && define.amd) {
      define(function () {
        return mainExports;
      });
    }
  }
})({"93v64":[function(require,module,exports,__globalThis) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = null;
var HMR_SERVER_PORT = 1234;
var HMR_SECURE = false;
var HMR_ENV_HASH = "439701173a9199ea";
var HMR_USE_SSE = false;
module.bundle.HMR_BUNDLE_ID = "f3e508fdb828852a";
"use strict";
/* global HMR_HOST, HMR_PORT, HMR_SERVER_PORT, HMR_ENV_HASH, HMR_SECURE, HMR_USE_SSE, chrome, browser, __parcel__import__, __parcel__importScripts__, ServiceWorkerGlobalScope */ /*::
import type {
  HMRAsset,
  HMRMessage,
} from '@parcel/reporter-dev-server/src/HMRServer.js';
interface ParcelRequire {
  (string): mixed;
  cache: {|[string]: ParcelModule|};
  hotData: {|[string]: mixed|};
  Module: any;
  parent: ?ParcelRequire;
  isParcelRequire: true;
  modules: {|[string]: [Function, {|[string]: string|}]|};
  HMR_BUNDLE_ID: string;
  root: ParcelRequire;
}
interface ParcelModule {
  hot: {|
    data: mixed,
    accept(cb: (Function) => void): void,
    dispose(cb: (mixed) => void): void,
    // accept(deps: Array<string> | string, cb: (Function) => void): void,
    // decline(): void,
    _acceptCallbacks: Array<(Function) => void>,
    _disposeCallbacks: Array<(mixed) => void>,
  |};
}
interface ExtensionContext {
  runtime: {|
    reload(): void,
    getURL(url: string): string;
    getManifest(): {manifest_version: number, ...};
  |};
}
declare var module: {bundle: ParcelRequire, ...};
declare var HMR_HOST: string;
declare var HMR_PORT: string;
declare var HMR_SERVER_PORT: string;
declare var HMR_ENV_HASH: string;
declare var HMR_SECURE: boolean;
declare var HMR_USE_SSE: boolean;
declare var chrome: ExtensionContext;
declare var browser: ExtensionContext;
declare var __parcel__import__: (string) => Promise<void>;
declare var __parcel__importScripts__: (string) => Promise<void>;
declare var globalThis: typeof self;
declare var ServiceWorkerGlobalScope: Object;
*/ var OVERLAY_ID = '__parcel__error__overlay__';
var OldModule = module.bundle.Module;
function Module(moduleName) {
    OldModule.call(this, moduleName);
    this.hot = {
        data: module.bundle.hotData[moduleName],
        _acceptCallbacks: [],
        _disposeCallbacks: [],
        accept: function(fn) {
            this._acceptCallbacks.push(fn || function() {});
        },
        dispose: function(fn) {
            this._disposeCallbacks.push(fn);
        }
    };
    module.bundle.hotData[moduleName] = undefined;
}
module.bundle.Module = Module;
module.bundle.hotData = {};
var checkedAssets /*: {|[string]: boolean|} */ , disposedAssets /*: {|[string]: boolean|} */ , assetsToDispose /*: Array<[ParcelRequire, string]> */ , assetsToAccept /*: Array<[ParcelRequire, string]> */ , bundleNotFound = false;
function getHostname() {
    return HMR_HOST || (typeof location !== 'undefined' && location.protocol.indexOf('http') === 0 ? location.hostname : 'localhost');
}
function getPort() {
    return HMR_PORT || (typeof location !== 'undefined' ? location.port : HMR_SERVER_PORT);
}
// eslint-disable-next-line no-redeclare
let WebSocket = globalThis.WebSocket;
if (!WebSocket && typeof module.bundle.root === 'function') try {
    // eslint-disable-next-line no-global-assign
    WebSocket = module.bundle.root('ws');
} catch  {
// ignore.
}
var hostname = getHostname();
var port = getPort();
var protocol = HMR_SECURE || typeof location !== 'undefined' && location.protocol === 'https:' && ![
    'localhost',
    '127.0.0.1',
    '0.0.0.0'
].includes(hostname) ? 'wss' : 'ws';
// eslint-disable-next-line no-redeclare
var parent = module.bundle.parent;
if (!parent || !parent.isParcelRequire) {
    // Web extension context
    var extCtx = typeof browser === 'undefined' ? typeof chrome === 'undefined' ? null : chrome : browser;
    // Safari doesn't support sourceURL in error stacks.
    // eval may also be disabled via CSP, so do a quick check.
    var supportsSourceURL = false;
    try {
        (0, eval)('throw new Error("test"); //# sourceURL=test.js');
    } catch (err) {
        supportsSourceURL = err.stack.includes('test.js');
    }
    var ws;
    if (HMR_USE_SSE) ws = new EventSource('/__parcel_hmr');
    else try {
        // If we're running in the dev server's node runner, listen for messages on the parent port.
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) {
            parentPort.on('message', async (message)=>{
                try {
                    await handleMessage(message);
                    parentPort.postMessage('updated');
                } catch  {
                    parentPort.postMessage('restart');
                }
            });
            // After the bundle has finished running, notify the dev server that the HMR update is complete.
            queueMicrotask(()=>parentPort.postMessage('ready'));
        }
    } catch  {
        if (typeof WebSocket !== 'undefined') try {
            ws = new WebSocket(protocol + '://' + hostname + (port ? ':' + port : '') + '/');
        } catch (err) {
            // Ignore cloudflare workers error.
            if (err.message && !err.message.includes('Disallowed operation called within global scope')) console.error(err.message);
        }
    }
    if (ws) {
        // $FlowFixMe
        ws.onmessage = async function(event /*: {data: string, ...} */ ) {
            var data /*: HMRMessage */  = JSON.parse(event.data);
            await handleMessage(data);
        };
        if (ws instanceof WebSocket) {
            ws.onerror = function(e) {
                if (e.message) console.error(e.message);
            };
            ws.onclose = function() {
                console.warn("[parcel] \uD83D\uDEA8 Connection to the HMR server was lost");
            };
        }
    }
}
async function handleMessage(data /*: HMRMessage */ ) {
    checkedAssets = {} /*: {|[string]: boolean|} */ ;
    disposedAssets = {} /*: {|[string]: boolean|} */ ;
    assetsToAccept = [];
    assetsToDispose = [];
    bundleNotFound = false;
    if (data.type === 'reload') fullReload();
    else if (data.type === 'update') {
        // Remove error overlay if there is one
        if (typeof document !== 'undefined') removeErrorOverlay();
        let assets = data.assets;
        // Handle HMR Update
        let handled = assets.every((asset)=>{
            return asset.type === 'css' || asset.type === 'js' && hmrAcceptCheck(module.bundle.root, asset.id, asset.depsByBundle);
        });
        // Dispatch a custom event in case a bundle was not found. This might mean
        // an asset on the server changed and we should reload the page. This event
        // gives the client an opportunity to refresh without losing state
        // (e.g. via React Server Components). If e.preventDefault() is not called,
        // we will trigger a full page reload.
        if (handled && bundleNotFound && assets.some((a)=>a.envHash !== HMR_ENV_HASH) && typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') handled = !window.dispatchEvent(new CustomEvent('parcelhmrreload', {
            cancelable: true
        }));
        if (handled) {
            console.clear();
            // Dispatch custom event so other runtimes (e.g React Refresh) are aware.
            if (typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') window.dispatchEvent(new CustomEvent('parcelhmraccept'));
            await hmrApplyUpdates(assets);
            hmrDisposeQueue();
            // Run accept callbacks. This will also re-execute other disposed assets in topological order.
            let processedAssets = {};
            for(let i = 0; i < assetsToAccept.length; i++){
                let id = assetsToAccept[i][1];
                if (!processedAssets[id]) {
                    hmrAccept(assetsToAccept[i][0], id);
                    processedAssets[id] = true;
                }
            }
        } else fullReload();
    }
    if (data.type === 'error') {
        // Log parcel errors to console
        for (let ansiDiagnostic of data.diagnostics.ansi){
            let stack = ansiDiagnostic.codeframe ? ansiDiagnostic.codeframe : ansiDiagnostic.stack;
            console.error("\uD83D\uDEA8 [parcel]: " + ansiDiagnostic.message + '\n' + stack + '\n\n' + ansiDiagnostic.hints.join('\n'));
        }
        if (typeof document !== 'undefined') {
            // Render the fancy html overlay
            removeErrorOverlay();
            var overlay = createErrorOverlay(data.diagnostics.html);
            // $FlowFixMe
            document.body.appendChild(overlay);
        }
    }
}
function removeErrorOverlay() {
    var overlay = document.getElementById(OVERLAY_ID);
    if (overlay) {
        overlay.remove();
        console.log("[parcel] \u2728 Error resolved");
    }
}
function createErrorOverlay(diagnostics) {
    var overlay = document.createElement('div');
    overlay.id = OVERLAY_ID;
    let errorHTML = '<div style="background: black; opacity: 0.85; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; font-family: Menlo, Consolas, monospace; z-index: 9999;">';
    for (let diagnostic of diagnostics){
        let stack = diagnostic.frames.length ? diagnostic.frames.reduce((p, frame)=>{
            return `${p}
<a href="${protocol === 'wss' ? 'https' : 'http'}://${hostname}:${port}/__parcel_launch_editor?file=${encodeURIComponent(frame.location)}" style="text-decoration: underline; color: #888" onclick="fetch(this.href); return false">${frame.location}</a>
${frame.code}`;
        }, '') : diagnostic.stack;
        errorHTML += `
      <div>
        <div style="font-size: 18px; font-weight: bold; margin-top: 20px;">
          \u{1F6A8} ${diagnostic.message}
        </div>
        <pre>${stack}</pre>
        <div>
          ${diagnostic.hints.map((hint)=>"<div>\uD83D\uDCA1 " + hint + '</div>').join('')}
        </div>
        ${diagnostic.documentation ? `<div>\u{1F4DD} <a style="color: violet" href="${diagnostic.documentation}" target="_blank">Learn more</a></div>` : ''}
      </div>
    `;
    }
    errorHTML += '</div>';
    overlay.innerHTML = errorHTML;
    return overlay;
}
function fullReload() {
    if (typeof location !== 'undefined' && 'reload' in location) location.reload();
    else if (typeof extCtx !== 'undefined' && extCtx && extCtx.runtime && extCtx.runtime.reload) extCtx.runtime.reload();
    else try {
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) parentPort.postMessage('restart');
    } catch (err) {
        console.error("[parcel] \u26A0\uFE0F An HMR update was not accepted. Please restart the process.");
    }
}
function getParents(bundle, id) /*: Array<[ParcelRequire, string]> */ {
    var modules = bundle.modules;
    if (!modules) return [];
    var parents = [];
    var k, d, dep;
    for(k in modules)for(d in modules[k][1]){
        dep = modules[k][1][d];
        if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) parents.push([
            bundle,
            k
        ]);
    }
    if (bundle.parent) parents = parents.concat(getParents(bundle.parent, id));
    return parents;
}
function updateLink(link) {
    var href = link.getAttribute('href');
    if (!href) return;
    var newLink = link.cloneNode();
    newLink.onload = function() {
        if (link.parentNode !== null) // $FlowFixMe
        link.parentNode.removeChild(link);
    };
    newLink.setAttribute('href', // $FlowFixMe
    href.split('?')[0] + '?' + Date.now());
    // $FlowFixMe
    link.parentNode.insertBefore(newLink, link.nextSibling);
}
var cssTimeout = null;
function reloadCSS() {
    if (cssTimeout || typeof document === 'undefined') return;
    cssTimeout = setTimeout(function() {
        var links = document.querySelectorAll('link[rel="stylesheet"]');
        for(var i = 0; i < links.length; i++){
            // $FlowFixMe[incompatible-type]
            var href /*: string */  = links[i].getAttribute('href');
            var hostname = getHostname();
            var servedFromHMRServer = hostname === 'localhost' ? new RegExp('^(https?:\\/\\/(0.0.0.0|127.0.0.1)|localhost):' + getPort()).test(href) : href.indexOf(hostname + ':' + getPort());
            var absolute = /^https?:\/\//i.test(href) && href.indexOf(location.origin) !== 0 && !servedFromHMRServer;
            if (!absolute) updateLink(links[i]);
        }
        cssTimeout = null;
    }, 50);
}
function hmrDownload(asset) {
    if (asset.type === 'js') {
        if (typeof document !== 'undefined') {
            let script = document.createElement('script');
            script.src = asset.url + '?t=' + Date.now();
            if (asset.outputFormat === 'esmodule') script.type = 'module';
            return new Promise((resolve, reject)=>{
                var _document$head;
                script.onload = ()=>resolve(script);
                script.onerror = reject;
                (_document$head = document.head) === null || _document$head === void 0 || _document$head.appendChild(script);
            });
        } else if (typeof importScripts === 'function') {
            // Worker scripts
            if (asset.outputFormat === 'esmodule') return import(asset.url + '?t=' + Date.now());
            else return new Promise((resolve, reject)=>{
                try {
                    importScripts(asset.url + '?t=' + Date.now());
                    resolve();
                } catch (err) {
                    reject(err);
                }
            });
        }
    }
}
async function hmrApplyUpdates(assets) {
    global.parcelHotUpdate = Object.create(null);
    let scriptsToRemove;
    try {
        // If sourceURL comments aren't supported in eval, we need to load
        // the update from the dev server over HTTP so that stack traces
        // are correct in errors/logs. This is much slower than eval, so
        // we only do it if needed (currently just Safari).
        // https://bugs.webkit.org/show_bug.cgi?id=137297
        // This path is also taken if a CSP disallows eval.
        if (!supportsSourceURL) {
            let promises = assets.map((asset)=>{
                var _hmrDownload;
                return (_hmrDownload = hmrDownload(asset)) === null || _hmrDownload === void 0 ? void 0 : _hmrDownload.catch((err)=>{
                    // Web extension fix
                    if (extCtx && extCtx.runtime && extCtx.runtime.getManifest().manifest_version == 3 && typeof ServiceWorkerGlobalScope != 'undefined' && global instanceof ServiceWorkerGlobalScope) {
                        extCtx.runtime.reload();
                        return;
                    }
                    throw err;
                });
            });
            scriptsToRemove = await Promise.all(promises);
        }
        assets.forEach(function(asset) {
            hmrApply(module.bundle.root, asset);
        });
    } finally{
        delete global.parcelHotUpdate;
        if (scriptsToRemove) scriptsToRemove.forEach((script)=>{
            if (script) {
                var _document$head2;
                (_document$head2 = document.head) === null || _document$head2 === void 0 || _document$head2.removeChild(script);
            }
        });
    }
}
function hmrApply(bundle /*: ParcelRequire */ , asset /*:  HMRAsset */ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (asset.type === 'css') reloadCSS();
    else if (asset.type === 'js') {
        let deps = asset.depsByBundle[bundle.HMR_BUNDLE_ID];
        if (deps) {
            if (modules[asset.id]) {
                // Remove dependencies that are removed and will become orphaned.
                // This is necessary so that if the asset is added back again, the cache is gone, and we prevent a full page reload.
                let oldDeps = modules[asset.id][1];
                for(let dep in oldDeps)if (!deps[dep] || deps[dep] !== oldDeps[dep]) {
                    let id = oldDeps[dep];
                    let parents = getParents(module.bundle.root, id);
                    if (parents.length === 1) hmrDelete(module.bundle.root, id);
                }
            }
            if (supportsSourceURL) // Global eval. We would use `new Function` here but browser
            // support for source maps is better with eval.
            (0, eval)(asset.output);
            // $FlowFixMe
            let fn = global.parcelHotUpdate[asset.id];
            modules[asset.id] = [
                fn,
                deps
            ];
        }
        // Always traverse to the parent bundle, even if we already replaced the asset in this bundle.
        // This is required in case modules are duplicated. We need to ensure all instances have the updated code.
        if (bundle.parent) hmrApply(bundle.parent, asset);
    }
}
function hmrDelete(bundle, id) {
    let modules = bundle.modules;
    if (!modules) return;
    if (modules[id]) {
        // Collect dependencies that will become orphaned when this module is deleted.
        let deps = modules[id][1];
        let orphans = [];
        for(let dep in deps){
            let parents = getParents(module.bundle.root, deps[dep]);
            if (parents.length === 1) orphans.push(deps[dep]);
        }
        // Delete the module. This must be done before deleting dependencies in case of circular dependencies.
        delete modules[id];
        delete bundle.cache[id];
        // Now delete the orphans.
        orphans.forEach((id)=>{
            hmrDelete(module.bundle.root, id);
        });
    } else if (bundle.parent) hmrDelete(bundle.parent, id);
}
function hmrAcceptCheck(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    checkedAssets = {};
    if (hmrAcceptCheckOne(bundle, id, depsByBundle)) return true;
    // Traverse parents breadth first. All possible ancestries must accept the HMR update, or we'll reload.
    let parents = getParents(module.bundle.root, id);
    let accepted = false;
    while(parents.length > 0){
        let v = parents.shift();
        let a = hmrAcceptCheckOne(v[0], v[1], null);
        if (a) // If this parent accepts, stop traversing upward, but still consider siblings.
        accepted = true;
        else if (a !== null) {
            // Otherwise, queue the parents in the next level upward.
            let p = getParents(module.bundle.root, v[1]);
            if (p.length === 0) {
                // If there are no parents, then we've reached an entry without accepting. Reload.
                accepted = false;
                break;
            }
            parents.push(...p);
        }
    }
    return accepted;
}
function hmrAcceptCheckOne(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (depsByBundle && !depsByBundle[bundle.HMR_BUNDLE_ID]) {
        // If we reached the root bundle without finding where the asset should go,
        // there's nothing to do. Mark as "accepted" so we don't reload the page.
        if (!bundle.parent) {
            bundleNotFound = true;
            return true;
        }
        return hmrAcceptCheckOne(bundle.parent, id, depsByBundle);
    }
    if (checkedAssets[id]) return null;
    checkedAssets[id] = true;
    var cached = bundle.cache[id];
    if (!cached) return true;
    assetsToDispose.push([
        bundle,
        id
    ]);
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        assetsToAccept.push([
            bundle,
            id
        ]);
        return true;
    }
    return false;
}
function hmrDisposeQueue() {
    // Dispose all old assets.
    for(let i = 0; i < assetsToDispose.length; i++){
        let id = assetsToDispose[i][1];
        if (!disposedAssets[id]) {
            hmrDispose(assetsToDispose[i][0], id);
            disposedAssets[id] = true;
        }
    }
    assetsToDispose = [];
}
function hmrDispose(bundle /*: ParcelRequire */ , id /*: string */ ) {
    var cached = bundle.cache[id];
    bundle.hotData[id] = {};
    if (cached && cached.hot) cached.hot.data = bundle.hotData[id];
    if (cached && cached.hot && cached.hot._disposeCallbacks.length) cached.hot._disposeCallbacks.forEach(function(cb) {
        cb(bundle.hotData[id]);
    });
    delete bundle.cache[id];
}
function hmrAccept(bundle /*: ParcelRequire */ , id /*: string */ ) {
    // Execute the module.
    bundle(id);
    // Run the accept callbacks in the new version of the module.
    var cached = bundle.cache[id];
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        let assetsToAlsoAccept = [];
        cached.hot._acceptCallbacks.forEach(function(cb) {
            let additionalAssets = cb(function() {
                return getParents(module.bundle.root, id);
            });
            if (Array.isArray(additionalAssets) && additionalAssets.length) assetsToAlsoAccept.push(...additionalAssets);
        });
        if (assetsToAlsoAccept.length) {
            let handled = assetsToAlsoAccept.every(function(a) {
                return hmrAcceptCheck(a[0], a[1]);
            });
            if (!handled) return fullReload();
            hmrDisposeQueue();
        }
    }
}

},{}],"lhpGb":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
var _projectCardsJs = require("./projectCards.js");
var _projectCardsJsDefault = parcelHelpers.interopDefault(_projectCardsJs);
var _toggleNavJs = require("./toggleNav.js");
var _toggleNavJsDefault = parcelHelpers.interopDefault(_toggleNavJs);
var _activeNavJs = require("./activeNav.js");
var _activeNavJsDefault = parcelHelpers.interopDefault(_activeNavJs);
var _countUpJs = require("./countUp.js");
var _countUpJsDefault = parcelHelpers.interopDefault(_countUpJs);
var _inPageLinksJs = require("./inPageLinks.js");
var _inPageLinksJsDefault = parcelHelpers.interopDefault(_inPageLinksJs);
// The icon sprite is copied next to index.html at build time (see package.json),
// so a relative path works on Netlify and in local previews alike.
const iconMapURL = './bj-icon-map.svg';
document.addEventListener('DOMContentLoaded', function() {
    (0, _projectCardsJsDefault.default)();
    (0, _toggleNavJsDefault.default)();
    (0, _activeNavJsDefault.default)();
    (0, _countUpJsDefault.default)();
    (0, _inPageLinksJsDefault.default)();
    // Point every <use href="#icon"> at the external SVG sprite.
    document.querySelectorAll('svg use').forEach((use)=>{
        const iconId = use.getAttribute('href') || use.getAttribute('xlink:href');
        if (iconId && iconId.startsWith('#')) use.setAttribute('href', `${iconMapURL}${iconId}`);
    });
});

},{"./projectCards.js":"cOXwc","./toggleNav.js":"3Lf5Q","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT","./activeNav.js":"lQct5","./countUp.js":"lhDq7","./inPageLinks.js":"g9PFx"}],"cOXwc":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _dataJs = require("./data.js");
var _dataJsDefault = parcelHelpers.interopDefault(_dataJs);
var _filterJs = require("./filter.js");
var _filterJsDefault = parcelHelpers.interopDefault(_filterJs);
const projectTitle = document.querySelector('.title__secondary--projects');
const cardContainer = document.querySelector('.slider__cards');
const headings = {
    all: 'All Projects',
    web: 'Web Projects',
    email: 'Email Projects'
};
/**
 * Handles clicks on the project filter buttons: updates the active button,
 * filters the cards by type and updates the heading.
 */ const projectCardClickHandler = ()=>{
    const buttons = document.querySelectorAll('.cta__project');
    buttons.forEach((button)=>{
        button.addEventListener('click', (e)=>{
            const selectedType = e.currentTarget.getAttribute('data-type');
            buttons.forEach((btn)=>{
                btn.classList.remove('cta__project--active');
                btn.setAttribute('aria-pressed', 'false');
            });
            e.currentTarget.classList.add('cta__project--active');
            e.currentTarget.setAttribute('aria-pressed', 'true');
            displayCards((0, _filterJsDefault.default)(selectedType));
            projectTitle.textContent = headings[selectedType] || headings.all;
        });
    });
};
/**
 * Returns the HTML for one project card.
 */ function createCard({ image, altText, title, liveLink, techTools, copy, gitLink, type }, index) {
    const hasCode = gitLink && gitLink !== '#';
    return `
    <li class="card" style="--i:${index}">
      <article class="card__inner glass">
        <a class="card__media" href="${liveLink}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true" data-tag="${type === 'email' ? 'Email' : 'Web'}">
          <img src="${image}" alt="${altText}" loading="lazy" width="800" height="560">
        </a>
        <h3 class="card__title">${title}</h3>
        <p class="card__tools">Tools: ${techTools}</p>
        <p class="card__copy">${copy}</p>
        <p class="card__actions">
          <a href="${liveLink}" class="btn btn--primary btn--sm" target="_blank" rel="noopener noreferrer">Live Link<span class="sr-only"> for ${title}</span></a>
          <a href="${gitLink}" class="btn btn--ghost btn--sm"${hasCode ? ' target="_blank" rel="noopener noreferrer"' : ''}>View Code<span class="sr-only"> for ${title}</span></a>
        </p>
      </article>
    </li>
  `;
}
/**
 * Renders a list of project cards into the card container.
 */ function displayCards(filteredCards) {
    cardContainer.innerHTML = filteredCards.map(createCard).join('');
}
// Initial display of all cards when the page loads
displayCards((0, _dataJsDefault.default));
exports.default = projectCardClickHandler;

},{"./data.js":"a4kWt","./filter.js":"6ibuJ","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"a4kWt":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
const discoverPic = new URL(require("57446e856645c298"));
const tvsAdpPic = new URL(require("661d258f878a97c9"));
const macysRegPic = new URL(require("90ece7e3e81de3dd"));
const gerberLn4998Pic = new URL(require("9b9f93a403735875"));
const dssFrameworkPic = new URL(require("e11b25bec4125a55"));
const attBarbiePic = new URL(require("bc76ae06b2d9fde1"));
const xumoSurveyPic = new URL(require("880b966abd608c9a"));
const gerberGrowthPic = new URL(require("7b37278cc3ffc504"));
const kobPreferencePic = new URL(require("9f6f20832793f640"));
const tvsNewsletterPic = new URL(require("8d1dc6cfb453b2e6"));
const xfinityAwardsPic = new URL(require("f7bdadeeba5cbbef"));
const macysGiftFinderPic = new URL(require("235649be726ab240"));
const cardsData = [
    {
        id: 1,
        image: discoverPic,
        altText: 'Discover Web Form',
        title: 'Discover Web Form',
        techTools: 'HTML, CSS, JavaScript',
        liveLink: "https://discover-web-form.netlify.app/",
        copy: 'Discover balance transfer form with branded checkbox/radio styling and seamless user experience, featuring custom JavaScript validation.',
        gitLink: "https://github.com/BrianJ-27/discover-web-form",
        type: 'web'
    },
    {
        id: 2,
        image: tvsAdpPic,
        altText: 'TVS ADP Reminder Transactional Email',
        title: 'TVS ADP Reminder',
        techTools: 'HTML, CSS, litmus',
        liveLink: "https://tvs-adp-reminder-campaign.netlify.app/",
        copy: 'TVS ADP transactional email coded with complex table layouts, live text, and full dark mode compatibility for robust cross-client rendering.',
        gitLink: "https://github.com/BrianJ-27/tvs-adp-reminder-campaign/tree/main",
        type: 'email'
    },
    {
        id: 3,
        image: macysRegPic,
        altText: 'Macys Quick Reg Form',
        title: 'Macys Quick Reg Form',
        techTools: 'HTML, CSS, JavaScript',
        liveLink: "https://test-quick-reg-form-header-footer.netlify.app/",
        copy: "Macy\u2019s Quick Reg Form built with complex custom validation, semantic HTML, and accessible markup for efficient, user-friendly registration.",
        gitLink: "#",
        type: 'web'
    },
    {
        id: 4,
        image: gerberLn4998Pic,
        altText: 'Gerber Green Promo Email',
        title: 'Gerber Promo Email',
        techTools: 'HTML, CSS, litmus',
        liveLink: "https://gerber-ln-cp-en-4998.netlify.app/",
        copy: 'Gerber promotional email built with complex, mobile-responsive tables and live text for optimal rendering, accessibility, and compatibility.',
        gitLink: "https://github.com/BrianJ-27/gerber-ln-cp-en-4498",
        type: 'email'
    },
    {
        id: 5,
        image: dssFrameworkPic,
        altText: 'DSS SVG Framework Module',
        title: 'Interactive SVG Module',
        techTools: 'HTML, CSS, JavaScript',
        liveLink: "https://dss-svg-framework.netlify.app/",
        copy: 'widget with animated SVG regions, dynamic title/body transitions, and custom JS event/keyframe logic for a visually engaging user experience.',
        gitLink: "https://github.com/BrianJ-27/dss-svg-framework",
        type: 'web'
    },
    {
        id: 6,
        image: attBarbiePic,
        altText: 'ATT themed Barbie Movies Newsletter',
        title: 'ATT Movies Newsletter',
        techTools: 'HTML, CSS, litmus',
        liveLink: "https://att-movie-newsletter-barbie.netlify.app/",
        copy: 'Promotional Barbie-themed email with embedded movie trailers, responsive design, and external fallback links for enhanced user engagement.',
        gitLink: "https://github.com/BrianJ-27/att-movie-newsletter-barbie",
        type: 'email'
    },
    {
        id: 7,
        image: xumoSurveyPic,
        altText: 'Xumo TV Custom Checkbox Form',
        title: 'XumoTV Checkbox Form',
        techTools: 'HTML, CSS, JavaScript',
        liveLink: "https://xumo-web-survey-form.netlify.app",
        copy: 'Responsive web form with accessible, custom checkboxes featuring animated overlays for enhanced user interaction and category selection.',
        gitLink: "https://github.com/BrianJ-27/xumo-web-survey-evergreen/tree/main",
        type: 'web'
    },
    {
        id: 8,
        image: gerberGrowthPic,
        altText: 'Gerber Growth Chart Promo Email',
        title: 'Gerber Promo Email',
        techTools: 'HTML, CSS, litmus',
        liveLink: "https://gerber-growth-chart.netlify.app/",
        copy: 'Gerber email featuring customizable live-text growth chart pillars with VML for Outlook, mobile responsiveness, and cross-browser compatibility.',
        gitLink: "https://github.com/BrianJ-27/gerber-growth-chart-campaign",
        type: 'email'
    },
    {
        id: 9,
        image: kobPreferencePic,
        altText: 'Rakuten Kobo Preference Center',
        title: 'RK Preference Center',
        techTools: 'HTML, CSS, JavaScript',
        liveLink: "https://kob-preference-center-form.netlify.app/",
        copy: 'Complex preference center with parent/child checkboxes, animated expand/collapse, semantic tags, and advanced logic for multi-state selection.',
        gitLink: "https://github.com/BrianJ-27/kobo-preference-center-v1",
        type: 'web'
    },
    {
        id: 10,
        image: tvsNewsletterPic,
        altText: 'TVS Newsletter Email',
        title: 'TVS Newsletter',
        techTools: 'HTML, CSS, litmus',
        liveLink: "https://tvs-newsletter-campaign.netlify.app/",
        copy: 'Accessible, dark mode newsletter with engaging live text, responsive tables, and kinetic header navigation that expands/collapses on mobile. ',
        gitLink: "https://github.com/BrianJ-27/tvs-newsletter",
        type: 'email'
    },
    {
        id: 11,
        image: xfinityAwardsPic,
        altText: 'Xfinity Landing Page',
        title: 'Xfinity Awards Landing Page',
        techTools: 'HTML, CSS, jQuery',
        liveLink: "https://awards-page-xfinity-mobile.netlify.app/",
        copy: 'Xfinity Rewards page featuring award highlights, custom jQuery slider, and parallax scroll effect for an engaging, interactive user experience.',
        gitLink: "https://github.com/BrianJ-27/Oracle-Awards-page-Xfinity-Mobile",
        type: 'web'
    },
    {
        id: 12,
        image: macysGiftFinderPic,
        altText: "Macy's Gift Finder Modules",
        title: "Macy's Gift Finder",
        techTools: 'HTML, CSS, litmus',
        liveLink: "https://macys-gift-finder-modules.netlify.app/",
        copy: 'Created responsive gift finder cards with side-by-side background images and text overlays, dark mode support, and VML for consistent email client rendering.',
        gitLink: "https://github.com/BrianJ-27/macys-gift-finder-modules",
        type: 'email'
    }
];
exports.default = cardsData;

},{"57446e856645c298":"d4efV","661d258f878a97c9":"8dJ4I","90ece7e3e81de3dd":"6mG0Q","9b9f93a403735875":"lwR3k","e11b25bec4125a55":"f9437","bc76ae06b2d9fde1":"dx77X","880b966abd608c9a":"9bjfj","7b37278cc3ffc504":"gyrYg","9f6f20832793f640":"ihLcR","8d1dc6cfb453b2e6":"7a4WE","f7bdadeeba5cbbef":"c5BxL","235649be726ab240":"9paA6","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"d4efV":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("web-discover-project-pic.0604a3fa.jpg") + "?" + Date.now();

},{}],"8dJ4I":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("email-tvs-transactional-ODP-Reminder-project-pics.493b433d.jpg") + "?" + Date.now();

},{}],"6mG0Q":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("web-macys-quick-reg-form-project-pic.da6f8026.jpg") + "?" + Date.now();

},{}],"lwR3k":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("email-gerber-promo-green-ln-4998-project-pics.12be2d53.jpg") + "?" + Date.now();

},{}],"f9437":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("web-DSS-framework-project-pic.921f0eae.jpg") + "?" + Date.now();

},{}],"dx77X":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("email-ATT-Movies-Newsletter-Barbie-project-pics.c2e56cee.jpg") + "?" + Date.now();

},{}],"9bjfj":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("web-xumoTV-custom-checkbox-form-project-pic.5967fe13.jpg") + "?" + Date.now();

},{}],"gyrYg":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("email-gerber-promo-growth-chart-project-pics.8ae1f7d9.jpg") + "?" + Date.now();

},{}],"ihLcR":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("web-rakuten-kobo-preference-ctr-project-pic.edeb24fc.jpg") + "?" + Date.now();

},{}],"7a4WE":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("email-tvs-newsletter-project-pics.6f0cde0b.jpg") + "?" + Date.now();

},{}],"c5BxL":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("web-awards-xfinity-project-pic.711c009c.jpg") + "?" + Date.now();

},{}],"9paA6":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("email-macys-gift-finder-project-pics.767f02b0.jpg") + "?" + Date.now();

},{}],"jnFvT":[function(require,module,exports,__globalThis) {
exports.interopDefault = function(a) {
    return a && a.__esModule ? a : {
        default: a
    };
};
exports.defineInteropFlag = function(a) {
    Object.defineProperty(a, '__esModule', {
        value: true
    });
};
exports.exportAll = function(source, dest) {
    Object.keys(source).forEach(function(key) {
        if (key === 'default' || key === '__esModule' || Object.prototype.hasOwnProperty.call(dest, key)) return;
        Object.defineProperty(dest, key, {
            enumerable: true,
            get: function() {
                return source[key];
            }
        });
    });
    return dest;
};
exports.export = function(dest, destName, get) {
    Object.defineProperty(dest, destName, {
        enumerable: true,
        get: get
    });
};

},{}],"6ibuJ":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _dataJs = require("./data.js");
var _dataJsDefault = parcelHelpers.interopDefault(_dataJs);
function filterCards(type = 'all') {
    if (type === 'all') return 0, _dataJsDefault.default; // Return all cards if 'all' is selected
    return (0, _dataJsDefault.default).filter((card)=>card.type === type); // Filter by Card type
}
exports.default = filterCards;

},{"./data.js":"a4kWt","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"3Lf5Q":[function(require,module,exports,__globalThis) {
/**
 * Opens and closes the mobile navigation.
 * The menu closes again when a link is picked, when Escape is pressed,
 * or when the screen grows to desktop width.
 */ var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
function setupNavToggle() {
    const header = document.querySelector('.site-header');
    const button = document.querySelector('.hamburger');
    const nav = document.querySelector('.main-nav');
    if (!header || !button || !nav) return;
    const setOpen = (open)=>{
        header.classList.toggle('is-open', open);
        document.body.classList.toggle('nav-open', open);
        button.setAttribute('aria-expanded', String(open));
        button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    button.addEventListener('click', ()=>{
        setOpen(button.getAttribute('aria-expanded') !== 'true');
    });
    nav.querySelectorAll('a').forEach((link)=>{
        link.addEventListener('click', ()=>setOpen(false));
    });
    document.addEventListener('keydown', (e)=>{
        if (e.key === 'Escape' && header.classList.contains('is-open')) {
            setOpen(false);
            button.focus();
        }
    });
    window.matchMedia('(min-width: 768px)').addEventListener('change', (e)=>{
        if (e.matches) setOpen(false);
    });
    // Give the header a firmer glass background once the page scrolls.
    const onScroll = ()=>header.classList.toggle('is-scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, {
        passive: true
    });
}
exports.default = setupNavToggle;

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"lQct5":[function(require,module,exports,__globalThis) {
/**
 * Highlights the main nav link for the section currently on screen.
 */ var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
function setupActiveNav() {
    const links = [
        ...document.querySelectorAll('.main-nav__link[href^="#"]')
    ];
    const sections = links.map((link)=>document.querySelector(link.getAttribute('href'))).filter(Boolean);
    if (!('IntersectionObserver' in window) || sections.length === 0) return;
    const setActive = (id)=>{
        links.forEach((link)=>{
            const on = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('is-active', on);
            if (on) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    };
    const observer = new IntersectionObserver((entries)=>{
        entries.forEach((entry)=>{
            if (entry.isIntersecting) setActive(entry.target.id);
        });
    }, {
        rootMargin: '-45% 0px -50% 0px'
    });
    sections.forEach((section)=>observer.observe(section));
}
exports.default = setupActiveNav;

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"lhDq7":[function(require,module,exports,__globalThis) {
/**
 * Counts each hero stat up from 0 to its number when the page loads.
 * The finished number stays in the HTML, so the stats still read correctly
 * without JavaScript, and screen readers hear only the final value.
 */ var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
function setupCountUp({ duration = 1800, delay = 500 } = {}) {
    const easeOut = (t)=>1 - Math.pow(1 - t, 3);
    document.querySelectorAll('.stats__number:not([data-counted])').forEach((el)=>{
        el.dataset.counted = 'true'; // never count the same stat twice
        const match = el.textContent.trim().match(/^(\d+)(.*)$/);
        if (!match) return;
        const target = Number(match[1]);
        const suffix = match[2]; // keeps the "+" on 320+
        // Final value for screen readers, animated value for the eye.
        el.innerHTML = '';
        const finalText = document.createElement('span');
        finalText.className = 'sr-only';
        finalText.textContent = `${target}${suffix}`;
        const counter = document.createElement('span');
        counter.setAttribute('aria-hidden', 'true');
        counter.textContent = `0${suffix}`;
        el.append(finalText, counter);
        const start = performance.now() + delay;
        const tick = (now)=>{
            const progress = Math.min(Math.max((now - start) / duration, 0), 1);
            counter.textContent = `${Math.round(easeOut(progress) * target)}${suffix}`;
            if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    });
}
exports.default = setupCountUp;

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"g9PFx":[function(require,module,exports,__globalThis) {
// Keep the page at the top on load and keep #hashes out of the address bar.
// Without this, clicking "Contact" leaves /#contact in the URL, and a refresh
// jumps straight back down to the contact form.
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "default", ()=>setupInPageLinks);
function setupInPageLinks() {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant'
    });
    document.addEventListener('click', (event)=>{
        if (event.defaultPrevented || event.button !== 0) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const link = event.target.closest('a[href^="#"]');
        if (!link) return;
        const id = link.getAttribute('href').slice(1);
        // A bare "#" (a project with no code link yet) shouldn't jump the page.
        if (!id) {
            event.preventDefault();
            return;
        }
        const target = document.getElementById(id);
        if (!target) return;
        event.preventDefault();
        // Uses the CSS smooth scrolling and scroll-padding-top from _base.scss.
        target.scrollIntoView({
            block: 'start'
        });
        // Move keyboard focus to the section for screen reader and keyboard users.
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({
            preventScroll: true
        });
    });
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}]},["93v64","lhpGb"], "lhpGb", "parcelRequire4d28", {}, "./", "/")

//# sourceMappingURL=bj-digital-portfolio-v4.b828852a.js.map
