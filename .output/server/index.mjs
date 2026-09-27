globalThis.__nitro_main__ = import.meta.url;
import { a as FastResponse, n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx+unenv.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/cv~HEAD": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"2-uoq1oCgLlTqpdDX/iUbLy7J1Wic\"",
		"mtime": "2026-07-05T10:35:24.419Z",
		"size": 2,
		"path": "../public/cv~HEAD"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"17-ZZkCVrbr4BSdjt/K43J0tq8+Qq4\"",
		"mtime": "2026-06-25T17:35:22.000Z",
		"size": 23,
		"path": "../public/robots.txt"
	},
	"/assets/gallery-1-C79dy93S.jpg": {
		"type": "image/jpeg",
		"etag": "\"5b53b-jHA+HzBD8dyuEahI6zc6q8j5HaE\"",
		"mtime": "2026-09-27T08:42:58.842Z",
		"size": 374075,
		"path": "../public/assets/gallery-1-C79dy93S.jpg"
	},
	"/assets/gallery-3-BROO1TtD.jpg": {
		"type": "image/jpeg",
		"etag": "\"3a8b0-T68Qx7wZzzfb8b313EeJNFetyWY\"",
		"mtime": "2026-09-27T08:42:58.843Z",
		"size": 239792,
		"path": "../public/assets/gallery-3-BROO1TtD.jpg"
	},
	"/assets/hero-bg-DBDuY9Dh.jpg": {
		"type": "image/jpeg",
		"etag": "\"5de98-yXaNDdPqkI1UmqlGgUHUgGx0zVg\"",
		"mtime": "2026-09-27T08:42:58.843Z",
		"size": 384664,
		"path": "../public/assets/hero-bg-DBDuY9Dh.jpg"
	},
	"/assets/portrait1-TR0Ny0kn.jpg": {
		"type": "image/jpeg",
		"etag": "\"29051-fFFVBcjDJibq4EzuyB2MywATrbk\"",
		"mtime": "2026-09-27T08:42:58.844Z",
		"size": 168017,
		"path": "../public/assets/portrait1-TR0Ny0kn.jpg"
	},
	"/assets/index-Cf78yFOr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"549dd-Rwz0CcfuQSY15B+0vut0y5TY/Jk\"",
		"mtime": "2026-09-27T08:42:58.835Z",
		"size": 346589,
		"path": "../public/assets/index-Cf78yFOr.js"
	},
	"/assets/project-2-BQEbPM95.jpg": {
		"type": "image/jpeg",
		"etag": "\"53e38-y37FbYdxWehr359p/CLLpQjKjqQ\"",
		"mtime": "2026-09-27T08:42:58.844Z",
		"size": 343608,
		"path": "../public/assets/project-2-BQEbPM95.jpg"
	},
	"/assets/gallery-2-DCcA0o1H.jpg": {
		"type": "image/jpeg",
		"etag": "\"78eb2-7oSTnh+vKABLvNBlV77b6XjQo1Y\"",
		"mtime": "2026-09-27T08:42:58.842Z",
		"size": 495282,
		"path": "../public/assets/gallery-2-DCcA0o1H.jpg"
	},
	"/assets/project-1-CP6dHHUp.jpg": {
		"type": "image/jpeg",
		"etag": "\"498d2-XuD78lXIFxMVkNONp0oLOUwhe8o\"",
		"mtime": "2026-09-27T08:42:58.844Z",
		"size": 301266,
		"path": "../public/assets/project-1-CP6dHHUp.jpg"
	},
	"/assets/project-6-BS_q0TC2.jpg": {
		"type": "image/jpeg",
		"etag": "\"38283-ZnMn2ZM3eiG8gdqjm3B2gAvNQ+4\"",
		"mtime": "2026-09-27T08:42:58.847Z",
		"size": 230019,
		"path": "../public/assets/project-6-BS_q0TC2.jpg"
	},
	"/assets/styles-CjPTaJmx.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"16325-uVhqUEB1KsZi1ty2sDcsc5lO/T0\"",
		"mtime": "2026-09-27T08:42:58.847Z",
		"size": 90917,
		"path": "../public/assets/styles-CjPTaJmx.css"
	},
	"/cv/Eslam Hassan CV.pdf": {
		"type": "application/pdf",
		"etag": "\"34fa6-IiO4ld9+aOQkoZ+KXDGUsCUirZM\"",
		"mtime": "2026-08-06T12:53:04.221Z",
		"size": 216998,
		"path": "../public/cv/Eslam Hassan CV.pdf"
	},
	"/cv/eslam-cv.pdf": {
		"type": "application/pdf",
		"etag": "\"3bd94-81w9WTXBIqCt4DkdjFW6/jtrQss\"",
		"mtime": "2026-07-05T10:37:05.196Z",
		"size": 245140,
		"path": "../public/cv/eslam-cv.pdf"
	},
	"/assets/portrait-CsKH_N4O.jpg": {
		"type": "image/jpeg",
		"etag": "\"df9da-SFlt3vpbI9pi+MtAqhO0jiFkAqU\"",
		"mtime": "2026-09-27T08:42:58.844Z",
		"size": 915930,
		"path": "../public/assets/portrait-CsKH_N4O.jpg"
	},
	"/assets/routes-CqeMO3zs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9d88e-Ih6NgZxrNGLgh44muDNsOLCVQIo\"",
		"mtime": "2026-09-27T08:42:58.836Z",
		"size": 645262,
		"path": "../public/assets/routes-CqeMO3zs.js"
	},
	"/assets/project-3-CmruVSMI.jpg": {
		"type": "image/jpeg",
		"etag": "\"f82d0-Vi/izwi9ECGg/RqIlfhoD1DYBIQ\"",
		"mtime": "2026-09-27T08:42:58.845Z",
		"size": 1016528,
		"path": "../public/assets/project-3-CmruVSMI.jpg"
	},
	"/assets/project-4-DqWiGRFf.jpg": {
		"type": "image/jpeg",
		"etag": "\"134955-5svSeHpcWfGI8/zCAoViAbQxFsM\"",
		"mtime": "2026-09-27T08:42:58.845Z",
		"size": 1263957,
		"path": "../public/assets/project-4-DqWiGRFf.jpg"
	},
	"/assets/003-DKzlzbsn.png": {
		"type": "image/png",
		"etag": "\"24a7dc-61iYERjN5Q8S9HqygWovnpUYBMM\"",
		"mtime": "2026-09-27T08:42:58.836Z",
		"size": 2402268,
		"path": "../public/assets/003-DKzlzbsn.png"
	},
	"/assets/3-hDEks-EP.png": {
		"type": "image/png",
		"etag": "\"3a8e19-B81cP6UJHTQ6aYr/CR8FgMgznzI\"",
		"mtime": "2026-09-27T08:42:58.839Z",
		"size": 3837465,
		"path": "../public/assets/3-hDEks-EP.png"
	},
	"/assets/project-5-Do5tHJ9k.jpg": {
		"type": "image/jpeg",
		"etag": "\"44041d-nBpwtmIDcwBVkwDVJGuw7AJYaQk\"",
		"mtime": "2026-09-27T08:42:58.846Z",
		"size": 4457501,
		"path": "../public/assets/project-5-Do5tHJ9k.jpg"
	},
	"/assets/1-DfXsVtSm.png": {
		"type": "image/png",
		"etag": "\"542058-Vh3Iz1PNS0g0XPybx7tNc8eKgj0\"",
		"mtime": "2026-09-27T08:42:58.838Z",
		"size": 5513304,
		"path": "../public/assets/1-DfXsVtSm.png"
	},
	"/assets/Whisk_9d6c33e484e24c7809d4af22e34ce74ddr-rFK7auUJ.png": {
		"type": "image/png",
		"etag": "\"7143d8-2DydqKe6IQ7wfX80stmgc1+Gcv4\"",
		"mtime": "2026-09-27T08:42:58.841Z",
		"size": 7422936,
		"path": "../public/assets/Whisk_9d6c33e484e24c7809d4af22e34ce74ddr-rFK7auUJ.png"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_wWugHu = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_wWugHu
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
