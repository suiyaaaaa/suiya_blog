---
title: "basic_14"
tags:
  - ctf
  - 青岑CTF
  - web部分
---

# basic_14

攻击思路系统会给这个打开的文件分配一个文件描述符，也就是 fd。可以理解成“当前进程手里拿着的一张文件访问票”。这次靶机里
/admin_secret.txt 被分配到了 fd 5里

/froc/self/fd/5
