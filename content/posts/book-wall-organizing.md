---
title: "把书柜整理成一面能查的墙：上墙、分年、找封面、标位置"
date: 2026-11-29T10:45:00+08:00
lastmod: 2026-11-29T10:45:00+08:00
description: '四十本书散在北京顺义、房山和湖北武穴。书柜要做的是回答两个问题：这本我看过没有，它现在放在哪儿。为此定了四件事——只把读过的放上墙、按出版年份分组、封面优先找官方图、每本标存放地。'
tags: ["书籍墙", "Hugo", "整理方法", "封面"]
categories: ["技术"]
draft: false
---

书一多，先乱的不是书架，是记忆。同一本书买过两次，看见封面才想起「这本我读过」，想找一本又得先回忆它放在哪个城市。所以我给书柜做了一面网页：上面那层是看过的书，下面按年份排全部藏书，每一本都标着它现在在哪儿。

这套整理方式前后改了四轮，最后剩下的就是四件事：只把读过的放上墙、按出版年份分组、封面优先用官方图、每本标注存放地。加上检索和筛选，四十本书在手机上也能三秒钟找到。

## 先分清「看过」和「有」

最早的版本是把所有书都摊在墙上，好看，但没用。四十本书里我只读过两本，剩下的摊上去只会让墙变成一份藏书目录——而藏书目录我用不上，我需要的是「我读过什么、当时怎么想」。

所以现在分两层。封面墙只放标了 `read` 的书，读完一本加一本，鼠标停上去能看到评分和出版信息；电子书柜放全部藏书，按年份排，没读过的也在里面。页头一行写「读过 2 本 · 书架上共 40 本」，两个数字分开，一眼能看出这面墙的含金量。

这条规则是我自己定的，也是我认为整件事里最值得坚持的一条：墙是记录，柜是库存。混在一起，两边都不成立。

## 按出版年份分组，不按买回来的顺序

电子书柜一年一组，最近的年份在最上面，组头写年份和本数。现在四十本书摊成十二组，从 2025 一路排到 2005。

为什么按出版年而不按入库时间：找书的时候，人记得住的是「这本大概是二〇二四年出的」，记不住「我是什么时候把它放进柜子的」。按年份排还有额外的好处，同一年的书挤在一起，能看出那一年自己在读什么——2024 年那组现在有十四本，其中七本是《一人之下》的七册。

技术上没什么花招，把页面按年份排一次序、去重成年份数组，再逐年渲染一组格子就行。倒是踩过一个坑：Hugo 的 `GroupByParam` 在这个 section 的 `.Pages` 上返回空组，墙直接渲染成零本，最后改成手写去重才正常。

## 封面先找官方的，找不到才自己拍

封面是这本书的门面，随便糊一张宣传图或者截歪的照片，整面墙就不像自己的了。所以封面按固定顺序取：豆瓣、孔夫子旧书网、电商核对版本，最后才是自己拍。

豆瓣的图有两种，平封面直接用，立体书影要先「拍平」——在白底上取书体的四个极点，左边沿上下边往里推约一成去掉书脊，再做透视变换拉成二比三。同一套模板的书，比例一次量好就能批量套用。

豆瓣没有条目、或者主图根本不是封面的时候，去孔夫子旧书网。它的书目接口不需要登录，按书名、作者或者 ISBN 都能查，返回里有出版社、出版日期、定价和书影。有几本书的豆瓣主图是「名厨天团」那种宣传合成图，就是靠这一步换成了真封面。

电商（当当、京东、淘宝）我只用来核对版本，不用来取图。原因很实际：这套 2024 年浙江人民出版社的《魔戒》全网只有「全三册」套装，单册不单独上架，所以第一册还能用套装条目的主图，第二、三册网上根本没有官方图，只能自己拍。淘宝要登录态，京东的搜索页直接返「当前人数过多」，在这上面耗时间不值。

自己拍也有一套做法：手机正上方拍，按书面四角做透视校正，再四边往里收到封面边框。桌面、书脊、书沿、反光的白边一律算多余——第一版没做这一步，卡片上能看见半张木桌，很难看。

现在四十本的封面里，三十二张来自豆瓣，两张来自孔夫子，六张是自己拍的（两本作文选、《最漫画》二〇〇九年四月号、《三点半开哨》、《瓦尔登湖》和《魔戒》第二、三册）。

## 每本书都写了它在哪

书散在三地，这是新增「存放地」字段的直接原因：北京顺义二十一本、北京房山两本（魁拔那一套），湖北武穴十七本。

卡片悬停的浮层里，出版信息下面多一行带图钉的地点；详情页写「存放：湖北省武穴市」。柜头下面还有一排筛选胶囊：全部 40、房山 2、顺义 21、武穴 17，点一次只看那个地方的书，再点一次取消。它和关键词检索是叠加关系——先点「顺义」，再搜「一人之下」，出七本。

写起来只是一个 front matter 字段，麻烦的是别忘了填。所以我把「每本必填存放地」写进了整理流程，新到一批书按他说的地址填，不默认沿用上一批。

## 检索和筛选都在前端做

四十本书不值得建索引，页面上每个格子带一个 `data-k`，内容是书名、作者、出版社、年份、版次拼起来的小写串，输入框里打什么就在这串里做子串匹配。没命中的格子隐藏，整组都没命中的年份组一起收起，右上角显示命中几本，按 Esc 清空。

这里有个容易漏的点：系列名要写进「版次」字段。《冒险小虎队》的书名里没有「冒险小虎队」四个字，不写进版次，搜这个名字一本都搜不出来——当时以为是检索坏了，其实是数据没写全。

## 一张图看完上墙流程

<svg viewBox="0 0 780 1010" width="100%" role="img" aria-label="书籍上墙流程" style="max-width:100%;height:auto;font-family:inherit">
<defs>
<marker id="bwArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
  <path d="M0,1 L9,5 L0,9 z" fill="#9bb4cc"/>
</marker>
</defs>
<rect x="100.0" y="24" width="300" height="56" rx="10" fill="#f7fbff" stroke="#cfe3f7" stroke-width="1.4"/>
<text x="250.0" y="46.7" text-anchor="middle" font-size="14" font-weight="400" fill="#2f3742">过一段时间收拾书柜</text>
<text x="250.0" y="66.7" text-anchor="middle" font-size="12" font-weight="400" fill="#7a8699">一本一本过，没上过墙的挑出来</text>
<line x1="250.0" y1="80.0" x2="250.0" y2="100.0" stroke="#9bb4cc" stroke-width="1.6" marker-end="url(#bwArrow)"/>
<rect x="100.0" y="100" width="300" height="56" rx="10" fill="#f7fbff" stroke="#cfe3f7" stroke-width="1.4"/>
<text x="250.0" y="122.7" text-anchor="middle" font-size="14" font-weight="400" fill="#2f3742">手机拍照：一本一张，正对封面</text>
<text x="250.0" y="142.7" text-anchor="middle" font-size="12" font-weight="400" fill="#7a8699">反光就换个角度，别用斜着拍的</text>
<line x1="250.0" y1="156.0" x2="250.0" y2="176.0" stroke="#9bb4cc" stroke-width="1.6" marker-end="url(#bwArrow)"/>
<rect x="100.0" y="176" width="300" height="62" rx="10" fill="#fff8e6" stroke="#eec96b" stroke-width="1.4"/>
<text x="250.0" y="201.7" text-anchor="middle" font-size="14" font-weight="400" fill="#2f3742">AI 识图：读出书名、作者、出版社、版次</text>
<text x="250.0" y="221.7" text-anchor="middle" font-size="12" font-weight="400" fill="#7a8699">认不准的我来核对一眼</text>
<line x1="250.0" y1="238.0" x2="250.0" y2="262.0" stroke="#9bb4cc" stroke-width="1.6" marker-end="url(#bwArrow)"/>
<path d="M 250.0 260.0 L 386.0 306.0 L 250.0 352.0 L 114.0 306.0 Z" fill="#ffffff" stroke="#2d8cf0" stroke-width="1.6"/>
<text x="250.0" y="311.0" text-anchor="middle" font-size="14" fill="#2f3742">豆瓣有这条目吗</text>
<path d="M 386 306 H 470" fill="none" stroke="#9bb4cc" stroke-width="1.6" marker-end="url(#bwArrow)"/>
<text x="428" y="298" text-anchor="middle" font-size="12.5" fill="#7a8699">没有</text>
<rect x="476.0" y="274" width="272" height="64" rx="10" fill="#f7fbff" stroke="#cfe3f7" stroke-width="1.4"/>
<text x="612.0" y="300.8" text-anchor="middle" font-size="13" font-weight="400" fill="#2f3742">→ 孔网书目接口补</text>
<text x="612.0" y="319.8" text-anchor="middle" font-size="11" font-weight="400" fill="#7a8699">出版社、年份、定价、书影</text>
<path d="M 612.0 338 V 372 H 250.0" fill="none" stroke="#9bb4cc" stroke-width="1.6" marker-end="url(#bwArrow)"/>
<line x1="250.0" y1="352.0" x2="250.0" y2="396.0" stroke="#9bb4cc" stroke-width="1.6" marker-end="url(#bwArrow)"/>
<rect x="100.0" y="396" width="300" height="66" rx="10" fill="#f7fbff" stroke="#cfe3f7" stroke-width="1.4"/>
<text x="250.0" y="423.8" text-anchor="middle" font-size="13" font-weight="400" fill="#2f3742">取详情：作者、年份、页数</text>
<text x="250.0" y="442.8" text-anchor="middle" font-size="11" font-weight="400" fill="#7a8699">评分、简介，顺手存下豆瓣链接</text>
<line x1="250.0" y1="462.0" x2="250.0" y2="482.0" stroke="#9bb4cc" stroke-width="1.6" marker-end="url(#bwArrow)"/>
<rect x="100.0" y="482" width="300" height="76" rx="10" fill="#f7fbff" stroke="#cfe3f7" stroke-width="1.4"/>
<text x="250.0" y="514.8" text-anchor="middle" font-size="13" font-weight="400" fill="#2f3742">找封面：豆瓣官方图 → 孔网书影</text>
<text x="250.0" y="533.8" text-anchor="middle" font-size="11" font-weight="400" fill="#7a8699">→ 电商核对版本 → 都没有就自己拍</text>
<text x="250.0" y="572" text-anchor="middle" font-size="12" fill="#7a8699">实拍按四角透视校正，桌面、书脊、白边都裁掉</text>
<line x1="250.0" y1="582.0" x2="250.0" y2="606.0" stroke="#9bb4cc" stroke-width="1.6" marker-end="url(#bwArrow)"/>
<path d="M 250.0 606.0 L 386.0 650.0 L 250.0 694.0 L 114.0 650.0 Z" fill="#ffffff" stroke="#2d8cf0" stroke-width="1.6"/>
<text x="250.0" y="655.0" text-anchor="middle" font-size="14" fill="#2f3742">这本读过没有</text>
<path d="M 114 650 H 60 V 706" fill="none" stroke="#9bb4cc" stroke-width="1.6" marker-end="url(#bwArrow)"/>
<path d="M 386 650 H 620 V 706" fill="none" stroke="#9bb4cc" stroke-width="1.6" marker-end="url(#bwArrow)"/>
<text x="74" y="640" text-anchor="middle" font-size="12.5" fill="#7a8699">读过</text>
<text x="404" y="640" text-anchor="middle" font-size="12.5" fill="#7a8699">没读过</text>
<rect x="30.0" y="706" width="236" height="64" rx="10" fill="#eef8f0" stroke="#8ccf8c" stroke-width="1.4"/>
<text x="148.0" y="732.8" text-anchor="middle" font-size="13" font-weight="600" fill="#2f3742">上封面墙</text>
<text x="148.0" y="751.8" text-anchor="middle" font-size="11" font-weight="400" fill="#7a8699">read 写日期，进本周/本月/今年</text>
<rect x="495.0" y="706" width="250" height="64" rx="10" fill="#f7fbff" stroke="#cfe3f7" stroke-width="1.4"/>
<text x="620.0" y="732.8" text-anchor="middle" font-size="13" font-weight="600" fill="#2f3742">只进电子书柜</text>
<text x="620.0" y="751.8" text-anchor="middle" font-size="11" font-weight="400" fill="#7a8699">按出版年份排队，标「暂无评分」</text>
<path d="M 148 770 V 800 H 250.0" fill="none" stroke="#9bb4cc" stroke-width="1.6"/>
<path d="M 620 770 V 800 H 250.0" fill="none" stroke="#9bb4cc" stroke-width="1.6"/>
<line x1="250.0" y1="800.0" x2="250.0" y2="820.0" stroke="#9bb4cc" stroke-width="1.6" marker-end="url(#bwArrow)"/>
<rect x="100.0" y="820" width="300" height="62" rx="10" fill="#f7fbff" stroke="#cfe3f7" stroke-width="1.4"/>
<text x="250.0" y="845.8" text-anchor="middle" font-size="13" font-weight="400" fill="#2f3742">写 place：这本书现在在哪儿</text>
<text x="250.0" y="864.8" text-anchor="middle" font-size="11" font-weight="400" fill="#7a8699">顺义 / 房山 / 武穴，筛选用</text>
<line x1="250.0" y1="882.0" x2="250.0" y2="902.0" stroke="#9bb4cc" stroke-width="1.6" marker-end="url(#bwArrow)"/>
<rect x="100.0" y="902" width="300" height="56" rx="10" fill="#f7fbff" stroke="#cfe3f7" stroke-width="1.4"/>
<text x="250.0" y="934.3" text-anchor="middle" font-size="13" font-weight="400" fill="#2f3742">本地构建 → 推送 → 线上点数验收</text>
<line x1="250.0" y1="958.0" x2="250.0" y2="972.0" stroke="#9bb4cc" stroke-width="1.6" marker-end="url(#bwArrow)"/>
<rect x="175.0" y="972" width="150" height="34" rx="17" fill="#2d8cf0"/>
<text x="250.0" y="994" text-anchor="middle" font-size="14" font-weight="600" fill="#fff">上墙</text>
</svg>

左边是主路径，右边两条是岔路：豆瓣没有条目就去孔网补数据，读过与没读过分成「上墙」和「只进书柜」两条。

图最上面那两步，是我准备固定下来的做法：过一阵子收拾书柜，一本一本拿起来拍一张，书名、作者、出版社、版次交给 AI 识图去认，认不准的再核一眼。后面的规则一条都不改——豆瓣取详情、封面按四级顺序找、读过才上墙、最后写存放地。也就是说，下次整理书柜我要做的只有两件事：拍照和拍板；中间的取数、裁图、建条目、构建、验收都可以交给程序跑。

## 这套流程现在固定成七步

从拿到一本书到它出现在网页上，现在是这么走的：豆瓣查条目、取详情与封面；豆瓣没有就查孔夫子；电商核对是不是这个版本；网上确实没有就自己拍，拍完做透视校正、只留封面本体；建目录写条目，填上存放地；本地构建，翻一遍墙和柜；推送上线，再用浏览器点数验收。

一本书从查到上墙，十分钟左右。真正花时间的从来不是技术，是「这本书到底算不算读过」「封面这张是不是这本书」这类判断，只能自己拿主意。

书柜整理到最后，整理的不是书，是两件事：我还记得什么，以及它现在在哪儿。
