## 1. 检查环境

```powershell
node -v
npm -v
```

要求 **Node.js `^20.19.0` 或 `>=22.12.0`**。
## 2. 安装依赖并构建前端

```powershell
cd C:\Users\Administrator\Desktop\ClassUp!
npm install
npm run build
```

成功后会生成：
```
dist/
```

如果只想验证网页部分，到这里即可。

## 3. 构建 Android Debug APK

先设置 JDK 和 SDK，再把网页资源同步到 Android 工程：

```powershell
cd C:\Users\Administrator\Desktop\ClassUp!
npm run sync

$env:JAVA_HOME='C:\Users\Administrator\.jdks\microsoft-jdk-21'
$env:ANDROID_HOME="$env:LOCALAPPDATA\Android\Sdk"
$env:Path="$env:JAVA_HOME\bin;$env:Path"

cd android
.\gradlew.bat assembleDebug
```

生成的 APK：

```
android\app\build\outputs\apk\debug\app-debug.apk
```

安装到模拟器或真机：

```powershell
adb install -r .\app\build\outputs\apk\debug\app-debug.apk
```

也可以在**项目根目录**执行：

```powershell
npx cap run android
```

前提是模拟器已经启动，或者真机已经连接。

> 每次修改前端代码后，都要重新执行 `npm run sync`

## 4. 构建 Release APK


```powershell
cd C:\Users\Administrator\Desktop\ClassUp!
npm run sync

$env:JAVA_HOME='C:\Users\Administrator\.jdks\microsoft-jdk-21'
$env:ANDROID_HOME="$env:LOCALAPPDATA\Android\Sdk"

cd android
.\gradlew.bat assembleRelease
```

输出：

```
android\app\build\outputs\apk\release\app-release-unsigned.apk
```

这是**未签名包**，发布前需要用自己的 release keystore 签名，也可以用 Android Studio 打开 `android/` 后选择 `Build → Generate Signed APK`。