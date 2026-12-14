---
title: "DSH报「当前请求的额度已用尽」：其实是DeepSeek官方API余额不足"
date: 2026-12-15T02:30:00+08:00
description: '在DSH里用DeepSeek官方API跑任务，碰到「本轮运行失败，当前请求的额度已用尽」。它不是上下文超限，也不是限流，而是账户余额用完。记一下这条报错从哪来、怎么区分、怎么处理。'
tags: ["DeepSeek", "DSH", "API", "故障诊断"]
categories: ["技术"]
draft: false
---

用DSH跑任务时，界面上出现了两行字：

> 本轮运行失败
> 当前请求的额度已用尽

我先以为是对接的对话太长，或者DeepSeek在限流，查完发现都不是。这次用的是DeepSeek官方API，真正的原因是账户余额用完了。

## 这两行分别是什么

「本轮运行失败」是DSH对这一轮对话的通用结论，意思是这一轮没有走完，原因看下面那行。

「当前请求的额度已用尽」是DSH给配额类错误准备的统一提示。服务端返回的错误被DSH归为QUOTA（用DeepSeek账号登录时归为ACCOUNT_QUOTA）后，界面就显示这句固定文案，不把服务商的原话直接摆出来。

DeepSeek官方API文档写得很清楚：账号余额不足时返回HTTP 402，处理办法是确认账户余额并到充值页充值。英文文档里这一条写作「402 - Insufficient Balance」。DSH收到的就是这个402，只是在界面上换成了更口语的说法。

我翻了本机DSH的DeepSeek适配层，判断顺序大致是：

```ts
else if (isQuotaExceededError(detail) || status === 402) code = 'QUOTA'
else if (status === 429 || type === 'rate_limit_error') code = 'RATE_LIMIT'
```

也就是说402或错误文字里带quota、balance字样，走额度分支；429才走限流分支；401在更前面单独归为认证错误；上下文超限也在后面单独判断。看到「额度已用尽」，不用怀疑提示词，也不用反复重试，重试还是同一个402。

## 容易混的几种失败

| 看到的现象 | 真正原因 | 怎么办 |
|---|---|---|
| DSH提示「当前请求的额度已用尽」，DeepSeek返回402余额不足 | 账户余额用完 | 充值，或换成有余额的API Key |
| DeepSeek返回429请求速率达到上限，DSH归为RATE_LIMIT | 请求太快、并发或QPS超限 | 等一会儿再试，降低并发 |
| 提示上下文超限（CONTEXT_WINDOW_EXCEEDED） | 单次请求超过模型的上下文窗口 | 压缩会话或开新会话 |
| 提示API Key无效，对应401认证失败 | Key写错或已失效 | 检查和重新填写Key |

最容易误判的是「额度」这两个字：听起来像套餐额度或token额度，其实是账户余额。DeepSeek官方API按用量从余额里扣钱，余额为零，新请求就被402挡住。

## 处理

到DeepSeek开放平台查看余额并充值。充值后不用重启DSH，把刚才那句话重发一次就行，历史对话还在，做到一半的工作可以接着来。如果不想充值，也可以在DSH里换一个还有余额的API Key、模型或提供方，先把这一轮做完。

如果余额花得比预想快，可以去平台的用量明细看看是不是同一个Key还在别处用着。另外，Agent每调用一次工具都要再请求一次模型，一轮对话背后往往有很多次请求，这不属于故障，只是账要算清楚。

> 参考：DeepSeek API文档《错误码》[402余额不足](https://api-docs.deepseek.com/zh-cn/quick_start/error_codes/)；充值页 [platform.deepseek.com/top_up](https://platform.deepseek.com/top_up)

看到这两行字，先去看余额，不用先怀疑自己的问题描述。
