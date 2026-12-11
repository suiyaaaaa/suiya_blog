---
title: "python基础"
tags:
  - python笔记
  - 系统学习
---

# 数据类型,字符串,格式化输出

检测数据类型:`type()`

布尔类型:也可以当作**整数**使用

`complex`复数型
固定写法:`z=a+bj` 

字符串`str` 包含多行内容时也可以使用**三引号**

 **格式化输出:**

1. `%s`字符串
```python
name="name" 
print("my name is %s"%name)
#有一个以上要加括号
age=18
print("my name is %s and my age is %d"%(name,age))
# %4d
print("my name is %s and my age is %4d"%(name,age))
#输出:my name is name and my age is   18
print("my name is %s and my age is %04d"%(name,age))
#输出:my name is name and my age is 0018

#对于小数
f=0.001  
print("%.10f"%f)
#输出:0.0010000000

#两个%%可以输出%
```
2. `f`格式化(推荐)
```python
name="bingbingbing"  
age=18  
print(f'age={age} name={name}')
#输出:age=18 name=bingbingbing
print(f'{age:.3f}')#保留小数

```
3. `format`
```python
print("{}and{}".format("苹果","香蕉"))
#输出:苹果and香蕉
```
## 算数运算符

```python
print(1/1)
#出来的是浮点数
print(1//1)
#向下取整
```

## 转义字符

`\t`制表符,通常时4个字符,也叫缩进

`\n`换行符

`\r`回车 将当前位置移到下一行开头

`\\`反斜杠符号

## 字符串

```python
s="0123456789"
print(s)
print(s[0:-1])#输出第一个到倒数第二个的字符串
print(s[1:2])#输出第二个到第三个之前的字符串（不包括第三个）
print(s[2:])#输出从第三个字符到最后一个字符的字符串
print(s*2)#输出两次
print(s+'你好')
```
`print`中的参数`sep`可以指定多个值之间的**分隔符**:
```python
print('a','b','c',sep=',')
#输出:a,b,c
```
参数`end`可以指定输出结束时的字符(默认\n)

**高效输出**:使用
```python
list=[1,2,3]
print(*list)
```
来输出数组,与`print(list)`对比如下:
```text
1 2 3
[1, 2, 3]
```


![Pasted image 20261026213402.png](../../Pasted%20image%2020261026213402)

## 可变参数

```python
def sum_all(*args):
    return sum(args)
print(sum_all(1,2,3))

#输出：6
```
`*ages`用于接收任意数量的**位置参数**，并将其打包成一个**元组**
`**kwargs`用于接收任意数量的**关键字参数**,并将其打包成一个**字典**
```python
def print_info(**kwargs):
    for key,value in kwargs.items():
        print(f'key={key},value={value}')
print_info(name="Alice",age=25)
```
输出:
```text
key=name,value=Alice
key=age,value=25
```

## 循环


