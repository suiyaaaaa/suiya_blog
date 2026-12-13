---
title: "EZPHP_1"
tags:
  - ctf
  - 青岑CTF
  - web部分
---

# EZPHP_1

源码如下

```php
<?php
show_source(__FILE__);
include("flag.php");
if (!isset($_GET['qc']) || $_GET['qc'] === '') exit("no");
$qc = (array)json_decode($_GET['qc'], true);
$key = array_search("QCCTF", $qc);
if($key === 1){
    echo $flag;
}else{
    exit("no");
}

?>  no
```

***行4***  `if`检查qc变量是否被赋值

***行5***  `(array)`强制转换为数组,而`json_decode()`将输入的json转换为字符串,第二个参数`true`表示:**把 JSON 对象解析成 PHP 关联数组，而不是 PHP 对象。**

不加true:

得到的是一个 **对象** `stdClass`：

```php
$data->name  // "admin"
$data->age   // 18
```

加上后:

得到的是一个 **关联数组**：

```php
$data['name']  // "admin"
$data['age']   // 18
```

而php数组格式为:**键=>值**

```php
$arr = [
    "name" => "admin",   // "name" 是键，"admin" 是值
    "age"  => 18,        // "age"  是键，18 是值
    0      => "hello",   // 0 是键，"hello" 是值
];
```

***行6*** 返回含有`"QCCTF"`这个值所在元素的**键**

于是发送一个qc:(json格式)

?qc={"1":"QCCTF"}

**网络题解:**

array_search(mixed needle,array*n**ee**d**l**e*,*a**r**r**a**y*haystack, bool strict=false)参数*s**t**r**i**c**t*=*f**a**l**se*)参数strict 默认为 false，这意味着它在遍历数组比对时，使用的是 弱类型比较，而不是全等比较

在 PHP 中，任意非空字符串与布尔值 true 进行弱类型比较时，结果均为 true

如果我们构造一个数组：
索引 0 为 false（"QCCTF" == false 为假，跳过）
索引 1 为 true（"QCCTF" == true 为真，匹配成功）

此时 array_search 会直接返回索引 1，满足 $key === 1
URL 传参
?qc=[false,true]


flag：

```text
flag{add47406-c07e-4e95-877d-5d8a977d3999}
```

