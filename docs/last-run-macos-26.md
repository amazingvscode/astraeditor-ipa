# run 15 (macos-26)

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
Updating files:  33% (3098/9295)Updating files:  34% (3161/9295)Updating files:  35% (3254/9295)Updating files:  36% (3347/9295)Updating files:  37% (3440/9295)Updating files:  38% (3533/9295)Updating files:  39% (3626/9295)Updating files:  40% (3718/9295)Updating files:  41% (3811/9295)Updating files:  42% (3904/9295)Updating files:  43% (3997/9295)Updating files:  44% (4090/9295)Updating files:  45% (4183/9295)Updating files:  46% (4276/9295)Updating files:  47% (4369/9295)Updating files:  48% (4462/9295)Updating files:  49% (4555/9295)Updating files:  50% (4648/9295)Updating files:  51% (4741/9295)Updating files:  52% (4834/9295)Updating files:  53% (4927/9295)Updating files:  54% (5020/9295)Updating files:  55% (5113/9295)Updating files:  56% (5206/9295)Updating files:  57% (5299/9295)Updating files:  58% (5392/9295)Updating files:  59% (5485/9295)Updating files:  60% (5577/9295)Updating files:  61% (5670/9295)Updating files:  62% (5763/9295)Updating files:  63% (5856/9295)Updating files:  64% (5949/9295)Updating files:  65% (6042/9295)Updating files:  66% (6135/9295)Updating files:  67% (6228/9295)Updating files:  68% (6321/9295)Updating files:  69% (6414/9295)Updating files:  70% (6507/9295)Updating files:  71% (6600/9295)Updating files:  72% (6693/9295)Updating files:  73% (6786/9295)Updating files:  74% (6879/9295)Updating files:  75% (6972/9295)Updating files:  76% (7065/9295)Updating files:  77% (7158/9295)Updating files:  78% (7251/9295)Updating files:  79% (7344/9295)Updating files:  80% (7436/9295)Updating files:  81% (7529/9295)Updating files:  82% (7622/9295)Updating files:  83% (7715/9295)Updating files:  84% (7808/9295)Updating files:  85% (7901/9295)Updating files:  86% (7994/9295)Updating files:  87% (8087/9295)Updating files:  88% (8180/9295)Updating files:  89% (8273/9295)Updating files:  90% (8366/9295)Updating files:  91% (8459/9295)Updating files:  92% (8552/9295)Updating files:  93% (8645/9295)Updating files:  94% (8738/9295)Updating files:  95% (8831/9295)Updating files:  95% (8845/9295)Updating files:  96% (8924/9295)Updating files:  97% (9017/9295)Updating files:  98% (9110/9295)Updating files:  99% (9203/9295)Updating files: 100% (9295/9295)Updating files: 100% (9295/9295), done.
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

Done in 2m 36.5s using pnpm v11.17.0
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

webpack 5.106.2 compiled with [1m[33m2 warnings[39m[22m in 78684 ms
total 37136
drwxr-xr-x  277 runner  staff     8864 Dec 20 05:30 .
drwxr-xr-x   18 runner  staff      576 Dec 20 05:30 ..
-rw-r--r--    1 runner  staff     1807 Dec 20 05:30 1084.js
-rw-r--r--    1 runner  staff      387 Dec 20 05:30 1084.js.LICENSE.txt
-rw-r--r--    1 runner  staff     3306 Dec 20 05:30 11.js
-rw-r--r--    1 runner  staff      387 Dec 20 05:30 11.js.LICENSE.txt
-rw-r--r--    1 runner  staff     2301 Dec 20 05:30 1124.js
-rw-r--r--    1 runner  staff      387 Dec 20 05:30 1124.js.LICENSE.txt
-rw-r--r--    1 runner  staff     9684 Dec 20 05:30 1156.js
-rw-r--r--    1 runner  staff      387 Dec 20 05:30 1156.js.LICENSE.txt
-rw-r--r--    1 runner  staff     1142 Dec 20 05:30 1532.js
-rw-r--r--    1 runner  staff      387 Dec 20 05:30 1532.js.LICENSE.txt
-rw-r--r--    1 runner  staff     1851 Dec 20 05:30 1676.js
-rw-r--r--    1 runner  staff      387 Dec 20 05:30 1676.js.LICENSE.txt
-rw-r--r--    1 runner  staff     3946 Dec 20 05:30 1775.js
-rw-r--r--    1 runner  staff      387 Dec 20 05:30 1775.js.LICENSE.txt
-rw-r--r--    1 runner  staff     7427 Dec 20 05:30 1804.js
-rw-r--r--    1 runner  staff      387 Dec 20 05:30 1804.js.LICENSE.txt
-rw-r--r--    1 runner  staff     3172 Dec 20 05:30 1888.js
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
✔︎ Bottle libplist (2.8.1)
✔︎ Bottle libimobiledevice (1.4.0_3)
✔︎ Bottle libimobiledevice-glue (1.3.3)
✔︎ Bottle libtatsu (1.1.1)
✔︎ Bottle libusbmuxd (2.1.1_1)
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
    export _LD_MULTIARCH\=YES
    export _WRAPPER_CONTENTS_DIR_SHALLOW_BUNDLE_NO\=/Contents
    export _WRAPPER_PARENT_PATH_SHALLOW_BUNDLE_NO\=/..
    export _WRAPPER_RESOURCES_DIR_SHALLOW_BUNDLE_NO\=/Resources
    export __DIAGNOSE_DEPRECATED_ARCHS\=YES
    export __IS_NOT_MACOS\=YES
    export __IS_NOT_MACOS_macosx\=NO
    export __IS_NOT_SIMULATOR\=YES
    export __IS_NOT_SIMULATOR_simulator\=NO
    export __ORIGINAL_SDK_DEFINED_LLVM_TARGET_TRIPLE_SYS\=ios
    export arch\=undefined_arch
    export variant\=normal
    /bin/sh -c /Users/runner/Library/Developer/Xcode/DerivedData/astra-editor-helxrlqsmahmflhkzqgynpwoznup/Build/Intermediates.noindex/astra-editor.build/release-iphoneos/astra-editor_iOS.build/Script-7E73DD9B4009A291DB6AA762.sh
[ERR_PNPM_EXOTIC_SUBDEP] 7 lockfile entries failed verification:
  @turbowarp/scratch-l10n@3.1001.0 (resolved via git-repository) is not allowed in subdependencies when blockExoticSubdeps is enabled
  scratch-audio@0.1.0 (resolved via git-repository) is not allowed in subdependencies when blockExoticSubdeps is enabled
  scratch-blocks@0.1.0 (resolved via git-repository) is not allowed in subdependencies when blockExoticSubdeps is enabled
  scratch-paint@2.1.61 (resolved via git-repository) is not allowed in subdependencies when blockExoticSubdeps is enabled
  scratch-parser@0.0.0-development (resolved via git-repository) is not allowed in subdependencies when blockExoticSubdeps is enabled
  scratch-render@0.1.0 (resolved via git-repository) is not allowed in subdependencies when blockExoticSubdeps is enabled
  scratch-vm@2.1.46 (resolved via git-repository) is not allowed in subdependencies when blockExoticSubdeps is enabled

The lockfile contains entries that the active policies reject. This can mean the lockfile is stale, or that someone committed a lockfile that bypassed the policy locally — inspect recent changes to pnpm-lock.yaml before trusting it. If the changes look expected, run "pnpm clean --lockfile" and then "pnpm install" to rebuild from a fresh resolution. If the fresh resolution still fails and you trust the affected packages, relax the policy that flagged them.
[WARN] The install that runs before scripts failed, so your node_modules may be out of sync with your lockfile. Set "verifyDepsBeforeRun: false" to skip this install.
$ tauri ios xcode-script -v --platform iOS --sdk-root /Applications/Xcode_26.6.app/Contents/Developer/Platforms/iPhoneOS.platform/Developer/SDKs/iPhoneOS26.5.sdk --framework-search-paths '/Users/runner/Library/Developer/Xcode/DerivedData/astra-editor-helxrlqsmahmflhkzqgynpwoznup/Build/Products/release-iphoneos  "."' --header-search-paths '/Users/runner/Library/Developer/Xcode/DerivedData/astra-editor-helxrlqsmahmflhkzqgynpwoznup/Build/Products/release-iphoneos/include ' --gcc-preprocessor-definitions '' --configuration release arm64

thread '<unnamed>' (41345) panicked at crates/tauri-cli/src/mobile/mod.rs:403:6:
failed to read CLI options: Context("failed to request options", ParseError(Error("invalid type: null, expected a sequence", line: 0, column: 0)))
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
sh: line 1: 13889 Abort trap: 6           tauri ios xcode-script -v --platform iOS --sdk-root /Applications/Xcode_26.6.app/Contents/Developer/Platforms/iPhoneOS.platform/Developer/SDKs/iPhoneOS26.5.sdk --framework-search-paths '/Users/runner/Library/Developer/Xcode/DerivedData/astra-editor-helxrlqsmahmflhkzqgynpwoznup/Build/Products/release-iphoneos  "."' --header-search-paths '/Users/runner/Library/Developer/Xcode/DerivedData/astra-editor-helxrlqsmahmflhkzqgynpwoznup/Build/Products/release-iphoneos/include ' --gcc-preprocessor-definitions '' --configuration release arm64
[ELIFECYCLE] Command failed with exit code 134.
Command PhaseScriptExecution failed with a nonzero exit code

note: Run script build phase 'Build Rust Code' will be run during every build because the option to run the script phase "Based on dependency analysis" is unchecked. (in target 'astra-editor_iOS' from project 'astra-editor')
** BUILD FAILED **


The following build commands failed:
	PhaseScriptExecution Build\ Rust\ Code /Users/runner/Library/Developer/Xcode/DerivedData/astra-editor-helxrlqsmahmflhkzqgynpwoznup/Build/Intermediates.noindex/astra-editor.build/release-iphoneos/astra-editor_iOS.build/Script-7E73DD9B4009A291DB6AA762.sh (in target 'astra-editor_iOS' from project 'astra-editor')
	Building workspace astra-editor with scheme astra-editor_iOS and configuration release
(2 failures)
command ["xcodebuild"] exited with code 65
    Error command ["xcodebuild"] exited with code 65
--- app bundles ---
--- archives and ipa ---
```

## logs/10-package.log
```
APP=
```
