/**
 * Provider presets for dsh-email.
 *
 * Each preset is a pair of IMAP/SMTP endpoints plus the human step the user
 * must take before a password works (2FA app password, 163 authorization
 * code, Proton Bridge). `custom` lets the user type endpoints themselves,
 * which is also how a local test server is addressed.
 */

/** @typedef {{host: string, port: number, secure: boolean, starttls?: boolean, rejectUnauthorized?: boolean, sendId?: boolean}} Endpoint */

/**
 * @typedef {object} ProviderPreset
 * @property {string} id
 * @property {string} label
 * @property {string[]} domains
 * @property {Endpoint} imap
 * @property {Endpoint} smtp
 * @property {'app-password'|'authorization-code'|'bridge'|'password'} auth
 * @property {boolean} [direct] this provider is reached without the configured proxy
 * @property {{en: string, zh: string}} hint
 * @property {string} [doc]
 */

/** @type {Record<string, ProviderPreset>} */
export const PROVIDERS = {
  gmail: {
    id: 'gmail',
    label: 'Gmail / Google Workspace',
    domains: ['gmail.com', 'googlemail.com'],
    imap: { host: 'imap.gmail.com', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: 'smtp.gmail.com', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'app-password',
    hint: {
      en: 'Google needs an App Password: enable 2-Step Verification, then create one at myaccount.google.com/apppasswords. Your normal password will be rejected.',
      zh: 'Google 需要「应用专用密码」：先开启两步验证，再到 myaccount.google.com/apppasswords 生成 16 位密码；账号主密码会被拒绝。',
    },
    doc: 'https://support.google.com/mail/answer/185833',
  },
  '163': {
    id: '163',
    label: '网易 163 邮箱',
    domains: ['163.com'],
    imap: { host: 'imap.163.com', port: 993, secure: true, rejectUnauthorized: true, sendId: true },
    smtp: { host: 'smtp.163.com', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'authorization-code',
    direct: true,
    hint: {
      en: '163 needs the client authorization code from Settings → POP3/SMTP/IMAP (not the web login password), and IMAP must be enabled.',
      zh: '163 需要「客户端授权密码」：在网页版 设置 → POP3/SMTP/IMAP 中开启 IMAP 并生成授权码，不能用于登录的网页密码。',
    },
  },
  '126': {
    id: '126',
    label: '网易 126 邮箱',
    domains: ['126.com'],
    imap: { host: 'imap.126.com', port: 993, secure: true, rejectUnauthorized: true, sendId: true },
    smtp: { host: 'smtp.126.com', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'authorization-code',
    direct: true,
    hint: {
      en: '126 needs the client authorization code from Settings → POP3/SMTP/IMAP, with IMAP enabled.',
      zh: '126 需要「客户端授权密码」：在网页版 设置 → POP3/SMTP/IMAP 中开启 IMAP 并生成授权码。',
    },
  },
  qq: {
    id: 'qq',
    label: 'QQ 邮箱',
    domains: ['qq.com', 'foxmail.com'],
    imap: { host: 'imap.qq.com', port: 993, secure: true, rejectUnauthorized: true, sendId: true },
    smtp: { host: 'smtp.qq.com', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'authorization-code',
    direct: true,
    hint: {
      en: 'QQ Mail needs the authorization code from Settings → Account → IMAP/SMTP service.',
      zh: 'QQ 邮箱需要「授权码」：设置 → 账号 → 开启 IMAP/SMTP 服务后生成。',
    },
  },
  proton: {
    id: 'proton',
    label: 'Proton Mail (Bridge)',
    domains: ['proton.me', 'protonmail.com', 'pm.me'],
    imap: { host: '127.0.0.1', port: 1143, secure: false, starttls: true, rejectUnauthorized: false, sendId: false },
    smtp: { host: '127.0.0.1', port: 1025, secure: false, starttls: true, rejectUnauthorized: false },
    auth: 'bridge',
    direct: true,
    hint: {
      en: 'Proton has no direct IMAP. Install Proton Mail Bridge, then log in here with the Bridge credentials it shows (usually 127.0.0.1:1143 / 1025).',
      zh: 'Proton 不提供直连 IMAP。请先安装 Proton Mail Bridge，再填 Bridge 显示的账号和密码（默认 127.0.0.1:1143 / 1025）。',
    },
    doc: 'https://proton.me/mail/bridge',
  },
  outlook: {
    id: 'outlook',
    label: 'Outlook / Microsoft 365',
    domains: ['outlook.com', 'hotmail.com', 'live.com', 'office365.com'],
    imap: { host: 'outlook.office365.com', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: 'smtp-mail.outlook.com', port: 587, secure: false, starttls: true, rejectUnauthorized: true },
    auth: 'app-password',
    hint: {
      en: 'Microsoft accounts with 2FA need an app password; IMAP must be enabled on the mailbox.',
      zh: '开启了两步验证的微软账号需要「应用密码」，且邮箱需启用 IMAP。',
    },
  },
  icloud: {
    id: 'icloud',
    label: 'iCloud Mail',
    domains: ['icloud.com', 'me.com', 'mac.com'],
    imap: { host: 'imap.mail.me.com', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: 'smtp.mail.me.com', port: 587, secure: false, starttls: true, rejectUnauthorized: true },
    auth: 'app-password',
    hint: {
      en: 'iCloud needs an app-specific password from appleid.apple.com → Sign-In and Security.',
      zh: 'iCloud 需要「App 专用密码」：appleid.apple.com → 登录与安全 中生成。',
    },
  },
  yahoo: {
    id: 'yahoo',
    label: 'Yahoo Mail',
    domains: ['yahoo.com'],
    imap: { host: 'imap.mail.yahoo.com', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: 'smtp.mail.yahoo.com', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'app-password',
    hint: {
      en: 'Yahoo needs an app password generated in Account Security; IMAP access must be enabled.',
      zh: 'Yahoo 需要在「账号安全」中生成应用密码，并确保已开启 IMAP 访问。',
    },
  },
  exmail: {
    id: 'exmail',
    label: '腾讯企业邮箱',
    domains: [],
    imap: { host: 'imap.exmail.qq.com', port: 993, secure: true, rejectUnauthorized: true, sendId: true },
    smtp: { host: 'smtp.exmail.qq.com', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'authorization-code',
    direct: true,
    hint: {
      en: 'Tencent Exmail: enable IMAP/SMTP in the web settings; when secure login is on, create a client-specific password.',
      zh: '腾讯企业邮箱：在网页版设置里开启 IMAP/SMTP；开启安全登录后需要「客户端专用密码」。',
    },
  },
  aliyun: {
    id: 'aliyun',
    label: '阿里邮箱 (aliyun.com)',
    domains: ['aliyun.com'],
    imap: { host: 'imap.aliyun.com', port: 993, secure: true, rejectUnauthorized: true, sendId: true },
    smtp: { host: 'smtp.aliyun.com', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'password',
    direct: true,
    hint: {
      en: 'Aliyun Mail: use your login password; enterprise accounts need IMAP/SMTP enabled by the admin.',
      zh: '阿里邮箱：用登录密码；企业邮箱需管理员在后台开启 IMAP/SMTP。',
    },
  },
  sina: {
    id: 'sina',
    label: '新浪邮箱',
    domains: ['sina.com', 'sina.cn'],
    imap: { host: 'imap.sina.com', port: 993, secure: true, rejectUnauthorized: true, sendId: true },
    smtp: { host: 'smtp.sina.com', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'authorization-code',
    direct: true,
    hint: {
      en: 'Sina Mail: enable IMAP/SMTP in the web settings and use the client authorization code.',
      zh: '新浪邮箱：在网页版设置里开启 IMAP/SMTP 服务，并使用客户端授权码。',
    },
  },
  sohu: {
    id: 'sohu',
    label: '搜狐邮箱',
    domains: ['sohu.com'],
    imap: { host: 'imap.sohu.com', port: 993, secure: true, rejectUnauthorized: true, sendId: true },
    smtp: { host: 'smtp.sohu.com', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'authorization-code',
    direct: true,
    hint: {
      en: 'Sohu Mail: enable IMAP/SMTP under Settings → Account and use the client authorization code.',
      zh: '搜狐邮箱：设置 → 账户 里开启 IMAP/SMTP 服务，并使用客户端授权码。',
    },
  },
  '139': {
    id: '139',
    label: '中国移动 139 邮箱',
    domains: ['139.com'],
    imap: { host: 'imap.139.com', port: 993, secure: true, rejectUnauthorized: true, sendId: true },
    smtp: { host: 'smtp.139.com', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'authorization-code',
    direct: true,
    hint: {
      en: '139 Mail (China Mobile): enable IMAP/SMTP in the web settings; a client authorization code may be required.',
      zh: '139 邮箱：在网页版设置里开启 IMAP/SMTP 服务；按提示设置客户端授权码。',
    },
  },
  '189': {
    id: '189',
    label: '中国电信 189 邮箱',
    domains: ['189.cn'],
    imap: { host: 'imap.189.cn', port: 993, secure: true, rejectUnauthorized: true, sendId: true },
    smtp: { host: 'smtp.189.cn', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'authorization-code',
    direct: true,
    hint: {
      en: '189 Mail (China Telecom): enable IMAP/SMTP in the web settings; use the authorization code if one is set.',
      zh: '189 邮箱：设置里开启 IMAP/SMTP 服务；如设置了授权码则用它登录。',
    },
  },
  '188': {
    id: '188',
    label: '网易 188 邮箱',
    domains: ['188.com'],
    imap: { host: 'imap.188.com', port: 993, secure: true, rejectUnauthorized: true, sendId: true },
    smtp: { host: 'smtp.188.com', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'authorization-code',
    direct: true,
    hint: {
      en: 'NetEase 188: enable IMAP in the web settings and use the client authorization code (not the login password).',
      zh: '网易 188：网页版设置里开启 IMAP 并生成「客户端授权密码」，不能用网页登录密码。',
    },
  },
  fastmail: {
    id: 'fastmail',
    label: 'Fastmail',
    domains: ['fastmail.com', 'fastmail.fm'],
    imap: { host: 'imap.fastmail.com', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: 'smtp.fastmail.com', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'app-password',
    hint: {
      en: 'Fastmail needs an app password: Settings → Privacy & Security → App passwords (IMAP must be enabled).',
      zh: 'Fastmail 需要应用专用密码：Settings → Privacy & Security → App passwords（并确认已开启 IMAP）。',
    },
  },
  zoho: {
    id: 'zoho',
    label: 'Zoho Mail',
    domains: ['zoho.com'],
    imap: { host: 'imap.zoho.com', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: 'smtp.zoho.com', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'app-password',
    hint: {
      en: 'Zoho: enable IMAP and create an app password at accounts.zoho.com → Security. zoho.eu / zoho.cn need a custom server.',
      zh: 'Zoho：在 accounts.zoho.com → 安全 里生成应用专用密码并开启 IMAP；zoho.eu / zoho.cn 请用自定义服务器。',
    },
  },
  yandex: {
    id: 'yandex',
    label: 'Yandex Mail',
    domains: ['yandex.com', 'yandex.ru'],
    imap: { host: 'imap.yandex.com', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: 'smtp.yandex.com', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'app-password',
    hint: {
      en: 'Yandex: create an app password at id.yandex.ru → Security and make sure IMAP is enabled.',
      zh: 'Yandex：在 id.yandex.ru → 安全 里创建应用专用密码，并确认已开启 IMAP。',
    },
  },
  aol: {
    id: 'aol',
    label: 'AOL Mail',
    domains: ['aol.com'],
    imap: { host: 'imap.aol.com', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: 'smtp.aol.com', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'app-password',
    hint: {
      en: 'AOL is part of the Yahoo mail family: generate an app password in account security and use it here.',
      zh: 'AOL 属于 Yahoo 邮箱体系：在账户安全里生成应用专用密码后填这里。',
    },
  },
  gmx: {
    id: 'gmx',
    label: 'GMX',
    domains: ['gmx.com', 'gmx.net', 'gmx.de'],
    imap: { host: 'imap.gmx.com', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: 'smtp.gmx.com', port: 587, secure: false, starttls: true, rejectUnauthorized: true },
    auth: 'password',
    hint: {
      en: 'GMX: enable IMAP/POP access in the mailbox settings and use your mailbox password.',
      zh: 'GMX：先在邮箱设置里启用 IMAP/POP 访问，再用邮箱密码登录。',
    },
  },
  webde: {
    id: 'webde',
    label: 'WEB.DE',
    domains: ['web.de'],
    imap: { host: 'imap.web.de', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: 'smtp.web.de', port: 587, secure: false, starttls: true, rejectUnauthorized: true },
    auth: 'password',
    hint: {
      en: 'WEB.DE: enable IMAP/POP in the settings and use your mailbox password.',
      zh: 'WEB.DE：在设置里启用 IMAP/POP，再用邮箱密码登录。',
    },
  },
  mailcom: {
    id: 'mailcom',
    label: 'mail.com',
    domains: ['mail.com'],
    imap: { host: 'imap.mail.com', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: 'smtp.mail.com', port: 587, secure: false, starttls: true, rejectUnauthorized: true },
    auth: 'password',
    hint: {
      en: 'mail.com: enable IMAP/POP in the settings and use your mailbox password.',
      zh: 'mail.com：在设置里启用 IMAP/POP，再用邮箱密码登录。',
    },
  },
  mailru: {
    id: 'mailru',
    label: 'Mail.ru',
    domains: ['mail.ru'],
    imap: { host: 'imap.mail.ru', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: 'smtp.mail.ru', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'app-password',
    hint: {
      en: 'Mail.ru: create an app password (Settings → Security → App passwords) and enable IMAP.',
      zh: 'Mail.ru：在 设置 → 安全 里创建应用专用密码，并开启 IMAP。',
    },
  },
  naver: {
    id: 'naver',
    label: 'Naver Mail',
    domains: ['naver.com'],
    imap: { host: 'imap.naver.com', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: 'smtp.naver.com', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'app-password',
    hint: {
      en: 'Naver: enable IMAP/SMTP in Mail settings; with 2FA on, use an app password.',
      zh: 'Naver：在邮箱设置里开启 IMAP/SMTP；开了两步验证时用应用专用密码。',
    },
  },
  daum: {
    id: 'daum',
    label: 'Daum / Kakao Mail',
    domains: ['daum.net', 'kakao.com', 'hanmail.net'],
    imap: { host: 'imap.daum.net', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: 'smtp.daum.net', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'password',
    hint: {
      en: 'Daum/Kakao: enable IMAP/SMTP in the mail settings and use your login password.',
      zh: 'Daum/Kakao：在邮箱设置里开启 IMAP/SMTP，用登录密码。',
    },
  },
  titan: {
    id: 'titan',
    label: 'Titan Email',
    domains: ['titan.email'],
    imap: { host: 'imap.titan.email', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: 'smtp.titan.email', port: 587, secure: false, starttls: true, rejectUnauthorized: true },
    auth: 'password',
    hint: {
      en: 'Titan hosted mail: use your mailbox password.',
      zh: 'Titan 托管邮箱：用邮箱登录密码。',
    },
  },
  orange: {
    id: 'orange',
    label: 'Orange Mail',
    domains: ['orange.fr', 'wanadoo.fr'],
    imap: { host: 'imap.orange.fr', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: 'smtp.orange.fr', port: 587, secure: false, starttls: true, rejectUnauthorized: true },
    auth: 'password',
    hint: {
      en: 'Orange: use your mailbox password; with 2FA enabled create an app password.',
      zh: 'Orange：用邮箱密码；若开启了双重验证，请创建应用专用密码。',
    },
  },
  tonline: {
    id: 'tonline',
    label: 'T-Online',
    domains: ['t-online.de'],
    imap: { host: 'secureimap.t-online.de', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: 'securesmtp.t-online.de', port: 587, secure: false, starttls: true, rejectUnauthorized: true },
    auth: 'password',
    hint: {
      en: 'T-Online: use your mailbox password (E-Mail-Passwort).',
      zh: 'T-Online：用邮箱密码（E-Mail-Passwort）。',
    },
  },
  seznam: {
    id: 'seznam',
    label: 'Seznam Mail',
    domains: ['seznam.cz'],
    imap: { host: 'imap.seznam.cz', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: 'smtp.seznam.cz', port: 587, secure: false, starttls: true, rejectUnauthorized: true },
    auth: 'password',
    hint: {
      en: 'Seznam: use your mailbox password; with 2FA enabled use an app password.',
      zh: 'Seznam：用邮箱密码；开启两步验证时用应用专用密码。',
    },
  },
  wp: {
    id: 'wp',
    label: 'WP.pl Mail',
    domains: ['wp.pl'],
    imap: { host: 'imap.wp.pl', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: 'smtp.wp.pl', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'password',
    hint: {
      en: 'WP.pl: use your mailbox password.',
      zh: 'WP.pl：用邮箱密码。',
    },
  },
  custom: {
    id: 'custom',
    label: '自定义 / 自建服务器',
    domains: [],
    imap: { host: '', port: 993, secure: true, rejectUnauthorized: true },
    smtp: { host: '', port: 465, secure: true, rejectUnauthorized: true },
    auth: 'password',
    direct: true,
    hint: {
      en: 'Point IMAP and SMTP at your own server; uncheck TLS verification only for a self-signed local bridge.',
      zh: '自行填写 IMAP/SMTP 地址；仅在对端是自签名本地桥接时才关闭 TLS 校验。',
    },
  },
}

/** Provider ids in display order — an explicit list, because integer-like keys
 *  ("163", "126") would otherwise sort ahead of Gmail in `Object.keys`. */
export const PROVIDER_IDS = [
  'gmail', 'outlook', 'icloud', 'yahoo', 'proton',
  '163', '126', 'qq', 'exmail', 'aliyun', 'sina', 'sohu', '139', '189', '188',
  'fastmail', 'zoho', 'yandex', 'aol', 'gmx', 'webde', 'mailcom', 'mailru',
  'naver', 'daum', 'titan', 'orange', 'tonline', 'seznam', 'wp',
  'custom',
]

/**
 * Guess a provider from the address domain.
 * @param {string} email address
 * @returns {string} provider id, `custom` when unknown
 */
export function guessProvider(email) {
  const domain = String(email ?? '').toLowerCase().split('@')[1] ?? ''
  if (domain === '') return 'custom'
  for (const id of PROVIDER_IDS) {
    const preset = PROVIDERS[id]
    if (preset.domains.some(candidate => domain === candidate || domain.endsWith(`.${candidate}`))) return id
  }
  return 'custom'
}

/**
 * Build the endpoint pair for one account, layering explicit overrides from
 * the login form over the provider preset.
 * @param {string} providerId preset id
 * @param {{imap?: Partial<Endpoint>, smtp?: Partial<Endpoint>}} [overrides] user values
 * @returns {{imap: Endpoint, smtp: Endpoint}} endpoints
 */
export function resolveEndpoints(providerId, overrides = {}) {
  const preset = PROVIDERS[providerId] ?? PROVIDERS.custom
  const merge = (base, patch) => {
    const next = { ...base }
    for (const [key, value] of Object.entries(patch ?? {})) {
      if (value === undefined || value === null || value === '') continue
      if (key === 'port') next.port = Number(value)
      else if (key === 'secure' || key === 'starttls' || key === 'rejectUnauthorized' || key === 'sendId') next[key] = Boolean(value)
      else next[key] = String(value)
    }
    return next
  }
  return {
    imap: merge(preset.imap, overrides.imap),
    smtp: merge(preset.smtp, overrides.smtp),
  }
}

/**
 * Validate an endpoint pair before it is used.
 * @param {{imap: Endpoint, smtp: Endpoint}} endpoints endpoints
 * @returns {string[]} problems (empty when usable)
 */
export function validateEndpoints(endpoints) {
  const problems = []
  if (endpoints.imap.host === '') problems.push('IMAP 服务器地址为空')
  if (endpoints.smtp.host === '') problems.push('SMTP 服务器地址为空')
  for (const [name, endpoint] of Object.entries(endpoints)) {
    if (!Number.isInteger(endpoint.port) || endpoint.port <= 0 || endpoint.port > 65_535) {
      problems.push(`${name.toUpperCase()} 端口无效: ${String(endpoint.port)}`)
    }
    if (endpoint.secure === true && endpoint.starttls === true) {
      problems.push(`${name.toUpperCase()} 不能同时启用隐式 TLS 与 STARTTLS`)
    }
  }
  return problems
}
