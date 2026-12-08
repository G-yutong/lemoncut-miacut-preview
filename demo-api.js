/* Static preview: when this page is not served by the local LemonCut service, answer its /api reads from the
   snapshot in ../demo-api/ and decline writes with a clear message. Does nothing on 127.0.0.1 / localhost. */
(function () {
  if (/^(127\.0\.0\.1|localhost)$/.test(location.hostname)) return;
  var root = new URL("./", document.currentScript.src).href;
  var realFetch = window.fetch.bind(window);
  var MSG = "This is a static preview: creating and editing videos need the LemonCut service. Browse the projects, templates and assets freely.";
  function json(status, body) { return new Response(JSON.stringify(body), { status: status, headers: { "content-type": "application/json" } }); }
  window.fetch = function (input, init) {
    var url = new URL(typeof input === "string" ? input : input.url, location.href);
    if (url.origin !== location.origin || url.pathname.indexOf("/api/") !== 0) return realFetch(input, init);
    var method = ((init && init.method) || (typeof input === "string" ? "GET" : input.method) || "GET").toUpperCase();
    if (method !== "GET") return Promise.resolve(json(409, { error: { code: "static_preview", message: MSG } }));
    var file = url.pathname.slice(5).replace(/\/+$/, "").replace(/\//g, "__") + ".json";
    return realFetch(root + "demo-api/" + file).then(function (r) { return r.ok ? r : json(404, { error: { code: "static_preview", message: MSG } }); });
  };
  window.EventSource = function () { throw new Error(MSG); };
})();
