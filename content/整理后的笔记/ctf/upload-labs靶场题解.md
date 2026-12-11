---
title: "upload-labs靶场题解"
tags:
  - ctf
---

# pass-1

## pass-2

根据提示：对**MIME**作出过滤，下面给出一些常见的mime形式

|MIME 类型|含义|
|---|---|
|`text/plain`|纯文本|
|`text/html`|HTML 网页|
|`application/json`|JSON 数据|
|`application/zip`|ZIP 压缩包|
|`application/pdf`|PDF 文件|
|`image/png`|PNG 图片|
|`image/jpeg`|JPEG 图片|
|`multipart/form-data`|表单上传（含文件）|
|`application/octet-stream`|未知二进制流（万能默认）|

要求上传jpeg文件，那么就将`Content-Type:`后面修改即可

