const host=process.env.CODEX_PREVIEW_HOST
export default {devIndicators:false, allowedDevOrigins:["127.0.0.1","localhost",...(host?[host]:[])]}
