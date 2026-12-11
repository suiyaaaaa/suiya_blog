---
title: "python自带库"
tags:
  - python笔记
---

# python自带库

`str.maketrans(from,to)`可以创建一个**字符映射表**,要求from和to是等长的字符串,建立对应索引的映射.

`.upper()`将字符串变成大写的

`.isupper()`判断是否是大写
`.islower`判断是否是小写

`.strip()`去掉首尾的空白字符
也可以指定字符(串)

`s.encode()`将字符串s转换为bytes

`.endwith()`检查是否以括号内容结尾(不需要引号)
`.startswith()`开头
`.isalpha()`是否全是字母
`.isdigit()`是否全是数字
`.isalnum()`是否全是数字或是字母
`.isnumeric()`比`.isdigit()`要广
`.isdecimal()`十进制
`.isspace()`空白字符
`.isidentifier()`是否是合法标识符
`.isprintable()`是否全是可打印字符

`.upper()`转大写
`.lower()`
`.capitalize()`首字母大写
`.title()`每个字母首大写
`.swapcase()`大小写互换
`.casefold()`更加彻底的小写

`.sripe()`去掉两端空白
`.lstripe()`左端
`.rstripe()`右端
`.stripe(char)`指定字符

`.replease()`替换
`.split()`按分隔符拆成列表
`.rsplit()`从右向左拆
`.splitlines()`按行拆
`.join()` 连接列表
`.partition()`拆成三段,(前,分割符,后)
```python
"a=b=c".partition("=")    # ('a', '=', 'b=c')
```

`.center()`居中
`.ljust()`左对齐
`.rjust()`右对齐
`.zfill()`左边补0

`.encode()`字符串=>bytes
`.decode()`bytes=>字符串

`.find()`查找子串第一次出现的位置,返回索引,否则返回`-1`
`.rfind()`从右向左找
`.index()`同find(),但是找不到会报错

`.count()`统计字串在字符串中出现的次数
语法:`str.count(sub[, start[, end]])`
统计不重叠,如:
```python
"aaa".count("aa")   # 1，不是 2
```
以及`in`运算符
```python
"o" in "hello"      # True
"z" in "hello"      # False
```


### list（）函数

1.将字符串拆成单个字符：

```py
list("hello")      # ['h', 'e', 'l', 'l', 'o']
list("abc")        # ['a', 'b', 'c']
```

2.把 range 转换成列表：

```py
list(range(5))     # [0, 1, 2, 3, 4]
list(range(97, 101))  # [97, 98, 99, 100]
```

3.把元组、集合、字典转成列表

```py
list((1, 2, 3))    # 元组 -> [1, 2, 3]
list({1, 2, 3})    # 集合 -> [1, 2, 3]
list({"a": 1, "b": 2})  # 字典 -> ['a', 'b']（默认取键）
```

4.把生成器/其他可迭代对象变成列表

```py
list(x * 2 for x in range(3))   # [0, 2, 4]

# 之前生成字母的例子
list(map(chr, range(97, 123)))  # 把整数可迭代对象转成字符列表
```

### ord（）函数

用于将ASCII字符转换为整数

### chr（）函数

用于将整数转换为ASCII字符

### f-string（格式化字符串）

`f""`可以嵌入表达式等

### 自动对齐

实例：

```py
for o in [5, 16, 128, 9]:
    print(f"{o:3d} | ")   
```

输出：

```text
  5 | 
 16 | 
128 | 
  9 | 
```

很好看吧！

**相关变体**

| 写法      | 含义                                |
| --------- | ----------------------------------- |
| `{o:d}`   | 默认，几位就输出几位，不补空格      |
| `{o:3d}`  | 至少 3 位，右对齐，左补空格         |
| `{o:<3d}` | 至少 3 位，左对齐，右补空格         |
| `{o:03d}` | 至少 3 位，不足用 `0` 补 → `005`    |
| `{o:02x}` | 十六进制，至少 2 位，用 0 补 → `10` |

**`int(字符串, 进制)` 的用法**：

- `int('1010', 2)` → 10（二进制转十进制）
- `int('FF', 16)` → 255（十六进制转十进制）
- `int('123', 10)` → 123（十进制转十进制）

### bin()函数

用于将整数转换为0b开头的二进制字符串

同时想要去除0b前缀可以使用：

```text
bin(a)[2:]
```

同理，去后缀就是`[:2]`,也可以同时去除前后缀：[2:2]

### zfill方法

一种字符串方法，用于填充字符串。先将字符串右对齐，然后填充0

### python异常处理机制

#### try

尝试执行

#### except

捕获异常

#### else

如果没有异常吗，执行语句

#### finally

最终执行

#### as

给异常对象起名

下面是一个例子

```python
try:
    num = int(input("请输入一个整数："))   # 可能出错
    result = 10 / num                     # 也可能出错
except ValueError as e:
    print("输入的不是整数：", e)
except ZeroDivisionError as e:
    print("不能除以 0：", e)
else:
    print("计算成功，结果是：", result)
finally:
    print("程序结束")
```

### randint()

有两个参数，分别代表下界和上界（能取到）


顺便学习一下**文件读取**：

基本打开：

```python
f=open("file.txt","r",encoding="utf-8")
content=f.read()
f.close()    #手动关
```

with语句打开：

```python
with open("file.txt",enconding="utf-8") as f:
    content=f.read()
#自动关
```

以及pathlib的写法：

```python
from pathlib import Path
content=Path("file.txt").read_text(encoding="utf-8")
```

---

`open(file,mode,encoding)`

这里的mode参数有：

| 模式 | 含义         | 文件不存在 | 文件存在     |
| :--- | :----------- | :--------- | :----------- |
| "r"  | 只读（默认） | 报错       | 从头读       |
| "w   | 只写         | 创建       | **清空**后写 |
| "a"  | 追加         | 创建       | 末尾追加     |
| "x"  | 独占创建     | 创建       | 报错         |
| "b"  | 二进制       | —          | —            |
| "+"  | 读写         | —          | —            |
| "rb" | 二进制读     | 报错       | 读           |
| "wb" | 二进制写     | 创建       | 清空         |
| "ab" | 二进制追加   | 创建       | 追加         |

---

`.read()`会一次性读取全部内容

`.readline()`可以一行一行读取

```python
with open("file.txt", encoding="utf-8") as f:
    line1 = f.readline()   # 'line1\n'
    line2 = f.readline()   # 'line2\n'
```

`.readlines()`一次读取所有行

`.splitlines()`按行切割,但是相较于上一个不会带有\n

以及上面用到的方法:

```python
with open("file.txt",encoding="utf-8") as f:
    for line in f:
        print(line.strip())
```

---

`.strip()`去掉首尾空白

`.rstrip()`去掉尾部空白

---

几个实例:

```python
with open("data.txt", encoding="utf-8") as f:
    for line in f:
        line = line.strip()
        if not line:            # 跳过空行
            continue
        if line.startswith("#"):  # 跳过注释
            continue
        print(line)
```

```python
with open("data.txt", encoding="utf-8") as f:
    lines = [line.strip() for line in f if line.strip()]
```

```python
with open("data.txt", encoding="utf-8") as f:
    for i, line in enumerate(f, 1):
        print(f"{i}: {line.strip()}")
```
还有写文件：
**覆写:**
```python
with open("out.txt", "w", encoding="utf-8") as f:
    f.write("hello\n")
    f.write("world\n")
```
"w"会清空源文件
**追加写:**
```python
with open("out.txt", "a", encoding="utf-8") as f:
    f.write("new line\n")
```

py中的占位符
```python
"我叫%s" % "小明"
```
输出：
我是小明
举个例子
```python
string = b"cat /flag"  
list_str = []  
for i in string:  
    list_str.append("%%%02X" % (255 - i))   # 十六进制，大写  
print("".join(list_str))
```
将system转换为取反后的十六进制，这里的`%02X`与c中的差不多。注意`%`要转义

将一个字符转换为16进制:
```python
format(ord(';'),"X")
```
或者:
```python
hex(ord(';'))[:2].upper()
```
如果是一个bytes串:
```python
b'what'.hex().upper()
```

对于`format()`的用法
```python
format(59, "X")     # '3B'   十六进制大写
format(59, "x")     # '3b'   十六进制小写
format(59, "02X")   # '3B'   两位，补零，大写
format(59, "d")     # '59'   十进制
format(59, "b")     # '111011'  二进制
format(59, "o")     # '73'   八进制
```

`.items()`取出字典中的**键值对**


