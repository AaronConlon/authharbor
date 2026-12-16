# AuthHarbor

[English](README.md) | [简体中文](README.zh-CN.md)

为当前站点保存和切换浏览器登录快照的 Chrome 扩展，适合需要使用不同角色和测试账号的开发者。

[官网](https://authharbor.i5lin.top) · [下载](https://github.com/AaronConlon/authharbor/releases/latest) · [隐私政策](https://authharbor.i5lin.top/privacy.html)

## 安装

1. 从 [Releases](https://github.com/AaronConlon/authharbor/releases/latest) 下载并解压扩展 ZIP，或克隆本仓库。
2. 在 Chrome 打开 `chrome://extensions`，启用「开发者模式」。
3. 点击「加载已解压的扩展程序」，选择解压后的目录，或仓库中的 `extension` 目录。
4. 打开 HTTP(S) 页面并点击 AuthHarbor 图标。

## 使用

登录账号后，输入名称并点击「保存」。同一 origin 可以保存多份记录；点击「切换」会替换当前页面的存储和匹配的 Cookie，然后刷新页面。支持重命名和删除；更新快照时可删除旧记录后重新保存。

记录按完整 origin 区分，包括协议、域名或 IP 和端口。例如 `http://localhost:3000` 与 `http://localhost:3001` 分开保存。Cookie 本身不按端口隔离，父域 Cookie 也可能影响其他子域。

## 隐私与限制

- 快照保存在当前浏览器配置文件的 `chrome.storage.local` 中，可能包含 token 和 HttpOnly Cookie 等敏感凭据；请只在可信设备使用。
- 只保存当前顶层页面的 localStorage、sessionStorage，以及当前 URL 匹配的 Cookie；不包含其他路径专属 Cookie、iframe 存储、IndexedDB、Cache Storage 或服务端状态。
- sessionStorage 仅作用于当前标签页；服务端会话过期或失效后，旧快照不一定仍然有效。
- 切换包含多项浏览器操作，失败时会尝试恢复原状态，但不保证在所有情况下回滚成功。

## 项目结构

- `extension/`：Chrome 扩展及 ZIP 内容。
- `website/`：Cloudflare Worker 和官网。
- `assets/`：品牌素材。
- `store/`：Chrome Web Store 发布素材。

## 官网部署

在 `website/` 运行 `npx wrangler dev` 或 `npx wrangler deploy`。在 `website/wrangler.jsonc` 设置 `SLOKIT_TRACKING_ID` 后启用统计；在 Slokit 创建应用专属反馈凭证后，运行 `npx wrangler secret put SLOKIT_FEEDBACK_TOKEN`。不要将凭证提交到仓库。相应配置完成前，统计和反馈功能不可用。
