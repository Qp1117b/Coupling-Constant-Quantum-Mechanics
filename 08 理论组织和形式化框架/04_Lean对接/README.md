# 04 · 形式化验证（Lean 对接）

> 维度 3。**08 已不再保留 Lean 库**：原 `SuperconductivityChain`（12 模块 / 124 声明 / 60 定理）与其前的 55 个旧源文件均不在当前工作树。
> 当前形式化载体在本目录 `Lean源码/CQMFormal/`：`FGfromSR.lean` 单文件校验（不使用 `sorry`／`axiom`／`unsafe`）。原 `10 探索/超导第一性研究/05_Lean验证/` 路径不再保留，其历史状态仅作记录，不作为当前权威。本目录保留 08 组织层的抽取壳与历史蓝图。

| 文件 | 内容 |
|:---|:---|
| `lean代码路径.yaml` | 项目路径与 toolchain（Lean v4.29.1）；模块清单为空，因 08 无 Lean 库 |
| `Lean结构提取/declarations.csv` / `.json` | 抽取结果（当前为空集） |
| `Lean结构提取/模块清单.csv` | 逐模块声明计数（当前为空） |
| `Lean结构提取/导入依赖.csv` / `.dot` | 模块导入依赖图（当前为空） |
| `Lean↔概念映射.csv` | 08 无可确证符号，映射为空；覆盖情况待重新登记 |
| `蓝图/蓝图.md` | 阶段—概念—缺口对照壳；Lean 侧留空 |
| `蓝图/index.html` | 交互式蓝图网页（离线自包含） |

**口径**：08 不承载超导链证明，不复制历史研究侧结论，也不把缺口写成公理。编译状态以本目录 `Lean源码/CQMFormal/` 的 `lean` 校验为准；缺口状态以缺口台账为准。

**历史**：`53af525` 之前 08 曾有一套 `SuperconductivityChain`（`Basic`／`Gaps`／`Stage1`–`Stage9`），该库未被研究侧 import；按“删除 08 内超导库并清理引用”的决定于本次移除，可从 git 历史取回。

构建：`_build/build_lean.py`（现产出空集与空映射）。
