---
title: "JavaScript笔记"
tags:
  - suiya111的笔记
  - 前后端审计
  - JavaScript
---

# JavaScript笔记

`btoa()`就是网页端的base64编码

`.silce()`去掉前面几个字符

`.reverse()`反转

`.split("")`将字符串拆分为字符数组
配合`.join("")` 可以拼回来

`str.substr(start, length)`从索引start截取length(不写就是结尾)

`JSON.stringify()` 是 **JavaScript 的内置函数**，作用是把 **JavaScript 对象/值转成 JSON 格式的字符串**
反向操作：`JSON.parse()`

`fetch()`用于发起网络请求
`method`
`headers`请求头对象
```js
headers: { 'Content-Type': 'application/json' }
```
`body`请求体(GET不能有)
`mode`
`credentials` `include`可以携带cookie
`signal`配合`AbortController`取消请求

**有关函数**:
```js
(function () {
  // ...一堆代码...
})();
```

`function() {...}`定义一个没有名字的函数,
后面紧跟的`()`表示立即调用

`String.fromCharCode.apply(null, a)`分开讲解:
`String.fromCharCode()`给一串数字,返回对应字符
如:
```js
String.FromCharCode(72,105)//返回'Hi'
```
而`.apply(null,a)`则是将数组a拆开给`String.FromCharCode()`
在控制台里面的效果:
![Pasted image 20261001151311.png](../../Pasted%20image%2020261001151311)
当然还有反向操作:
```js
"QCCTF".split('').map(c => c.charCodeAt(0))
// [81, 67, 67, 84, 70]
```
其中的`map`:遍历数组,对每个元素执行回调函数,返回一个新数组
`arr.map(callback(element, index, array), thisArg)`

```js
const arr = ['a', 'b', 'c'];
const result = arr.map((item, index, array) => {
  return `${index}-${item} (共${array.length}个)`;
});
console.log(result);
// ['0-a (共3个)', '1-b (共3个)', '2-c (共3个)']
```
也有:
```js
const arr = [1, 2, 3, 4];
const result = arr.map(x => x * 2);
console.log(result); // [2, 4, 6, 8]
console.log(arr);    // [1, 2, 3, 4]  原数组不变
```
---
**Promise是什么?**
[什么是Promise,我们用它来做什么?_什么是promise,用promise解决什么问题-CSDN博客](https://blog.csdn.net/weixin_41817034/article/details/80492315)
首先是**异步**:指程序子啊执行耗时操作时无需等待结果即可继续执行其他任务的处理方式
- 不同步
- 非阻塞
- 事件驱动
---
promise有三种状态,即:

|   状态  |  含义   |
| --- | --- |
|   `pending`  |    进行中 |
|   `fulfilled`  |   成功,触发`.then`  |
|   `rejected`  |  失败,触发`.catch`   |

`.then`接受一个回调函数,参数是上一步的结果
```js
fetch('https://api.example.com/data')
  .then(response => {
    // 这里的 response 是 Response 对象
    return response.json(); // 又返回一个 Promise
  })
  .then(data => {
    // 这里的 data 是上一步 response.json() 的结果
    console.log(data);
  })
  .catch(error => {
    console.error('出错:', error);
  });
```
---
`throw new`抛出异常
```js
throw new Error('出错了');
```
---
回调函数:
```js
function greet(name, callback) {
  console.log('你好, ' + name);
  callback();  // 在这里调用传进来的函数
}

function sayBye() {
  console.log('再见！');
}

greet('Tom', sayBye);
// 输出:
// 你好, Tom
// 再见！
```

一段POST:
```js
fetch('/flag', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ code: input })
})
```
