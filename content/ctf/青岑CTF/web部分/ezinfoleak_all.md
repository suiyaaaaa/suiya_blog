---
title: "ezinfoleak_all"
tags:
  - ctf
  - 青岑CTF
  - web部分
---

**?file=../../../../proc/self/environ** 环境变量文件


**....//** 如果../被删除就可以绕过 


**/flag.txt.bak?download=1**

download=1 表示:这是未知类型,且只下载不渲染

.bak **备份文件泄露**,运维将备份文件放在web目录,且**允许服务器直接访问静态文件**

**PHP 配置信息泄露**

**phpinfo.php** 可以完整的看到php的配置

**git泄露**

注：如果git到需要post的内容，应该在那个页面（比如HKBRLMlv.php等页面）提交post

git-dumper

git-dumper url/.git C://...

在.git中打开gitbash

git log

git show ...


.svn

svn泄露入口
/.svn/entries

/.svn/wc.db


/.svn/pristine/前两位sha1/完整sha1.svn-base 

c4ed02e300c6179e882fb81797d5960a485ef42

/.svn/pristine/58/5805ed34dde13a5ff35544b3100948979cb52bcc.svn-base 


.hg

可以使用dvsc-ripper,这里附上官WP

# ezinfoleak_8

更新于 2026-08-23

![038-ezinfoleak_8-image001.png](https://oss1.qingcen.net/wiki-public/images/20260823/200cfc2c-f3b3-4344-9dda-7a5f0dc90a21.png)

网站把 `Mercurial` 仓库目录 `.hg/`
暴露出来了，而仓库元数据里还保存着被删除文件的历史内容。

`/.hg/requires` 说明这是一个正常的
`Mercurial` 仓库，启用了 `store`、`revlogv1`、`fncache` 这些格式。
也就是说，真正的版本数据存在 `/.hg/store/` 下面。

`/.hg/store/fncache` 很关键。

它会记录仓库里有哪些文件的 `revlog`
被存进了 `store`，

![038-ezinfoleak_8-image002.png](https://oss1.qingcen.net/wiki-public/images/20260823/7f3af125-183c-4ac0-ac79-e0343b9c0ff3.png)

已经泄露了：`data/index.php.i data/flag.php.i` 这两个文件

所以虽然网站根目录下访问 /flag.php是 404，说明当前工作目录里这个文件已经删掉了，但：

`/.hg/store/data/flag.php.i` 里仍然保留着它的历史内容。

所以 我们可以访问`/.hg/store/data/flag.php.i` 来下载他

![038-ezinfoleak_8-image003.png](https://oss1.qingcen.net/wiki-public/images/20260823/a5b67d05-d32f-4ee3-8009-931e8e18d8b2.png)

使用脚本可以得到flag

## ezinfoleak_9

查看网站源码，发现：

<!-- 管理员说该站点已停用，但他刚才还用 vim 打开过flag.txt -->

于是搜索发现：

**vim 会生成哪些残留文件**

用 vim 编辑 `flag.txt` 时，可能产生：

| 文件            | 说明                                |
| :-------------- | :---------------------------------- |
| `.flag.txt.swp` | **主交换文件**，最常见              |
| `.flag.txt.swo` | 第二个交换文件（同时编辑两次时）    |
| `.flag.txt.swn` | 第三个                              |
| `flag.txt~`     | **备份文件**（vim 保存时生成）      |
| `.flag.txt.un~` | undo 历史文件（`:set undofile` 时） |

**`flag.txt` 本身 403，但这些残留文件 Nginx 不一定会拦。**


url编码

## 一、基础保留字符

| 字符    | 含义       | URL 编码     |
| :------ | :--------- | :----------- |
| `?`     | 查询分隔符 | `%3F`        |
| `#`     | 片段标识   | `%23`        |
| `&`     | 参数分隔   | `%26`        |
| `=`     | 键值分隔   | `%3D`        |
| `/`     | 路径分隔   | `%2F`        |
| `\`     | 反斜杠     | `%5C`        |
| `:`     | 冒号       | `%3A`        |
| `;`     | 分号       | `%3B`        |
| `@`     | at 符号    | `%40`        |
| `+`     | 加号/空格  | `%2B`        |
| ``      | 空格       | `%20` 或 `+` |
| `.`     | 点号       | `%2E`        |
| `-`     | 连字符     | `%2D`        |
| `_`     | 下划线     | `%5F`        |
| `~`     | 波浪号     | `%7E`        |
| `!`     | 感叹号     | `%21`        |
| `$`     | 美元符     | `%24`        |
| `'`     | 单引号     | `%27`        |
| `(` `)` | 括号       | `%28` `%29`  |
| `*`     | 星号       | `%2A`        |
| `,`     | 逗号       | `%2C`        |

------

## 二、双重编码（绕过一次解码的 WAF）

| 字符 | 单次编码 | 双重编码 |
| :--- | :------- | :------- |
| `/`  | `%2F`    | `%252F`  |
| `.`  | `%2E`    | `%252E`  |
| `\`  | `%5C`    | `%255C`  |
| `?`  | `%3F`    | `%253F`  |
| `#`  | `%23`    | `%2523`  |
| `%`  | `%25`    | `%2525`  |

> 原理：WAF 解码一次后看到 `%2F`，以为安全；但后端再解码一次变成 `/`。

------

## 三、目录穿越专用

| 目标     | 写法                                         |
| :------- | :------------------------------------------- |
| `../`    | `%2e%2e%2f`                                  |
| `../`    | `..%2f`                                      |
| `../`    | `%2e%2e/`                                    |
| `../`    | `..%252f`（双重）                            |
| `../`    | `%c0%ae%c0%ae%c0%af`（UTF-8 溢出，老服务器） |
| `....//` | `....//`（过滤一次 `../` 后残留）            |
| `..;/`   | `..;/`（Tomcat 路径绕过）                    |


`.DS_Store` 是 macOS 系统自动生成的隐藏文件，全称“Desktop Services Store”。它本是 Finder 用来记录文件夹显示偏好的（比如图标位置、视图模式），但如果开发者用 Mac 开发完后，**忘记删除它就直接部署到了网站服务器**，就会造成信息泄露。

### 📂 泄露了什么？

它本身不存文件内容，但会**记录当前目录下所有文件和子目录的名称清单**。攻击者拿到它，就能还原出网站的**目录结构**，进而发现隐藏的后台、备份文件或敏感路径。
