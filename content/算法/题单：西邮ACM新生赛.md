---
title: "题单：西邮ACM新生赛"
tags:
  - 算法
---

题单如下:
https://vjudge.net/article/6628
https://vjudge.net/article/7831
https://vjudge.net/article/16618


# 第一个题单

https://vjudge.net/article/6628

### 生日相同2.0

题目：

在一个有180人的大班级中，存在两个人生日相同的概率非常大，现给出每个学生的名字，出生月日。试找出所有生日相同的学生。
**Input**
第一行为整数n，表示有n个学生，n ≤ 180。此后每行包含一个字符串和两个整数，分别表示学生的名字（名字第一个字母大写，其余小写，不含空格，且长度小于20）和出生月(1 ≤ m ≤ 12)日(1 ≤ d ≤ 31)。名字、月、日之间用一个空格分隔
**Output**
每组生日相同的学生，输出一行，其中前两个数字表示月和日，后面跟着所有在当天出生的学生的名字，数字、名字之间都用一个空格分隔。对所有的输出，要求按**日期从前到后**的顺序输出。 对生日相同的名字，**按名字从短到长按序输出，长度相同的按字典序输出**。如没有生日相同的学生，输出”None”

题解:
```python
n = int(input())
students = {}

for _ in range(n):
    name, m, d = input().split()
    date = (int(m), int(d))
    students.setdefault(date, []).append(name)

has_dup = False
for date in sorted(students):
    names = students[date]
    if len(names) > 1:
        has_dup = True
        names.sort(key=lambda x: (len(x), x))
        print(date[0], date[1], *names)

if not has_dup:
    print("None")
```

使用字典存放数据，以日期（元组）为键，以名字（数组）为值，使用`.setdefault()`和`.append()`初始化或是存放名字到对应日期的数组中

题目要求,如果一个日期只有一个同学,那么打印`None`.这里使用`has_dup`判断

这里用到了`*`,也就是解包,在print中使用的时候会直接打印并添加空格

这里有一段:
```python
names.sort(key=lambda x:(len(x),x))
```
使用了**匿名函数**和**自定义排序规则**:对于每一个元素`x`,返回一个元组`(len(x),x)`作为排序规则:优先按照升序,元素长度排,长度相同则按照字典序排列

注意到元组是可以使用索引的,不要忘了

### 输出浮点数

>学习一下有关f-string的知识

`f-string`可以用来输出不同格式的数据:
```python
x=3.1415926535

print(f'{x:.0f}')#四舍五入为整数
print(f'{x:10.2f}')#右对齐，同时宽度为10
print(f'{x:<10.2f}')#左对齐
print(f'{x:>10.2f}')#右对齐
print(f'{x:010.2f}')#前导零
print(f'{x:>.2e}')#科学计数法
print(f'{x:>.2%}')#百分比
print(f'{x:>g}')#自动选择f/e
```
输出:`
```text
3
      3.14
3.14      
      3.14
0000003.14
3.14e+00
314.16%
3.14159
```

### 计算三角形面积

学习如何**高效而优雅的输入**

直接一次性输入所有数据,然后通过**迭代器**来分配:
```python
it = iter(sys.stdin.read().split())#这里已经将所有数据放入it
for _ in range(n):
    name = next(it)
    age = int(next(it))
    score = float(next(it))
    print(name, age, score)
```

### 苹果和虫子2

向上整除
$$
(a+b-1)//b
$$
还有就是要注意有小于零的情况，需要与0做比较

```python
import sys
input = lambda: sys.stdin.readline().strip()

n, x, y = map(int, input().split())

need = (y + x - 1) // x        
ans = max(0, n - need)
print(ans)
```

### 分离整数的各个数位

实现从数组的最后一位向前递推
```python
import sys
input=lambda:sys.stdin.readline().strip()

n=input()
s=len(n)
for i in range(s-1,-1,-1):
      print(n[i],end=' ')
```
还有更优雅的写法:
```python
import sys
input=lambda:sys.stdin.readline().strip()

n=input()
print(" ".join(n[::-1])) 
```

或者直接使用`reversed()`

### 求特殊自然数

要求计算7和9进制

```python
import sys
input=lambda:sys.stdin.readline().strip()

i=81
while 1:
      temp=i
      s11=temp%7
      temp//=7
      s12=temp%7
      temp//=7
      s13=temp%7

      temp=i
      s21=temp%9
      temp//=9
      s22=temp%9
      temp//=9
      s23=temp%9


      if (s11==s23) and (s12==s22) and (s13==s21):
            print(i)
            print(s21*100+s22*10+s23)
            print(s11*100+s12*10+s13)

            break
      i+=1
#7->48 342
#9->80 728

```

也可以自己写一个进制转换程序

```python
def ten_to_other(n, base):
    if n == 0: return "0"
    res = []
    while n > 0:
        res.append(str(n % base)) # 取余
        n //= base                # 整除
    return "".join(res[::-1])     # 逆序拼接
```

### Jolly Jumpers

```python
import sys
input=lambda:sys.stdin.readline().strip()

data=list(map(int,input().split()))
n=data[0]
arr=data[1:]
lst=[]
for i in range(n-1):
      s=abs(arr[i]-arr[i+1])
      if s<n and s!=0:
            lst.append(s)
lst=set(lst)
if len(lst)==n-1:
      print('Jolly')
else:
      print('Not jolly')

```

### 图像旋转


```python
import sys
input=lambda:sys.stdin.readline().strip()

n,m=map(int,input().split())
img=[list(map(int,input().split())) for _ in range(n)]
```

题目要求得到旋转90度后得到的新矩阵，那么先推导一下新的矩阵的每一个元素对应原来矩阵的哪个元素：

首先是创建一个新的矩阵`img_new`
```python
img_new=[[0]*n for _ in range(m)]
```

然后是找到两个矩阵之间的关系：

假设：
$$
\begin{bmatrix}
00&01&02\\
10&11&12\\
20&21&22
\end{bmatrix}_{n\times m}
\rightarrow
\begin{bmatrix}
20&10&00\\
21&11&01\\
22&12&02
\end{bmatrix}_{m\times n}
$$

推导的顺序是一行一行来的，可以得到：

新矩阵 的 列 就是 原来矩阵 的 行
新矩阵 的 行 就是 原来矩阵 的 反转

简单来说就是 原来的矩阵进行了**上下翻转，转置**的操作

上下反转有：
$$
(r,c)\rightarrow (n-1-r,c)
$$
转置有：
$$
(r,c)->(c,r)
$$
合起来就是：
$$
(r,c)\rightarrow(c,n-1-r)
$$

如果这里的翻转和转置反过来，也就是：
$$
(r,c)->(n-1-c,r)
$$
就是逆时针旋转90度

源码：
```python
import sys
input=lambda:sys.stdin.readline().strip()

n,m=map(int,input().split())
img=[list(map(int,input().split())) for _ in range(n)]

#显式循环构造：
img_new=[[0]*n for _ in range(m)]

for r in range(m):
    for c in range(n):
        img_new[r][c]=img[n-1-c][r]

for i in range(m):
    print(" ".join(map(str,img_new[i])))

```

### 变幻的矩阵

超级大杂烩，和上面那个差不多

```python
import sys
input=lambda:sys.stdin.readline().strip()

def judge(arr1,arr2,n):
    arr_new=[[0]*n for _ in range(n)]
    for r in range(n):
        for c in range(n):
            arr_new[r][c]=arr1[n-1-c][r]
    if arr_new==arr2:
        return 1
    arr_new=[[0]*n for _ in range(n)]
    for r in range(n):
        for c in range(n):
            arr_new[r][c]=arr1[c][n-1-r]
    if arr_new==arr2:
        return 2
        arr_new=[[0]*n for _ in range(n)]
    for r in range(n):
        for c in range(n):
            arr_new[r][c]=arr1[n-1-r][n-1-c]
    if arr_new==arr2:
        return 3
    if arr1==arr2:
        return 4
    else:
        return 5


n=int(input())
arr1=[input().split() for _ in range(n)]
arr2=[input().split() for _ in range(n)]

print(judge(arr1,arr2,n))
```

### 二维数组右上左下遍历

这里需要分两部分：第一部分是先将前m个斜线列完 第二部分是将剩下m-1列列完

在输出每一斜行时，只需要定下**首个元素的位置**即可，之后的步骤只需要行+1列-1即可。这么做的保证是：**规定了行<n且列>=0**.

第一部分,首个元素的行标都是`1`,列标是递增到`m-1`(也就是最后一列)
第二部分,首个元素的行标是从`1`到`n-1`(也就是最后一行),列标都是`m-1`

如下：

```python
import sys
input=lambda:sys.stdin.readline().strip()

n,m=map(int,input().split())
lst=[list(map(int,input().split())) for _ in range(n)]
#第一轮，先读完前m个斜线
for i in range(m):
    x=0
    y=i
    while x<n and y>=0:
        print(lst[x][y])
        x+=1
        y-=1
#第二轮
for i in range(1,n):
    x=i
    y=m-1
    while x<n and y>=0:
        print(lst[x][y])
        x+=1
        y-=1
```

### 二维回形针遍历

可以学习一下怎么倒序输出

例如想要从`10`输出到`1`,就可以这么写:
```python
for i in range(10,0,-1):
    print(i)
```

```python
import sys
input=lambda:sys.stdin.readline().strip()

n,m=map(int,input().split())
lst=[list(map(int,input().split())) for _ in range(n)]

top=0
low=n-1
right=m-1
left=0

while top<=low and left<=right:
    for i in range(left,right+1):
        print(lst[top][i])
    top+=1

    for i in range(top,low+1):
        print(lst[i][right])
    right-=1

    if top<=low and left<=right:
        for i in range(right,left-1,-1):
            print(lst[low][i])
        low-=1

    if top<=low and left<=right:
        for i in range(low,top-1,-1):
            print(lst[i][left])
        left+=1
```

### 最匹配的矩阵

最雷霆的矩阵有感觉吗

源码:
```python
import sys
input=lambda:sys.stdin.readline().strip()

#求一个最小的绝对值，可以在每一次求值时比较并更新最小值

m,n=map(int,input().split())
lst_a=[list(map(int,input().split())) for _ in range(m)]
r,s=map(int,input().split())
lst_b=[list(map(int,input().split())) for _ in range(r)]

temp_min=float('inf')
best_r=0
best_c=0

for i in range(m-r+1):
      for j in range(n-s+1):

            current_diff = 0#当前行列的差值
            
            for a in range(r):
                  for b in range(s):
                        current_diff+=abs(lst_a[i+a][j+b]-lst_b[a][b])

            if current_diff<temp_min:
                  temp_min=current_diff
                  best_r=i
                  best_c=j
for i in range(r):
      for j in range(s):
            print(lst_a[best_r+i][best_c+j],end=' ')
      print()

```

### 寻宝

这里用到了`sys`库的函数读取所有数据 方便分配

```python
data=sys.stdin.read().split()
```

设置一个公用索引`idx`进行分配

```python
import sys
input=lambda:sys.stdin.readline().strip()

data=sys.stdin.read().split()
idx=0

n=int(data[idx]);idx+=1
m=int(data[idx]);idx+=1

floors=[]
for _ in range(n):
      rooms=[]
      for _ in range(m):
            s=int(data[idx]);idx+=1
            t=int(data[idx]);idx+=1
            rooms.append((s,t))
      floors.append(rooms)
pos=int(data[idx])
ans=0

for i in range(n):
      a,b=floors[i][pos]
      ans=(ans+b)%20123

      cnt=sum(r[0] for r in floors[i])

      step=(b-1)%cnt+1

      while step:
            if floors[i][pos][0]==1:
                  step-=1
            if step==0:
                  break
            pos=(pos+1)%m
print(ans)
```
结果居然超出内存了（汗）

换一个方法：
```python
import sys
input=lambda:sys.stdin.readline().split()

data=sys.stdin.read().split()
idx=0

n=int(data[idx]);idx+=1
m=int(data[idx]);idx+=1

stairs=[]
nums=[]

for i in range(n):
      row_stairs=[]
      row_nums=[]
      for j in range(m):
            row_stairs.append(int(data[idx]));idx+=1
            row_nums.append(int(data[idx]));idx+=1
      stairs.append(row_stairs)
      nums.append(row_nums)

pos=int(data[idx])
ans=0

for i in range(n):
      x=nums[i][pos]
      ans=(ans+x)%20123

      cnt=sum(stairs[i])

      step=(x-1)%cnt+1#

      while step:
            if stairs[i][pos]==1:
                  step-=1
            if step==0:
                  break
            pos+=1
            if pos==m:
                  pos=0

print(ans)
```
又来？

貌似是因为`sys.stdin.read()`的缘故，那么后边换成一行一行读的应该可以

如下：
```python
import sys
input=lambda:sys.stdin.readline().strip()

n,m=map(int,input().split())

stairs=[]
nums=[]

for i in range(n):
      row_stairs=[]
      row_nums=[]
      for j in range(m):
            a,b=map(int,input().split())
            row_stairs.append(a)
            row_nums.append(b)
      stairs.append(row_stairs)
      nums.append(row_nums)

pos=int(input())
ans=0

for i in range(n):
      x=nums[i][pos]
      ans=(ans+x)%20123

      cnt=sum(stairs[i])

      step=(x-1)%cnt+1

      while step:
            if stairs[i][pos]==1:
                  step-=1
            if step==0:
                  break
            pos+=1
            if pos==m:
                  pos=0

print(ans)
```

`stairs`存放每个楼层的每个房间是否有上去的通道

`nums`存放每个房间和每个房间的数字


这里的`cnt`统计了应该走多少步.这相当于一个**环**上的循环:在环上找到有`1`(包括第一个pos),然后`step`-1.

为了防止step过大,可以将step通过取余压缩一下:

由于不知道`pos`距第一个`1`有多远,不妨先走到第一个`1`处,此时`step=step-1`.

这是`step`只要大于三就会回到原处,也就是:

$$
(step-1)\mod {cnt}=  (step-1)
$$
也就是说有这样的关系:
$$
step=step-1+1=(step-1)\%cnt+1
$$
同时还要防止cnt不为0,但是已经通过了就没有必要了

### Vigenère密码

定义了一种运算，可以发现是下标之间的加法

对应的原文需要映射到\[0,25\]的范围内，同时要保证和密文的大小写一致：

题目考察的是**解密**，加密是**明文+密钥=密文**，那么解密就是**明文=密文-密钥**。

源码:
```python
import sys
input=lambda:sys.stdin.readline().strip()

k=input().upper()
m=input()
result=[]
for i in range(len(m)):
      #k=i%len(k)
      if ord(m[i])<=ord('z') and ord(m[i])>=ord('a'):
            result.append(chr((ord(m[i])-ord('a')-ord(k[i%len(k)])+ord('A'))%26+ord('a')))
      else:
            result.append(chr((ord(m[i])-ord('A')-ord(k[i%len(k)])+ord('A'))%26+ord('A')))
print("".join(result))
```

### 图像旋转翻转变换

同样的是反转图像，这次不一定是方阵，但逻辑一样

需要提前设置空的二维数组

其中，
顺时针:上下->转置
逆时针:转置->上下
上下:行倒过来
左右:列倒过来

同时还要注意,转置后列和行需要**翻转**

源码：
```python
import sys
input=lambda:sys.stdin.readline().strip()

def A(n,m,lst):
      new_list=[[0]*n for _ in range(m)]
      for i in range(m):
            for j in range(n):
                  new_list[i][j]=lst[n-1-j][i]
      return m,n,new_list
def B(n,m,lst):
      new_list=[[0]*n for _ in range(m)]
      for i in range(m):
            for j in range(n):
                  new_list[i][j]=lst[j][m-1-i]
      return m,n,new_list
def C(n,m,lst):
      new_list=[[0]*m for _ in range(n)]
      for i in range(n):
            for j in range(m):
                  new_list[i][j]=lst[i][m-1-j]
      return n,m,new_list
def D(n,m,lst):
      new_list=[[0]*m for _ in range(n)]
      for i in range(n):
            for j in range(m):
                  new_list[i][j]=lst[n-1-i][j]
      return n,m,new_list

n,m=map(int,input().split())
lst=[]
for i in range(n):
      lst.append(list(map(int,input().split())))
methods=input()
for s in methods:
      if s=='A':
            n,m,lst=A(n,m,lst)
      if s=='B':
            n,m,lst=B(n,m,lst)
      if s=='C':
            n,m,lst=C(n,m,lst)
      if s=='D':
            n,m,lst=D(n,m,lst)
for i in range(n):
      for j in range(m):
            print(lst[i][j],end=' ')
      print()
```

### 输出亲朋字符串

要求输出当前位字符的ascii值加上下一位字符的ascii值的数字的字符

这里要注意,如果第一个字符是**空格**,使用`strip()`函数会直接将开头的空格和结尾的空格消去;但如果不使用`strip()`又会导致最后出现`\n`.那么可以使用`.rstrip()`函数指定

```python
```python
import sys
input=lambda:sys.stdin.readline().rstrip('\r\n')

s=input()
results=[]
for i in range(len(s)-1):
      results.append(chr(ord(s[i])+ord(s[i+1])))
results.append(chr(ord(s[0])+ord(s[len(s)-1])))
print("".join(results))
```bash

## 潜伏者

正好可以熟悉一下python中**字典**的用法
```python
import sys
input=lambda:sys.stdin.readline().strip()

str1=input()
str2=input()
m=input()

if(len(set(str1)))!=26:
      print('Failed')
      sys.exit(0)

enc={}
dec={}
for i,j in zip(str1,str2):
      if i in enc and enc[i]!=j:
            print("Failed");sys.exit(0)
      if j in dec and dec[j]!=i:
            print("Failed");sys.exit(0) #单射的要求
      enc[i]=j
      dec[j]=i

#下面恢复原文
result=[]
for i in m:
      result.append(enc[i])
      
print("".join(result))
```text
这里要求实现**单射**,也就是对于两个字典(加密和解密),其中的每一个元素都是一一对应的

恢复明文时已经满足了明文中的所有元素都在`enc`字典中,直接利用键值对的方式解密即可

## 字符串判等

使用`replace()`函数可以快速处理字符串中的重复元素

```python
import sys
input=lambda:sys.stdin.readline().strip()

str1=input().upper().replace(" ","")
str2=input().upper().replace(" ","")

if str1==str2:
      print('YES')
else:
      print('NO')
```bash

## 删除单词后缀
```python
import sys
input=lambda:sys.stdin.readline().strip()

str1=input()
if str1[-2:]=='er' or str1[-2:]=='ly':
      print(str1[:-2])
elif str1[-3:]=='ing':
      print(str1[:-3])
else:
      print(str1)
```bash

# ISBN号码

```python
import sys
input=lambda:sys.stdin.readline().strip()

str1=input()
sum_1=0
j=1
for i in range(len(str1)-1):
      if str1[i]=='-':
            continue
      sum_1+=int(str1[i])*j
      j+=1
if str1[-1]=='X':
      check=10
else:
      check=int(str1[-1])
if sum_1%11==check:
      print("Right")
else:
      if sum_1%11==10:
            d='X'
      else:
            d=sum_1%11
      print(str1[:-1]+str(d))
```bash

## 神奇序列求和

递推式：
$$
a_{n+1}=a_n+a_1\cdot3^{n-1}
$$
源码：
```python
import sys
input=lambda:sys.stdin.readline().strip()

def 数列(a1,n):
      return a1*((1+3**(n))//2)

s1,s2,n=map(int,input().split())#注意！这里的n是操作次数，操作0次就是a1,因此递推式中的n-1要变为n
a1=s1+s2
print(数列(a1,n))
```bash

## 数字三角形

非常好题目使我入门**动态规划**

此题不能从常规的**贪心**思想出发，而是**最优子结构**和**自底向上**的思想

假设如下：

$$
\begin{matrix}
&&&&7\\
&&&3&&8\\
&&8&&1&&0\\
&2&&7&&4&&4\\
4&&5&&2&&6&&5\\
\end{matrix}
$$
从倒数第二行开始,生成新的一行,规则就是**寻找最大值**
也就是:
$$
\begin{matrix}
&&&&7\\
&&&3&&8\\
&&8&&1&&0\\
&7&&12&&10&&10\\
\end{matrix}
$$
然后继续:
$$
\begin{matrix}
&&&&7\\
&&&3&&8\\
&&20&&13&&10\\
\rightarrow
\end{matrix}
$$

$$
\begin{matrix}
&&&&7\\
&&&23&&21\\
\rightarrow
\end{matrix}
$$
$$
\begin{matrix}
&&&&30\\
\end{matrix}
$$
这样最大值就产生了
实现如下:
```python
import sys
input=lambda:sys.stdin.readline().strip()

def DP(lst,n):
      while n-2>=0:
            for i in range(len(lst[n-2])):
                  lst[n-2][i]+=max(lst[n-1][i],lst[n-1][i+1])
            n-=1

n=int(input())
lst=[]
for i in range(n):
      sm=list(map(int,input().split()))
      lst.append(sm)
DP(lst,n)
print(lst[0][0])
```text
这里循环的推荐写法如下:
```python
for i in range(n - 2, -1, -1):
    for j in range(len(lst[i])):
        lst[i][j] += max(lst[i+1][j], lst[i+1][j+1])
```bash

## 最接近的分数

$$
\begin{gather}
\frac{p}{q}<\frac{A}{B}\\
Bp<Aq\\
Bp\leq Aq-1\\
p<\lfloor \frac{Aq-1}{B} \rfloor
\end{gather}
$$
python中的`//`就是向下整除
$$
\frac{temp\_p}{temp\_q}<\frac{p}{q}
$$
最后的判断逻辑如上

```python
import sys
from math import gcd
input=lambda:sys.stdin.readline().strip()

n,a,b=map(int,input().split())
temp_p=0
temp_q=1
for q in range(2,n+1):
      p=(a*q-1)//b
      if gcd(p,q)==1 and p>0:
            if temp_p*q<temp_q*p:
                  temp_p=p
                  temp_q=q

print(temp_p,temp_q)
```bash

## 求区间和

有关**前缀和**

$$
S_n=\sum^n_{i=1}a_i=a_1+a_2+\cdots+a_n
$$
对于区间\[l,r],有:
$$
a_l+a_{l+1}+\cdots+a_r=S_r-S_{l-1}
$$
首先是初始化一个预处理的数组,在第`i`项包含前`i`个数的和

```python
lst=[1,2,3,4]
pre=[0]*(n+1)
for i in range(1,n+1):
	pre[i]=pre[i-1]+lst[i-1]
```text
完整如下:
```python
import sys
from math import gcd
input=lambda:sys.stdin.readline().strip()

n=int(input())
lst=list(map(int,input().split()))
m=int(input())

pre=[0]*(n+1)
for i in range(1,n+1):
	pre[i]=pre[i-1]+lst[i-1]
for _ in range(m):
      a,b=map(int,input().split())
      print(pre[b]-pre[a-1])
```bash

## 语文成绩

运用到了**差分**的思想,使用一个数组`diff`记录下有关的记录

```python
import sys
input=lambda:sys.stdin.readline().strip()

n,p=map(int,input().split())
lst=list(map(int,input().split()))
pre=[0]*(n+1)

diff=[0]*(n+2)

for i in range(p):
      a,b,z=map(int,input().split())
      diff[a]+=z
      diff[b+1]-=z

temp_min=100000
idx=0

for i in range(n):
      idx+=diff[i+1]
      temp_min=min(temp_min,lst[i]+idx)
print(temp_min)
```text
但是这一版会报**MLE**.那么换成用**迭代器**来读取

貌似python无解,我已急哭

## 谁考了第k名

使用`lambda`实现了自定义key排序,同时使用`reverse`实现了**降序排序**

```python
import sys
input=lambda:sys.stdin.readline().strip()

n,k=map(int,input().split())
lst=[]
for i in range(n):
      son_lst=[]
      a,b=input().split()
      son_lst.append(a)
      son_lst.append(float(b))
      lst.append(son_lst)


lst.sort(key=lambda x:x[1],reverse=True)
print(f'{lst[k-1][0]} {lst[k-1][1]:g}')
```text

注意这里的浮点数的输出要使用`g`

## 插入:lambda的用法

`lambda`可以创建一个**匿名函数**,只能接受**一个表达式**,返回值是这个表达式的结果

也就是:
```python
lambda 参数1,参数2,...:表达式
```text
等价于:
```python
def 函数(参数1,参数2,...):
	return 表达式
```text

几个例子:
```python
f=lambda x:x+1
print(f(1123))
```text

最常用的场景就是排序中的参数`key`

也可以用在`map`/`filter`函数中:
```python
nums = [1, 2, 3, 4]
squares = list(map(lambda x: x * x, nums))       # [1, 4, 9, 16]
evens = list(filter(lambda x: x % 2 == 0, nums)) # [2, 4]
```text
以及**多级排序**:
```python
## 先按成绩降序，成绩相同按学号升序
lst.sort(key=lambda x: (-x[1], x[0]))
```bash

## 成绩排序

多级排序

```python
import sys
input=lambda:sys.stdin.readline().strip()

n=int(input())
lst=[]
for i in range(n):
      small_lst=[]
      a,b=input().split()
      small_lst.append(a)
      small_lst.append(int(b))
      lst.append(small_lst)
lst.sort(key=lambda x:(-x[1],x[0]))
for i in range(n):
      print(f'{lst[i][0]} {lst[i][1]}')

```bash

## 整数奇偶排序

比较老实的方法:

```python
import sys
input=lambda:sys.stdin.readline().strip()

lst=list(map(int,input().split()))
n=10
evens=[]
odds=[]
for i in range(n):
      if lst[i]%2==0:
            evens.append(lst[i])
      else:
            odds.append(lst[i])

lst=map(str,sorted(odds,reverse=True)+sorted(evens))

print(" ".join(lst))

```text

比较聪明的方法:

可以使用匿名变量,使用**元组**存储是奇数还是偶数,
```python
lst.sort(key=lambda x:(x%2==0,x if x%2==0 else -x))
```text
也就是:
```python
import sys
input=lambda:sys.stdin.readline().strip()

lst=list(map(int,input().split()))
n=10

lst.sort(key=lambda x:(x%2==0,x if x%2==0 else -x))

lst=list(map(str,lst))
print(" ".join(lst))
```bash

## 输出前k大的数

比较简单：
```python
import sys
input=lambda:sys.stdin.readline().strip()

n=int(input())
lst=list(map(int,input().split()))
k=int(input())
print("\n".join(map(str,sorted(lst,reverse=True)[:k])))
```bash

## 领地选择

有关二维数组的**前缀和**

![[5c7765555c652c54795a3df466a5462c.jpg|594]]

也就是说递推得到的前缀和的公式是：
$$
pre[i][j]=pre[i-1][j]+pre[i][j-1]-pre[i-1][j-1]+a[i][j]
$$
同样得到c\*c方阵和的公式是：
$$
pre[i2][j2] - pre[i-1][j2] - pre[i2][j-1] + pre[i-1][j-1]
$$
其中:
$$
\begin{gather}
j2=j+c-1\\
i2=i+c-1
\end{gather}
$$
源码:
```python
import sys
input = lambda: sys.stdin.readline().strip()

n, m, c = map(int, input().split())
lst = []
for _ in range(n):
    lst.append(list(map(int, input().split())))

pre=[[0]*(m+1) for _ in range(n+1)]

for i in range(1,n+1):
      for j in range(1,m+1):
            pre[i][j]=pre[i-1][j]+pre[i][j-1]-pre[i-1][j-1]+lst[i-1][j-1]

best=-float('inf')
ans_i=ans_j=1
for i in range(1,n-c+2):
      for j in range(1,m-c+2):
            s=pre[i+c-1][j+c-1]-pre[i-1][j+c-1]-pre[i+c-1][j-1]+pre[i-1][j-1]
            if s>best:
                  best=s
                  ans_i=i
                  ans_j=j
print(ans_i,ans_j)

```text

```python
import sys

def main():
    data = sys.stdin.buffer.read().split()
    idx = 0
    n = int(data[idx]); idx += 1
    m = int(data[idx]); idx += 1
    c = int(data[idx]); idx += 1

    pre = [[0] * (m + 1) for _ in range(n + 1)]

    for i in range(1, n + 1):
        row_sum = 0
        pi = pre[i]
        pim1 = pre[i - 1]
        for j in range(1, m + 1):
            row_sum += int(data[idx]); idx += 1
            pi[j] = pim1[j] + row_sum

    best = -10**18
    ans_i = ans_j = 1

    for i in range(1, n - c + 2):
        pi2 = pre[i + c - 1]
        pi1 = pre[i - 1]
        for j in range(1, m - c + 2):
            s = pi2[j + c - 1] - pi1[j + c - 1] - pi2[j - 1] + pi1[j - 1]
            if s > best:
                best = s
                ans_i = i
                ans_j = j

    print(ans_i, ans_j)

main()
```bash

## 波兰表达式

学习一下与栈有关的知识

使用`pop`可以弹出栈尾的元素.栈是遵循**先进后出**的原则的

```python
import sys
input=lambda:sys.stdin.readline().strip()

lst=input().split()
stack=[]

for i in lst[::-1]:
    if i not in "+-*/":
        stack.append(i)
    else:
        left=float(stack.pop())
        right=float(stack.pop())
        if i=='+':
            stack.append(left+right)
        if i=='-':
            stack.append(left-right)
        if i=='*':
            stack.append(left*right)
        if i=='/':
            stack.append(left/right)
print(f'{stack[0]:f}')
```bash

## 布尔表达式

貌似要用栈但是我发现了更雷霆的做法：
```python
import sys
input=lambda:sys.stdin.readline().strip()

lst=sys.stdin.read().strip().split('\n')
for i in lst:
    i=i.replace('V','True ').replace('F','False ')
    i=i.replace('!','not ').replace('&','and ').replace('|','or ')
    if eval(i):
        print('V')
    else:
        print('F')

```bash

## Card Stacking

学习一下python中的队列

**队列**是先进先出的数据结构,可以使用`queue`模块实现

```python
import sys
from collections import deque
input=lambda:sys.stdin.readline().strip()

#普通队列
q=deque()
x=1
q.append(x)
q.popleft()
if q:
    x=q[0]
print(len(q))
#数组模拟
N=10000005
p=[0]*N
head=0#队首指针
tail=0#队尾指针

#入队操作
q[tail]=1
tail+=1

#出队
x=q[head]
head+=1

#判空
empty=(head==tail)

#队列大小
size=tail-head

```text

源码:
```python
import sys
input=lambda:sys.stdin.readline().strip()

n,k,p=map(int,input().split())
q=[a for a in range(1,k+1)]
recode=[]
head=0
for i in range(1,k+1):
    card=q[head]
    head+=1

    if i%n==0:
        recode.append(card)
    if head<len(q):
        for _ in range(p):
            q.append(q[head])
            head+=1
for i in sorted(recode):
    print(i)
```bash

## Blah数集

使用两组队列来存储对应的数据(队列`3x+1`和队列`2x+1`)

使用python自带`deque`的会**超时**:

```python
import sys
from collections import deque
input=lambda:sys.stdin.readline().strip()


it=iter(list(map(int,sys.stdin.read().strip().split())))
for a in it:
    n=next(it)
    x2=deque([2*a+1])
    x3=deque([3*a+1])
    count=1
    while 1:
        if x2[0]>x3[0]:
            x=x3.popleft()
        elif x2[0]<x3[0]:
            x=x2.popleft()
        else:
            x=x2.popleft()
            q=x3.popleft()
        x2.append(2*x+1)
        x3.append(3*x+1)
        count+=1
        if count==n:
            print(x)
            break
        #神了，如果以后遇到这种测试点哥我直接给了
        if n==1:
            print(a)
            break
```text
尝试使用数组来模拟:
```python
import sys
from collections import deque
input=lambda:sys.stdin.readline().strip()


it=iter(list(map(int,sys.stdin.read().strip().split())))
for a in it:
    n=next(it)
    x2=[0]*(n+1)
    x3=[0]*(n+1)
    x2[0]=a*2+1
    x3[0]=a*3+1
    h2=0
    h3=0
    t2=t3=1
    count=1
    if n==1:
            print(a)
            continue
    while 1:
        if x2[h2]>x3[h3]:
            x=x3[h3]
            h3+=1
        elif x2[h2]<x3[h3]:
            x=x2[h2]
            h2+=1
        else:
            x=x2[h2]
            h2+=1
            h3+=1
        count+=1
        if count==n:
            print(x)
            break
        x2[t2]=2*x+1
        x3[t3]=3*x+1
        t2+=1
        t3+=1
        #神了，如果以后遇到这种测试点哥我直接给了
```text
依旧


## 素数密度

写一个判断质数的函数:
```python
def is_prime(a):
    if a<2:
        return False
    if a==2:
        return True
    if a%2==0:
        return False
    for i in range(3,math.isqrt(a)+1,2):
        if a%i==0:
            return False
    return True
```text

然后加上一个循环统计即可:
```python
import sys
import math
input=lambda:sys.stdin.readline().strip()

def is_prime(a):
    if a<2:
        return False
    if a==2:
        return True
    if a%2==0:
        return False
    for i in range(3,math.isqrt(a)+1,2):
        if a%i==0:
            return False
    return True

n,m=map(int,input().split())

sum=0
for i in range(n,m+1):
    if is_prime(i):
        sum+=1

print(sum)

```text

不对！！！

直接超时了有感觉吗，大数的判断极其缓慢

这里使用**欧拉筛+分段筛**来解决

分段筛的实现比较玄乎

```python
import sys
input = lambda: sys.stdin.readline().strip()

#欧拉筛(线性筛) 用于输出0-n的素数
def euler_sieve(n):
    is_prime=[True]*(n+1)
    is_prime[0]=is_prime[1]=False
    primes=[]
    for i in range(2,n+1):
        if is_prime[i]:
            primes.append(i)
        for p in primes:
            if i*p>n:
                break
            is_prime[i*p]=False
            if i%p==0:
                break
    return primes

l,r=map(int,input().split())
limit=int(r**0.5)+1
primes_list=euler_sieve(limit)

size=r-l+1
is_prime=bytearray([1])*size

for p in primes_list:
    if p*p>r:
        continue
    start=p*p
    if start<l:
        start=((l + p - 1) // p) * p#找到不大于l的p的倍数
    for x in range(start,r+1,p):
        is_prime[x-l]=0

print(sum(is_prime))
```text


```
