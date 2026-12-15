---
title: "利民水冷屏亮度归零仍通电：最后我禁用了USBDISPLAY"
date: 2026-12-15T23:50:00+08:00
description: '利民水冷泵头的小屏晚上太亮。TRCC 1.3.0没有亮度，2.1.8加到0～100却没有关屏；亮度调到0只是工作状态里的参数，驱动还在、屏仍通电。最后禁用USB设备USBDISPLAY，撤掉让屏工作的前提，屏幕熄灭，水泵和风扇照常。'
tags: ["TRCC", "水冷", "Windows", "硬件"]
categories: ["技术"]
draft: false
---

晚上看着水泵头带的小屏幕亮着，在暗处挺显眼，就想找个办法让它自动熄屏或者彻底关掉。手头这台机器原先装的是TRCC 1.3.0，软件自带的帮助文档里只列出了屏幕方向、单位显示、保存导入导出主题、主题编辑和开机自启动这些功能，既没有亮度调节，也没有关屏或休眠选项。后来官方出了最新版TRCC 2.1.8，说明里提到支持Mjolnir Vision，但仔细看更新日志和帮助文件，V2.1.0版本虽然增加了LCD系列0～100的亮度调节功能，却依然没有提供关闭屏幕或定时休眠的开关。

![给水冷屏关灯：亮度0不是关屏](slide-01.png)

## 升级前的数据备份与清理

准备从旧版升级到新版时，官方说明要求先把自建的主题导出备份好。这一步不能省，因为卸载过程可能会影响本地配置。接着把旧版软件完全卸载干净，有残留的旧安装目录也删掉（这台机器旧版在C:\Program Files (x86)\TRCCCAP）。新版是绿色版，程序文件在C:\Program Files\TRCCCAP，数据放在C:\TRCCCAP\Data。

![TRCC 1.3.0与2.1.8：亮度可以调，关屏没有](slide-02.png)

## 驱动是前提，亮度只是参数

在新版软件里，确实可以把亮度拉到0。把亮度调到0只是让画面变得非常暗，屏幕本身仍然处于通电状态。背光到底有没有熄灭，我没有去测；能确认的是，软件界面里没有直接切断屏幕电源的开关。

从第一性原理看，硬件要按主机指令工作，前面得先有驱动和可用的设备；驱动不在，主机就没法驱动它，应用层再调什么参数也没有用。这块USB屏在Windows里挂着WinUSB驱动，TRCC是应用层，亮度、方向、主题都是设备已经在工作状态下改的参数。亮度调到0，只是画面参数变了，驱动还在、设备还在，屏没有退出工作状态。想要真正让它不工作，就得禁用对应的USB设备，撤掉让它工作的前提。这里说的是这块由主机送画面的USB屏；水泵、风扇走的是另一套供电和控制通路，不在这条链上。

![驱动是前提，亮度只是参数](slide-03.png)

## 设备识别与进程停止操作

在设备管理器里查找这块屏时，显示的名字是USBDISPLAY，这是一个WinUSB类型的设备。其硬件标识符VID为87AD，PID为70DB。动手操作前务必再次核对FriendlyName和VID/PID，避免误关掉其他正常的USB外设。这里有个关键细节：如果TRCC软件还在运行，直接用PowerShell执行禁用命令会报错“常规故障”。这是因为TRCC以及其配套进程（如USBLCDNEW、USBLCD、HWINFO等）还在占用这个设备。我这次是用PowerShell把这些进程和TRCC一起停掉，确认没有残留后再禁用，才成功。

## PowerShell动态查找与禁用脚本

为了避免写死序列号导致误操作，可以使用管理员权限的PowerShell动态查找并禁用设备。先运行以下命令定位目标：

```powershell
$dev = Get-PnpDevice -Class USBDevice | Where-Object { $_.FriendlyName -eq 'USBDISPLAY' -and $_.InstanceId -like 'USB\VID_87AD&PID_70DB\*' }
$dev | Disable-PnpDevice -Confirm:$false
```

执行完禁用命令后，小屏幕会熄灭。如果此时重启电脑，禁用状态也会保留，屏幕依然不亮。要恢复使用，按这个顺序来：先重新启用USBDISPLAY，再启动TRCC，最后把亮度从0调回100或你需要的数值。

```powershell
# 恢复时，在同一窗口里把 Disable 换成 Enable
$dev | Enable-PnpDevice -Confirm:$false
```

新版会自己建一个名叫TRCCAppStartup的开机自启计划任务。它只负责启动TRCC，不会改变设备有没有被禁用。

![真正的开关是USBDISPLAY：设备信息与禁用命令](slide-04.png)

## 禁用后的功能影响范围

屏幕被禁用后，小屏彻底黑了，水泵和冷排风扇照常工作。这个USB设备只承担屏幕显示，TRCC软件也不控制水泵供电或风扇转速。关屏不会停泵、停扇，也不会改变转速曲线；受影响的只有这块屏的画面和TRCC的监控界面。

![小屏归小屏，散热归散热](slide-05.png)

![关的是显示，不是水冷](slide-06.png)

> 依据：TRCC 1.3.0自带的帮助；TRCC 2.1.8安装包里的《LCDHelp.pdf》和《更新日志V2.1.8.txt》；[Thermalright官方下载页](https://www.thermalright.com/support/download/)。

正文初稿是用本机Ollama上的qwen3.5:9b写的，技术判断和操作步骤按实测核对。

<p>本文配套的PPT（6页）可以在这里下载：<a href="trcc-screen-off.pptx">trcc-screen-off.pptx</a>。</p>

小屏归小屏，散热归散热；关掉的是显示，水泵和风扇照常转。
