---
title: "LaTeX"
tags:
  - MarkDown
---

# 常用空格命令

| 写法       | 含义   | 大概宽度        |
| :------- | :--- | :---------- |
| `\,`     | 小空格  | 约 3/18 个 em |
| `\:`     | 中空格  | 约 4/18 个 em |
| `\;`     | 大空格  | 约 5/18 个 em |
| `\`      | 普通空格 | 一个空格        |
| `\quad`  | 大空格  | 一个 em       |
| `\qquad` | 更大空格 | 两个 em       |
| `\!`     | 负空格  | 往前缩         |

## 分式

\frac{分子}{分母}  //小号  $\frac{a}{b}$

\dfrac{分子}{分母} //大号 $\dfrac{a}{b}$

## 括号

自适应大小的括号:
\left(    

\right)

当然这里的()也可以换成{}||[]等 

## 分段函数

cases分段函数:

```bash
$$
f(x) =
\begin{cases}
1 & x > 0 \\
0 & x = 0 \\
-1 & x < 0
\end{cases}
$$
```

渲染出来是:
$$
f(x) =
\begin{cases}
1 & x > 0 \\
0 & x = 0 \\
-1 & x < 0
\end{cases}
$$
其中&表示从这一行开始**对齐**
## 末尾序号

\tag{1} 用于在最后标上**序号**

## 取整符

| ⌊x⌋ | `\lfloor x \rfloor` | 下取整（floor） |
| --- | ------------------- | ---------- |
| ⌈x⌉ | `\lceil x \rceil`   | 上取整（ceil）  |
|     |                     |            |
## 列向量

\binom{n}{k}   ：$\binom{n}{k}$
## 各种箭头
\xrightarrow{1} -> $\xrightarrow{1}$

**双向箭头**=>\leftrightarrow

双向箭头+上下文本
$客户 \xleftrightarrow[\text{返回响应}]{\text{发送请求}} 服务器$
## 公式加框
$$
\boxed{E = mc^2}
$$
## 向量

**粗体向量:**
文字粗体 $\textbf{a}$
数字粗体 $\mathbf{a}$
数字粗体(斜) $\boldsymbol{a}$ 

 **箭头向量:**
 单个字母(短箭头) $\vec{a}$
 多个字母(长箭头) $\overrightarrow{abc}$
 
## 小帽子

\hat{a} $\hat{a}$
\overline $\overline\Delta$

## 各种等于

$\neq$
$\leq$
$\geq$

 
## 奇怪的符号

 $\theta$
$\rho$
## 双写体大写

\mathbb{N}
$\mathbb{N}$
## 各种点

\cdots $\cdots$
\ddots $\ddots$
\vdots $\vdots$

## 求和符号

\sum $\sum$

\sum_{}^{} $\sum_{k}^{n} a_i$

如果在一个大公式块里面:
$$\sum_{k}^{n} a_i$$
以及多重求和:
$$
\sum_{1\le i\le n \atop 1\le j\le m} a_{ij}
$$
或者写成:
$$
\sum_{i=1}^{n}\sum_{j=1}^{m} a_{ij}
$$
## 求积符号

\prod

$$
\prod_{i=1}^{n} a_i
$$
## 无限

$\infty$

## 整除

\nmid
$\nmid$
\mid
$\mid$

## 对于所有\存在

$\forall$
$\exists$
## 有关集合

$\in$
$\notin$
$\subset$
$\subseteq$
$\subsetneq$   :真包含于
$\supset$   :包含(超集)
$\varnothing$
## 有关换行

最好放在align环境中

## 约等于

$\approx$

#### 积分

**基本的积分号**

$\int$

**带上下限的积分号**

$\int_{a}^{b} f(x)\,dx$

**多重积分**

$\iint$

$\iiint$

**环路积分**

$\oint$

## 正体

$\mathrm{d}$

用在微分符号上
