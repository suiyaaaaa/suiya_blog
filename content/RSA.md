---
title: "RSA"
---

# 基本原理

### 摘要：RSA加解密过程

1. 随机生成两个大质数`p`和`q`,计算$N=p\times q$ 
2. 根据**欧拉函数**得到$\varphi(N)=(p-1)\times(q-1)$ 
3. 选择一个小于N的整数e,且`gcd(e,N)==1`,求得e关于模$\varphi(n)$的**模逆元d**,有:$ed \equiv 1 \pmod{\varphi(N)}$

其中`(N,e)`是**公钥**,而`(N,d)`是**私钥**

### 加密和解密

假定密文为**整数m**,**加密过程**为:
$$
c\equiv m^e\pmod N\tag{1}
$$

获得**模逆元d**的过程为:
$$
d\equiv e^{-1}\pmod{\varphi(N)}
$$
**解密过程**为:
$$
m\equiv c^d\pmod N
$$

### 证明

已知密文$c=m^e\pmod N$,带入解密过程为:
$$
m\equiv m^{ed}\pmod N\tag{*}
$$
而ed本身满足:
$$
ed \equiv 1 \pmod{\varphi(N)}
$$
即:
$$
ed-k\varphi(N)=1\\
ed=k\varphi(N)+1
$$
带入`(*)`式,整理得到:
$$
m^{k\varphi(N)+1}\equiv m\pmod N\tag{1}
$$
即证明上式成立.

**第一种情况**,`gcd(m,N)!=1`,根据**费马小定理**:
$$
m^{p-1}\equiv 1 \pmod p
$$
同时$(p-1)|\varphi(N)$,则:
$$
m^{\varphi{(N)}}\equiv 1 \pmod p
$$
带入`(1)`得到:
$$
m^{kφ(N)+1}=m⋅(mφ(N))^k≡m⋅1^k≡m\pmod p
$$

**第二种情况**,`gcd(m,N)==1`,此时:
$$
m\equiv 0\pmod p
$$
代入得:
$$
m^{kφ(N)+1}≡m\pmod p
$$

上述两种情况对q同理,得到:

$$
\begin{align}
m^{k\varphi(N)+1} \equiv m \pmod p \tag{1}\\
m^{k\varphi(N)+1} \equiv m \pmod q \tag{2}
\end{align}
$$
根据**中国剩余定理**，得到：
$$
m^{k\varphi(N)+1} \equiv m \pmod N
$$
证毕

## 选择密文攻击

>这里使用智邮二面的题目来入门**选择密文攻击**.如下:

已知某RSA的公钥为(n,e),私钥为(n,d),满足:
$$
ed\equiv 1\pmod{\varphi(n)}
$$
对于整数m,教科书RSA加密满足:
$$
c=m^e\pmod n\\
m=c^d\pmod n
$$
假设攻击者不知道私钥d,但能够获得密文c,且可以修改信道中的密文.

攻击者任选一个满足gcd(r,n)=1的整数r,构造新的密文:
$$
c'=c\cdot r^e \pmod n \tag{*}
$$

依据给出的方向分析,如下:

已知:
$$
c=m^e\pmod n
$$
带入(\*)式得:
$$
c'=(mr)^e\pmod n
$$
对`c'`解密得到:
$$
m'=(mr)^{ed}\pmod n\tag{1}
$$
同时我们知道:
$$
ed\equiv 1\pmod{\varphi(n)}
$$
变换一下得到:
$$
ed=k\varphi(n)+1
$$
带入`(1)`式得到:
$$
m'=(mr)^{k\varphi(n)+1}\pmod n\tag{2}
$$
这里引入**欧拉定理**,如下:
$$
a^{\varphi(n)}\equiv1\pmod n
$$
也就是说:
$$
(mr)^{k\varphi(n)}\equiv1\pmod n
$$
带入`(2)`式可得:
$$
m'=mr\pmod n
$$
然后利用模逆元的知识变换得到:
$$
m=m'r^{-1}\pmod n
$$
注意到,想要得到明文`m`,只需要我们构造出的已知的明文`m'`和已知的密文`r`的模逆即可.也就是说,**攻击者还原了被加密的密文m**

上述也证明了教科书RSA是**不安全的**,在实际的应用中,也必须进行**填充**处理,例如:
- **OAEP**（Optimal Asymmetric Encryption Padding)
-  **PKCS#1 v1.5**,但现在也被认为是不安全的(即能被Bleichenbacher 攻击攻破)
