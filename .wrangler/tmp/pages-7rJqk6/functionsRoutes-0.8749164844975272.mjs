import { onRequestOptions as __api_ai_letter_ts_onRequestOptions } from "/vol3/1000/antigravity/repos/tenantfig/functions/api/ai-letter.ts"
import { onRequestPost as __api_ai_letter_ts_onRequestPost } from "/vol3/1000/antigravity/repos/tenantfig/functions/api/ai-letter.ts"
import { onRequestGet as __api_geo_ts_onRequestGet } from "/vol3/1000/antigravity/repos/tenantfig/functions/api/geo.ts"

export const routes = [
    {
      routePath: "/api/ai-letter",
      mountPath: "/api",
      method: "OPTIONS",
      middlewares: [],
      modules: [__api_ai_letter_ts_onRequestOptions],
    },
  {
      routePath: "/api/ai-letter",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_ai_letter_ts_onRequestPost],
    },
  {
      routePath: "/api/geo",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_geo_ts_onRequestGet],
    },
  ]