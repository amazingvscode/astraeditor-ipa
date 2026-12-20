# run 17 (macos-26)

## logs/00-env.log
```
ProductName:		macOS
ProductVersion:		26.7.3
BuildVersion:		25G342
Xcode 26.6
Build version 17F113
/Applications/Xcode_26.6.app/Contents/Developer
v24.24.0
rustc 1.100.1 (20ddd0171 2026-11-25)
```

## logs/01-packages-clone.log
```
Cloning into '/Users/runner/work/astraeditor-ipa/astraeditor-ipa/work/AstraEditor/AstraEditor'...
Updating files:  32% (2983/9295)Updating files:  33% (3068/9295)Updating files:  34% (3161/9295)Updating files:  35% (3254/9295)Updating files:  36% (3347/9295)Updating files:  37% (3440/9295)Updating files:  38% (3533/9295)Updating files:  39% (3626/9295)Updating files:  40% (3718/9295)Updating files:  41% (3811/9295)Updating files:  42% (3904/9295)Updating files:  43% (3997/9295)Updating files:  44% (4090/9295)Updating files:  45% (4183/9295)Updating files:  46% (4276/9295)Updating files:  47% (4369/9295)Updating files:  48% (4462/9295)Updating files:  49% (4555/9295)Updating files:  50% (4648/9295)Updating files:  51% (4741/9295)Updating files:  52% (4834/9295)Updating files:  53% (4927/9295)Updating files:  54% (5020/9295)Updating files:  55% (5113/9295)Updating files:  56% (5206/9295)Updating files:  57% (5299/9295)Updating files:  58% (5392/9295)Updating files:  59% (5485/9295)Updating files:  60% (5577/9295)Updating files:  61% (5670/9295)Updating files:  62% (5763/9295)Updating files:  63% (5856/9295)Updating files:  64% (5949/9295)Updating files:  65% (6042/9295)Updating files:  66% (6135/9295)Updating files:  67% (6228/9295)Updating files:  68% (6321/9295)Updating files:  68% (6374/9295)Updating files:  69% (6414/9295)Updating files:  70% (6507/9295)Updating files:  71% (6600/9295)Updating files:  72% (6693/9295)Updating files:  73% (6786/9295)Updating files:  74% (6879/9295)Updating files:  75% (6972/9295)Updating files:  76% (7065/9295)Updating files:  77% (7158/9295)Updating files:  78% (7251/9295)Updating files:  79% (7344/9295)Updating files:  80% (7436/9295)Updating files:  81% (7529/9295)Updating files:  82% (7622/9295)Updating files:  83% (7715/9295)Updating files:  84% (7808/9295)Updating files:  85% (7901/9295)Updating files:  86% (7994/9295)Updating files:  87% (8087/9295)Updating files:  88% (8180/9295)Updating files:  89% (8273/9295)Updating files:  90% (8366/9295)Updating files:  91% (8459/9295)Updating files:  92% (8552/9295)Updating files:  93% (8645/9295)Updating files:  94% (8738/9295)Updating files:  95% (8831/9295)Updating files:  96% (8924/9295)Updating files:  97% (9017/9295)Updating files:  98% (9110/9295)Updating files:  99% (9203/9295)Updating files: 100% (9295/9295)Updating files: 100% (9295/9295), done.
```

## logs/02-rust.log
```
info: downloading 3 components
```

## logs/03-pnpm-install.log
```
dependencies:
+ https-proxy-agent 7.0.6 (9.1.0 is available)
+ prop-types 15.8.1
+ react 16.14.0 (19.3.1 is available)
+ react-dom 16.14.0 (19.3.1 is available)
+ react-intl 2.9.0 (13.0.0 is available)
+ react-redux 5.0.7 (9.3.2 is available)
+ redux 4.2.1 (5.0.1 is available)
+ semver 7.8.5 (7.8.6 is available)

devDependencies:
+ @babel/core 7.29.7 (8.1.9 is available)
+ @babel/preset-env 7.29.7 (8.1.5 is available)
+ @babel/preset-react 7.29.7 (8.1.5 is available)
+ @electron/fuses 2.1.3
+ @turbowarp/extensions 0.0.1
+ adm-zip 0.5.18 (0.6.1 is available)
+ autoprefixer 9.8.8 (10.7.1 is available)
+ babel-loader 8.4.1 (10.1.1 is available)
+ buffer 6.0.3
+ copy-webpack-plugin 6.4.1 (14.0.0 is available)
+ cross-env 10.1.0
+ css-loader 6.11.0 (7.1.5 is available)
+ electron 39.8.3 (45.8.2 is available)
+ electron-builder 26.15.3 (26.18.0 is available)
+ events 3.3.0
+ file-loader 6.2.0
+ monaco-editor-webpack-plugin 7.1.1
+ path-browserify 1.0.1
+ postcss 8.5.23 (8.5.35 is available)
+ postcss-import 14.1.0 (17.0.1 is available)
+ postcss-loader 4.3.0 (8.2.2 is available)
+ postcss-simple-vars 6.0.3 (7.0.1 is available)
+ process 0.11.10
+ raw-loader 4.0.2
+ refractor 5.0.0
+ spdx-expression-parse 4.0.0 (5.0.0 is available)
+ style-loader 4.0.0
+ terser-webpack-plugin 5.6.1
+ url 0.11.4
+ url-loader 4.1.1
+ webpack 5.106.2 (5.114.1 is available)
+ webpack-cli 5.1.4 (7.3.3 is available)

Done in 2m 30s using pnpm v11.17.0
```

## logs/05b-menubar.log
```
--- patched new-project call sites ---
367:      this.props.onClickNew(false);
```

## logs/06-frontend.log
```
  modules by path [1m../../AstraEditor/packages/scratch-gui/src/[39m[22m 1.24 MiB
    modules by path [1m../../AstraEditor/packages/scratch-gui/src/addons/[39m[22m 304 KiB 19 modules
    modules by path [1m../../AstraEditor/packages/scratch-gui/src/lib/[39m[22m 964 KiB
      modules by path [1m../../AstraEditor/packages/scratch-gui/src/lib/libraries/[39m[22m 576 KiB 4 modules
      + 2 modules
  modules by path [1m../node_modules/.pnpm/[39m[22m 235 KiB 22 modules

[1m[33mWARNING[39m[22m in [1masset size limit: The following asset(s) exceed the recommended size limit (244 KiB).
This can impact web performance.
Assets: 
  static/assets/945297ca77c041c98377f204e1af772e.svg (1.96 MiB)
  index.js (8.79 MiB)
  sb.js (1.97 MiB)
  library-sprites.js (284 KiB)
  9292.js (3.13 MiB)
  addon-entry-debugger.js (297 KiB)
  addon-entry-astras-copilot.js (397 KiB)[39m[22m

[1m[33mWARNING[39m[22m in [1mentrypoint size limit: The following entrypoint(s) combined asset size exceeds the recommended limit (244 KiB). This can impact web performance.
Entrypoints:
  index (8.79 MiB)
      index.js
[39m[22m

webpack 5.106.2 compiled with [1m[33m2 warnings[39m[22m in 89019 ms
total 37136
drwxr-xr-x  277 runner  staff     8864 Dec 20 11:00 .
drwxr-xr-x   18 runner  staff      576 Dec 20 11:00 ..
-rw-r--r--    1 runner  staff     1807 Dec 20 11:00 1084.js
-rw-r--r--    1 runner  staff      387 Dec 20 11:00 1084.js.LICENSE.txt
-rw-r--r--    1 runner  staff     3306 Dec 20 11:00 11.js
-rw-r--r--    1 runner  staff      387 Dec 20 11:00 11.js.LICENSE.txt
-rw-r--r--    1 runner  staff     2301 Dec 20 11:00 1124.js
-rw-r--r--    1 runner  staff      387 Dec 20 11:00 1124.js.LICENSE.txt
-rw-r--r--    1 runner  staff     9684 Dec 20 11:00 1156.js
-rw-r--r--    1 runner  staff      387 Dec 20 11:00 1156.js.LICENSE.txt
-rw-r--r--    1 runner  staff     1142 Dec 20 11:00 1532.js
-rw-r--r--    1 runner  staff      387 Dec 20 11:00 1532.js.LICENSE.txt
-rw-r--r--    1 runner  staff     1851 Dec 20 11:00 1676.js
-rw-r--r--    1 runner  staff      387 Dec 20 11:00 1676.js.LICENSE.txt
-rw-r--r--    1 runner  staff     3946 Dec 20 11:00 1775.js
-rw-r--r--    1 runner  staff      387 Dec 20 11:00 1775.js.LICENSE.txt
-rw-r--r--    1 runner  staff     7427 Dec 20 11:00 1804.js
-rw-r--r--    1 runner  staff      387 Dec 20 11:00 1804.js.LICENSE.txt
-rw-r--r--    1 runner  staff     3172 Dec 20 11:00 1888.js
```

## logs/07-ios-init.log
```
[34m==>[0m [1mDownloading https://ghcr.io/v2/homebrew/core/libimobiledevice/manifests/sha256:2b3859521011dfc0e0da93d2c26fbd4e93493fb87af10e699c1cc3de5f3b260f[0m
[34m==>[0m [1mWould reinstall 1 formula:[0m
libimobiledevice 1.4.0_3 (524.6KB)
[34m==>[0m [1mWould install 4 dependencies for libimobiledevice:[0m
libplist               2.8.1
libimobiledevice-glue  1.3.3
libtatsu               1.1.1
libusbmuxd             2.1.1_1
[32m==>[0m [1mFetching downloads for: [32mlibimobiledevice[39m[0m
✔︎ Bottle Manifest libplist (2.8.1)
✔︎ Bottle Manifest libimobiledevice-glue (1.3.3)
✔︎ Bottle Manifest libtatsu (1.1.1)
✔︎ Bottle Manifest libusbmuxd (2.1.1_1)
✔︎ Bottle libimobiledevice (1.4.0_3)
✔︎ Bottle libplist (2.8.1)
✔︎ Bottle libimobiledevice-glue (1.3.3)
✔︎ Bottle libusbmuxd (2.1.1_1)
✔︎ Bottle libtatsu (1.1.1)
[32m==>[0m [1mReinstalling [32mlibimobiledevice[39m [0m
[32m==>[0m [1mInstalling dependencies for libimobiledevice:[0m [32mlibplist[39m, [32mlibimobiledevice-glue[39m, [32mlibtatsu[39m and [32mlibusbmuxd[39m[0m
[32m==>[0m [1mInstalling libimobiledevice dependency: [32mlibplist[39m (2.8.1)[0m
[34m==>[0m [1mPouring libplist--2.8.1.arm64_tahoe.bottle.tar.gz[0m
🍺  /opt/homebrew/Cellar/libplist/2.8.1: 33 files, 665.4KB
[32m==>[0m [1mInstalling libimobiledevice dependency: [32mlibimobiledevice-glue[39m (1.3.3)[0m
[34m==>[0m [1mPouring libimobiledevice-glue--1.3.3.arm64_tahoe.bottle.tar.gz[0m
🍺  /opt/homebrew/Cellar/libimobiledevice-glue/1.3.3: 21 files, 237.2KB
[32m==>[0m [1mInstalling libimobiledevice dependency: [32mlibtatsu[39m (1.1.1)[0m
[34m==>[0m [1mPouring libtatsu--1.1.1.arm64_tahoe.bottle.tar.gz[0m
🍺  /opt/homebrew/Cellar/libtatsu/1.1.1: 12 files, 184.7KB
[32m==>[0m [1mInstalling libimobiledevice dependency: [32mlibusbmuxd[39m (2.1.1_1)[0m
[34m==>[0m [1mPouring libusbmuxd--2.1.1_1.arm64_tahoe.bottle.tar.gz[0m
🍺  /opt/homebrew/Cellar/libusbmuxd/2.1.1_1: 17 files, 249.1KB
[32m==>[0m [1mInstalling [32mlibimobiledevice[39m[0m
[34m==>[0m [1mPouring libimobiledevice--1.4.0_3.arm64_tahoe.bottle.tar.gz[0m
🍺  /opt/homebrew/Cellar/libimobiledevice/1.4.0_3: 82 files, 2.2MB
/opt/homebrew/lib/ruby/gems/3.4.0/bin/pod
Apple dependencies are up to date
        Info "/Users/runner/work/astraeditor-ipa/astraeditor-ipa/work/AstraEditor/desktop/mobile/src-tauri" relative to "/Users/runner/work/astraeditor-ipa/astraeditor-ipa/work/AstraEditor/desktop/mobile/src-tauri/gen/apple" is "../../"
Generating Xcode project...
⚙️  Generating plists...
⚙️  Generating project...
⚙️  Writing project...
Created project at /Users/runner/work/astraeditor-ipa/astraeditor-ipa/work/AstraEditor/desktop/mobile/src-tauri/gen/apple/astra-editor.xcodeproj
victory: Project generated successfully!
    Make cool apps! 🌻 🐕 🎉
```

## logs/08-pbxproj.log
```
--- signing keys after patch ---
258:				CODE_SIGNING_ALLOWED = NO;
259:				CODE_SIGNING_REQUIRED = NO;
316:				CODE_SIGNING_ALLOWED = NO;
317:				CODE_SIGNING_REQUIRED = NO;
323:				CODE_SIGN_ENTITLEMENTS = "astra-editor_iOS/astra-editor_iOS.entitlements";
324:				CODE_SIGN_IDENTITY = "";
349:				CODE_SIGNING_ALLOWED = NO;
350:				CODE_SIGNING_REQUIRED = NO;
414:				CODE_SIGNING_ALLOWED = NO;
415:				CODE_SIGNING_REQUIRED = NO;
421:				CODE_SIGN_ENTITLEMENTS = "astra-editor_iOS/astra-editor_iOS.entitlements";
422:				CODE_SIGN_IDENTITY = "";
```

## logs/09-tauri-ios-build.log
```
{ platform:iOS Simulator, arch:arm64, id:B162E23C-3E15-4C71-AEEE-BEE2161DE1D6, OS:26.5, name:iPad (A16) }
{ platform:iOS Simulator, arch:arm64, id:DE5242E5-94C1-421C-8F4B-168FC0B70BB4, OS:26.2, name:iPad Air 11-inch (M3) }
{ platform:iOS Simulator, arch:arm64, id:71EE1B96-899F-400E-ABEA-5035C295FC70, OS:26.4.1, name:iPad Air 11-inch (M4) }
{ platform:iOS Simulator, arch:arm64, id:BB674A5A-607E-47FD-9BFA-9830B6BE4534, OS:26.5, name:iPad Air 11-inch (M4) }
{ platform:iOS Simulator, arch:arm64, id:D2D091E3-4C6B-409F-B568-FF406E5AE898, OS:26.2, name:iPad Air 13-inch (M3) }
{ platform:iOS Simulator, arch:arm64, id:5B1E02B2-F4CB-4D99-990C-10F6FEE8FA43, OS:26.4.1, name:iPad Air 13-inch (M4) }
{ platform:iOS Simulator, arch:arm64, id:509F0A29-898E-4AF4-9C04-5331C4B2EE30, OS:26.5, name:iPad Air 13-inch (M4) }
{ platform:iOS Simulator, arch:arm64, id:2897D55B-D852-4AE1-B583-58719982232E, OS:26.2, name:iPad Pro 11-inch (M5) }
{ platform:iOS Simulator, arch:arm64, id:411FBA9D-9BF5-44E5-A201-E88DF2BA7C73, OS:26.4.1, name:iPad Pro 11-inch (M5) }
{ platform:iOS Simulator, arch:arm64, id:E52FF063-C6C6-41ED-ABC5-DCA85E02BEF5, OS:26.5, name:iPad Pro 11-inch (M5) }
{ platform:iOS Simulator, arch:arm64, id:B7280DEA-8D5A-496C-B84F-F991F229C2BA, OS:26.2, name:iPad Pro 13-inch (M5) }
{ platform:iOS Simulator, arch:arm64, id:DA68B69B-3108-4305-BDA3-B1FDAE162398, OS:26.4.1, name:iPad Pro 13-inch (M5) }
{ platform:iOS Simulator, arch:arm64, id:841ABD24-B6C9-421B-A1DA-AF75DFD7C874, OS:26.5, name:iPad Pro 13-inch (M5) }
{ platform:iOS Simulator, arch:arm64, id:343DA99A-2BE9-4B14-ABDE-71E313ACE11F, OS:26.2, name:iPad mini (A17 Pro) }
{ platform:iOS Simulator, arch:arm64, id:DF189F80-41F7-43C9-99E1-93BF2AFDA36F, OS:26.4.1, name:iPad mini (A17 Pro) }
{ platform:iOS Simulator, arch:arm64, id:ED1E37F8-36C5-4898-8ABF-EE702F531759, OS:26.5, name:iPad mini (A17 Pro) }
{ platform:iOS Simulator, arch:arm64, id:9BCEBB3C-0C28-41F3-AB47-A863C2F4A483, OS:26.2, name:iPhone 16e }
{ platform:iOS Simulator, arch:arm64, id:8AE78EEB-4FA1-45F8-B224-9DD122CDDA18, OS:26.2, name:iPhone 17 }
{ platform:iOS Simulator, arch:arm64, id:6A1F4BAF-CA7C-40DC-94DF-F7EC156912F4, OS:26.4.1, name:iPhone 17 }
{ platform:iOS Simulator, arch:arm64, id:2842ADE0-EA39-4B18-B79F-3874B9EB5ECE, OS:26.5, name:iPhone 17 }
{ platform:iOS Simulator, arch:arm64, id:E532DC3C-15C7-4959-93EC-4FB8FC0D4585, OS:26.2, name:iPhone 17 Pro }
{ platform:iOS Simulator, arch:arm64, id:74815C59-F2D8-41E2-BEEC-1E9FF785356A, OS:26.4.1, name:iPhone 17 Pro }
{ platform:iOS Simulator, arch:arm64, id:8060E8D6-ADAF-40E7-B4A5-AB3667C76B6F, OS:26.5, name:iPhone 17 Pro }
{ platform:iOS Simulator, arch:arm64, id:FE35E0E6-E9D0-43D9-B622-8DC82794E7D8, OS:26.2, name:iPhone 17 Pro Max }
{ platform:iOS Simulator, arch:arm64, id:20185151-E8A6-4B57-9FE6-C348195A2EB0, OS:26.4.1, name:iPhone 17 Pro Max }
{ platform:iOS Simulator, arch:arm64, id:5BE88E82-DDE6-4997-8300-42700B0FD914, OS:26.5, name:iPhone 17 Pro Max }
{ platform:iOS Simulator, arch:arm64, id:0CB5E252-4DEF-4257-B57F-E18389ADE198, OS:26.4.1, name:iPhone 17e }
{ platform:iOS Simulator, arch:arm64, id:A1A70056-8531-4E08-904B-B405ED12AC34, OS:26.5, name:iPhone 17e }
{ platform:iOS Simulator, arch:arm64, id:16682C28-2453-4BAF-9691-5EC066D0EB9D, OS:26.2, name:iPhone Air }
{ platform:iOS Simulator, arch:arm64, id:789839E7-CB1D-4DDE-8701-96FD8F0F6E4D, OS:26.4.1, name:iPhone Air }
{ platform:iOS Simulator, arch:arm64, id:6021438A-F2FE-4FAB-8823-F0743BA54C91, OS:26.5, name:iPhone Air }
        Info connection; remote_addr=127.0.0.1:49306 conn_id=1
2026-12-20 11:07:42.603 xcodebuild[25179:75093] [MT] IDEDistribution: -[IDEDistributionLogging _createLoggingBundleAtPath:]: Created bundle at path "/var/folders/td/609dj45d7gl546wl1mn7dsbh0000gn/T/astra-editor_iOS_2026-12-20_11-07-42.599.xcdistributionlogs".
error: exportArchive No Team Found in Archive

** EXPORT FAILED **

failed to export iOS app: command ["xcodebuild"] exited with code 70
       Error failed to export iOS app: command ["xcodebuild"] exited with code 70
[ELIFECYCLE] Command failed with exit code 1.
--- app bundles ---
src-tauri/gen/apple/build/astra-editor_iOS.xcarchive/Products/Applications/AstraEditor.app
/Users/runner/Library/Developer/Xcode/DerivedData/astra-editor-helxrlqsmahmflhkzqgynpwoznup/Build/Products/release-iphoneos/AstraEditor.app
--- archives and ipa ---
src-tauri/gen/apple/build/astra-editor_iOS.xcarchive
```

## logs/10-package.log
```
APP=src-tauri/gen/apple/build/astra-editor_iOS.xcarchive/Products/Applications/AstraEditor.app
-rw-r--r--  1 runner  staff   8.4M Dec 20 11:07 AstraEditor.ipa
```
