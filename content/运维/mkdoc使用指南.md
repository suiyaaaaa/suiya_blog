---
title: "mkdoc使用指南"
tags:
  - 运维
---

# 基础

mkdoc是一个python工具
### 安装`mkdocs`

```bash
pip install mkdocs
```

以及主题(这里以`Material`为例)
```bash
pip install mkdocs-material
```
### 创建项目

创建一个空文件夹:
```bash
mkdocs new my-project
```

会自动生成以下内容:
- `mkdocs.yml`:配置文件,用于控制网站名称等
- `docs/` :**文件夹**,已经有了一个`index.md`,就是首页

### 写文章/配置

- **写文章**:在`docs/`文件夹中新建`.md`文件来写内容
- **配置导航**:在`mkdocs.yml`中,在`nav`部分将新页面加进去,这样就会出现在网站的菜单里面
#### **更改主题:**
```bash
theme:
  name: material
```

#### 安装语言支持

安装语言支持：先安装 MkDocs 的国际化依赖。
```bash
pip install 'mkdocs[i18n]'
```
修改配置：在 mkdocs.yml 的 theme 下，添加 locale 字段，并设为 zh_CN。
```yaml
theme:
  name: mkdocs  # 或者 material
  locale: zh_CN
```

### 本地预览

在`mkdocs.yml`目录下运行:
```bash
mkdocs serve
```
访问`http://127.0.0.1:8000`即可
### 上线

运行:
```bash
mkdocs build
```
会生成一个`site/`文件夹,上传到静态托管服务平台即可

同时如果项目放在了github仓库中,可以直接运行:
```bash
mkdocs gh-deploy
```


## Quartz

需要提前安装`Node.js`

### 下载

克隆仓库:
```bash
git clone https://github.com/jackyzha0/quartz.git
cd quartz
```

依赖：
```bash
npm install
```

### 初始化/配置

```bash
npx quartz create
```

出现了**交互式选择器**（好好看）

 ```bash
 npx quartz build --serve
 ```
 大功告成~
