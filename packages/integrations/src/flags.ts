export interface IntegrationFlags {
  urableWriteEnabled: boolean;
  ghlWriteEnabled: boolean;
  qboWriteEnabled: boolean;
  googleAdsUploadEnabled: boolean;
  metaCapiEnabled: boolean;
  ga4MpEnabled: boolean;
}

function on(env: NodeJS.ProcessEnv, key: string): boolean {
  return env[key] === 'true';
}

export function readFlags(env: NodeJS.ProcessEnv = process.env): IntegrationFlags {
  return {
    urableWriteEnabled: on(env, 'URABLE_WRITE_ENABLED'),
    ghlWriteEnabled: on(env, 'GHL_WRITE_ENABLED'),
    qboWriteEnabled: on(env, 'QBO_WRITE_ENABLED'),
    googleAdsUploadEnabled: on(env, 'GOOGLE_ADS_UPLOAD_ENABLED'),
    metaCapiEnabled: on(env, 'META_CAPI_ENABLED'),
    ga4MpEnabled: on(env, 'GA4_MP_ENABLED'),
  };
}
