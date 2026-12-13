---
title: "moectf2026CryptoWP"
tags:
  - ctf
  - moectf
---

# moectf2026CryptoWP

## moeSign1n

源码如下：

```python
from Crypto.Util.number import *
from random import randint

flag = b'moectf{???}'
p = getPrime(512)
q = getPrime(512)
n = p * q
phi = (p - 1) * (q - 1)
while 1:
    e = randint(2, n)
    if GCD(e, phi) == 1:
        d = pow(e, -1, phi)
        break

menu = '''1. get ciphertext.
2. submit.
3. quit.'''

while 1:
    print(menu)
    choice = int(input())
    if choice == 1:
        m = bytes.fromhex(input("what message(hex form) do u want to encrtpt?\n"))
        if m == b'MoeCTF 2026':
            print('no cheat!')
            continue
        print(pow(bytes_to_long(m), e, n))
    elif choice == 2:
        enc = int(input("plz sumbit the ciphertext.\n"))
        dec = long_to_bytes(pow(enc, d, n))
        if dec == b'MoeCTF 2026':
            print("Welcome to MoeCTF 2026!")
            print(flag)
            exit()
        else:
            print("incorrect!")
    elif choice == 3:
        print("bye!")
        exit()
    else:
        print("invalid input!")
        continue
```

主要是一个签名系统，能够对输入的十六进制字符串加密，通过的前提是输入当前n下加密的`MoeCTF 2026`字符串,但在一开始的检查中**就已经禁止直接输入`MoeCTF 2026`的十六进制**

**法一:** 给`MoeCTF 2026`加上前导零,绕过检测,同时也能在加密时能跳过前导零得到结果.

`MoeCTF 2026`的hex是`4d6f654354462032303236`

加上前导零是:`004d6f654354462032303236`

提交结果,得到flag

**法二: ** 利用**乘法同态**原理,首先将`MoeCTF 2026`的hex转换为整数,将整数除以2,最后将两个数加密后相乘,而题目也没有限制输入长度,就可以实现对`MoeCTF 2026`的签名

整个流程如下：

![image-20260925121829498](C:\Users\Administrator\Desktop\笔记 博客\ctf\moectf\assets\image-20260925121829498.png)

得到flag是：

```text
moectf{0p3n_4_d00r_70_7h3_w0r1d_0f_m0d3rn_cryp706r4phy}
```

## wsl_Sign1n

在wsl中安装sage后运行即可

```text
moectf{w0w_y0u_successfully_inst4lled_it_103}
```

## the_KEY_of_DES

DES生成的64位密钥不全是参与加密的，其中每8位的最后一位都是**奇偶校验位**，修改后也不会影响。

题目的意思是要求生成两个不同的密钥，同时能够保证解密后的明文是不变的。

下面是源码：

```py
from Crypto.Util.number import *
data = '3e7fbdb57c8bd790'
list=list(bytes.fromhex(data))
print(list)
list[0]=list[0]^0x01
list2=bytes(list)
print(list2.hex())
list[1]=list[1]^0x01
list3=bytes(list)
print(list3.hex())
```

flag就是：

```text
忘了
```

