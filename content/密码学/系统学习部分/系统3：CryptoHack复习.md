---
title: "系统3：CryptoHack复习"
tags:
  - 密码学
  - 系统学习部分
---

# 系统3：CryptoHack复习

## Modular Arithmetic章节

### Greatest Common Divisor

也就是**最大公因数**(gcd).

如果a,b都是质数,那么a,b是互素的;如果a是质数且b是小于a的,那么a,b也是互素的.

计算gcd的相关工具有[Euclid's Algorithm](https://en.wikipedia.org/wiki/Euclidean_algorithm),也就是**辗转相除法**

**任务**:计算gcd(a,b),其中a=66528,b=52920

如下:

```python
from math import gcd  
  
a=66528  
b=52920  
print(gcd(a,b))
#输出:1512
```

### Extended GCD

讲解了**拓展欧几里得算法**,也就是对于整数a,b,可以找到u,v满足:
$$
a\cdot u+b\cdot v=gcd(a,b)
$$
也就是裴蜀定理的一部分.这样的整数u和v一定存在但不一定唯一,而$a\cdot u+b\cdot v$能表示出的最小的整数就是a,b的最大公因数

当a,b互素时,存在:
$$
a\cdot u+b\cdot v=1
$$
同时对多个整数也是成立的

