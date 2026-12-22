// Cloudflare Pages Function: GET /api/health
// Отдаёт только служебное состояние сайта. Пользовательский ввод не принимает и не сохраняет.
const RESPONSE_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
};

function jsonResponse(payload, status) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: RESPONSE_HEADERS,
  });
}

export function onRequestGet(context) {
  try {
    const release = context?.env?.SITE_RELEASE;
    const payload = {
      status: "ok",
      service: "healthcare",
    };
    if (typeof release === "string" && release.trim()) {
      payload.release = release.trim().slice(0, 64);
    }
    return jsonResponse(payload, 200);
  } catch (error) {
    return jsonResponse({ status: "error", service: "healthcare" }, 500);
  }
}

export function onRequest(context) {
  return jsonResponse({ status: "method_not_allowed", service: "healthcare" }, 405);
}
