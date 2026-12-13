---
title: "misc方向"
tags:
  - ctf
---

# MISC部分

## zsteg（lsb图片隐写）：在linux中使用

```text
查看LSB信息：zsteg 文件名
提取LSB数据：zsteg -E "b1,bgr,lsb,xy"
检测zlib压缩数据：zsteg -zlibbmp -b 1o xy -v
```

你知道异或吗？key：office

## **异或加密**

```text
A^B=C
C^B=A
此处A是原文，B是密钥，而C是密文
```

## python工具：异或解密

```python
import base64
cipher_b64 = "AgkDChcDFBEOWhEAMFcVNg4cMABXXQQY"
key = "office"
cipher_bytes = base64.b64decode(cipher_b64)
key_bytes=key.encode()
plaintext_list=[]
for i in range(len(cipher_bytes)):
    cipher_byte=cipher_bytes[i]
    key_byte=key_bytes[i%len(key_bytes)]
    plain_type=cipher_byte^key_byte
    plaintext_list.append(plain_type)
plaintext_bytes=bytes(plaintext_list)
flag=plaintext_bytes.decode('utf-8')
print("cipherbytes=",cipher_bytes)
print(len(cipher_b64))
print(flag)
```

