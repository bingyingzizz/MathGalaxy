# 数学审计问题登记簿（生命周期；规程见 [workflows/audit.md](workflows/audit.md)）

> 与 `docs/source-review-register.md` 的分工：**那份**记录翻译流水线发现的中文源文问题（其 `open` 条目会在代码里**搁置**对应译文）；**本份**记录数学审计的问题与历史候选，**不触发任何代码行为**。同一问题可在两处各有一行，互相引用即可。
> 阶段（典型路径，可回退/重开，历史只追加不改写，见 audit.md §6）：`detected → confirmed|rejected → repair-planned → repaired → verified → built → published → closed|deferred`。**uncertain ≠ confirmed**。
> 「证据」列是**证据溯源**（`verified-by-source` 已对源/源码核实 · `reasoned` 数学推理未对外源 · `hypothesis`），**不是**数学有效性结论。
> **条目初始状态都是 `detected`**——来自 `docs/audit-investigation-task2.5.md`，当时只读调查，**没有修任何东西**；证据等级沿用该报告的标注。源版本：`89265897a`（Task 2.6 开工时 HEAD；这些节点自 Task 2.5 起未改）。
> 不在此处导入的：`_audit/问题清单-v2-2026-11-03.md` §24 的 **1199 条去重候选**（候选，不是已确认错误；不得丢弃，也不得盲修）。分诊战役中先按本表阶段推进，**不重做**历史上的整站审计。

| id | 对象 | 疑点 | 证据 | 阶段 | 备注（保持不确定性） |
|---|---|---|---|---|---|
| AR-1 | `thm.goldstine` Notes + `imp.goldstine-hahn-banach` | Notes 对偶配对类型错（$\xi(x_j)$，$x_j\in X$；$(X^{**},w^*)^*$ 写成 $J_X(X)$）；边上 Minkowski 泛函 $p(-\xi_0)>1$ 与 $-\xi_0\in C$ 矛盾；Notes 与边各有一份**互不一致**的证明 | 类型错/内部矛盾：已核实；延拓与 $C$ 吸收性：reasoned | detected | 定理本身成立；错在书写与证明细节。曾被人工复核判为正确；从未被 `_proofs` 覆盖 |
| AR-2 | `thm.lambek` Notes 第二步 / `imp.lambek` | Notes 第二步左右模记账错、「蛇引理」用错位置；边已修过但 Notes 里另一份未同步；陈述收窄为 Noether | 类型错：已核实；收窄：reasoned | detected | **边证明的剩余数学有效性未完全确立**；历史复核核对的是字句不是整段 |
| AR-3 | `thm.top-cond-adjoint` | 陈述「右伴随」方向疑反（$Z\mapsto Z(\cdot)$ 是 $X\mapsto\underline X$ 的左伴随） | reasoned | detected | Le Stum Thm 4.2.4 只写 adjoint、未写左右；「右」是图里加的 |
| AR-4 | `cor.cg-exponential-adjoint` | Notes 证明用余反射给 $\mathrm{Hom}(kA,Z)=\mathrm{Hom}(A,Z)$，方向反 | reasoned | detected | 另有「余极限万有」与 Alexandrov 反例 vs Le Stum Cor 2.3.7 **互相冲突，未裁决** |
| AR-5 | `thm.stone-profinite` Notes | 写「余极限」，Le Stum Prop 2.2.9 证明写 limit | verified-by-source（Le Stum 文本） | detected | |
| AR-6 | `ex.sierpinski-space` | 标题「连通但非道路连通」，Notes 写其实道路连通；标题未随 FIX-007 更新 | 自相矛盾：已核实；Notes 对：reasoned | detected | |
| AR-7 | `prop.coproduct-chaus` Notes | 「无限不交并一般不紧所以余积只对有限族」疑错（CHaus 有任意余积） | reasoned | detected | v2 §24 已标 `M2 B?`，从未分诊；该句是图里加的，非 Le Stum |
| AR-8 | `thm.separable-hilbert-is-l2` Notes | Cauchy 估计用 $J\setminus J'$，应为 $J\triangle J'$（边写对了） | verified-by-source（对照边） | detected | Notes 与边重复且不一致 |
| AR-9 | `thm.metric-compact-equiv` | 评审称 Notes 缺完备性条件 | — | detected（未复现） | **现行源文未复现**（陈述 (c) 已含「完备且全有界」，证明在边上）；搬迁前 Notes 未核；节点带「假设：完备」标签值得人看一眼 |
| AR-10 | 全站 Notes 与边的重复/残留证明 | 粗扫（`bun tools/_proofaudit.mjs`，**正则启发式候选，不是严格的上界或下界，也不是语义结论**；数字随图变化，以当次输出为准）：对定理/引理/命题/推论分出「边上有证明 / 仅 Notes 命中标记 / 两处皆无」，并列出「边+Notes 同时命中标记」的重复候选 | heuristic（启发式） | detected | 旧版曾粗估 240 / 43，口径不同；不是 Notes 里有完整证明的计数；分诊需语义判断，**不批量迁移** |
| AR-11 | `def.banach-space` 的分类 | 在多元微分学与数学分析之间的归属是否合适；Task 3 的自由布局把它摆在自然的中间位置，但**没有**改它的分类 | hypothesis（Task 3 观察，未核实） | detected | 审计线索，不是已确认缺陷；**不改分类、不借布局结果当论据** |
| AR-12 | Banach 压缩映射原理 | 疑缺它与 Banach 空间的数学关系；需区分「完备度量空间上的一般定理」与「Banach 空间里的具体应用」 | hypothesis | detected | 先判断该不该有边，再谈连；**不为布局上靠近而造关系** |
| AR-13 | `prop.algebra-categories-limits` 及其关联推出边 | 复核数学用处、现有例子节点、直接依赖、以及一般范畴原理的下游应用 | hypothesis | detected | **本条不授权删除/拆分/重构**；Task 3 只把它当作路由回归夹具 |
| AR-14 | `def.solid-group` | 使用 $\mathbb Z[S]$ 但缺少足够明确的定义、所在范畴与定义依赖；需区分「自由凝聚阿贝尔群」与「抽象自由阿贝尔群」 | hypothesis | detected | |
| AR-15 | `imp.riesz-markov-inputs` | LaTeX 表达式被误写成 Markdown 行内代码，及相关公式标记问题 | hypothesis | detected | Task 3 是引擎任务，未改任何数学陈述 |
| AR-16 | 全站记号与隐含假设（通用审计要求） | 未定义的记号、缺失的对象/态射类型、隐含的数学假设、记号不一致、缺失的真实定义依赖 | hypothesis | detected | 审计线索，**不是已确认的全站缺陷**；母语写法的数学家人名（如西里尔字母）不是错误 |
| AR-17 | `imp.rearrangement` 和 `thm.rearrangement` Notes | 正负分解用于复项时失效，例如首项为 $i$ | verified-by-source + reasoned · 5F.3 B | repaired（候选） | 改用非负项上确界与绝对尾和估计，保留实数和复数域 |
| AR-18 | `imp.riemann-rearrangement` 和 `thm.riemann-rearrangement` | 未定义的无穷差、零项遗失、越界与无穷目标论证缺步 | verified-by-source + reasoned · 5F.3 B | repaired（候选） | 改用独立正负部发散引理及三组下标，覆盖所有目标 |
| AR-19 | `imp.series-product` 和 `thm.series-product` Notes | 二重和与分组换序论证缺步，历史证明依赖重排 | verified-by-source + reasoned · 5F.3 B | repaired（候选） | 有限三角形与内接方形尾估计，直接证明绝对收敛 |
| AR-20 | `def.conditional-convergence`、`def.series`、`def.absolute-convergence` Notes | 复项重排过度推广、收敛重排误述、卷积与逐项相乘术语混淆 | verified-by-source + reasoned · 5F.3 B | repaired（候选） | 中英候选同步，英文为 draft；原图仍待升格 |
| AR-21 | 两个无穷乘积源陈述与 L2 修订，级数正负部相邻源公式 | 零因子反例；误写绝对值为正负部之差 | verified-by-source（原包转写）+ reasoned · 5F.3 A | repaired（候选） | 原陈述和反例永久保留；候选采用实数、非零因子及独立重构证明 |
| AR-22 | `imp.mg4h1-positive-product`、`imp.mg4h1-product-log` 与 `def.infinite-product` | 明确对数导数、连续性依赖、增量趋零及收敛定义 | verified-by-source + reasoned · 5F.3 B | repaired（候选） | 指数、对数性质的独立节点拆分另行审理 |
| AR-23 | `def.exp-function`、`def.log-function` | 定义并列定理性质，独立证明及构造依赖待梳理 | reasoned · 5F.3 B | deferred | 本次核对乘积应用及无环性；扩大审计范围前保留既有组织 |
| AR-24 | `thm.absolute-implies-convergent`、`imp.absolute-implies` 及下游 `imp.rearrangement`、`imp.series-product` | 原证明调用仅适用于实级数的 Cauchy 准则，无法支撑复数域；两条下游边缺复数模长三角不等式前提 | verified-by-source + reasoned · 5F.3 Fresh Review | confirmed | 同一超边保留实数论证，在复数支证明实部虚部收敛；复数级数收敛在 `def.series` 明确 |

### Task 5F.3 · 2026-12-01

- AR-17 至 AR-22 经两包外审并核对源图后确认，随后在同一图快照上完成候选订正并构建。覆盖、外审发现、拒绝项、候选修复和独立验证状态见 `_audit/review-v1/integrations/task5f3-20261201/`。基线 Git 为 `85389ed088fd5bb0a2c36505e1987a42a5c03168`，对象与图哈希见该目录的 `coverage.json`。
- 独立重新审阅候选修补后的完整中英文论证仍待安排。外审结果与机械验证的通过均无形式认证效力，原图未升格。
- 2026-12-01 Fresh Review：用户转述的独立复核接受原候选六个新节点、十条论证及对应译文。AR-24 经确认、修订、复查和候选构建。最终依赖、逐字段验证和原始补充意见见 `fresh-review.md` 与 `validation.json`。该候选可在用户授权后升格，AR-23 延至 Task 6。

## 不属于「错误」的保留项

- Le Stum 的归属本身有证据支持，**不是**已识别的错误（Task 2.5 §4 末）。
- 同一定理的多种不同有效证明合法，不应因「重复」被合并。

## Task 5F.4 - 2026-12-01

- AR-17 through AR-22: repaired -> verified -> built.
- AR-24: confirmed -> repaired -> verified -> built.
- Evidence: Task 5F.3 external review, Fresh Review, approved integration patch, and canonical v0.9.5 build.
- AR-23 remains deferred to Task 6.
- Publication and closure remain pending live verification.
- Formal certification remains false.
