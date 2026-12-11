---
title: "系统8：sagemath"
tags:
  - 密码学
  - 系统学习部分
---

# ECC

```python
# 定义有限域和曲线
p = 17
F = GF(p)
E = EllipticCurve(F, [2, 2])  # y^2 = x^3 + 2x + 2

# 取点
P = E(5, 1)
Q = E(6, 3)

# 直接算，不用管斜率公式
R1 = P + Q      # 点加法
R2 = 2 * P      # 倍点
```

## 多项式GCD

就是提取相同因式

```python
from sage.all import *

def Poly_gcd(a,b):
    while b!=0:
        a,b=b,a%b
    return a.monic()

R.<x>=PolynomialRing(QQ)
f1=(x-2)*(x-1)*(x-3)
f2=(x-1)*(x-3)*(x-4)
print(Poly_gcd(f1,f2))
```
输出:
```text
x^2 - 4*x + 3
```
挺好用.而`sagemath`中的为:
```python
from sage.all import *

def Poly_gcd(a,b):
    while b!=0:
        a,b=b,a%b
    return a.monic()

R.<x>=PolynomialRing(QQ)
f1=(x-2)*(x-1)*(x-3)
f2=(x-1)*(x-3)*(x-4)
print(f1.gcd(f2))
```

输出是一样的

但貌似sage中的函数有点毛病,有问题时就手写吧

## 基础和一些函数

### monic()

多项式方法,用于将多项式化为**首一多项式**(monic polynomial)

首一多项式就是**最高次项系数为1的多项式**

`.monic()`函数就是将多项式**整体除以首项系数**,让首项变为1

如下:
```python
from sage.all import *
R.<x>=PolynomialRing(RR)
s=4*x^2+x-1
print(s.monic())
```
输出:
```text
x^2 + 0.250000000000000*x - 0.250000000000000
```

### 符号变量声明

声明符号变量后就可以进行代数运算:
```python
x=var('x')
x, y, z = var('x y z')
```
之后接可以写表达式,进行求导,积分,解方程

```python
f=x^2+3*x+2
f.factor()#因式分解
diff(f,x)#对x求导
integral(f,x)#对x求积分
solve(f==0,x)#解方程
```

这里的声明符号不涉及**环**,要建立多项式环就使用`PolynomialRing`

### 多项式环

举几个例子:
```python
R.<x> = PolynomialRing(Zmod(n))
```

这里创建了一个**以整数模n环为系数环的一元多项式环**，变量名为`x`,环对象绑定在`R`

多项式环就是一个专门用来装载多项式,同时定义了加法和乘法规则的盒子

对于一个多项式环,我们需要给出定义:
- 系数来自哪里?
- 未知数叫什么?(比如x)

**举个例子:整数多项式环`ZZ[x]`**
也就是规定了系数是整数,变量是一个字母x,在数学上写作$\mathbb Z[x]$
```python
R.<x>=PolynomialRing(ZZ)
```
在这个环中,可以定义**多项式**:
```python
f=3*x^2+5*x-2
g=x-1
```

这里的**环**,体现在:可以对里面的成员做加法和乘法,同时得到的结果仍然在这个环里面

### sqrt()

开方

### crt()

中国剩余定理

```python
crt([r1, r2], [m1, m2])
```

### is_prime()

判断素数

### next_prime()

下一个素数

### euler_phi()

欧拉函数

### small_roots()

`Coppersmith`的入口

### 矩阵

建立矩阵:
```python
A=matrix([[1,2],[3,4]])

B=matrix(ZZ,2,3)#创建2*3整数矩阵,默认零矩阵

I=identity_matrix(3)#3阶单位阵

A^(-1)#求逆

A.charpoly() #特征多项式

A.eigenvalues() #特征值

```

### 绘图与数值逼近

