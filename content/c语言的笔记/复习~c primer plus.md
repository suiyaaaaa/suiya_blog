---
title: "复习~c primer plus"
tags:
  - c语言的笔记
---

# 复习用文档

## c语言程序设计

### 第二章

**[复习]**--各个变量的大小

```c
#include<stdio.h>
int main(void)
{
	printf("int 占 %zu 字节\n", sizeof(int));
	printf("long long int 占 %zu 字节\n", sizeof(long long int));
	printf("long int 占 %zu 字节\n", sizeof(long int));
	printf("float 占 %zu 字节\n", sizeof(float));
	printf("double 占 %zu 字节\n", sizeof(double));
	printf("short 占 %zu 字节\n", sizeof(short));
	printf("long double 占 %zu 字节\n", sizeof(long double));
	printf("char 占 %zu 字节\n", sizeof(char));
	return 0;
}
```

输出：

```text
int 占 4 字节
long long int 占 8 字节
long int 占 4 字节
float 占 4 字节
double 占 8 字节
short 占 2 字节
long double 占 8 字节
char 占 1 字节
```

**[复习]**--将负数转换为补码可以方便运算（即加法运算）；同时统一了0（不会有+0和-0）

**[复习]**--标识符必须以字母或者下划线开头

**[复习]**--有关算数运算符：

| 算数运算符 | 含义     | 需要操作的数的个数 | <font color="red">优先级</font> | 结合性   |
| ---------- | -------- | ------------------ | ------------------------------- | -------- |
| -          | 取相反数 | 1                  | 最高                            | 从右到左 |
| *,/,%      | 不想写   | 2                  | 较低                            | 从左到右 |
| +,-        | 也不想写 | 2                  | 最低                            | 从左到右 |

**[复习]**--有关取余(%):

11 % 5 = 1

11 % ( -5 ) = 1

( - 11 ) % 5 = - 1

( - 11 ) % 5 = - 1

**[复习]**--一些常量(幻数)可以通过`#define`来定义,**增加代码的可读性**,也叫做**宏常量**.

**[复习]**--一些很少见的转义字符：

| 字符 | 含义 |
| ---- | ---- |
|      |      |


## C Primer Plus

p421

补充：fprintf()和 fscanf()可以通过第一个参数指定待处理的文件，也就是信息的输出位置。

```c
printf("hello\n");                  // 固定输出到 stdout（屏幕）
fprintf(stdout, "hello\n");         // 同上，等价
fprintf(stderr, "error\n");         // 输出到 stderr（错误流）
fprintf(fp, "data\n");              // 输出到文件
```

因此，`printf("")`也就等价与`fprintf(stdout,"")`

p366

补充：类似于strtol(),不仅可以将str转换为double类型,还可以智能识别结束的地址

```c
long strtol(const char *str, char **endptr, int base);
           └────┬─────────┘ └────────┬─────┘└──┬────┘
             要转换的字符串          输出参数     进制
```

这里的进制指的是我输入一个进制的数字，然后输出是10进制的。

而strtod只有两个参数

p396 malloc()和free()

补充： **C 的语法设计：`array[i]` 等价于 `*(array + i)`**


