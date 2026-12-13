---
title: "Misc题解(野生)"
tags:
  - ctf
  - 野生题解区
---

# easyshell

>来自bugku

**题目链接：**[高校网络安全管理运维赛](https://ctf.bugku.com/challenges/index/gid/2/tag/272.html) [2024](https://ctf.bugku.com/challenges/index/gid/2/tag/273.html)

**考点：流量分析，AES，冰蝎流量，压缩包已知明文攻击**

有一个`.pcap`文件，属于**流量分析**，打开后查看协议分级，发现存在http的流量，过滤后查看：

追踪其中一个流，发现了冰蝎流量的特征：

```text
Accept: application/json, text/javascript, */*; q=0.01
```

说明其中是有AES加密的，而冰蝎加密的密钥默认为`e45e329feb5d925b`,即`md5('rebeyond')的前16位`

使用`behinder_decrypt`工具解密其中的密文。

从最后开始看http流量，依次将密文解密。

我们需要找的是**有意义的部分**，于是找到了相对小的一段：

![Pasted image 20261015012530.png](../../Pasted%20image%2020261015012530)

将密文丢到`decropt.php`中解密：

```bash
php decropt.php -a lBLAHykVA/Ftm007T6iX50EFfBYbQ2Ev6/LcZKqQFmRCYU3ukfY6zNY58RomL0eaGR77pTNGGFYAKXWI7iHpoh/r1cfWWrNPIkP/8ZmCdfMVL8njZDVz1i46F5O1bAa9fvXrCG/HSAkL1N43jPXrDSdeZAT+YM3byvaBCbIfAcM=
```

输出：

```json
{"msg":"SGVsbG8sIGJ1dCB3aGF0IHlvdSdyZSBsb29raW5nIGZvciBpc24ndCBtZS4=","status":"success"}
```

base64decode:
```text
Hello, but what you're looking for isn't me.
```

有点可惜么？貌似不是我们想要的

做题真能这么一帆风顺么，也许这是一个没用的信息(?)

继续，将上一条客户端发送的请求也解析了，看看他是想干嘛

很长一段，但真正有用的东西在：

```php
$mode="ZG93bmxvYWRQYXJ0";$mode=base64_decode($mode);$path="RDovdG9vbHMvc2VjcmV0Mi50eHQ=";$path=base64_decode($path);$hash="";$blockIndex="MA==";$blockIndex=base64_decode($blockIndex);$blockSize="MTA0ODU3Ng==";$blockSize=base64_decode($blockSize);$content="";$charset="";$newpath="";$createTimeStamp="";$accessTimeStamp="";$modifyTimeStamp="";
```

mode=downloadPart，冰蝎在服务端下载了一个文件：RDovdG9vbHMvc2VjcmV0Mi50eHQ=——————`D:/tools/secret2.txt`

也就是说，上面那段信息的文件名就是`secret2.txt`

继续，向上寻找有意义的信息：

```text
wXMPyNQkkVwIUwRmCdJvsbbN9rAT3TFkNlkEUss74vTkpmKI7uWZn8VnxlrAKnx5uKE28Gh0F/gPcq0bBoZvyJOA+mzUqI1XJL11zDKpxTzinmadeLYtXGJwTRmGbWu9xegJH8JVSQaHEqwOEltIRDxLmie1Fabk/SpgyViH+B4JQTn3VUkJyNDoHDJNW81QXcrQyy7VmFb1CEYqQ55IGx9XJLMMF+Jt/L7vlZkKRJa8SOMS52+jN0+wQ7u6voIJzyj5kc+t0Zi8+SN5PFzDI/Iahorbc67Z8lf20ohZiACoXimli6XaG+eNSI61ChlEOBI5ehsszpz2gkWtjMrU+JVFativxxUW+v1R3OfhDfGAAoJJFZPbMX44npM0PhizJUCJ0AfYuX8MlUp/SXPLYOKp7mHDi2zRDiimDHvYvJaD1x22qS0j+203vnlbo1dAvJyPhWE0f2N0rtgES0B+qEWgeWk9nCS2fEyxTozH+4fcXnbhdl68byLJWoJaxPOlJfWxO86cY/XZwu1RF3JxHY3p0f08VEjFVVRvbXnle6pdzdT/Dysh7XPZeYQ1o/1crPFH7MHP4fZrVW9iR/RXZfCXAYkYmSK2I1j8a1YsH7INFYLzzk5l+/If6UWuoq1SWhZD2C1sB78RXSkQpaHST5xq3hh3jj88Fd/LyF4/12Z51T93b/3J0hE2J9S+h2rV+bxROgCunCy1Z8h4Fu0ryj5+t3dk2ELoiuCkm6xlhJcvuZj1AWeEYJ/o9K9gNfAKte9hcQhYLcINyZbZW5GT3/acEfo61lgnHJX9i1Ioi/V3tM2f1Ju8Sae4GMXDXldAHusVGM8xXlKn+hBwpr9aGz0SZf6hUh0HklWljbPc7rMYfeZvW/evzOyg775bd9Jz4dMJgUoRdEjQawTh7Uo5NR/dd3qjKS8LQCM/+U83M+vjtRcNyRfMg3yyouDUVMDVX6v9OuqUGM0i8d997tOlY/wJt0Q+iXn1Kj41UjmioZU=
```

继续解密，得到：

```json
{"msg":"UEsDBBQAAQAAAG51l1h4ukJKNgAAACoAAAALAAAAc2VjcmV0MS50eHRtglHEWPDSyDT6pBoXjpfdGevXd1NvZ9CnLG4Un7y83+LSL2KOBX0pqFttRgi2GpGVd6qUb5pQSwMEFAABAAAA7nWXWJDfvEs4AAAALAAAAAsAAABzZWNyZXQyLnR4dOVQ\/Md8iX3Cj817GjTDbpb518M6CSQ1oCFBGdlp+LcYm53MiQJvverPuHB1f+7DQyrcpX3Fl8TpUEsBAj8AFAABAAAAbnWXWHi6Qko2AAAAKgAAAAsAJAAAAAAAAAAgAAAAAAAAAHNlY3JldDEudHh0CgAgAAAAAAABABgATOCvi0mV2gEAAAAAAAAAAAAAAAAAAAAAUEsBAj8AFAABAAAA7nWXWJDfvEs4AAAALAAAAAsAJAAAAAAAAAAgAAAAXwAAAHNlY3JldDIudHh0CgAgAAAAAAABABgA540GG0qV2gEAAAAAAAAAAAAAAAAAAAAAUEsFBgAAAAACAAIAugAAAMAAAAAAAA==","status":"success"}
```

其中的内容base64后是乱码,**但是**,开头是**PK**,说明是**压缩包**

在cyberchef中保存,打开看到两个加密的文件:`secret1.txt`,`secret2.txt`


也就是说,这里可以使用**已知明文攻击**

流程如下:

这里用到的工具是`bkcrack-1.8.1-win64`,即`bkcrack`

首先是查看CRC = **Cyclic Redundancy Check**，循环冗余校验,相同才有攻击的机会.

先查看导出的压缩包：
```powershelll
./bkcrack.exe -L "C:\Users\Administrator\Desktop\download (2).zip"
```

输出：
```text
Index Encryption Compression CRC32    Uncompressed  Packed size Name
----- ---------- ----------- -------- ------------ ------------ ----------------
    0 ZipCrypto  Store       4a42ba78           42           54 secret1.txt
    1 ZipCrypto  Store       4bbcdf90           44           56 secret2.txt
```

制作一个`secret2.txt`文件并压缩,使用python生成：

```python
import zipfile
# 把你已知的 secret2.txt 内容写在这里
content = b"你已知的secret2.txt内容"
with zipfile.ZipFile(r"C:\Users\Administrator\Desktop\plain.zip", "w", zipfile.ZIP_STORED) as z:
    z.writestr("secret2.txt", content)
```

```text
Index Encryption Compression CRC32    Uncompressed  Packed size Name
----- ---------- ----------- -------- ------------ ------------ ----------------
    0 None       Deflate     4bbcdf90           44           46 secret2.txt
```

接着获得密钥，如下：

参数说明：

|参数|含义|
|---|---|
|`-C`|原加密 ZIP|
|`-c`|原 ZIP 里的文件名|
|`-P`|你构造的明文 ZIP|
|`-p`|明文 ZIP 里的文件名|

```text
./bkcrack.exe -C C:\Users\Administrator\Desktop\secret.zip -c secret2.txt -P C:\Users\Administrator\Desktop\plain.zip -p secret2.txt
```

等待后得到密钥：

```text
e0c271a4 cbd76d08 8d707128
```

接着输出解密压缩包：

```text
.\bkcrack.exe -C "C:\Users\Administrator\Desktop\secret.zip" -k e0c271a4 cbd76d08 8d707128 -D "C:\Users\Administrator\Desktop\decrypted.zip"
```

|参数|含义|
|---|---|
|`-C`|原加密 ZIP|
|`-k`|三段密钥|
|`-D`|输出解密后的 ZIP|

输出，读取flag：

```flag
flag{70854278-ea0c-462e-bc18-468c7a04a505}
```

这题好难......


pcap文件在同一个文件夹里面，复现有难度（汗）

## \[M1r4n]冰蝎的秘密

>来自nssctf

常规冰蝎,但是pcap文件损坏,用`pcapfix`修复即可

然后是使用默认的密钥解即可

找到一个比较小的流量:`mAUYLzmqn5QPDkyI5lvSp6DmrC24FW39Y4YsJhUqS7Y9kjdZmEMYmOeeAOK3JrwcArYL/0aeFzYpi0VfNPDOj3+ASwFs23uydZCBSuDZ45iF9P0uIdVS/prgGsObPkze

解密后是:`{"status":"c3VjY2Vzcw==","msg":"TlNTQ1RGezE4YzQzMWMwLWNkNjEtNGMzNy1iNDllLTJkMTk5Yzk2ZWExM30="}\x02\x02`

base64解码:`NSSCTF{18c431c0-cd61-4c37-b49e-2d199c96ea13}`

不知道为啥`decropt.php`用不了
