---
title: "hashlib库"
tags:
  - python笔记
---

# hashlib库

`hashlib.md5()`对字符串做md5运算

`.hexdigest()`将哈希对象转换为**32位十六进制字符串**

想计算一个md5就需要:
```python
h = hashlib.md5(s.encode()).hexdigest()
```

`sha256()`加密
`.digest()`返回32字节的bytes对象
而`.hexdigest()`返回32字节的16进制字符串
而`sha256`返回一个对象,不能直接使用

