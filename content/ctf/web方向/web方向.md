---
title: "web方向"
tags:
  - ctf
  - web方向
---

# php荟萃

## 将字符串强行转换为 int 会发生什么？

在PHP中，将字符串转换为整数（int）时，**会按照特定规则解析字符串开头的数字部分**，如果开头不是数字，则返回 `0`。

当 PHP 在**弱类型比较（`==`）** 或**数学运算**中遇到字符串时，会尝试将字符串转换为数字。如果字符串**以 `0e` 开头**，PHP 会把它解析为**科学计数法**：

text

```text
0e12345 = 0 × 10^12345 = 0
```


因为 `0` 乘以任何数都等于 `0`，所以结果永远是 `0`。

## 正则表达式在 PHP 中的使用

### 常用函数

| 函数               | 作用           | 示例                                      |
| :----------------- | :------------- | :---------------------------------------- |
| `preg_match()`     | 检查是否匹配   | `preg_match('/\d+/', $str)`               |
| `preg_match_all()` | 查找所有匹配   | `preg_match_all('/\d+/', $str, $matches)` |
| `preg_replace()`   | 替换匹配的内容 | `preg_replace('/\d+/', 'X', $str)`        |
| `preg_split()`     | 按正则分割     | `preg_split('/\s+/', $str)`               |

`isset()` 用于**检查一个变量是否存在且不为 `NULL`**

`->` 是 PHP 中用来**访问对象的属性和方法**的符号。

`__destruct()` 是 PHP 中的一个**魔法方法**，在**对象被销毁时自动调用**。


curl -i www.w.w.w


## Mysql入门

### php连接mysql

```php
<?php
header("Content-Type:text/html;charset=utf-8");
$servername = "localhost";
$username = "root";
$password = "root";

//创建连接
$conn = mysqli_connect($servername, $username, $password);

//检测连接
if(!$conn){
    die("connection error:". mysqli_connect_error());
}
echo "连接成功";
?>
```

连接成功的话会显示：

![image-20260903014707903](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260903014707903.png)

否则：

![image-20260903014740455](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260903014740455.png)

### mysql增删改查

#### 查

使用`show databases`查看**数据库**,使用`use ...` 来选择一个数据库,使用`show tables`来查看当前数据库的各个**表**,使用`desc ...`来查看一个表的**结构**,使用`select * from ...`来查看表中的所有数据

#### 增

语法格式:

```mysql
insert into 表名(字段1,字段2...)values(值1,值2...);
```

例如向dvwa数据库下的guestbook表中插入数据:

```mysql
insert into guestbook(comment,name)
values('welcome','web17');
```

#### 改

语法格式:

```mysql
update 表名 set 字段名="值" //where条件(可选)
```

使用where只会**修改满足条件的行**(记录),否则修改字段的**所有值**

例如:

```mysql
mysql> update guestbook set comment="123456";
```

输出:

![image-20260903144856963](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260903144856963.png)

使用where，例如：

```mysql
mysql> update guestbook set comment="comment" where comment_id=1
```

输出：

![image-20260903144930258](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260903144930258.png)

#### 删

语法格式：

```mysql
delete from 表名 where 条件；
```

例如：

```mysql
delete from guestbook where comment_id=1;
```

![image-20260903145227464](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260903145227464.png)

#### 排序

语法格式:

```mysql
select * from 表名 order by 列名（字段名）；
```

其中**asc为升序**，**desc为降序**

```sql
select * from guestbook order by 1;（第一列）
```

下面是降序的例子

![image-20260903145826991](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260903145826991.png)

### sql注入：联合查询注入

![image-20260903151942773](C:\Users\Administrator\AppData\Roaming\Typora\typora-user-images\image-20260903151942773.png)

使用union来同时查询users和guestbook两张表，但是要注意**列数要一样**

如果网站只能输出一行，则可以加上`group_concat(列名)`

## 有关ss

`ss -antpl`可以查看正在打开的端口


信息泄露：

../../../proc/self/environ

查看环境

?file=../../../../etc/passwd

?file=../../../../proc/self/environ用四个../的原因是可以保证回退到根目录，因为网站结构大概是/var/www/html `/proc` 这是 Linux
的一个虚拟文件系统，不是硬盘上的普通目录。里面很多内容都是内核实时提供的进程/系统信息。

`self` 这是一个特殊符号链接，表示“当前这个进程自己”。

也就是说： `environ` 这是该进程的环境变量文件。

`IFS` 是 **Internal Field Separator**（内部字段分隔符）

