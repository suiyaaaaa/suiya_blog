>学习一下`mermaid`制作一些图

# flowchart
### 直线路径

```text
flowchart LR
	A[起点] --> B[途径] --> C[途径] -->D[终点]
```

`LR`表示**从左到右**排列 `TD`或是`TB`就是**从上到下**

```mermaid
flowchart LR
	A[起点] --> B[途径] --> C[途径] -->D[终点]
```
### 分支与判断

```text
flowchart TD
	A[开始] --> B{是否通过?}#定义菱形节点
	B -->|是| C[进入下一步]
	B -->|否| D[返回修改]
	C --> E[结束]
	D --> A
```

```mermaid
flowchart TD
	A[开始] --> B{是否通过?}
	B -->|是| C[进入下一步]
	B -->|否| D[返回修改]
	C --> E[结束]
	D --> A
```

### 子图分组
```text
flowchart LR
	subgraph 第一阶段
		A[调研] -->B[方案]
	end
	subgraph 第二阶段
		C[开发] --> D[测试]
	end
	B --> C
	D --> E[上线]
```

```mermaid
flowchart LR
	subgraph 第一阶段
		A[调研] -->B[方案]
	end
	subgraph 第二阶段
		C[开发] --> D[测试]
	end
	B --> C
	D --> E[上线]
```

### 并行写法

```text
flowchart TD
	A[启动] --> B[任务A] & C[任务B] & D[任务C]
	B & C & D -->E[汇总]
```

```mermaid
flowchart TD
	A[启动] --> B[任务A] & C[任务B] & D[任务C]
	B & C & D -->E[汇总]
```

