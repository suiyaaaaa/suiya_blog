---
title: "jwt库"
tags:
  - python笔记
---

# jwt库

`jwt.decode(token, key, algorithms=["HS256"])`
- **`token`**：你手上那个完整的 JWT 字符串，三段用 `.` 分隔。
    
- **`key`**：用来验证签名的密钥。HS256 是对称算法，签名和验签用的是同一个密钥。你爆破时，就是拿字典里的每个词轮流当 `key` 传进去。
    
- **`algorithms=["HS256"]`**：告诉 PyJWT 只允许用 HS256 验签。  
    这个参数**必须显式写**，否则 PyJWT 会报错或按不安全的方式处理。它还能防止“算法混淆攻击”（比如把 `alg` 改成 `none` 来绕过签名）。

`token = jwt.encode(payload, key, algorithm="HS256")`

jwt编码
```python
import jwt  
  
text={"username":"admin","role":"admin"}  
key="secret"  
token=jwt.encode(text,key,algorithm="HS256")  
  
print(token)
```

其中：PyJWT 自动生成 → `{"typ":"JWT","alg":"HS256"}`

### `jwt.decode` 的 `algorithms` 要列表，不是字符串

### `jwt.encode` 的参数名是 `algorithm`，不是 `algorithms`
