---
title: "pycryptodome库"
tags:
  - python笔记
---

# pycryptodome库

`有关pem文件` 
贴上一段代码
```python
key = RSA.import_key(open("public.pem").read())
print(key.n)
print(key.e)
```
这里的`public.pem`文件存放了有关RSA的数据:
- **公钥**：`-----BEGIN PUBLIC KEY-----`
    
- **私钥**：`-----BEGIN PRIVATE KEY-----` 或 `-----BEGIN RSA PRIVATE KEY-----`
    
- **证书**：`-----BEGIN CERTIFICATE-----`
    
- **RSA 参数**：`-----BEGIN RSA PUBLIC KEY-----`
可以自动读取出来
>导入库Crypto.PublicKey

`c = int.from_bytes(open("flag.enc", "rb").read(), "big")`
~~这是什么?~~在enc文件中按照**大端序**提取大整数c出来
类似这样的文件处理函数还有`open().write()`等方法
参见:
