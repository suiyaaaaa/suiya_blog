[Linux 基础 | Van1sh的小屋](https://jayxv.github.io/2019/09/12/Linux%20%E5%9F%BA%E7%A1%80/)
大佬的博客，可以作为补充
# 基础linux
## hello,linux!

>这部分是在[Start Your Linux](https://syl.imxbt.cn/)平台上学习的

### 认识终端

使用`>`重定向符号**实现文件写入**
```bash
echo hello > file.txt
```
其中,`>`是**覆盖**,`>>`是**追加**

### 第一个命令

使用`whoami`可以查看当前用户名

同时可以使用**命令替换**如`$(whoami)`将用户名读取或是写入文件:
```bash
echo $(whoami) > ~/myname.txt
echo $(date)
```

### 获取帮助

```bash
ls --help #查看ls指令的帮助
```
或是将帮助输出到文件
```bash
ls --help > help.txt
```

`man`命令:
```bash
man 命令
```
查看**命令类型**:`type`
```bash
type 命令
```


### ls 与目录浏览

`ls -lh`人类可读的文件大小

### 创建文件与目录

`touch`创建空文件

`mkdir`创建目录
->`mkdir -p a/b/c`创建递归目录

`&&`用于**连续执行**

### 复制与移动

`cp`复制
->`cp -r dir1 dir2`递归复制

`mv`移动
->`mv old new`重命名
->`mv file dir`移动文件

### 删除文件

`rm`删除文件
->`rm -r dir`递归删除目录及其内容
->`rm -f file`强制删除
->`rmdir dir`删除空目录

永远不要允许`rm -rf /`

### cat 与 less
- `cat file` — 一次性输出全部内容
- `less file` — 分页查看（q 退出，空格翻页）
- `more file` — 类似 less 的简化版

### head 与 tail

分别查看文件的开头和结尾
- `head -n 3 file` — 显示前 3 行
- `tail -n 3 file` — 显示最后 3 行
- `tail -f file` — 实时跟踪文件末尾（日志常用）

### nano编辑器

- `nano file`打开文件
- `Ctrl O`保存
- `Ctrl X`退出
- `Ctrl K`剪贴当前行
- `Ctrl U`粘贴

还有：
- `Ctrl \`替换
- `Ctrl F`查找
- `Ctrl J`自动对齐

### vim基础

- `i`进入插入模式
- `esc`退出插入模式
- `:w`保存
- `:q`退出
- `:wq`保存并退出
- `:q!`不保存退出
- `ctrl u`撤销

### grep搜索

- `grep pattern file`搜索匹配行
- `grep -i`忽略大小写
- `grep -n`显示行号
- `grep -r`递归搜索目录
- `grep -v`反向匹配
- `grep -c`只显示匹配行数


### find查找文件

- `find /path -name 'patten'`按文件名查找
- `find /path -type f`只查找文件
- `find /path -type d`只查找目录
- `find /path -size +1M`只查找大于1MB的文件
- `find /path -mtime -7`最近七天修改过的文件

### 管道符

将前一个命令的输出作为后一个命令的输入

- `ls | wc -l`统计文件数量
- `cat file | grep pattern`搜索文件内容
- `ps aux | grep nginx`查找进程
- `history | tail -20`查看最近20条历史命令

### wc统计

即 `word count`,用于统计文件或输入内容的**行数，单词数，字节数**

基本用法
```bash
wc 文件名
```

 输出三列:
 ```
 行数 单词数 字节数 文件名
 ```

其中：
- `-l`只统计行数
- `-w`只统计单词数
- `-c`只统计字节数
- `-m`统计字符数
- `-L`统计最长一行的长度

### 错误重定向

- `2>`将错误输出重定向到文件
- `2>&1`将错误输出合并到标准输出

### sort,uniq排序和去重

- `sort file`按照字母排序
- `sort -n`按照数字排序
- `sort -r`逆序

- `uniq`去除相同行（需要先排序）
- `uniq -c`显示重复次数

### fuser

**用于找出正在使用某个文件,目录,或是套接字的进程**

```bash
fuser ./test
```

输出:
```bash
(base) administrator@DESKTOP-N73N94J:~/c$ fuser ./test
/home/administrator/c/test:  3037e
```

 其中`./test`文件是一个**可执行文件**,在运行是输入`^Z`会将进程**暂停**

- `ctrl+c` 终止进程
### jobs

查看挂起的作业

#### 在后台继续运行 

```bash
bg %1
```

#### 回到前台继续运行

```bash
fg %1
```

#### 结束进程

```bash
kill %1
```

### chmod权限

chmod 用于修改文件权限。

**权限数字**
- `4` — 读 (r)
- `2` — 写 (w)
- `1` — 执行 (x)
- 三位数字分别代表：属主、属组、其他人

**常用权限**
- `644` — 属主读写，其他人只读
- `755` — 属主全部，其他人读+执行
- `600` — 仅属主读写
- `700` — 仅属主全部权限

### chown所有权

用于修改文件的**属主**和**属组**

- `chown user file`修改属主
- `chwon user:group file`同时修改属主和属组
- `chown -R user dir`递归修改目录

ps：要加sudo
### useradd/passwd新建用户

使用：
```bash
sudo useradd -m 用户名
```
创建一个新用户

```bash
sudo passwd 密码
```
可以设置一个新的密码

```bash
id user 
```
查看用户信息

以及**组管理**：

```bash
groupadd group
```
创建组

```bash
usermod -aG group user 
```
将用户加入组

```bash
groups user 
```
查看用户所属组

### ip addr

可以查看**本机所有的网络接口的地址配置和状态**

可以使用缩写`ip a`

**输出格式**:

```test
序号: 接口名: <标志> mtu MTU值 qdisc 队列规则 state 状态 group 组 qlen 队列长度
    link/类型 MAC地址 brd 广播地址
    inet IPv4地址/掩码 brd 广播地址 scope 作用域 接口名
       valid_lft 有效期 preferred_lft 首选有效期
    inet6 IPv6地址/掩码 scope 作用域 ...
```

例如:

```test
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet 10.255.255.254/32 brd 10.255.255.254 scope global lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host proto kernel_lo
       valid_lft forever preferred_lft forever
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000
    link/ether 00:15:5d:ab:3b:d0 brd ff:ff:ff:ff:ff:ff
    altname enx00155dab3bd0
    inet 172.27.11.164/20 brd 172.27.15.255 scope global eth0
       valid_lft forever preferred_lft forever
    inet6 fe80::215:5dff:feab:3bd0/64 scope link proto kernel_ll
       valid_lft forever preferred_lft forever
3: docker0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc noqueue state DOWN group default
    link/ether 4a:4d:23:1f:15:06 brd ff:ff:ff:ff:ff:ff
    inet 172.17.0.1/16 brd 172.17.255.255 scope global docker0
       valid_lft forever preferred_lft forever
```
- `1:` 接口序号,在内核分配
- `lo,eth0,docler0`接口名
- `<LOOPBACK,UP,LOWER_UP>` 接口标志
- `mtu 1500` 最大传输单元,字节
- `qdisc mq`队列规则,`mq`多队列,`noqueue`不排队,`pfifo_fast`默认
- `state UP`运行状态
- `group default`接口所属组
- `qlen`传输队列长度
一下是`\link`行:
```text
link/ether 00:15:5d:ab:3b:d0 brd ff:ff:ff:ff:ff:ff
```
- `link/ether`链路层类型,`ether`以太网,`loopback`回环,`none`无
- MAC地址
- `brd`广播地址
**`inet` 行（IPv4）**

text

inet 172.27.11.164/20 brd 172.27.15.255 scope global eth0

- IP 地址/前缀长度
    
- `brd`：广播地址
    
- `scope`：作用域
    
    - `global`：全局可达
        
    - `link`：仅链路本地
        
    - `host`：仅本机
        
- 接口名
    
- 下一行 `valid_lft` / `preferred_lft`：地址有效期，`forever` 表示永不过期
    

**`inet6` 行（IPv6）**

text

inet6 fe80::215:5dff:feab:3bd0/64 scope link proto kernel_ll

- IPv6 地址/前缀
    
- `scope link`：链路本地
    
- `proto kernel_ll`：地址来源，`kernel_ll` 表示内核根据 MAC 自动生成链路本地地址
    

### 常见接口标志

|标志|含义|
|---|---|
|`UP`|接口已启用（`ip link set up`）|
|`LOWER_UP`|底层链路可用（网线插着/虚拟链路通）|
|`BROADCAST`|支持广播|
|`MULTICAST`|支持组播|
|`LOOPBACK`|回环接口|
|`NO-CARRIER`|没有载波，链路断开|
|`RUNNING`|接口在运行（有载波且启用）|
|`PROMISC`|混杂模式|
|`ALLMULTI`|接收所有组播|


# socat搭建交互式题目

## nc

只是先尝试一下使用`裸TCP链接`:打开两个终端,如下:

监听端:
 ```bash
 nc -l 1234
 ```

另一个:
```bash
nc localhost 1234
```

可以实现相互的对话

## socat

可以使用如下指令将bash挂上去:
```bash
socat TCP4-LISTEN:1234,fork EXEC:/bin/bash
```

这里的意思是:**在`TCP 1234`端口上开一个监听服务,每来一个链接就fork一个新的进程,把该链接的输入和输出阶导一个`/bin/bash`进程上**

效果就是在nc上这个端口后就可以得到一个可交互的bash shell

在另一个终端连接后就可以使用指令并读取指令的输出了

## py可执行文件

这里插入在linux中打包python文件的方法

```bash
# 1. 安装 PyInstaller
pip install pyinstaller
# 2. 打包成单文件
pyinstaller --onefile your_script.py
```
打包完成后，可执行文件会出现在当前目录下的 `dist/` 文件夹里，名字就是 `your_script`（没有 `.py` 后缀）

例如:
```bash
socat TCP4-LISTEN:1234,fork EXEC:./dist/tset
```

这里还有备选方案`Nuitka`可以使得可执行文件运行的更快.

# tmux包

tmux是什么？

是一个**终端复用工具**，可以在一个终端窗口里管理多个独立的终端会话。

- 保持任务不中断
- 一个窗口当多个使用
- 多人协作

在执行命令前会需要前缀键`ctrl+b`


**新建命名会话**
```bash
tmux mew -s 名字
```

**查看所有会话**
```bash
tmux ls
```

**接回会话**
```bash
tmux attach -t 名字
```

**分离/挂起**
`ctrl+b`,`d`
终端安全关闭,程序继续在后台运行

**彻底关闭**
```
tmux kill-sessuion -t 名字
```

**窗口**(都是建立在`ctrl+b`上的)
- **新建**: `c`
- **切换**:`数字`
- **重命名**:`,`

**窗格**
- **分屏**: `%`左右;`"`上下
- **切换**: `方向键`在窗格移动;`o`顺序切换
- **全屏/还原**: `z`临时放大,再按一次还原
- **关闭**:`x`

在分屏后鼠标会被禁用,可以在配置文件中修改

打开(没有就创建)文件`~/.tmux.conf`
加上:
```tmux
set -g mouse on
```

然后重新加载配置
```tmux
tmux source-file ~/.tmux.conf
```

# 获得WLS2的ip

```bash
wsl hostname -I
```

在win系统上转发wsl2流量
```bash
netsh interface portproxy add v4tov4 listenport=1234 listenaddress=0.0.0.0 connectport=1234 connectaddress=172.27.xxx.xxx
```
windos会将所有发往`192.168.0.124:1234`的流量转交给wsl2里面的`172.27.11.164:1234`

防火墙放行:
```bash
New-NetFirewallRule -DisplayName "WSL socat 1234" -Direction Inbound -LocalPort 1234 -Protocol TCP -Action Allow
```

# 有关netsh

属于windows自带的**端口转发**(端口代理)功能。可以将发到windows某个端口的流量原封不动的传给另一个地址的端口

对于上面的这条指令：
```bash
netsh interface portproxy add v4tov4 listenport=1234 listenaddress=0.0.0.0 connectport=1234 connectaddress=172.27.xxx.xxx
```

- `netsh interface portproxy add v4tov4`添加一条ipv4到ipv4的端口代理规则
- `listenport=1234 `windows在本机监听1234端口
- `listenaddress=0.0.0.0`监听所有网卡
- `connectport=1234 connectaddress=172.27.xxx.xxx`转发的目标地址，也就是wsl2的IP地址
# ssh

## 将公钥追加到服务器

将公钥写入服务器的`~/.ssh/authorized_keys`文件中



# Nginx

`nginx`是一个高性能的**http网页服务器和反向代理服务器**

- 作为网页服务器:直接为浏览器提供静态文件
- 作为反向代理,在后端应用服务器前面接收所有外部请求,转发给后端服务器处理
- 作为负载均衡器

## **基础指令**:
```bash
#启动
sudo systemctl start nginx

#停止
sudo systemctl stop nginx

#重启(先停后启)(配置大改后使用)
sudo systemctl restart nginx

#重载配置(不中断现有连接)(改配置后首选)
sudo systemctl reload nginx

#查看运行状态和最近日志
sudo systemctl status nginx

#设置开机自启
sudo systemctl enable nginx

#取消开机自启
sudo systemctl disable nginx
```

## 查看日志

```bash
#实时查看访问日志
sudo tail -f /var/log/nginx/access.log

#实时查看错误日志
sudo tail -f /var/log/nginx/error.log

#查看最近50条日志
sudo tail -50 /var/log/nginx/error.log
```


## 端口与进程排查

```bash
#查看80端口是谁在监听
sudo ss -lntp | grep :80
sudo lsof -i:80

#看nginx进程
ps aux | grep nginx
```








# code-server

配置
```bash
cat > ~/.config/code-server/config.yaml <<'EOF'
bind-addr: 0.0.0.0:8080      # 仅 SSH 隧道就写 127.0.0.1:8080
auth: password
password: 你的强密码
cert: false
EOF
systemctl restart code-server@root
```

查看密码:
```bash
cat ~/.config/code-server/config.yaml
```

# scp







# tmux


# ps

即**process status**进程状态，可以查看当前系统中运行的进程

```bash
ps -fp 71521 #查询PID为71521的进程是什么
```

```bash
ps -ef #显示所有进程的完整信息
ps aux #显示所有进程，包括cpu和内存占用
```

其中使用命令`ps -ef`后出现的数据的含义:
- `UID` 运行用户
- `PID` 进程号
- `PPID` 父进程号
- `C` CPU占用
- `STIME` 启动时间
- `TTY` 终端
- `TIME` 累计CPU时间
- `CMD` 启动命令

其中使用`kill`可以结束进程

