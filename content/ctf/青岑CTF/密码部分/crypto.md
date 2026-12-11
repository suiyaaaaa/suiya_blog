---
title: "crypto"
tags:
  - ctf
  - 青岑CTF
  - 密码部分
---

# 21 镜中块

考察aes-ecb的解密，先看一下有关ecb的信息：

**ECB=Electronic Codebook**,中文叫**电子密码本**，是AES分组密码的一种工作模式

一次只能加密固定长度的数据（16字节）

ECB是最简单的加密模式，输入：16字节的**明文块**和**密钥** 输出：16字节**密文块**

即：
```text
密文块 = AES_Encrypt(明文块, key)
明文块 = AES_Decrypt(密文块, key)
```

在ECB中每块之间都没有**联系**,如果**明文块相同,密文块也就相同**,类似于一本密码本的对应关系.

还有就是**填充模式**,AES一次只能处理16字节,通过**padding**来补全字节

最常见的填充: `PKCS#7`**:差几个字节,就填充几个值为缺少字节的字节**

就拿本题举例:解密后未unpad的字节如下:

```AES
'flag{ecb_l34k5_bl0ck_b0und4ry_{af4dd734}}\x07\x07\x07\x07\x07\x07\x07'
```

可以看到后面正好有**7**个字节,值为**7**

解密代码如下:

```python
from Crypto.Util.Padding import unpad  
from Crypto.Cipher import AES  
  
key=bytes.fromhex('00112233445566778899aabbccddeeff')  
print(f'key={key}')  
ct=bytes.fromhex('a05f18cfbe94e0fc0a6c6946a17d544a9e39c06964016417913eb1c6b8808dc7221a79e0c369cd359a7fcf8a038d5000')  
print(f'ct={ct}')  
cipher=AES.new(key,AES.MODE_ECB)  
  
pt=cipher.decrypt(ct)  
print(f'ct_decrypted={pt}')  
print(unpad(pt,16))
```

输出:

```输出
key=b'\x00\x11"3DUfw\x88\x99\xaa\xbb\xcc\xdd\xee\xff'
ct=b'\xa0_\x18\xcf\xbe\x94\xe0\xfc\nliF\xa1}TJ\x9e9\xc0id\x01d\x17\x91>\xb1\xc6\xb8\x80\x8d\xc7"\x1ay\xe0\xc3i\xcd5\x9a\x7f\xcf\x8a\x03\x8dP\x00'
ct_decrypted=b'flag{ecb_l34k5_bl0ck_b0und4ry_{af4dd734}}\x07\x07\x07\x07\x07\x07\x07'
b'flag{ecb_l34k5_bl0ck_b0und4ry_{af4dd734}}'
```


## 22 翻转之咒

本题考察的是AES-CBC解密，需要ct，key，以及IV

先将解密算法贴出来：

```python
from Crypto.Util.Padding import *  
from Crypto.Cipher import AES  
  
key = bytes.fromhex('22334455667788990011223344556677')  
iv = bytes.fromhex('11223344556677889900aabbccddeeff')  
ct = bytes.fromhex('7d8f1ac3c7989fd813d086cb840265f108740785bc9597b5223aa12ae8990848e607d1ded9736dd583ee9c3aceae11f5')  
  
Cypher=AES.new(key,AES.MODE_CBC,iv)  
  
pt=Cypher.decrypt(ct)  
  
print(pt)  
print(unpad(pt,16))
```

输出：
```text
b'flag{cb1t_fl1p_ch4ng3s_m3ss4g3_{69cbfed8}}\x06\x06\x06\x06\x06\x06'
b'flag{cb1t_fl1p_ch4ng3s_m3ss4g3_{69cbfed8}}'
```

解密流程相比于ECB多了一个IV（Initialization Vector,初始向量），通过‘链接’上一个块的方式，使得相同的明文块能够生成不同的密文块

过程类似于：
```text
明文块1 ──XOR── IV ──> AES(key) ──> 密文块1
明文块2 ──XOR── 密文块1 ──> AES(key) ──> 密文块2
明文块3 ──XOR── 密文块2 ──> AES(key) ──> 密文块3
```

作者个人认为，这里的`IV`类似于一个**种子**,决定了密文块的走向.


关于**比特翻转攻击**：

举个例子：

```text
a=0x41  
b=0x42  
print(a^b)  
print(hex(a^3))
```

这里的a ^ b=0x03,也就是说,我只需要对a xor上一个0x03,就能将a翻转为b

在CBC中,假设反转了第一个密文块的某个字节,那么第一个明文会变成乱码,第二块明文对应的字节会翻转,第三块以后就不会影响

怎么改?在python中,bytes是不能随便更改的,但是可以使用`bytearray()`变为数组格式,类似:
```python
ct = bytearray(b'\xa0\x5f\x18\xcf')
ct[0] = 0xb0   # 可以改
```
拿到密文后,转为bytes,在转为bytearray,索引需要更改的字符重新替换,最后使用`bytes()`变回来即可


## 34 试除之刃

很简单的一题，这里的n很容易分解，分解的方法也有很多种，这里简单一点使用`sympy`库中的`factorint()`函数。在使用factorint时，返回的是一个**字典**（键：质数 值：出现次数），因此赋值时可以使用`.item()`(输出一个**元组**)来提取一对键值对,或者像我这里使用list转化为数组来提取.

如下:

```python
from sympy import factorint  
  
n = 1064129497  
e = 65537  
ct_bytes = [813835975, 784769953, 1024820941, 856529533, 810462165, 339438090, 464908269, 1024820941, 163963707, 741393282, 339438090, 761806478, 440145247, 784769953, 163963707, 779508522, 761806478, 943063464, 761806478, 464908269, 761806478, 198501813, 466581316, 163963707, 464908269, 707943692, 440145247, 761806478, 761806478, 163963707, 466581316, 163963707, 839555417, 676366023, 258606480, 813835975, 761806478, 1024820941, 390914497]  
  
map=""  
p,q=list(factorint(n))  
print(f'如果打印字典的话：{factorint(n)}')  
phi=(p-1)*(q-1)  
d=pow(e,-1,phi)  
for c in ct_bytes:  
    m=pow(c,d,n)  
    map+=chr(m)  
print(map)
```
输出:
```text
如果打印字典的话：{32633: 1, 32609: 1}
flag{rsa_tr14l_d1v1s10n_sm411_n_7c3f1a}
```
