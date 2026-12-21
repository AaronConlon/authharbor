// Static, trusted copy only. The renderer never interpolates request data.
export const copy = {
  zh: {
    lang: 'zh-CN', locale: 'zh_CN', label: '中文', language: '切换语言',
    title: '轻松切换测试账号', description: '用 AuthHarbor 保存当前站点的登录状态，在 Chrome 里切换多个测试账号。',
    follow: '关注开发者', how: '使用方法', feedback: '反馈', privacy: '隐私政策', install: '添加至 Chrome',
    tagline: '开发者的 Chrome 扩展', headline: '少一点重复登录，', emphasis: '多一点心流。',
    intro: '登录一次，保存账号。下次测试不同权限时，直接切换角色。',
    note: '免费 · 开源 · 登录记录保存在本机', preview: 'AuthHarbor 中文界面，展示四个测试账号和切换按钮',
    guide: '在同一站点切换角色', steps: [
      ['保存账号', '登录后打开插件，输入账号名称，点击保存图标。'],
      ['添加其他角色', '登录另一个账号，重复保存。用角色命名，方便区分。'],
      ['切换账号', '点击账号旁的双箭头并确认。页面刷新后即可继续测试。']
    ],
    scope: '记录按协议、域名和端口区分。部分 Cookie 可能跨端口或子域生效。',
    start: '在 Chrome 中使用', instructions: '安装后，将 AuthHarbor 固定到工具栏。请仅在可信设备上保存登录凭据。',
    contact: '使用中有问题？', prompt: '欢迎分享建议。请勿填写密码、令牌或其他敏感信息。',
    nickname: '昵称', optional: '选填', email: '邮箱', message: '反馈内容', send: '发送反馈', home: '首页'
  },
  en: {
    lang: 'en', locale: 'en_US', label: 'English', language: 'Change language',
    title: 'Switch test accounts in Chrome', description: 'Save sign-ins for each site and switch between test accounts in Chrome with AuthHarbor.',
    follow: 'Follow developer', how: 'How it works', feedback: 'Feedback', privacy: 'Privacy', install: 'Add to Chrome',
    tagline: 'Chrome extension for developers', headline: 'Sign in less.', emphasis: 'Stay in flow.',
    intro: 'Save a session for each account. Switch roles as you test permissions on the same site.',
    note: 'Free · Open source · Sessions stored locally', preview: 'AuthHarbor showing four test accounts and their switch buttons',
    guide: 'Test multiple roles on one site', steps: [
      ['Save an account', 'Sign in, open AuthHarbor, enter an account name and click the save icon.'],
      ['Add another role', 'Sign in with another account and save it too. Use role names to tell them apart.'],
      ['Switch accounts', 'Click the two arrows next to an account and confirm. Keep testing once the page reloads.']
    ],
    scope: 'Sessions are grouped by protocol, host and port. Some cookies apply across ports or subdomains.',
    start: 'Get started in Chrome', instructions: 'Pin AuthHarbor to your toolbar after installing. Only save credentials on devices you trust.',
    contact: 'How can we help?', prompt: 'Tell us what could work better. Leave out passwords, tokens and other sensitive details.',
    nickname: 'Name', optional: 'optional', email: 'Email', message: 'Feedback', send: 'Send feedback', home: 'Home'
  },
  ja: {
    lang: 'ja', locale: 'ja_JP', label: '日本語', language: '言語を変更',
    title: 'テストアカウントを簡単に切り替え', description: 'AuthHarbor でサイトごとにログイン状態を保存し、Chrome でテストアカウントを切り替えられます。',
    follow: '開発者をフォロー', how: '使い方', feedback: 'ご意見', privacy: 'プライバシーポリシー', install: 'Chrome に追加',
    tagline: '開発者向け Chrome 拡張機能', headline: 'ログインを減らし、', emphasis: 'テストに集中。',
    intro: 'アカウントごとにログイン状態を保存。権限をテストするときは、必要な役割に切り替えるだけです。',
    note: '無料 · オープンソース · ログイン情報は端末に保存', preview: '4 つのテストアカウントと切り替えボタンを表示した日本語版 AuthHarbor',
    guide: '同じサイトで複数の権限をテスト', steps: [
      ['アカウントを保存', 'ログイン後に拡張機能を開き、名前を入力して保存アイコンをクリックします。'],
      ['別の役割を追加', '別のアカウントでも同様に保存します。役割を名前にすると見分けやすくなります。'],
      ['アカウントを切り替え', '名前の横にある双方向の矢印をクリックして確定します。再読み込み後にテストを続けられます。']
    ],
    scope: '記録はプロトコル、ホスト、ポートごとに分かれます。Cookie はポートやサブドメインをまたいで共有されることがあります。',
    start: 'Chrome で始める', instructions: 'インストール後、ツールバーに固定してください。ログイン情報の保存は信頼できる端末でのみ行ってください。',
    contact: 'ご意見をお聞かせください', prompt: '改善点や不具合をお知らせください。パスワードやトークンなどの機密情報は入力しないでください。',
    nickname: 'お名前', optional: '任意', email: 'メールアドレス', message: 'ご意見', send: '送信', home: 'ホーム'
  }
};
