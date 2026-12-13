---
title: "这是系统学习php的笔记"
tags:
  - suiya111的笔记
  - 前后端审计
  - php
---

# 这是系统学习php的笔记

## array()
关联数组：
`array(key=>value,key=>value,key=>value,etc._);`

| 参数    | 描述            |
| ----- | ------------- |
| key   | 规定键名（数值或字符串）。 |
| value | 规定键值。         |
```php
<?php
    $arr=array("key1"=>"flag","key2"=>"yes");
    echo $arr["key1"];
?>
```
遍历数组:
```php
<?php
    $arr=array("key1","yes");
    $arrlen=count($arr);
    for($i=0;$i<$arrlen;$i++)
    {
        echo $arr[$i];
        echo "<br>";
    }
?>
```
遍历关联数组:
```php
<?php
    $arr=array("1"=>"flag","2"=>"notflag");
    foreach($arr as $x=>$x_value)
    {
        echo $x."and". $x_value;
        echo "<br>";
    }
?>
```
多维数组
```php

```
