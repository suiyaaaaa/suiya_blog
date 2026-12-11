---
title: "xml入门"
tags:
  - ctf
  - web方向
---

# xml入门

xml是什么？
XML（eXtensible Markup Language，可扩展标记语言）是一种**用来存储和传输结构化数据**的标记语言。

最简单的xml文档：
```xml
<?xml version="1.0" encoding="utf-8"?>
<root>
	<name>HDdss</name>
	<role>内门地址</root>
</root>
```

\<?xml version="1.0" encoding="utf-8"?> ：xml声明，必须放在第一行
\<root> 根元素
\<name> 子元素

一些规则：

|规则|说明|
|---|---|
|标签必须闭合|`<a>内容</a>` 或自闭合 `<a/>`|
|标签区分大小写|`<Name>` 和 `<name>` 是两个不同标签|
|必须有一个根元素|所有内容包在一个根标签里|
|属性用引号|`<person id="1">`|
|特殊字符需转义|`<` 写成 `&lt;`，`>` 写成 `&gt;`，`&` 写成 `&amp;`|

 ```xml
 <!-- 用元素表示 -->
<person>
  <name>HDdss</name>
  <age>18</age>
</person>
<!-- 用属性表示 -->
<person name="HDdss" age="18"/>
 ```

可以定义**实体**(Entity)，可以在文档中引用
### 1. 内部实体


```xml

<!DOCTYPE root [
  <!ENTITY name "HDdss">
]>
<root>&name;</root>
```
解析后的root的内容会变成HDdss，`&name;`就是**引用实体**的语法

### 2. 外部实体（危险来源！）

```xml
<!DOCTYPE root [
  <!ENTITY xxe SYSTEM "file:///etc/passwd">
]>
<root>&xxe;</root>
```

`system`表示实体来自**外部资源**
解析时，`&xxe`的内容会被替换为`etc/passwd`的内容

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE root [
  <!-- 这里放实体定义 -->
]>
<root>
	<!-- 这里是文档内容 -->
</root>
```
