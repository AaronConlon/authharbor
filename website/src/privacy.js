export const policy = {
  en: `<p>Updated December 19, 2026</p><h2>Extension data</h2><p>When you choose to save a snapshot, AuthHarbor reads the current top-level page's localStorage, sessionStorage and cookies matching the current URL, including HttpOnly cookies. These can contain authentication credentials and other information supplied by the site. Language preference, snapshot names, site origins, timestamps and the captured data are stored in Chrome's local extension storage in your browser profile. AuthHarbor uses them to restore snapshots when you choose to switch accounts.</p><p>The extension does not send snapshots or browsing data to the developer or an analytics service. It does not sell browsing data or share snapshots. When you open the popup, the extension requests the site icon from a.favicon.im using the current hostname. This service receives the hostname and your IP address. The request URL excludes the page path, query, port and login data. The extension skips IP literals, single-label hosts and common local suffixes. Chrome and the operating system manage the local browser profile; other software or people with access to that profile may be able to access the data. You can delete snapshots in the popup or remove the extension and its local data through Chrome.</p>
<h2>Permissions</h2><p>AuthHarbor uses storage to keep snapshots, cookies to read and restore matching cookies, scripting to read and restore the current page's storage, tabs to identify and refresh the active page, and HTTP(S) host access so you can use it on sites and local development servers you select.</p>
<h2>Website</h2><p>The website is hosted by Cloudflare, which processes requests to deliver the site. If feedback is enabled and you submit the feedback form, your nickname (if supplied), email address and feedback are sent to Slokit to process your request. Do not include passwords, tokens or other sensitive data in feedback. If analytics is enabled, the Slokit script collects site-visit information. The extension itself does not load this script.</p>
<h2>Limited Use</h2><p>AuthHarbor's use of information received from Google APIs adheres to the Chrome Web Store User Data Policy, including its Limited Use requirements.</p>
<h2>Contact</h2><p>Questions or requests: <a href="https://github.com/AaronConlon/authharbor/issues">open a GitHub issue</a>. Please do not post credentials or private information in a public issue.</p>`,
  zh: `<p>更新于 2026 年 12 月 19 日</p>
<h2>插件数据</h2>
<p>保存账号时，AuthHarbor 会读取当前顶层页面的 localStorage、sessionStorage 和与当前网址匹配的 Cookie（含 HttpOnly）。这些数据可能包含登录凭据和网站提供的其他信息。语言偏好、账号名称、站点来源、时间戳和快照保存在当前 Chrome 配置文件的扩展存储中。切换账号时，插件会恢复所选快照。</p>
<p>插件不会将快照或浏览数据发送给开发者或分析服务，也不会出售浏览数据或分享快照。打开弹窗时，插件使用站点主机名向 a.favicon.im 请求图标。该服务会收到主机名和请求 IP，图标网址不包含页面路径、查询参数、端口或登录数据。IP 地址、单段主机名和常见本地域名后缀会跳过此请求。</p>
<p>Chrome 和操作系统管理本地配置文件，有权访问该文件的人或软件可能读取这些数据。可以在弹窗中删除记录，或在 Chrome 中移除插件及其本地数据。</p>
<h2>权限</h2><p>storage 用于保存记录，cookies 用于读取和恢复匹配的 Cookie，scripting 用于读取和恢复页面存储，tabs 用于识别和刷新当前标签页。HTTP(S) 主机权限使插件能在你选择的网站和本地开发服务器上运行。</p>
<h2>官网</h2><p>Cloudflare 处理网站请求。启用反馈功能时，提交的昵称（选填）、邮箱和反馈会发送给 Slokit。请勿提供密码、令牌等敏感数据。启用统计后，Slokit 脚本会收集网站访问信息，插件本身不加载该脚本。</p>
<h2>有限使用</h2><p>AuthHarbor 对 Google API 信息的使用遵守 Chrome 应用商店用户数据政策及有限使用要求。</p>
<h2>联系</h2><p>请通过 <a href="https://github.com/AaronConlon/authharbor/issues">GitHub Issues</a> 联系我们。请勿公开凭据或隐私信息。</p>`,
  ja: `<p>更新日 2026年12月19日</p>
<h2>拡張機能のデータ</h2>
<p>アカウントを保存すると、AuthHarbor は現在のトップレベルページの localStorage、sessionStorage、現在の URL に一致する Cookie（HttpOnly を含む）を読み取ります。これらには認証情報やサイトが提供する情報が含まれる場合があります。言語設定、アカウント名、オリジン、日時、スナップショットは Chrome プロフィール内の拡張機能用ストレージに保存され、切り替え時に選択した状態が復元されます。</p>
<p>拡張機能はスナップショットや閲覧データを開発者や分析サービスに送信せず、閲覧データの販売やスナップショットの共有も行いません。ポップアップを開くと、アイコン取得のため a.favicon.im にホスト名を送信します。同サービスにはホスト名と接続元 IP が伝わります。リクエスト URL にページのパス、クエリ、ポート、ログイン情報は含まれません。IP アドレス、単一ラベルのホスト名、一般的なローカルドメインは対象外です。</p>
<p>プロフィールは Chrome と OS が管理します。アクセス権を持つ人やソフトウェアがデータを閲覧できる場合があります。記録はポップアップから削除でき、Chrome から拡張機能とローカルデータを削除することもできます。</p>
<h2>権限</h2><p>storage は記録の保存、cookies は該当 Cookie の読み取りと復元、scripting はページ内の保存データの読み取りと復元、tabs はタブの識別と再読み込みに使います。HTTP(S) のホスト権限は選択したサイトやローカル開発環境での動作に必要です。</p>
<h2>ウェブサイト</h2><p>配信のため Cloudflare がリクエストを処理します。フィードバック機能の利用時には、名前（任意）、メールアドレス、ご意見が Slokit に送信されます。パスワードやトークンなどは入力しないでください。分析が有効な場合、Slokit がサイトの訪問情報を収集します。拡張機能ではこのスクリプトを読み込みません。</p>
<h2>限定使用</h2><p>Google API から取得した情報の使用は、限定使用要件を含む Chrome ウェブストアのユーザーデータポリシーに従います。</p>
<h2>お問い合わせ</h2><p><a href="https://github.com/AaronConlon/authharbor/issues">GitHub Issues</a> でご連絡ください。認証情報や個人情報を公開しないでください。</p>`
};
