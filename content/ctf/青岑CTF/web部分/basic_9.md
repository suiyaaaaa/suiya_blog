---
title: "basic_9"
tags:
  - ctf
  - 青岑CTF
  - web部分
---

# basic_9

在某些服务器配置下，扩展名为 **.phps**
的文件会被当作 PHP 源代码而非可执行脚本处理，请求时直接以纯文本（如 text/plain）返回，多用于开发调试或历史配置未及时关闭。

因此，若站点存在
index.php，可尝试访问 index.phps、config.phps、flag.phps
等对应名称。一旦服务器按上述规则响应，即可直接看到业务逻辑、密钥或敏感路径，构成典型的源码泄露。

robots.txt 置于站点根目录（即
/robots.txt），用于向搜索引擎与爬虫声明：哪些路径允许抓取、哪些路径不应抓取。该文件遵循爬虫排除标准（Robots Exclusion
Protocol），虽无强制力，但被主流爬虫广泛遵守。

User-agent: *
表示规则适用于所有爬虫；

Disallow: /path
表示禁止抓取该路径及其子路径；

Allow: /path 可在某条
Disallow 之下对该路径做例外放行。

从安全与 CTF 角度而言，被
Disallow 的路径往往对应管理后台、接口或测试页面等敏感资源，故 robots.txt 常被用作信息收集的起点。

**sitemap.xml**
是面向搜索引擎的站点地图文件，用于列出希望被收录的 URL，并可附带最后修改时间、更新频率、优先级等元数据，通常置于根目录
/sitemap.xml，供搜索引擎发现与抓取。

与信息收集相关的特点包括：

可能列出未在首页或导航中展示的页面（如后台、隐藏栏目）；

可能暴露目录结构或开发、测试用路径；

可在 robots.txt 中通过
Sitemap: https://example.com/sitemap.xml
声明，与爬虫协议配合使用。

信息收集时，先查看 /sitemap.xml
可发现“存在却未公开链接”的地址，再结合 robots.txt、.phps 等途径进一步探测。

我们输入robot.txt

解释User-agent: *：对所有爬虫生效Disallow: /qcq.php：不要爬取
/qcq.php

flag{270e3868-d3ab-4b9c-af38-9381b8f1e1ae}
