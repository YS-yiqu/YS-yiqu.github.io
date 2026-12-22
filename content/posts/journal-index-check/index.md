---
title: "怎么查期刊是不是SCI、EI、中文核心"
date: 2026-12-22T15:10:00+08:00
lastmod: 2026-12-22T15:58:00+08:00
description: "查期刊收录，别只问知网。SCIE看Master Journal List，EI看Compendex来源清单，北大核心看《中文核心期刊要目总览》，CSSCI、CSCD、科技核心各有官网。文首可按刊名查它在本站哪份目录里；文末附原文的21份历年PDF和北大核心2023名录。"
tags: ["期刊", "SCI", "EI", "中文核心", "文献检索"]
categories: ["学习"]
draft: false
---

<link rel="stylesheet" href="journal-search.css">

投稿、评职称、报奖时，常会碰到“期刊是不是SCI/EI/中文核心”这个问题。这三样不是一套高低等级，也没有哪一个网站能一次查全。SCI、EI是国际检索数据库，中文核心通常指北京大学图书馆的《中文核心期刊要目总览》。查之前还要记住：查期刊和查一篇具体论文，是两件事。

下面按北京师范大学珠海校区图书馆《核心期刊指南》（2025年7月10日）的框架整理。原文以“去哪里查”为主，我补了知网、ESCI和版本时间的提醒；原文附带的21份历年目录PDF也都下载到了本站。文首另加了一个站内检索，可以输入刊名看它在本站哪份目录里命中；为补上原指南没有提供的北大核心名录，我还放入了2023年版的完整名录Excel。

## 先查一本刊

<div class="jsearch" id="journal-search">
  <form class="jsearch-form" role="search" action="" method="get">
    <label class="jsearch-label" for="journal-search-input">输入期刊名</label>
    <div class="jsearch-controls">
      <input class="jsearch-input" id="journal-search-input" name="q" type="search" autocomplete="off" spellcheck="false" placeholder="例如：核电子学与探测技术">
      <button class="jsearch-button" id="journal-search-button" type="submit" disabled>查一下</button>
    </div>
  </form>
  <p class="jsearch-hint">输入完整刊名或其中几个字，按回车或点“查一下”。试一下：<button class="jsearch-example" type="button" data-q="核电子学与探测技术">核电子学与探测技术</button>。</p>
  <p class="jsearch-hint">检索范围是本站22份目录文件（21份历年PDF＋2023年版北大核心名录Excel）。未命中不等于不是核心期刊，现行收录还要按下面的官方入口核对。</p>
  <p class="jsearch-status" id="journal-search-status" role="status">正在载入目录索引…</p>
  <noscript><p class="jsearch-empty">站内检索需要启用JavaScript；也可以直接往下翻目录文件。</p></noscript>
  <div class="jsearch-output" id="journal-search-output">
    <p class="jsearch-summary" id="journal-search-summary" aria-live="polite"></p>
    <div class="jsearch-results" id="journal-search-results"></div>
  </div>
</div>

<script src="journal-search.js" defer></script>

## 查期刊收录，认准官方入口

**SCI。** 现在通常指科睿唯安Web of Science核心合集里的SCIE（Science Citation Index Expanded）。在[Master Journal List](https://mjl.clarivate.com/home)输入刊名、刊名关键词或ISSN，看查询结果里有没有Science Citation Index Expanded。SCIE是期刊索引，不是单篇论文的等级。ESCI也在Web of Science核心合集里，但ESCI不等于SCIE；自2023年JCR起ESCI也有影响因子，不能凭“有影响因子”判断是不是SCI。

**EI。** 现在通常指爱思唯尔Engineering Village平台上的Compendex。到[Compendex页面](https://www.elsevier.com/products/engineering-village/databases/compendex)点“View source list”，下载最新的来源清单查刊名即可。它收录期刊、会议论文集、学位论文、标准等，所以具体论文还要看Engineering Village记录里的Document type：Journal article是期刊论文（常记作JA），Conference article是会议论文（常记作CA）。单位要求“EI期刊论文”时，一般只算前者。

**中文核心。** 通常指北京大学图书馆的《中文核心期刊要目总览》，也就是“北大核心”。[项目官网](http://hxqk.lib.pku.edu.cn/)目前正式出版的最新版是2023年版（第10版，2024年3月出版）。截至2026年12月22日，官网显示2026年版还在专家定性评审信息分析汇总阶段。官网也说明，这项成果以印刷图书出版，网上流传的版本不是项目组发布的。要核对就找正式出版的2023年版或图书馆馆藏，等2026年版正式出版后再按单位要求换版。

**其他几种“核心”也别混。** [CSSCI（南大核心）](https://cssrac.nju.edu.cn/)主要面向人文社会科学；[CSCD](http://sciencechina.cn/select)是中国科学引文数据库，偏自然科学；中国科技核心期刊（CSTPCD，中国科技论文统计源期刊）由中国科学技术信息研究所发布，每年调整。它们和“北大核心”不是同一个目录。

原文列出的入口里，CSCD旧地址已经打不开，这里换成了CSCD当前的来源期刊页面；科技核心改为[中国科学技术信息研究所官网](https://www.istic.ac.cn/)的年度目录入口。各家的清单都会更新，尽量从官网进，不要只收藏一份旧Excel。

## 知网能不能查

能，适合当快速筛查的入口。在[知网出版物检索（期刊导航）](https://navi.cnki.net/knavi/)输入刊名，期刊主页一般会标出“北大核心”“CSSCI”等收录标签。能一眼看到线索，省去翻目录。

但知网标签是数据库自己标注的，不是北大项目组正式发布的目录；对SCI、EI来说，知网页面也不能替代官方数据库。最终报材料，中文核心按《中文核心期刊要目总览》相应版本核对，SCI和EI按上面各自的官网核对。

## 期刊被收录，不等于这篇论文能被检索到

原文末尾专门提醒过：那些查询方法只能查某本期刊是否被相应检索工具收录，不能证明某一篇文章被检索到了。要证明论文，需到对应数据库按题名、作者或DOI检索；新发表的论文还可能有收录滞后。EI会议论文则要额外确认本届会议、这一卷和本人这篇是否在库里。

## 原文附带的历年目录PDF

下面21份PDF是《核心期刊指南》页面所附的历年目录，已从原链接下载并原样放到本站，文件名换成了便于链接的英文。它们只是历年版本，不能拿2016年的目录判断2026年是否仍是核心；具体用哪一版，以单位要求为准。

另外补入了[《中文核心期刊要目总览》2023年版完整名录（Excel）](pkucore-2023.xlsx)，共1987种，按分类排列。这份补充名录不来自原指南，用于站内检索和核对；2023年版的正式出版物是纸本图书。

**CSSCI来源期刊目录**

- [CSSCI（2021～2022）来源期刊目录](cssci-2021-2022.pdf)
- [CSSCI（2017～2018）来源期刊目录](cssci-2017-2018.pdf)
- [CSSCI（2014～2016）来源期刊目录](cssci-2014-2016.pdf)

**中国科学引文数据库（CSCD）来源期刊列表**

- [2023～2024年度](cscd-2023-2024.pdf)
- [2021～2022年度](cscd-2021-2022.pdf)
- [2019～2020年度](cscd-2019-2020.pdf)
- [2017～2018年度](cscd-2017-2018.pdf)
- [2015～2016年度](cscd-2015-2016.pdf)

**中国科技核心期刊目录（CSTPCD）**

- 2023年：[社会科学卷](cstpcd-2023-social-science.pdf)、[自然科学卷](cstpcd-2023-natural-science.pdf)
- 2022年：[社会科学卷](cstpcd-2022-social-science.pdf)、[自然科学卷](cstpcd-2022-natural-science.pdf)
- [2021年版](cstpcd-2021.pdf)
- 2020年：[社会科学卷](cstpcd-2020-social-science.pdf)、[自然科学卷](cstpcd-2020-natural-science.pdf)
- 2018年：[社会科学卷](cstpcd-2018-social-science.pdf)、[自然科学卷](cstpcd-2018-natural-science.pdf)
- 2017年：[社会科学卷](cstpcd-2017-social-science.pdf)、[自然科学卷](cstpcd-2017-natural-science.pdf)
- 2016年：[社会科学卷](cstpcd-2016-social-science.pdf)、[自然科学卷](cstpcd-2016-natural-science.pdf)

> 来源：北京师范大学珠海校区图书馆[《核心期刊指南》](https://library.bnuzh.edu.cn/kyzc/hxqkzn/index.htm)（2025-07-10）。原文附带的PDF目录已镜像到本站；本文按原文结构重新组织，并补充了知网查询、ESCI、版本时间及入口更新。核对依据：[科睿唯安期刊遴选说明](https://clarivate.com/academia-government/zh/scientific-and-academic-research/research-discovery-and-referencing/web-of-science/web-of-science-core-collection/editorial-selection-process/journal-evaluation-process-selection-criteria/)、[Clarivate 2023 JCR说明](https://clarivate.com/academia-government/blog/clarivate-announces-changes-to-the-2023-journal-citation-reports-release/)、[北大核心官网](http://hxqk.lib.pku.edu.cn/)、[北大核心FAQ](http://hxqk.lib.pku.edu.cn/faq/)、[CSCD来源期刊](http://sciencechina.cn/select)。

查收录，先看单位认哪一版，再去对应官网核对；知网可以帮忙找线索，但最后的依据要落在官方目录或数据库记录上。
