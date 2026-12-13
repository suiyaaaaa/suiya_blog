---
title: "reverse方向"
tags:
  - ctf
---

# 这是reverse方向的笔记

> [!note]
>
> 额这些是上网学习的,几乎离不开ai的辅助(dsh我们喜欢你),但主播已经尽量在自己理解的基础上重新记笔记了:)
>
> 如果学习了C语言的话可能会有一点点帮助

> [!tip]
>
> 接下来,我会使用:
>
> <font color="#81A5F3">#81A5F3</font>来表示一些<font color="#81A5F3">基本概念</font>,这部分概念我会尽量保证**简洁,权威;**
>
> <font color="#F381A5">#81A5F3</font>来表示一些<font color="#F381A5">警告信息</font>,包含一些坑点之类的信息;

## 汇编语言部分

### 寄存器

```asm
mov eax , 5
```

`eax`是一个**寄存器**,`mov`表示将5赋值给eax这个寄存器,这样可以方便cpu读取5然后进行运算.

总而言之:<font color="#81A5F3">寄存器 = CPU 身上的临时变量</font>

但似乎寄存器的数量并没有那么多......

这里提到的`eax`寄存器,被约定俗成的由于**循环计数器**:

eax的全称为**E**xtended **A**ccumulator regist**e**r,意为"**扩展的累加器寄存器**"

### loop指令

```asm
mov  ecx, 25          ; ①
loc_401000:           ; ②
    mov  al, [rsi]    ; ③ 读一个字节
    mov  [rdi], al    ; ④ 写一个字节
    inc  rsi          ; ⑤ rsi++
    inc  rdi          ; ⑥ rdi++
    loop loc_401000   ; ⑦
```

`inc`用于"加一"动作,而`dec`用于"减一"动作.`ecx`,全称为**E**xtended **Count**er,**计数器**.

`loop`指令相当于**循环**,`loop loc_401000`的步骤为:

```asm
dec ecx          ; 计数器减 1
cmp ecx, 0       ; 检查是不是减到 0 了
jne loc_401000   ; 如果还没到 0，就跳回去再跑一遍
```

正好跑了25遍.

此外其中的两行:

```asm
mov  al, [rsi]    ; 在c中:al=*rsl
mov  [rdi], al    ; 在c中:*rdi=al
```

就相当与把[rsi]指向的地址中的字节存放在[rdi]指向的地址中.

`mov [rdi], [rsi]`（内存搬到内存）在 x86 里是**非法指令**,原因在于<font color="#F381A5">**一条mov指令一次只能有一个内存访问**</font>

### jne指令

`jne`的全称是 **J**ump if **N**ot **E**qual,

### XOR指令

`xor`指令的全称为`eXclusive OR`,在c语言和python中是操作符`^`,即为<font color="#81A5F3">异或</font>,其性质可以在wiki等地方学到(结合律,交换律,同一律等等)

总结来说就是:<font color="#81A5F3">相同为0,不同为1</font>

### add指令

`add`用于**加法操作**

```asm
add  eax, 0x16      ; eax = 42 + 22 = 64
```

### cmp指令

- `cmp`用于**比较操作**,当cmp算出来是0时，**ZF**（**Z**ero **F**lag，零标志位）=1（打开）
- 当结果**不是0**时，**ZF**=0（关闭）

```asm
cmp a,b  ;将a-b计算出来，然后使用标志位记录下来
```

| cmp计算出的结果 | 标志 |      意义      |
| :-------------: | :--: | :------------: |
|        0        | ZF=1 |  零标志位打开  |
|      负数       | SF=1 | 符号标志位打开 |
|      正数       | SF=0 | 符号标志位关闭 |

`cmp`的后面几乎总是跟着一个`jcc`（条件跳转），cmp算完的标志提供给跳转使用

### jg指令

`jg`跳跃的条件有：`ZF==0`&&`SF==OF`,其中`OF==0`的情况是数据没有溢出,而ZF=0的意思是**结果不相等**,条件总结为<font color="#81A5F3">结果不相等且为正数</font>.

### shl指令

向左移位

```text
shl ebx,2  ;ebx=16,16<<2=64,ebx=64
```

