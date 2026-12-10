---
title: "拖一下就加密：把资料只发给该看的人"
date: 2026-12-10T09:45:12+08:00
description: "一个拖拽即加密的小工具：文件夹拖上去，用日期当密码压成连文件名都加密的 7z。用法、边界与改密码的原理。"
tags: ["工具", "加密", "压缩"]
categories: ["技术"]
draft: false
---

评审资料、标书、报名表、工资表这类东西，压缩一下发出去，等于把文件清单摊在明处。这个工具把文件夹拖上去就得一个加了密的 7z，没有密码的人连里面有几个文件都看不到。

<p>工具本体在 <a href="https://wenyichao.duckdns.org:8080/yfajtzeuo179u8/folder-encrypt/">软件推荐</a> 里，exe 和这份 PDF 的副本放在同一个目录，绿色免安装，11.8 MB。</p>

<p>文件 284 KB、4 页，浏览器里能直接翻，<a href="folder-encrypt.pdf">也可以下载下来看</a>。</p>

<object data="folder-encrypt.pdf" type="application/pdf" width="100%" height="920" style="border:1px solid #d7dde7;border-radius:8px;">
  <p>浏览器没能直接显示，<a href="folder-encrypt.pdf">点这里下载 PDF</a>。</p>
</object>

<p>LaTeX 源文件：<a href="folder-encrypt-src.zip">folder-encrypt-src.zip</a>（解压后在空目录里 xelatex 跑两遍即可）。</p>

四页 A4，讲的是同一个意思：把默认动作改一下，发错群、转错人的损失就止步于「打不开」。
