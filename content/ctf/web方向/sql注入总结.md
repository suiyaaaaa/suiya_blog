---
title: "sql注入总结"
tags:
  - ctf
  - web方向
---

# sql注入总结

sqlmap自动注入

一般有几个参数：

`--technique=`T,B,E(报错),U,S(堆叠查询),Q(内联查询)

`--batch`默认选答案

`-T` ,`-D`,`-C`

`--tables,` `--columns` ,`--dump`(列出数据)

结构就是:
```text
--dbs       列出所有数据库
   ↓
--tables    列出某库的表      需 -D
   ↓
--columns   列出某表的列      需 -D -T
   ↓
--dump      导出某表/列的数据  需 -D -T [-C]
```

指定数据库,读表:(不加就会读取所有库!!!)
```sql
py sqlmap.py -u "http://目标/?id=1" -D user --tables --batch
```
指定表,读列:
```sql
py sqlmap.py -u "http://目标/?id=1" -D user -T flag --columns --batch
```
指定表和列,导出该列:
```sql
py sqlmap.py -u "http://目标/?id=1" -D user -T flag -C flag --dump --batch
```

---

下面结合sqli-labs题目和源码,qingcen题单等来**分类**


