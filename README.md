# AuthHarbor

官网：https://authharbor.i5lin.top

无需构建的 Chrome Manifest V3 扩展，用于保存和切换当前站点的登录快照。

## 安装

1. 在 Chrome 打开 `chrome://extensions`，启用「开发者模式」。
2. 选择「加载已解压的扩展程序」，选择本仓库的 `extension` 目录。
3. 打开要使用的 HTTP(S) 页面，点击扩展图标。

## 使用

登录目标账号后，输入名称并点击「保存」。同一 origin 可以保存多份记录；点击「切换」会替换当前页面的 localStorage、sessionStorage 和可见的相关 Cookie，然后刷新页面。支持重命名和删除记录。要更新一份快照，可删除旧记录后重新保存。

记录按完整 origin 区分：协议、域名或 IP、端口均须一致。例如 `http://localhost:3000` 和 `http://localhost:3001` 分开保存。Cookie 的作用域由浏览器决定，不受端口隔离，父域 Cookie 也可能影响其他子域或端口。

## 注意事项

- 快照保存在 `chrome.storage.local`，包含 Cookie 和 token 等敏感凭据；请保护浏览器配置文件，不要在不可信设备使用。
- 只保存当前顶层页面的 localStorage、sessionStorage，以及当前 URL 匹配的 Cookie（含 HttpOnly）；不包含其他路径专属 Cookie、其他 frame 的存储、IndexedDB、Cache Storage 或服务端状态。
- sessionStorage 仅作用于当前标签页；服务端会话过期或账号退出后，旧快照不一定仍然有效。
- 切换涉及多项浏览器操作，失败时会尝试恢复原状态，但无法保证在所有情况下回滚成功。

## 官网开发与部署

官网位于 `website/`，通过 Cloudflare Workers 提供静态资源和反馈 API。安装 Wrangler 后，在该目录运行 `npx wrangler dev` 本地预览，运行 `npx wrangler deploy` 部署。

在 `website/wrangler.jsonc` 设置 Slokit 的 `SLOKIT_TRACKING_ID` 后启用统计；在 Slokit Dashboard 创建对应应用与反馈凭证，再运行 `npx wrangler secret put SLOKIT_FEEDBACK_TOKEN` 配置 Worker secret。不要把凭证写入仓库。反馈凭证未配置时，接口会返回服务不可用；统计 ID 未配置时不会加载统计脚本。
