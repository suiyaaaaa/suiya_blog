
# 算法基础

## 快读模板

可以提高读入数据效率：
```python
import sys
input=lambda:sys.stdin.readline().strip()
```
`lambda`表达式

```python
x=lambda a:a+10
print(x(5)) #输出15
```
一个例子:获得中间的数:
```python
get_mid=lambda nums:nums[len(nums)//2]  
print(get_mid([1,2,3,4,5,6,7]))
```

## split()
`split()`字符串方法,按照指定的分隔符,把一个字符串切成多个子串,返回一个列表
```python
a,b,c=input().split()
```
也可以指定**分割次数**
## map()
`map()` 基本语法：`map(函数,可迭代对象)`
类似于**批量映射**.比如下面:
```python
lst=input().split()
a,b,c=list(map(int,lst))
```
但同时`map`具有**惰性**,最好先转成`list`
等效的有**推导式**:
```python
lst=input().split()
a,b,c=[int(i) for i in lst]
```

## sum()
`sum()` 对一个**可迭代对象**(列表,元组等)的所有元素求和


`sorted()` 对**可迭代对象**进行排序,返回一个列表
基本语法:`sorted(iterable,key=None,reverse=False)`
- `iterable` 可迭代对象
- `key` 排序规则 可以传入一个函数 指定排序依据
- `reverse` 是否反向排序 默认`false`即**升序**

比如:按照字符串长度排序:
```python
str=["1","123123","123124"]
print(sorted(str,key=len,reverse=True))
print(sorted(str,key=len))
```
比较灵活的运用:
```python
#按照第二个字符排序
x=["apple","cat","banana"]
sorted_words=sorted(x,key=lambda x:x[1],reverse=True)
print(sorted_words)
```
这里的`lambda`是一个**匿名函数**,对每个元素都使用key的这个函数,将得到的结果作为**排序依据**
这里的key甚至可以返回**元组**等类型:先比第一个,相等在比第二个,逐位比较

**输入:**
```python
#1:单行处理多个整数
a,b,c=map(int,input().split())
print(1,2,3)
#2:多行处理多个整数(每行一个)
n=int(input())
lst=[int(input()) for _ in range(n)]
#3:矩阵输出
r,c=map(int,input().split())
matrix=[list(map(int,input().split())) for _ in range(r)]
print(matrix)
#列表套列表
```

## 字符串编码

编码转换`encode`
## encode(),decode()
```python
a1=a.encode()
#a1=b'hello'
a2=a1.decode()
#a2=hello
```
实现`str`和`bytes`之间的转换
常见的编码有:
```python
"hello".encode("ascii")     # 纯英文，1 字节/字符
"你好".encode("utf-8")       # 中文，3 字节/字符
"你好".encode("gbk")         # 中文，2 字节/字符（国内老系统）
"hello".encode()             # 默认 utf-8
```
## base64
包括有`base64`编码:
```python
import base64  
  
data="你好".encode('utf-8') #先转换为字节  
print(data)  
b_64=base64.b64encode(data) #base64编码（bytes）  
print(b_64)  
b_64_decode=base64.b64decode(b_64).decode('utf-8') #字节转换为字符串  
print(b_64_decode)
```
## url
包括`URL`编码
```python
from urllib.parse import quote,unquote  
  
print(quote('你好，世界'))  
print(unquote("%E4%BD%A0%E5%A5%BD%EF%BC%8C%E4%B8%96%E7%95%8C"))
```

## 字符串操作

`+`字符串拼接
## sep
`print()`中有`sep`(seperate)用于**分隔**,比如:
```python
print('a','b','c')#a b c

print('a','b','c',sep='-')#a-b-c

print('a','b','c',sep='')#abc

print('a','b','c',sep='\n')#a
#b
#c
```
## in
成员运算符`in`和`not in`
```python
a="suiya111"  
if "suiya" in a:  
    print("yesyesyes!")
```

索引包括切片(包前不包后)都是可以用的

**步长**:`字符串[起始:结束:步长]`
例如:
```python
s = "abcdefg"

s[::1]    # 'abcdefg'   默认步长 1，逐个取
s[::2]    # 'aceg'      每隔一个取（取索引 0,2,4,6）
s[1::2]   # 'bdf'       从索引 1 开始，每隔一个取
s[::3]    # 'adg'       取索引 0,3,6
```
其中步长为`-`时表示从左往右走:
```python
s = "abcdefg"

s[::-1]    # 'gfedcba'   反转字符串（最经典用法）
s[::-2]    # 'geca'      从右往左，每隔一个取
s[5:1:-1]  # 'fedc'      从索引 5 往左到索引 1（不含 1）
```
## find
**查找** `find`

检测某个子字符串是否在某个字符串中，有就返回开始位置的**下标**，否则返回`-1`

基本语法：
```python
a.find(子字符串,开始位置,结束位置)#这里同样是包前不包后的
```
## index
`index()`
检测某个子字符串是否在某字符串中,有则返回开始位置的下标,否则**报错**
```python
print(a.index('1e'))
```
## count
`count()`返回某个子字符串在整个字符串中出现的次数,没有返回0
同`find`和`index`
```python
a="aaababbccc"  
print(a.count('ab'))
```
    
## `startswith`

判断是否以某个子字符串开头,有就返回true.同样可以指定范围

```python
a="aaababbccc"  
print(a.startswith('a'))
```

## isupper()

检测字符串中所有字母是否全为大写,是就返回true
```python
a="ABD"  
print(a.isupper())
```

## replace()

格式`replace(旧内容,新内容,替换次数)`,返回一个新的字符串
```python
a="好好学习天天向上"  
a1=a.replace('好','不',1)  
print(a1)
#输出:不好学习天天向上
```

## capitalize()
首字母大写
```python
a="animenzzz"  
print(a.capitalize())
```

## lower
大写转换为小写

## upper
小写转换为大写

## rstrip()函数

`rstrip()`的参数是**字符集合**,用于删除字符串末尾的指定字符,默认删除空白字符(空格,`\t`,`\n`,`\r`)

如果传入一个字符串(如下):
```python

```


刷题参照[Python-Quick-Course/蓝桥杯Python冲刺课_课时1 语法基础/Python零基础算法上机辅导题目与官方链接（牛客版）.md at main · TsingPig/Python-Quick-Course](https://github.com/TsingPig/Python-Quick-Course/blob/main/%E8%93%9D%E6%A1%A5%E6%9D%AFPython%E5%86%B2%E5%88%BA%E8%AF%BE_%E8%AF%BE%E6%97%B61%20%E8%AF%AD%E6%B3%95%E5%9F%BA%E7%A1%80/Python%E9%9B%B6%E5%9F%BA%E7%A1%80%E7%AE%97%E6%B3%95%E4%B8%8A%E6%9C%BA%E8%BE%85%E5%AF%BC%E9%A2%98%E7%9B%AE%E4%B8%8E%E5%AE%98%E6%96%B9%E9%93%BE%E6%8E%A5%EF%BC%88%E7%89%9B%E5%AE%A2%E7%89%88%EF%BC%89.md)

# 新手40

## NP12 格式化输出（二）

```python
name=input()
print(name.lower())
print(name.upper())
for i in name.split():
    print(i[0].upper()+i[1:].lower(),end=" ")

```

主要是第二个测试点是用空格间隔开来的，需要先拆开来格式化再拼回去

```python
str=[1,2,3]
str.append("abd")
```
`.append()`用于在末尾添加元素

`insert()`函数:
列表方法,在**指定位置插入一个元素**
语法:
```python
list.insert(index,object)
```
后面的元素统一后移一位

## 有关**删除**(remove,pop,del,clear)
1 按值删除:`remove(value)`--删除第一个等于该值的元素
```python
names = ["Allen", "Tom", "Jerry", "Tom"]
names.remove("Tom")      # 只删第一个 Tom
print(names)             # ['Allen', 'Jerry', 'Tom']
```
2 按索引删除:`pop(index)`--删除后返回被删元素
**不传参默认删除最后一个元素**
```python
names = ["Allen", "Tom", "Jerry"]
x = names.pop(1)         # 删除索引 1 的 "Tom"
print(x)                 # Tom
print(names)             # ['Allen', 'Jerry']

names.pop()              # 删除最后一个 "Jerry"
```
3 按索引或是切片删除: `del`
```python
names = ["Allen", "Tom", "Jerry", "Spike"]
del names[0]             # 删索引 0 → ['Tom', 'Jerry', 'Spike']
del names[1:3]           # 删切片 → ['Tom', 'Spike']
del names                # 整个变量都删掉，之后 names 不存在
```
4 清空列表`clear()`
```python
names.clear
```
5 还有循环的方法(用于删除所有匹配元素)
```python
names = [n for n in names if n != "Tom"]
```
## sorted(),sort()
`sorted()`返回一个新列表
`list.sort()`原地修改列表,返回none
都支持`key`和`reverse`参数,true时降序

## reverse()
`.reverse`翻转list

## join
`join`基本语法:

```python
分隔符.join(可迭代对象)
```
- 参数是一个可迭代对象,但元素必须是字符串
- 返回字符串

例如:
```python
"".join(str(x) for x in lst)
```

## 生成器

一种惰性的可迭代对象,不会一次性将所有值算出来,只会在需要是现算一个值

形如:
```python
(...for...)
```

```python
g = (x * 2 for x in range(3))
print(g)            # <generator object <genexpr> at 0x...>  ← 还没算
print(next(g))      # 0   ← 现在才算第一个
print(next(g))      # 2
print(next(g))      # 4
```

## 有关二维数组

和c一样可以使用两个中括号索引
### np13

```
## 描述

牛牛正在做矩阵运算，他知道n个矩阵相加，就是将矩阵中每个位置的元素都乘上n。现有一个矩阵[123456789]⎣⎡​147​258​369​⎦⎤​，请使用list记录该矩阵，对于牛牛输入的数字n，输出n个该矩阵相加的结果。

### 输入描述：

输入整数n，0<n<10

### 输出描述：

输出n个矩阵相加的结果，直接以二维列表的形式输出。
```

可以使用列表推导式：
```python
result = [[a * mul for a in row] for row in my_list]
```

```python
import sys
input = lambda: sys.stdin.readline().strip()

my_list = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
mul = int(input())

result = [[a * mul for a in row] for row in my_list]

print(result)
```

## 元组

使用小括号定义，里面的元素不可被修改

注：单元素元组必须加逗号

```python
t1=(1,2,3)
t2=1,2,3#这里可以自动识别为元组
t3=()#空元组
t4=(1,)#单元组
```

**访问**

同list一样，可以使用索引和切片访问

如果元组里面装有一个列表，这个列表是可以修改的
```python
t1=(1,2,[1,2,3])
t1[2][1]=10
```

常用操作：
- 合并：可以使用`+`生成一个新的元组
- 计数和查找：`t.count(元素)`算某个元素的数量；`t.index(元素)`找下标
-  遍历：可以使用`for i in t`进行遍历

进阶用法：

A:解包
一次性将元组里的值赋给多个变量：
```python
point=(3,5)
a,b=point
```
配合`*`可以接收剩余参数:
```python
a,*b=(1,2,3,4)
#这里的b成为了列表
```

如果对元组修改就会导致:
```python
import sys
input=lambda:sys.stdin.readline().strip()

entry_form=("Niuniu","Niumei")

print(entry_form)
try:
    entry_form[1]="Niukele"
except TypeError:
    print('The entry form cannot be modified!')
```

### tuple函数

将其他可迭代对象转换为元组

```python
list1=[1,2,3]
t1=tuple(list1)

#字符串转换为元组
t2=tuple("allpe")
print(t2)
#输出:('a', 'p', 'p', 'l', 'e')

#对字典进行转换,默认只转换键key
dict1 = {'a': 1, 'b': 2}
t4 = tuple(dict1)
print(t4)  # 输出: ('a', 'b')
```

使用生成器来创建元组:
```python
a=tuple(i for i in range(1,6))
```

## 字典

一种无序,可变,以键值对存储的数据结构

```python
d= {"name":"mike","age":"123"}
```

- 键:不能是`list`,`dict`,要是可哈希的
- 值:任意python对象
- 键唯一,重复赋值会覆盖

### 创建字典

```python
d1={}
d2={"a":"1","b":"2"}
d3=dict(a=1,b=2) #关键字参数
d4=dict([("a",1),("b",2)])#可迭代键值对
d5={x:x**2 for x in range(3)}#字典推导式
d6=dict.fromkeys(["a","b"],0)#共享初始值,所有键共享一个list,修改一个会影响全部
```

### 访问和修改

```python
d = {"a": 1}

d["a"]              # 1，键不存在抛 KeyError
d.get("b")          # None，不抛异常
d.get("b", 0)       # 0，指定默认值
d["b"] = 2          # 新增/修改
del d["a"]          # 删除，不存在抛 KeyError
d.pop("b")          # 删除并返回值
d.pop("x", None)    # 安全删除
d.clear()           # 清空
```

一个`d.get()`的用处:输出一个字符串,用字典统计字母的出现次数

遇到一个字母时,没有出现在字典里面就默认为`0`,有则跳过赋值直接增加`1`即可

```python
import sys
input = lambda: sys.stdin.readline().strip()

a = input()
count = {}

for ch in a:
    count[ch] = count.get(ch, 0) + 1#从右到左

print(count)
```

甚至可以直接使用python中的`collections`包中的`Counter`,这是专门用来计数的字典子类

```python
import sys
from collections import Counter
input = lambda: sys.stdin.readline().strip()

a = input()
count = Counter(a)
print(count)
```
### 常用方法

|方法|作用|
|---|---|
|`keys()`|返回所有键的视图|
|`values()`|返回所有值的视图|
|`items()`|返回键值对视图|
|`update(other)`|合并/更新|
|`setdefault(k, v)`|键存在返回其值，否则插入并返回 v|
|`popitem()`|删除并返回最后一个键值对（LIFO）|
|`copy()`|浅拷贝|

### 合并字典

```python
d1 | d2#python3.9+
d1 |= d2 #原地合并
{**d1, **d2}     # 通用解包合并
```

### 遍历
```python
for k in d: ...
for k in d.keys(): ...
for v in d.values(): ...
for k, v in d.items(): ...
```

如果是判断一个值是否是一个字典中的一个键可以使用`in`：
```python
import sys
input = lambda: sys.stdin.readline().strip()

survey_list = ['Niumei', 'Niu Ke Le', 'GURR', 'LOLO']
result_dict = {'Niumei': 'Nowcoder', 'GURR': 'HUAWEI'}

for i in survey_list:
    if i in result_dict:
        print(f'Hi, {i} Thank you for participating in our graduation survey!')
    else:
        print(f'Hi, {i} Could you take part in our graduation survey?')
```

对于字典中带字典的，有两种方法：
```python
import sys
input=lambda:sys.stdin.readline().strip()

cities_dict={'Beijing': {'Capital': 'China'},'Moscow': {'Capital': 'Russia'},'Paris': {'Capital': 'France'}}

for o in cities_dict:
    print(f"{o} is the capital of {cities_dict[o]['Capital']}!")

```

## LIFO/**FIFO**

**last in ,first out 后进先出**

**first in ,first out 先进先出**

## zip函数

可以将多个可迭代对象打包为一个元组

用法：
```python
zip(*iterable)
```
传入**任意个**可迭代对象，返回一个迭代器，每次产生一个元组，元组的第i个对象来自第i个可迭代对象

例如：
```python
names = ['Alice', 'Bob', 'Cathy']
ages = [25, 30, 28]

for name, age in zip(names, ages):
    print(name, age)
# Alice 25
# Bob 30
# Cathy 28
```

同时也可以转换为**列表**：
```python
print(list(zip([1, 2, 3], ['a', 'b', 'c'])))
# [(1, 'a'), (2, 'b'), (3, 'c')]
```

同时`zip`是以最短的那个可迭代对象为基准的,到此截断

同时也可以用来**构建字典**:
```python
keys = ['name', 'age', 'city']
values = ['Alice', 25, 'Beijing']
d = dict(zip(keys, values))
print(d)  # {'name': 'Alice', 'age': 25, 'city': 'Beijing'}
```

这里也就是字典部分提到的可以使用**可迭代对象**构建字典,而zip本身就是迭代器,属于可迭代对象


## max/min

可以取**可迭代对象**的最值


## 解包

`*`可以用于解包

```python
a,*b,c=[1,2,3,4,5,6]
#输出:1 [2, 3, 4, 5] 6
```
带有`*`会**搜集剩余的元素为列表**

也可以用于**函数调用时解包参数**:
```python
def add(a,b,c):
    return a+b+c
lst=[1,2,3]
print(add(*lst))
dict1={'a':1,'b':2,'c':3}
print(add(**dict1))
```
可以看到对于列表和字典都是可以的,字典需要使用两个`*`

可以用在函数定义中的**可变位置参数**
```python
def add(*args):
    print(args)

add(1,2,3,4,5,6,7)
```
注意到此时的`args`是一个**元组**

## abs函数

即绝对值

## .count函数

可以用来计数

```python
import sys
input=lambda:sys.stdin.readline().strip()

lst=list(map(int,input().split()))
print(lst.count(0))
```

## .index函数

可以用来查找一个元素第一次出现的位置

```python
import sys
input=lambda:sys.stdin.readline().strip()

lst=list(input().split())
print(lst.index('NiuNiu'))
```

## 字符串类型比较函数

如下:

```python
import sys
input=lambda:sys.stdin.readline().strip()

n=input()
print(n.isalpha())#全是字母
print(n.isdigit())#全是数字
print(n.isspace())#全是空白
```

## find函数

可以用于查询是否有指定元素

```python
import sys
input=lambda:sys.stdin.readline().strip()

n=input().strip()
print(n.find('NiuNiu'))
```

## count函数

可以用于查找出现次数

```python
import sys
input=lambda:sys.stdin.readline().strip()

n=input()

print(n.count('Niu'))
```

## 优雅的读取多行数据

使用`iter`的**哨兵模式**(sentinel)

```python
import sys

words=list(iter(lambda:sys.stdin.readline().strip(),'0'))
```
每次读取一行并去除空白,直到读取到的返回值等于`sentinel`时停止

如下:
输出:
```text
apple
banana
orange
0
```
输出:
```text
['apple', 'banana', 'orange']
```
## replace函数

可以用于替换

```python
import sys
input=lambda:sys.stdin.readline().strip()

n=input()
print(n.replace('*','b'))
```

## round函数

可以进行四舍五入操作(还是其他的我忘了)
```python
import sys
input=lambda:sys.stdin.readline().strip()

n=float(input())
print(round(n,2))
```

## eval函数

字符串会被当作python code执行
```python
import sys
input=lambda:sys.stdin.readline().strip()

print(eval(input()))
```

## set函数

可以实现**去重**，创建操作

```python
set([1, 2, 2, 3, 3, 3])    # {1, 2, 3}  自动去重
set("hello")               # {'h', 'e', 'l', 'o'}
set()                      # set()
{}                         # {} ← 这是空字典，不是集合！
```

例如：
```python
import sys
input=lambda:sys.stdin.readline().strip()

lst=input().split()
print(sorted(set(lst)))
```

## math库

pi可以取`math.pi`

## 类

以`NP97 班级管理`为切入点学习类的用法

```python
import sys
input = lambda: sys.stdin.readline().strip()

class Student:
    def __init__(self,name,sid,score,grades):
        self.name=name
        self.sid=sid
        self.score=score
        self.grades=grades

    def show(self):
        print(f"{self.name}'s student number is {self.sid},",
                f'and his grade is {self.score}.'
              f' He submitted {len(self.grades)} assignments, each with a grade of {" ".join(self.grades)}')

a=input()
b=input()
c=input()
d=input().split()
Student(a,b,c,d).show()
```

对象的动态添加:
```python
import sys
input = lambda: sys.stdin.readline().strip()

import sys
input=lambda:sys.stdin.readline().strip()

class Employee:
    def __init__(self,name,salary):
        self.name=name
        self.salary=salary

    def printclass(self):
          try:
            print(f"{self.name}'salary is {self.salary}, and his age is {self.age}")
          except AttributeError:
            print("Error! No age")


name=input()
salary=input()
age=input()
e=Employee(name,salary)
e.printclass()
e.age=age
e.printclass()

```
这里可以通过外部调用实例来修改里面的参数

### hasattr()

用于检测是否有指定属性

```python
hasattr(对象,属性名)#用于检测是否有,返回布尔值
setattr(对象,属性名,属性值)#用于动态添加
```

如下:
```python
import sys
input = lambda: sys.stdin.readline().strip()

import sys
input=lambda:sys.stdin.readline().strip()

class Employee:
    def __init__(self,name,salary):
        self.name=name
        self.salary=salary

    def printclass(self):
            print(f"{self.name}'salary is {self.salary}, and his age is {self.age}")

name=input()
salary=input()
age=input()
e=Employee(name,salary)
judge=hasattr(e,'age')
print(judge)
setattr(e,'age',age)
e.printclass()

```

## re库

现在还不想看,后边想看了再看吧

至此,新手40 完结撒花~

# 算法入门

[牛客网在线编程_算法学习篇_算法入门](https://www.nowcoder.com/exam/oj?page=1&tab=%E7%AE%97%E6%B3%95%E5%AD%A6%E4%B9%A0%E7%AF%87&topicId=385)

# 系统课程：黑马

>打算寒假前学完系统课

[第一阶段-第八章-01-文件编码概念_哔哩哔哩_bilibili](https://www.bilibili.com/video/BV1qW4y1a7fU/?spm_id_from=333.788.videopod.episodes&vd_source=4a7e6c30d7c98a617416d6a66073334f&p=85)

## 文件

**编码技术**：翻译的规则，记录了文件如何被翻译为二进制，以及如何将二进制文件翻译回可识别内容

**文件编码:**`utf-8`,`GBK`,`Big5`等

### **文件操作**

#### open()

可以打开一个已有的文件,或是创建一个新的文件

```python
open(name ,mode ,encoding)
```

- `name` 打开目标文件的名的字符串或是具体路径
- `mode`打开文件的模式(只读`e`,写入`w`,追加`a`等)
- `encoding`编码格式

```python
f=opon('python.txt','r',encoding='UTF-8')
```

#### read()

```python
文件对象.read(num)
```

- `num`表示读取数据长度,单位是字节.没有传入`num`即读取所有数据

#### readlines()

读取文件的所有行,封装到列表中

```python
lines=f.readlines()
```

#### readline()

每次读取一行

#### for循环读取

```python
for line in f:
	print(line)
```

#### 文件关闭

```python
f.close()
```

#### with open 语法操作文件

```python
with open('text.txt','r',encoding='UTF-8') as f:
	for line in f:
		print(line)
```

**各种模式:**

| 模式     | 可读  | 可写  | 文件不存在时                 | 打开时指针位置 | 写入行为    | 是否清空原内容   |
| ------ | --- | --- | ---------------------- | ------- | ------- | --------- |
| `'r'`  | ✅   | ❌   | 报错 `FileNotFoundError` | 开头      | 不能写     | 否         |
| `'w'`  | ❌   | ✅   | 创建新文件                  | 开头      | 从指针处覆盖写 | **是（清空）** |
| `'a'`  | ❌   | ✅   | 创建新文件                  | 末尾      | 永远追加到末尾 | 否         |
| `'x'`  | ❌   | ✅   | 创建新文件；**已存在则报错**       | 开头      | 从指针处写   | 否（新建）     |
| `'r+'` | ✅   | ✅   | 报错                     | 开头      | 从指针处覆盖写 | 否         |
| `'w+'` | ✅   | ✅   | 创建新文件                  | 开头      | 从指针处覆盖写 | **是（清空）** |
| `'a+'` | ✅   | ✅   | 创建新文件                  | **末尾**  | 永远追加到末尾 | 否         |
| `'x+'` | ✅   | ✅   | 创建新文件；已存在报错            | 开头      |         |           |

#### write写入文件

```python
f=open('test.txt','a+')

f.seek(0)#将文件指针移向开头

a=f.read()

print(a)

f.write('hello,world!')

f.flush()#内容刷新,防止频繁写入

f.close()

print(a)

```

`flush()`函数可以避免频繁的写入

同时`close()`内置了`flash()`的功能

#### 其他函数

- `truncate()` 截取文件
## 异常处理

一些常见的异常:
- `ZeroDivisionError`:除零异常
- `NameError`:未定义变量
- `TypeError`:类型错误
- `IndexError`:索引越界
- $\cdots$
**异常的结构**:

打印一个`Traceback`(回溯),包含:
- 文件路径,行号
- 错误类型
- 错误信息
### 异常的捕获

防止程序崩溃,需要捕获异常并分析:
```python
while(1):
      try:
            num=int(input('请输入一个数字'))
            result=10/num
            print(f'the result is {result}')
      except ZeroDivisionError:
            print('the divisior cannot be zero!')
      except ValueError:
            print('the number you enter do not a legal number!')
      except Exception as e:#出现为未知的错误，进行兜底操作
            print(f'there is a unknown ERROR:{e}')

      else:
            print('perfect!')
      finally:#无论是否发送异常都会执行
            print('exit')

```
同时也可以合并写:
```python
try:
    ...
except (ValueError, ZeroDivisionError) as e:
    print("出错了:", e)
```
以及**主动抛出异常**:
```python
def check_age(age):
    if age < 0:
        raise ValueError("年龄不能为负数") # 主动抛出
    return age
```
甚至可以**自定义异常类**:
```python
class MyError(Exception):
    pass
raise MyError("这是我自定义的错误")
```
以及基础的**断言**:
```python
assert age > 0, "年龄必须大于0"
```




### 异常的传递性

当函数或是方法出现异常,如果**没有在这个函数内部捕获异常**,那么这个异常就会**被向上传递给调用他的函数**

如果一直传递到主程序,依然没有被捕获,程序崩溃并打印`Traceback`
```python
def func1():
    print("func1")
    num = 1 / 0 
    print("--- func1 结束执行 ---")

def func2():
    print("func2")
    func1()
    print("func2")

# 在主程序中统一捕获
try:
    func2()
except Exception as e:
    print(f"主程序捕获到了异常: {e}")

print("程序继续运行...")
```
