# 我的待办 / My to-dos

在 DeepSeek Harness 右侧栏展示一份保存在本机的个人待办清单。

## 使用

- 有会话显示在主区域时，插件会在右侧栏打开「我的待办」标签页，并把该标签页保存在当前会话的布局中。
- 在输入框中填写事项，按 Enter 或点击「添加」即可新增。
- 勾选待办前的复选框可标记为完成；再次取消勾选即可恢复为未完成。
- 如果关闭了标签页，可以在右侧栏的 `+` 菜单中选择「我的待办」重新打开。

## 数据与范围

- 清单初始为空。内容保存在当前 DSH Web 源的浏览器本地存储中，不会上传到远端，也不随会话切换。
- 状态会在每次新增或切换完成状态后自动保存；重新打开页面后可以继续使用。
- 插件只提供新增和完成状态切换，不提供删除、编辑或同步功能。
- 停用或移除插件后，待办数据仍保留在本机，重新启用插件即可继续使用。

---

The right-sidebar to-do list starts empty, saves every add/complete change in this device's local browser storage, and has no delete, edit, or sync actions.
