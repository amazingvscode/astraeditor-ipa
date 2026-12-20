# astraeditor-ipa

用 GitHub Actions 的 macOS 机器，把 [AstraEditor](https://github.com/AstraEditor/desktop) 的 mobile 工程编译成 **未签名 iOS IPA**。

- 源码：`AstraEditor/desktop`（含 `mobile` 子模块），GPL-3.0
- 构建：`macos-26` / `macos-15` runner，`tauri ios init` + `xcodebuild archive CODE_SIGNING_ALLOWED=NO`
- 产物：`AstraEditor.ipa`（未签名，需用自己的 Apple ID 重签后安装）
- 日志：`logs/*.log`，随 release 一起上传，便于排查

产物下载：仓库 Releases 页面 `ipa-macos-26` / `ipa-macos-15` 标签下。

本仓库只做构建，不含任何改动后的源代码，也不分发签名证书。
