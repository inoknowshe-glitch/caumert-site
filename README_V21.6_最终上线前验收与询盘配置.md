# CAUMERT V21.6 上线前最终验收与询盘配置

## 统一 Logo
全站统一引用 `assets/caumert-logo-original.svg`。该文件由用户本轮重新上传的 SVG 原样覆盖，SHA-256 与上传文件一致。桌面端、移动端、型号页、目录页、行业页、技术参考页及旧模板页统一显示同一原始彩色 SVG。

## 询盘路由
- 产品型号、尺寸、价格询价 → quote@caumert.com
- 销售、经销、批发合作 → sales@caumert.com
- 技术资料、质量、售后 → support@caumert.com
- 出口、运输、物流 → export@caumert.com
- 商务合作、管理联系 → stanley@caumert.com
- 一般咨询 → info@caumert.com

联系表单主路径 POST 到 `/contact/send.php`。该 PHP 端点用服务器 `mail()` 发送，收件人由服务端白名单决定，客户邮箱设为 Reply-To；含字段校验、来源域检查、honeypot 和每 IP 每 15 分钟 20 次的简单频率限制。所有 32,741 个 HTML 页面都接入统一询盘链接脚本和界面精修样式。

**自动邮件前提：** 主机必须运行 PHP 8+ 并启用 `mail()`，并允许站点服务器使用 `info@caumert.com` 作为发件地址。可以通过环境变量 `CAUMERT_MAIL_FROM` 覆盖为该域名下经过主机验证的发件地址。建议在主机配置 SPF、DKIM、DMARC。PHP `mail()` 返回成功只代表主机 MTA 接收，不代表收件箱最终投递。

如果主机是纯静态托管或禁用 PHP，页面会提供两个备用动作：WhatsApp 预填消息（+86 151 3893 1880）和按询盘类型路由的 mailto 草稿。客户需在 WhatsApp 或邮件客户端中自行点击发送；没有把用户点击伪装成服务器已发送。

## 路由说明
不同业务类别映射至用户提供的邮箱：报价至 quote；销售/经销至 sales；技术/质量至 support；出口运输至 export；商务管理至 stanley；一般信息至 info。前端下拉框可修改路由；服务端不接受任意外部收件地址。

## 本轮界面优化
- 降低公共卡片、表单和章节容器的边框感，以留白和浅色层次替代硬分割。
- 为按钮、导航、输入框加入轻量悬停、点击反馈与焦点样式。
- 增加触控目标最小尺寸、横向滚动惯性与滚动捕捉辅助。
- 保留 prefers-reduced-motion。
- 统一所有旧版标题栏 Logo。

## 验收边界
本次已执行静态文件检查、全站 HTML 结构检查、JS 语法检查、PHP 语法检查、型号 URL/Canonical/Logo 引用与数据文件检查。当前运行环境禁止 Chromium 导航本地 HTTP 和 file URL（ERR_BLOCKED_BY_ADMINISTRATOR），因此无法在此处真实执行浏览器点击、滑动、触摸或视觉截图；也无法验证生产主机的 PHP mail() 最终投递。正式部署后应在实际域名完成一次桌面与手机的真人点测，并向六个收件组各发一封测试邮件。
