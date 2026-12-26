// 平台所有者一次性初始化工具。
// 凭据只从进程环境读取，不写入仓库、命令行参数或输出。
// 运行前需在目标站后端配置 PLATFORM_BOOTSTRAP_TOKEN，并提供同名环境变量。
const required = (name) => {
  const value = process.env[name];
  if (!value) {
    console.error(`缺少环境变量 ${name}。`);
    process.exit(2);
  }
  return value;
};

const base = required('CS3_SITE_URL').replace(/\/+$/, '');
const origin = (process.env.CS3_APP_ORIGIN || base).replace(/\/+$/, '');
const token = required('CS3_BOOTSTRAP_TOKEN');
const username = required('CS3_OWNER_USERNAME').trim().toLowerCase();
const password = required('CS3_OWNER_PASSWORD');

if (token.length < 32) {
  console.error('CS3_BOOTSTRAP_TOKEN 至少需要 32 个字符。');
  process.exit(2);
}
if (!/^[a-z0-9][a-z0-9_-]{2,31}$/.test(username)) {
  console.error('CS3_OWNER_USERNAME 需为 3–32 位字母、数字、下划线或连字符。');
  process.exit(2);
}
if ([...password].length < 8) {
  console.error('CS3_OWNER_PASSWORD 至少需要 8 个字符。');
  process.exit(2);
}

try {
  const response = await fetch(`${base}/functions/v1/app/api/admin/bootstrap`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin },
    body: JSON.stringify({ token, username, password }),
    signal: AbortSignal.timeout(20000),
  });
  const payload = await response.json().catch(() => null);
  if (response.ok) {
    console.log(`平台所有者 ${username} 已创建。首次登录必须立即修改初始密码。`);
  } else if (response.status === 409) {
    console.error('初始化未执行：平台所有者已存在，或用户名已被占用。请先登录确认，不要重复运行。');
    process.exit(1);
  } else if (response.status === 429) {
    console.error('初始化被限流，请 15 分钟后再试。');
    process.exit(1);
  } else {
    console.error(`初始化失败（HTTP ${response.status}，${payload?.error ?? 'unknown_error'}）。`);
    process.exit(1);
  }
} catch {
  // 请求可能已在服务端生效；不要自动重试，先通过登录或 owner_exists 判断。
  console.error('初始化结果未知：网络失败或超时。不要自动重试；请先确认所有者是否已创建。');
  process.exit(1);
}