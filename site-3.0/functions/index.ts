import { createDatabaseClient, createSiteContext, errorResponse } from './_qoder/backend.mjs';
import { createApplication } from './router.mjs';
import { PUBLIC_ORIGIN } from './http.mjs';
import { createSecretBox, inspectMasterKey } from './secrets.mjs';

// BYOK 主密钥只来自平台 Secret；缺失时 createSecretBox 返回 ready:false，
// 服务端会拒绝一切保存与推理，绝不降级为明文存储。
const masterKey = Deno.env.get('BYOK_MASTER_KEY') ?? '';
const secretBox = await createSecretBox(masterKey);
const secretKeyStatus = inspectMasterKey(masterKey).status;

const handle = createApplication({
  db: createDatabaseClient(),
  origin: () => Deno.env.get('APP_ORIGIN') || PUBLIC_ORIGIN,
  bootstrapToken: () => Deno.env.get('PLATFORM_BOOTSTRAP_TOKEN') || '',
  deps: { secretBox, secretKeyStatus, fetchImpl: globalThis.fetch, now: () => Date.now() },
});

Deno.serve(async (request) => {
  let context;
  try {
    context = createSiteContext(request, { forwardApplicationCredentials: true });
    return await handle(context);
  } catch (error) {
    return errorResponse(error, context?.requestId);
  }
});
