---
title: "markdown总结"
tags:
  - MarkDown
---

# 20260814 Markdown笔记

~~删除线~~

`行内代码 `

<font size="1">最小字体</font>
<font size="2">小字体</font>
<font size="3">正常字体</font>
<font size="4">大字体</font>
<font size="5">更大字体</font>
<font size="6">很大字体</font>
<font size="7">最大字体</font>

<font color="red">红色文字</font>
<font color="blue">蓝色文字</font>
<font color="green">绿色文字</font>
<font color="#FF5733">自定义颜色</font>

<span style="color: purple;">紫色文字</span>

> 色盘：

<font color="#3498db">#3498db</font>


H<sub>2</sub>O（下标）
X<sup>2</sup>（上标）

<u>下划线文本</u>

<div align="center">居中文本</div>
<div align="right">右对齐文本</div>
<div align="left">左对齐文本</div>

<p style="text-align: center;">使用style居中</p>

> ## 居然是前言？！
>
> 这功能神奇吧

> [!NOTE]
> 蓝色提示框：一般信息

> [!TIP]
> 绿色提示框：建议技巧

> [!IMPORTANT]
> 紫色/蓝色框：重要信息

> [!WARNING]
> 黄色框：警告

<details>
  <summary>点击展开（也能用 style 上色）</summary>
  这里是折叠内容
</details>
甘特图

```mermaid
	gantt
	        dateFormat  YYYY-MM-DD
	        title Adding GANTT diagram functionality to mermaid
	        section 现有任务
	        已完成               :done,    des1, 2019-09-02,220-01-20
	        进行中               :active,  des2, 2020-05-06, 3d
	        计划一               :         des3, after des2, 5d
	        计划二               :         des4, after des3, 5d
```


```mermaid
sequenceDiagram
    用户->>服务器: 发送请求
    服务器-->>用户: 返回响应
```

## 超级进阶版！！！

- <span style="position:relative; border-bottom:1px dashed #888; cursor:help;"
        title="question:whoami">
    悬停我
  </span>（md没用）

源码：

```html
<span style="position:relative; border-bottom:1px dashed #888; cursor:help;"
      title="这是悬浮提示文字">
  悬停我
</span>
```

- 进度条

<div style="background:#eee; border-radius:4px; overflow:hidden;">
  <div style="width:72%; background:#4caf50; color:#fff; padding:2px 8px;">
    72%
  </div>
</div>

源码：

```html
<div style="background:#eee; border-radius:4px; overflow:hidden;">
  <div style="width:72%; background:#4caf50; color:#fff; padding:2px 8px;">
    72%
  </div>
</div>
```

- 点击复制（md没用）

<button onclick="navigator.clipboard.writeText('要复制的内容')">
  点击复制
</button>

```text
<button onclick="navigator.clipboard.writeText('要复制的内容')">
  点击复制
</button>
```
