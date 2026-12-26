---
title: "HEU KMS Activator：Win11 用之前，先把实时保护关掉"
date: 2026-12-27T00:45:00+08:00
description: "Windows 与 Office 激活工具 HEU KMS Activator v65.0.1：免费绿色，GitHub 4.5 万星。重点：Windows 11 使用前必须先关闭实时保护，否则会被安全中心拦截。"
tags: ["工具", "激活", "Windows"]
categories: ["技术"]
draft: false
---

重装完系统或者换了台旧电脑，Windows 和 Office 的激活经常让人头疼。HEU KMS Activator 是这方面用得比较多的一款免费绿色工具，作者「知彼而知己」，GitHub 上有 4.5 万星。

> **Windows 11 用户先关掉实时保护。** 打开「设置 → 隐私和安全性 → Windows 安全中心 → 病毒和威胁防护」，在「病毒和威胁防护设置」下点「管理设置」，把「实时保护」的开关关掉。不关的话，解压或者运行 exe 时，安全中心可能直接拦截、把文件删掉。激活完成后再把开关打开。

<p>压缩包和两份 PDF 说明都放在 <a href="https://wenyichao.duckdns.org:8080/yfajtzeuo179u8/heu-kms-activator/">软件推荐</a> 里，解压密码 HEU168。</p>

![HEU KMS Activator 主界面](/posts/heu-kms-activator/heu-ui.png)

## 软件信息

- 名称：HEU KMS Activator v65.0.1
- 类型：绿色软件 / 免费软件
- 语言：简体中文 / 繁体中文 / 英文
- 运行环境：Windows XP 及以上
- 解压密码：HEU168

## 能做什么

HEU KMS Activator 用来激活 Windows 和 Office。主界面分「智能激活」「KMS 激活」「数字激活」「OEM 激活」「其他」几页，一般不折腾的话，停在「智能激活」页直接点「开始」就行。

智能激活会先判断 Windows 和 Office 是否已经永久激活，已经激活的会跳过；没激活的，按「数字许可证 / TSForge / KMS38 / KMS」的顺序挑能用的。离线的时候优先 TSForge，联网的时候优先数字许可证。

## 几种激活方式

1. **数字许可证（HWID）**：永久激活，需要联网。支持 Windows 10/11；LTSC 2021/2024 没有数字授权，程序会自动转成 IoT LTSC 再激活。
2. **TSForge**：永久激活，支持 Windows 7～Windows 11（含 ESU）、Office 2013～Office 2024 等，要求版本支持电话激活并由 SPP 托管。
3. **KMS38**：激活到 2038 年，支持 Windows 10/11 的批量版本（含 LTSC）和 Server。
4. **KMS**：180 天一轮，只支持批量授权版本。

## 怎么用

1. Windows 11 先按开头说的关掉实时保护。
2. 解压 `HEU_KMS_Activator_v65.0.1.rar`，密码 HEU168。
3. 运行 `HEU_KMS_Activator_v65.0.1.exe`。
4. 保持默认的「智能激活」页，点「开始」。
5. 等提示完成，把实时保护重新打开。

## 压缩包里有什么

除了本体 exe，还有：

- `更新日志.txt`：每个版本附 MD5 / SHA1 / SHA256，我核对过 v65.0.1 的 exe，SHA256 与日志一致。
- `当前目录添加到WD白名单.cmd` / `当前目录移除WD白名单.cmd`：把当前目录和临时目录加进 Windows Defender 排除项，另一个用于撤销。
- `更新地址：微信公众号.jpg`：作者的公众号二维码。
- 两个 PDF 说明手册在 GitHub 仓库里，也一起放到了 NAS 同一个目录：`HEU_KMS_Activator使用说明手册.pdf`（21 页）和 `HEU_KMS_Activator_v60使用说明.pdf`（26 页）。

## 来源

GitHub：https://github.com/zbezj/HEU_KMS_Activator （最新 release 就是 v65.0.1）

![GitHub 仓库页](/posts/heu-kms-activator/github-page.png)

> 作者在手册里写明：本软件完全免费，仅供学习研究激活原理测试使用；任何个人和组织不得以任何形式出售，请支持微软正版授权。

Win11 上最容易卡住的就是实时保护这一步，先关掉再运行。
