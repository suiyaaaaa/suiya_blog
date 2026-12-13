---
title: "c语言小小小程序"
tags:
  - c语言的笔记
---

# is_prime质数判断函数

```c
int is_prime(int n)
{
    if (n == 2)
    {
        return 1;
    }
    int j = 0;
    if (n % 2 == 0) return 0;
    for(j = 3;j * j < n;j += 2)
    {
        if (n % j == 0)
            return 0;
    }
    return 1;
}
```

输入一个整数,是质数返回1,不是质数返回0

基于欧拉筛的原理实现

## 冒泡排序

```c
//冒泡排序

#include<stdio.h>
int arr[1000];
void print_arr(int n)
{
	int s = 0;
	for (s = 0;s < n;s++)
		printf("%d ", arr[s]);
}
void bubble_sort(int arr[], int n)
{
	int i = 0;
	int j = 0;
	for (i = 0;i < n - 1;i++)
	{
		for (j = 0;j < n - 1-i;j++)
		{
			if (arr[j] > arr[j + 1])
			{
				int temp = arr[j];
				arr[j] = arr[j + 1];
				arr[j + 1] = temp;
			}
		}
	}
}
int main(void)
{
	int n = 0;
	printf("请输入你的元素个数：");
	scanf("%d", &n);
	int i = 0;
	printf("请输入你要排序的数组");
	for (i = 0;i < n;i++)
	{
		scanf("%d", &arr[i]);
	}
	bubble_sort(arr, n);
	print_arr(n);
	return 0;
}
```

讲解以下`bubble_sort()`函数部分:

对于含有n个数据的数组,遍历其前n-1个数据,并判断大小,如果前一个`n`大于后一个`n-1`,就执行`swap`操作.简而言之,**就是通过一次遍历将最大的数排在当前遍历的最后一位上**

同时,类似上述的遍历需要执行n-1次,每一次都会将剩下的数据中最大的排在倒数第i+1的位置上,因此每一次小遍历都需要`n-1-i`次.

或者说,小遍历套在大遍历里面,大遍历执行第i次时,实际上已经将i个数排在了最后面,只需要排n-i个数,而排列n-i个数需要n-i-1次小遍历

嵌套的循环交换如下:

```c
for(i=0;i<n-1;i++)
{
    for(j=0;j<n-i-1;j++)
    {
        if(arr[j]>arr[j+1])
        {
            int temp = arr[j];
            arr[j]=arr[j+1];
            arr[j+1]=temp;
        }
    }
}
```

完工~

## 二维指针数组打印

```c
#include<stdio.h>
void print(int (*arr)[5], int col, int row)
{
	int i = 0;
	for (i = 0;i < col;i++)
	{
		int j = 0;
		for (j = 0;j < row;j++)
		{
			printf("%d ", *(*(arr + i) + j));
		}
	}
}

int main(void)
{
	int arr[3][5] = { {1,2,3,4,5},{6,7,8,9,10},{11,12,13,14,15} };
	print(arr, 3, 5);
	return 0;
}
```

## Fibonacci数列

简单的Fibonacci数列的表达，只需了解通项公式即可理解

以下是一个简单的计算Fibonacci第n项的程序：

```c
#include<stdio.h>
int Fibonacci(int n)
{
	if (n < 3&&n>0)
		return 1;
	else if (n > 2)
	{
		return (Fibonacci(n - 1) + Fibonacci(n - 2));
	}
	else
		return 0;
}

int main(void)
{
	int n = 0;
	printf("你需要求第几项斐波那契数列？");
	scanf("%d", &n);
	int result = Fibonacci(n);
	if (result != 0)
		printf("第%d项斐波那契数列是:%d\n喵", n, result);
	else
		printf("你输了个啥");
	return 0;
}
```

以下是进阶的：

### hanoi问题


### 爬楼梯问题
