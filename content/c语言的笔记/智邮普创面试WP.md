---
title: "智邮普创面试WP"
tags:
  - c语言的笔记
---

# 智邮普创面试WP

## 智邮普创 2024一面

> [!important]
>
> 此WriteUp不是官方题解

>### 0x01｜包含头文件（难度：1）
>
>请简述 `#include <stdio.h>` 和 `#include "stdio.h"` 这两种写法的区别。

- 用`<>`包裹的首先从**系统标准目录**中寻找,其次再考虑其他(用于**引用标准库**和**系统头文件**)

- 用`""`包裹的首先从**当前源文件所在目录(或是指向的目录)查找,**其次再去系统目录找(用于引入**用户自己定义的头文件**)

索引:《C Primer Plus》P531

>### 0x03｜2B 的运算符（难度：2）
>
>分析如下代码并给出合理解释：
>
>```c
>#include <stdio.h>
>
>int main()
>{
>int a = 1;
>int b = 1;
>
>if (a+++b)//no.1
>if (a*!~b)//no.2
>b++;
>else
>a++;
>
>printf("%d %d %d\n", a, b, a++-+-+-+-++b);//no.3
>
>return 0;
>}
>```

<font color="#3498db">no.1</font> |C 语言采用**"最长匹配原则"（maximal munch rule）**：编译器从左到右扫描时，**尽可能把最长的合法符号拼成一个 token**。因此应该被机器读成`(a++)+b`

<font color="#3498db">no.2</font> |在单目操作符中，`&,|,^,<<,>>`都是**左结合(从左到右)**,而`~`是**右结合(从右到左)**的,而**位运算符**的优先级是低于**关系运算符**的(`<,>,==`)

这里的`!`和`~`都是右结合的,都作用与b,先是`~b=-2`,是一个非零的数,于是被`!`判断为真值,取反返回`0`,因此b=1,a=3

<font color="#3498db">no.3</font> |一个printf()的输出语句,首先需要知道:

>通常情况下，*printf*函数的参数计算顺序是从右到左

因此,首先将最右侧的算式计算出来,这么长一串,拆开来看:

```c
 (a++) - (+ (- (+ (- (+ (- (++b)))))))
 //只有第一个-号是双目运算符,其他全都是单目运算符;以此类推,得到上述形式
```

总结:

**所有的单目运算符和三目运算符和赋值都是右结合的**

在左结合中:

`++ --`>`* / %`>`+ -`>`>> <<`>`< > =`>`== !=`>`&`>`^`>`|`>`&&(逻辑与)`>`||(逻辑或)`>`,`

所以答案是:

```text
4 2 5
```

>### 0x04｜静态变量和全局变量的区别（难度：2）
>
>请简述在 C 语言中静态变量与全局变量之间的主要区别。

 对于静态变量来说，并不是值不变，而是**在内存中的位置不变**

只要一个变量是**定义在函数之外(全局变量)**，或是**用`static`修饰的局部变量**,都是静态变量.这些变量离开各自所在的函数后不会销毁,具有**块作用域**,**无链接**.

>### 0x05｜静态变量（难度：2）
>
>请测试以下代码，并讲解输出结果产生的原因：
>
>```c
>#include <stdio.h>
>
>void func()
>{
>    static int count = 0;
>    int local = 0;
>    count++;
>    local++;
>    printf("count = %d, local = %d\n", count, local);
>}
>
>int main()
>{
>    for (int i = 0; i < 3; i++)
>    {
>        func();
>    }
>    return 0;
>}
>
>// output
>// count = 1, local = 1
>// count = 2, local = 1
>// count = 3, local = 1
>```

在《C Primer Plus》P381 页的程序`loc_stat.c`与此类似,不作讲解,附上源码:

```c
#include <stdio.h>

void trystat(void);

int main(void)
{
    int count;
    for (count = 1; count <= 3; count++)
    {
        printf("Here comes iteration %d:\n", count);
        trystat();
    }
    return 0;
}

void trystat(void)
{
    int fade = 1;         // 自动变量：每次调用都重新初始化为 1
    static int stay = 1;  // 静态局部变量：只在编译时初始化一次

    printf("fade = %d and stay = %d\n", fade++, stay++);
}
```

> ### 0x06｜结构体内存对齐（难度：3）
>
> 根据以下 C 语言结构体定义回答问题。在 GCC 编译器默认配置下，不考虑优化及 `#pragma pack` 等影响内存对齐的指令。
>
> ```
> struct MyStruct
> {
>     char a;     // 1 字节
>     int b;      // 4 字节
>     char c;     // 1 字节
>     double d;   // 8 字节
>     short e;    // 2 字节
> };
> ```
>
> 1. 该结构体在 32 位和 64 位系统上的大小分别是多少？请解释原因。
> 2. 如果希望优化该结构体的内存布局，应该如何重新排列这些字段？重新排列后的结构体在 32 位和 64 位系统上的大小分别是多少？
> 3. 解释结构体对齐的原则，以及为什么需要进行结构体对齐。


> ### 0x07｜指针（难度：4）
>
> 请测试以下代码，分析程序错误的原因并修正错误：
>
> ```
> #include <stdio.h>
> #include <stdlib.h>
> 
> void process(int *ptr, int size)
> {
>     // 动态分配一个整型数组，大小为 size
>     int *array = (int *)malloc(size * sizeof(int));
> 
>     // 初始化数组
>     for (int i = 0; i < size; i++)
>         array[i] = i * i;
> 
>     // 将 ptr 指向动态分配的数组
>     ptr = array;
> }
> 
> int main()
> {
>     int *ptr = NULL;
>     int size = 5;
> 
>     process(ptr, size);
> 
>     // 打印 ptr 指向的数组元素
>     for (int i = 0; i < size; i++)
>         printf("%d ", ptr[i]);
> 
>     free(ptr);
> 
>     return 0;
> }
> ```

分析程序的意图，是要完整地打印一个大小为5的数组，因此需要将`ptr`指向的地址换成函数`molloc()`在`process()`中分配好的数组`array`.但这里函数`process()`的类型错了,类型应该是一个**二维指针**,否则,在后面`process()`传入的值就是`NULL`而不是p指向的地址.

同时也需要更改传入p为p的地址,即`&p`,在分配ptr和数组时也要将数组的(首位)地址递给ptr对应的`*p`(p指向的地址)

总共修改三处,修改完如下:

```c
#include <stdio.h>
#include <stdlib.h>

void process(int** ptr, int size)//1
{
    // 动态分配一个整型数组，大小为 size
    int* array = (int*)malloc(size * sizeof(int));

    // 初始化数组
    for (int i = 0; i < size; i++)
        array[i] = i * i;

    // 将 ptr 指向动态分配的数组
    *ptr = array;//2
}

int main()
{
    int* ptr = NULL;
    int size = 5;

    process(&ptr, size);

    // 打印 ptr 指向的数组元素
    for (int i = 0; i < size; i++)
        printf("%d ", ptr[i]);

    free(ptr);

    return 0;
}
```

运行一下,输出:

```text
0 1 4 9 16
```

>### 0x08｜求平均数（难度：1）
>
>实现一个函数，该函数接收一个整数数组和数组大小作为参数，返回数组中所有元素的平均值。
>
>详细要求：
>
>1. 函数名为 `average`。
>2. 函数的参数为一个整数数组 `arr` 和一个整数 `size`，表示数组大小。
>3. 函数返回一个 `double` 类型的值，即数组元素的平均值。
>4. 考虑整数除法的问题，计算平均值时请确保结果为小数。
>5. 编写一个简单的 `main` 函数测试 `average` 函数。

```c
#include<stdio.h>
double sum = 0;

double averange(int arr[], int size)
{
	int i = 0;
	for (i = 0;i < size;i++)
	{
		sum += (double)arr[i] / size;
	}
	return sum;
}

int main(void)
{
	int arr[10] = {1,2,3,4,5,6,7,8,9,10};
	printf("arr数组的平均值是:%.2f", averange(arr,sizeof(arr)/sizeof(arr[0])));
	return 0;
}
```

>### 0x09｜温度转换器（难度：2）
>
>编写一个 C 程序，实现一个简单的温度转换器，将摄氏温度转换为华氏温度。程序应从命令行接收一个摄氏温度值，并打印对应的华氏温度值。
>
>详细要求：
>
>1. 程序应从命令行读取一个浮点数，表示摄氏温度。
>2. 使用公式 `华氏温度 = (摄氏温度 × 9 / 5) + 32` 进行转换。
>3. 打印转换后的华氏温度，保留两位小数。
>4. 如果输入不是有效的浮点数，程序应打印错误信息并退出。
>5. 编写一个简单的 `main` 函数测试温度转换器。

首先就是难点：怎么判断一个"数"是不是一个正常的浮点数?

列举一下几种情况:

1. 不是一个数字
2. 是一个被污染的数字(非纯数字)
3. 超出了浮点数的表示范围(溢出)

因此可以通过`strtod()`函数自动得到读取的最后一个字符,判断它是一个'\0'还是**根本没有读取**,或是系统内部的`errno`已经报错溢出,如下:

```c
char* end;//设置指针end
double c = strtod(argv[1],&end)//从argv[1]指向的第一个字符开始读取,直到读取到第一个非法的字符
```

然后是题目中要求从命令行读取浮点数,说明要在.exe文件运行时传入参数`argv[1]`,因此需要从main()函数入手:

```c
int main(int *argc,char*argv[])
```

这里的argc读取以空格为界的字符串,argv[]指针数组存放每一组字符串.其中合法的存放应该时argv[0]是**.exe文件所在的地址**,而argv[1]是**想要转换的摄氏温度的地址.**

同时还要想到argc的计数不为2的情况,也要截断函数进行提醒.于是源码如下:

```c
#include <stdio.h>
#include <stdlib.h>
#include <errno.h>

int main(int argc, char* argv[])
{
    if (argc != 2) {
        printf("用法：%s <摄氏温度>", argv[0]);
        return 1;
    }
    errno = 0;
    char* end;
    double c = strtod(argv[1], &end);
    if (end == argv[1] || *end != '\0' || errno == ERANGE ) {
        printf("错误: \"%s\" 不是有效的浮点数\n", argv[1]);
        return 1;
    }
    printf("%.2f\n", c * 9.0 / 5.0 + 32.0);
    return 0;
}
```

>0x0A｜文本加密器（难度：3）
>
>实现一个简单的文本文件加密器。
>
>详细要求：
>
>1. 编写一个程序，实现简单的文本文件加密功能。
>2. 程序应从命令行接收两个参数：源文件名和目标文件名。
>3. 加密算法使用凯撒加密，对字母进行加密。
>4. 程序应能正确处理文件读写错误等情况。
>5. 编写一个简单的 `main` 函数测试加密器。


>1. 在 Kerberos 安全认证流程中，客户端依次向哪三方进行了请求？
>2. 什么是网络端口？常见的端口有哪些？
>3. IP 地址与域名的关系是什么？
>4. 简述进程、线程和协程的区别。
>5. 什么是渗透测试？简述渗透测试的几个步骤。
>6. 简述什么是“近源攻击”。
>7. 网卡有哪些工作模式？简述这些工作模式。
>8. 简述模糊测试（Fuzzing）的原理，并解释它属于黑盒测试、白盒测试还是灰盒测试。

**题1** Kerberos是一种计算机网络认证协议，允许实体在非安全的网络环境下通讯，向另一个实体以一种安全的方式证明自己的身份。

以下是三次请求的图画说明。

![img](https://ask.qcloudimg.com/http-save/5426480/3uqfu99h0e.png)

用户作为主体，拥有各自的Kerberos数据库，先向一个**认证服务器**（Authentication Server）验证Client端的身份，验证通过就会放行，给予**票证授予票证**，即Ticket Granting Ticket(TGT)给Client；然后将TGT发送给**票据授权服务器**（Ticket Granting Sever）获得访问Server的票（**Server Ticket，即TS**），成功进入Sever

那么，客户端Client依次向AS，TGS和Server发送请求。

**题2** IP能够**让数据包定位到机器**，而端口**则用于决定数据流向哪些进程或是服务**。一个ip拥有65536个端口（0-65535）

常用的端口有：

| 端口     | 服务   | 记忆               |
| -------- | ------ | ------------------ |
| **80**   | HTTP   | 最常用，网站       |
| **443**  | HTTPS  | 加密网站           |
| **22**   | SSH    | Linux 远程登录     |
| **21**   | FTP    | 文件传输           |
| **53**   | DNS    | 域名解析           |
| **25**   | SMTP   | 发邮件             |
| **110**  | POP3   | 收邮件             |
| **23**   | Telnet | 远程登录（已淘汰） |
| **3306** | MySQL  | 数据库             |
| **3389** | RDP    | Windows 远程桌面   |

**题3** ip和域名可以通过DNS服务器相互映射，方便记忆

**题4** 


