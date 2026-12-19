# 06 超导\cqm_analysis\data_raw\README.md
- 行数 33 字符 2159

### 5 ## 数据
  [7] | 文件 | 内容 | 来源 |
  [8] |:---|:---|:---|

### 12 ## 脚本（可复用工具）
  [14] | 脚本 | 用途 | 用法 |
  [15] |:---|:---|:---|
  [23] | `../ring_1d_flow.py` | 一维闭环节点链：首尾相接节点环 + 乘积递推 v_(k+1)=v_k√(1-ε/2π)，绕环 v_o'=prod(r)·v_o，反馈约束 prod r=1 自然推出 | `python ../ring_1d_flow.py` |
  [25] | `../sync_phase_transition.py` | 稳定固有时流速同步=相变：Kuramoto 型序参量 R 随耦合从无序→锁定，临界 K_c≈1.8（外部对照模型） | `python ../sync_phase_transition.py` |

### 27 ## 复用场景
  [29] - 研究"同结构不同掺杂→Tc"：`cifs/` 已含 mp-22719 之外的 mp-1198030(B/C 掺杂)、mp-510668(As/F 掺杂)、mp-1229011(Ag/Se/Sn 掺杂)全系列；
  [30] - 计算配位多面体几何：用 pymatgen `Structure.from_file(cif)` → `get_neighbors` → 键角/立体角；
