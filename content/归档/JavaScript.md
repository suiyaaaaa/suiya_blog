---
title: "JavaScript"
tags:
  - 归档
---

# JavaScript

**eval()函数** 将字符串当作代码执行

如:

```js
eval('console.log("hello")');
// 等价于直接写：
console.log("hello");
```

而且能够返回最后一条表达式的值

**fetch函数** 默认使用get方法向一个url发起请求,返回响应

其中第一个参数是url，第二个参数类似于`{ cache: "no-store" }`,这里表示**禁用缓存**，实现**轮询**。类似的参数见下表:

| 值            | 含义                                     |
| ------------- | ---------------------------------------- |
| default       | 默认                                     |
| no-store      | 完全禁用缓存                             |
| no-cache      | 可以使用缓存，但每次使用前都要询问浏览器 |
| force-cache   | 优先使用缓存                             |
| only-if-cache | 只用缓存，不行就报错                     |

**await关键字** 会暂停当前函数，但是不影响其他代码的运行，可以与try等配合实现报错


**async关键字** 在function前使用，表示这个函数是**异步函数**，在里面可以使用`await`,同时永远返回一个`Promise`


**`promise`是什么?** **Promise 是一个对象，代表一个“现在还没完成、但将来会完成（或失败）”的异步操作。**


**setInterval()函数** 自动执行函数,第一个参数是函数名(不用括号),第二个参数是等待时间(毫秒)

如果要传值的话:

```js
setInterval(() => pollKey(3), 3000);
```


发送一个post请求？

```js
fetch("/getKey?id=4", { method: "POST" })   // ① 发请求
  .then(r => r.json())                      // ② 解析响应
  .then(d => console.log(d)) 
```

fetch获得一个response，然后传值给r转换位json对象，然后将r传给打印出来
