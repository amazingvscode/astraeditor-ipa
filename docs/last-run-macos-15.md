# run 16 (macos-15)

## logs/00-env.log
```
ProductName:		macOS
ProductVersion:		15.8.3
BuildVersion:		24H241
Xcode 16.4
Build version 16F6
/Applications/Xcode_16.4.app/Contents/Developer
v22.24.0
rustc 1.100.1 (20ddd0171 2026-11-25)
```

## logs/01-packages-clone.log
```
Cloning into '/Users/runner/work/astraeditor-ipa/astraeditor-ipa/work/AstraEditor/AstraEditor'...
Updating files:  47% (4374/9295)Updating files:  48% (4462/9295)Updating files:  49% (4555/9295)Updating files:  50% (4648/9295)Updating files:  51% (4741/9295)Updating files:  52% (4834/9295)Updating files:  53% (4927/9295)Updating files:  54% (5020/9295)Updating files:  55% (5113/9295)Updating files:  56% (5206/9295)Updating files:  57% (5299/9295)Updating files:  58% (5392/9295)Updating files:  59% (5485/9295)Updating files:  60% (5577/9295)Updating files:  61% (5670/9295)Updating files:  62% (5763/9295)Updating files:  63% (5856/9295)Updating files:  64% (5949/9295)Updating files:  65% (6042/9295)Updating files:  66% (6135/9295)Updating files:  67% (6228/9295)Updating files:  68% (6321/9295)Updating files:  69% (6414/9295)Updating files:  70% (6507/9295)Updating files:  71% (6600/9295)Updating files:  72% (6693/9295)Updating files:  73% (6786/9295)Updating files:  74% (6879/9295)Updating files:  75% (6972/9295)Updating files:  76% (7065/9295)Updating files:  77% (7158/9295)Updating files:  78% (7251/9295)Updating files:  79% (7344/9295)Updating files:  80% (7436/9295)Updating files:  81% (7529/9295)Updating files:  82% (7622/9295)Updating files:  83% (7715/9295)Updating files:  84% (7808/9295)Updating files:  85% (7901/9295)Updating files:  86% (7994/9295)Updating files:  87% (8087/9295)Updating files:  88% (8180/9295)Updating files:  89% (8273/9295)Updating files:  90% (8366/9295)Updating files:  91% (8459/9295)Updating files:  92% (8552/9295)Updating files:  93% (8645/9295)Updating files:  94% (8738/9295)Updating files:  95% (8831/9295)Updating files:  96% (8924/9295)Updating files:  97% (9017/9295)Updating files:  98% (9110/9295)Updating files:  99% (9203/9295)Updating files: 100% (9295/9295)Updating files: 100% (9295/9295), done.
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

Done in 2m 32.9s using pnpm v11.17.0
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

webpack 5.106.2 compiled with [1m[33m2 warnings[39m[22m in 74458 ms
total 37136
drwxr-xr-x  277 runner  staff     8864 Dec 20 05:51 .
drwxr-xr-x   18 runner  staff      576 Dec 20 05:51 ..
-rw-r--r--    1 runner  staff     1807 Dec 20 05:51 1084.js
-rw-r--r--    1 runner  staff      387 Dec 20 05:51 1084.js.LICENSE.txt
-rw-r--r--    1 runner  staff     3306 Dec 20 05:51 11.js
-rw-r--r--    1 runner  staff      387 Dec 20 05:51 11.js.LICENSE.txt
-rw-r--r--    1 runner  staff     2301 Dec 20 05:51 1124.js
-rw-r--r--    1 runner  staff      387 Dec 20 05:51 1124.js.LICENSE.txt
-rw-r--r--    1 runner  staff     9684 Dec 20 05:51 1156.js
-rw-r--r--    1 runner  staff      387 Dec 20 05:51 1156.js.LICENSE.txt
-rw-r--r--    1 runner  staff     1142 Dec 20 05:51 1532.js
-rw-r--r--    1 runner  staff      387 Dec 20 05:51 1532.js.LICENSE.txt
-rw-r--r--    1 runner  staff     1851 Dec 20 05:51 1676.js
-rw-r--r--    1 runner  staff      387 Dec 20 05:51 1676.js.LICENSE.txt
-rw-r--r--    1 runner  staff     3946 Dec 20 05:51 1775.js
-rw-r--r--    1 runner  staff      387 Dec 20 05:51 1775.js.LICENSE.txt
-rw-r--r--    1 runner  staff     7427 Dec 20 05:51 1804.js
-rw-r--r--    1 runner  staff      387 Dec 20 05:51 1804.js.LICENSE.txt
-rw-r--r--    1 runner  staff     3172 Dec 20 05:51 1888.js
```

## logs/07-ios-init.log
```
[34m==>[0m [1mDownloading https://ghcr.io/v2/homebrew/core/libimobiledevice/manifests/sha256:57839a098294b7e1d8349d3f8505cbbb625f2d88fd28a8c8ad576ed5c5a18c1c[0m
[34m==>[0m [1mWould reinstall 1 formula:[0m
libimobiledevice 1.4.0_3 (524.4KB)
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
✔︎ Bottle libimobiledevice-glue (1.3.3)
✔︎ Bottle libimobiledevice (1.4.0_3)
✔︎ Bottle libplist (2.8.1)
✔︎ Bottle libtatsu (1.1.1)
✔︎ Bottle libusbmuxd (2.1.1_1)
[32m==>[0m [1mReinstalling [32mlibimobiledevice[39m [0m
[32m==>[0m [1mInstalling dependencies for libimobiledevice:[0m [32mlibplist[39m, [32mlibimobiledevice-glue[39m, [32mlibtatsu[39m and [32mlibusbmuxd[39m[0m
[32m==>[0m [1mInstalling libimobiledevice dependency: [32mlibplist[39m (2.8.1)[0m
[34m==>[0m [1mPouring libplist--2.8.1.arm64_sequoia.bottle.tar.gz[0m
🍺  /opt/homebrew/Cellar/libplist/2.8.1: 33 files, 662.3KB
[32m==>[0m [1mInstalling libimobiledevice dependency: [32mlibimobiledevice-glue[39m (1.3.3)[0m
[34m==>[0m [1mPouring libimobiledevice-glue--1.3.3.arm64_sequoia.bottle.tar.gz[0m
🍺  /opt/homebrew/Cellar/libimobiledevice-glue/1.3.3: 21 files, 237KB
[32m==>[0m [1mInstalling libimobiledevice dependency: [32mlibtatsu[39m (1.1.1)[0m
[34m==>[0m [1mPouring libtatsu--1.1.1.arm64_sequoia.bottle.tar.gz[0m
🍺  /opt/homebrew/Cellar/libtatsu/1.1.1: 12 files, 184.7KB
[32m==>[0m [1mInstalling libimobiledevice dependency: [32mlibusbmuxd[39m (2.1.1_1)[0m
[34m==>[0m [1mPouring libusbmuxd--2.1.1_1.arm64_sequoia.bottle.tar.gz[0m
🍺  /opt/homebrew/Cellar/libusbmuxd/2.1.1_1: 17 files, 249KB
[32m==>[0m [1mInstalling [32mlibimobiledevice[39m[0m
[34m==>[0m [1mPouring libimobiledevice--1.4.0_3.arm64_sequoia.bottle.tar.gz[0m
🍺  /opt/homebrew/Cellar/libimobiledevice/1.4.0_3: 82 files, 2.2MB
/opt/homebrew/lib/ruby/gems/3.3.0/bin/pod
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
{ platform:iOS Simulator, arch:arm64, id:E09DEFCD-1C96-4BF9-98BB-63A7C5BC5EE2, OS:18.6, name:iPhone 16 Pro }
{ platform:iOS Simulator, arch:arm64, id:471948D5-ECE5-48C1-A170-754BF3D18DDE, OS:26.0.1, name:iPhone 16 Pro }
{ platform:iOS Simulator, arch:arm64, id:A3A374FD-0943-42CF-A6BD-EBAD28B7C49C, OS:26.1, name:iPhone 16 Pro }
{ platform:iOS Simulator, arch:arm64, id:8D480244-9FA9-4171-AC1D-AF5BB496C7F2, OS:26.2, name:iPhone 16 Pro }
{ platform:iOS Simulator, arch:arm64, id:AB3D0BD7-4F97-49BB-9179-48D677108F9A, OS:18.5, name:iPhone 16 Pro Max }
{ platform:iOS Simulator, arch:arm64, id:354D33A9-1E8A-4FB3-8F41-F9E33903C7D4, OS:18.6, name:iPhone 16 Pro Max }
{ platform:iOS Simulator, arch:arm64, id:54B1A2D7-83AE-4598-8629-1098A98A0D06, OS:26.0.1, name:iPhone 16 Pro Max }
{ platform:iOS Simulator, arch:arm64, id:7ECC6382-9CBF-4BE8-B013-DDFC471B6FD2, OS:26.1, name:iPhone 16 Pro Max }
{ platform:iOS Simulator, arch:arm64, id:A66857B3-93B2-4247-BE12-745766188F35, OS:26.2, name:iPhone 16 Pro Max }
{ platform:iOS Simulator, arch:arm64, id:1DAC3B5B-604D-45E4-8EFE-4BD68EF20B1E, OS:18.5, name:iPhone 16e }
{ platform:iOS Simulator, arch:arm64, id:85AE23BB-367A-4ABA-9EA4-74AEDDF6F211, OS:18.6, name:iPhone 16e }
{ platform:iOS Simulator, arch:arm64, id:82A68CB8-C92B-4CCC-93E3-8D738B28B587, OS:26.0.1, name:iPhone 16e }
{ platform:iOS Simulator, arch:arm64, id:1AEC27C0-A891-407E-AF5C-DB4BE137AA1A, OS:26.1, name:iPhone 16e }
{ platform:iOS Simulator, arch:arm64, id:5C93EBEC-7E39-449D-9332-247DC56EA30E, OS:26.2, name:iPhone 16e }
{ platform:iOS Simulator, arch:arm64, id:E4B14BF8-739B-4D73-AC1E-F45AA5C4CC47, OS:26.0.1, name:iPhone 17 }
{ platform:iOS Simulator, arch:arm64, id:B97567CD-7915-4A93-A2AF-B4F869F7CAC9, OS:26.1, name:iPhone 17 }
{ platform:iOS Simulator, arch:arm64, id:FC67E6B0-AA11-4A98-B330-1A05649FBB2D, OS:26.2, name:iPhone 17 }
{ platform:iOS Simulator, arch:arm64, id:22A3F6D4-B362-4146-A5F9-95C03B40E1BB, OS:26.0.1, name:iPhone 17 Pro }
{ platform:iOS Simulator, arch:arm64, id:6CF3291C-D181-41D4-BDC9-52B9AA74326A, OS:26.1, name:iPhone 17 Pro }
{ platform:iOS Simulator, arch:arm64, id:364BE462-64FB-4DF8-8207-68405537E436, OS:26.2, name:iPhone 17 Pro }
{ platform:iOS Simulator, arch:arm64, id:044796AC-9000-4E6D-A32A-00D7015C660B, OS:26.0.1, name:iPhone 17 Pro Max }
{ platform:iOS Simulator, arch:arm64, id:E6992754-D228-42A1-B7EC-92B8FCD09B10, OS:26.1, name:iPhone 17 Pro Max }
{ platform:iOS Simulator, arch:arm64, id:8840226A-4221-483F-B96E-15FE0783427E, OS:26.2, name:iPhone 17 Pro Max }
{ platform:iOS Simulator, arch:arm64, id:5FDE8901-0F19-4842-BD93-2FAD56E38A95, OS:26.0.1, name:iPhone Air }
{ platform:iOS Simulator, arch:arm64, id:AA15B419-74A5-4160-B068-02C9CDC1349D, OS:26.1, name:iPhone Air }
{ platform:iOS Simulator, arch:arm64, id:4CD26581-7E5A-4642-9045-618EB059193D, OS:26.2, name:iPhone Air }
{ platform:iOS Simulator, arch:arm64, id:FAEF6A23-0D55-4EAC-ACE3-5FE0CA27273A, OS:18.5, name:iPhone SE (3rd generation) }
{ platform:iOS Simulator, arch:arm64, id:FD909760-1CCA-4103-9DF8-B83879C231FD, OS:18.6, name:iPhone SE (3rd generation) }
{ platform:iOS Simulator, arch:arm64, id:4C5970AD-1D52-439F-8700-B2549CADD88B, OS:26.0.1, name:iPhone SE (3rd generation) }
{ platform:iOS Simulator, arch:arm64, id:881029F6-489D-403D-AE1E-3862373C19E0, OS:26.1, name:iPhone SE (3rd generation) }
{ platform:iOS Simulator, arch:arm64, id:223EC9CF-EABB-42DE-BEB3-C4F77EDC478F, OS:26.2, name:iPhone SE (3rd generation) }
        Info connection; remote_addr=127.0.0.1:49296 conn_id=1
2026-12-20 05:56:59.555 xcodebuild[23876:72999] [MT] IDEDistribution: -[IDEDistributionLogging _createLoggingBundleAtPath:]: Created bundle at path "/var/folders/q5/xlpmsm3s0x30clpb_kxky0lr0000gn/T/astra-editor_iOS_2026-12-20_05-56-59.553.xcdistributionlogs".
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
-rw-r--r--  1 runner  staff   8.5M Dec 20 05:57 AstraEditor.ipa
```
