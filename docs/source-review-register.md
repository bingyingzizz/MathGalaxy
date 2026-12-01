# 源文数学审阅登记簿（中文原文的问题，与翻译分开）

> 来源：pilot1（2026-11-24）逐条核对译文时发现的**中文源文**问题。
> **翻译、数学订正、数学验证是三件分开的事**：翻译只忠实转述；本登记簿只记录问题与建议；订正由作者在 `_inbox/*.md` / packs 里另行做并走 `ingest`；验证另算。
> 本文件**不修改**任何数学内容；建议只是建议，改不改、怎么改由作者定。`status`：`open` = 待作者处理。
> 身份写法同流水线：`node:<id>:<field>`、`edge:<id>:proofs:<pid>`。

| # | 来源身份 | 性质 | 严重度 | status |
|---|---|---|---|---|
| SR-1 | `node:def.convex-function:statement` | 缺假设 | 中 | open |
| SR-2 | `edge:imp.det-exists-unique:proofs:9f915cbe567c4fe041d0` | 疑似损坏的句子 | 中 | open |
| SR-3 | 同上 | 不准确的次数陈述 | 低–中 | open |
| SR-4 | `edge:dep.ln-normal-oldspectral:proofs:0a9250c5949c6ff38b5e` | 论证不精确 | 低–中 | open |
| SR-5 | `edge:dep.ln-normal-oldspectral:proofs:dc838c085af45dcc8218` | 记号未交代 | 低 | open |
| SR-6 | `node:thm.lax-milgram:statement` | 违反内容准则（指代「本图」） | 低 | open |
| SR-7 | `edge:imp.det-exists-unique:proofs:0100325baefa0c01b113` | 违反内容准则（指代「本图」） | 低 | open |
| SR-8 | 全站 1011 个字段 | 「反斜杠+反引号」写法 | 待查 | open（见下，已判明不是翻译问题） |
| SR-9 | `node:def.conditional-convergence:notes` | 将实级数重排结论扩展到复数，收敛判别法的排他性断言 | 高 | resolved (Task 5F.4, v0.9.5 built) |
| SR-10 | `node:def.series:notes` | 对存在保持原和的重排作错误限制 | 中 | resolved (Task 5F.4, v0.9.5 built) |
| SR-11 | `node:thm.rearrangement:notes` | 旧证明思路有复数域缺口，重排表述笼统 | 中 | resolved (Task 5F.4, v0.9.5 built) |
| SR-12 | `node:thm.riemann-rearrangement:notes` | 无穷差表述与不完整重排论证 | 高 | resolved (Task 5F.4, v0.9.5 built) |
| SR-13 | `node:thm.series-product:notes` | 用未充分证明的二重和换序解释卷积 | 中 | resolved (Task 5F.4, v0.9.5 built) |
| SR-14 | `node:thm.absolute-implies-convergent:statement` | 绝对收敛蕴含收敛的数域需明确 | 中 | resolved (Task 5F.4, v0.9.5 built) |
| SR-15 | `node:thm.absolute-implies-convergent:notes` | 旧说明未区分实数 Cauchy 证明和复数情形 | 中 | resolved (Task 5F.4, v0.9.5 built) |
| SR-16 | `edge:imp.absolute-implies:note` | 旧说明将只依赖实数准则的证明用于复级数 | 高 | resolved (Task 5F.4, v0.9.5 built) |

## SR-1 · Jensen 不等式缺假设
- **原文**：「由此归纳得到 **Jensen 不等式**：若 $\lambda_i \ge 0$、$\sum_i \lambda_i = 1$，则 $$f\Bigl( \sum_i \lambda_i x_i \Bigr) \le \sum_i \lambda_i f(x_i)$$」
- **问题**：没有写 $x_i \in I$，也没有说明指标集有限（「归纳」只给出有限和）。凸函数 $f$ 只定义在区间 $I$ 上，$\sum \lambda_i x_i$ 是否落在 $I$ 内取决于 $x_i \in I$。
- **建议**：「设 $x_1, \ldots, x_n \in I$，$\lambda_1, \ldots, \lambda_n \ge 0$ 且 $\sum_i \lambda_i = 1$，则 …」。（翻译侧：模型已如实报告并未擅自补上。）

## SR-2 · 行列式存在唯一性·证法一首句疑似损坏
- **原文**：「记 $D(e_1, \ldots, e_n) = 1$ 决定了规范的零点。」
- **问题**：「规范的零点」不通顺，可能是「规范化」之误（第三条公理 $D(e_1,\ldots,e_n)=1$ 起固定规范的作用）。语境里没有「零点」概念。
- **建议**（待作者确认原意）：「第三条公理 $D(e_1, \ldots, e_n) = 1$ 固定了 $D$ 的规范化。」
- **翻译侧记录**：pilot 的模型译作 "determine the canonical normalization"，**静默改写**且未在 `ambiguities` 报告——见 `_audit/llm-store/pilot1-review.json`。忠实译法应为字面译出并标注（"canonical zero point"，附说明）。此类静默修复确定性校验器**抓不到**（不能声称能可靠发现），所以提示词已加硬规则、并设计了第二遍语义初筛实验。

## SR-3 · 证法一·「每一项对每个 $a_{ij}$ 都是一次的」
- **原文**：「多重线性（每一项对每个 $a_{ij}$ 都是一次的，而 $a_{ij}$ 关于 $v_j$ 线性）」
- **问题**：展开式的每一项是 $a_{\sigma(1),1}\cdots a_{\sigma(n),n}$，对**每一列**的坐标恰好是一次的，但对**单个** $a_{ij}$ 是 0 次或 1 次，不是「都是一次」。
- **建议**：「每一项对第 $j$ 列的坐标 $(a_{1j},\ldots,a_{nj})$ 恰好是一次的，而 $a_{ij}$ 关于 $v_j$ 线性」。

## SR-4 · 谱定理（矩阵版 ⟹ 算子版）·「正规性逐项传递」
- **原文**：「取标准正交基把 $T$ 写成 $A$，正规性逐项传递：$A^{*}A = AA^{*}$。」
- **问题**：「逐项」暗示按矩阵元素逐个检验，论证并不如此；真正的理由是：在标准正交基下 $T^{*}$ 的矩阵是 $A^{*}$（共轭转置），所以 $T^{*}T = TT^{*}$ 直接给出 $A^{*}A = AA^{*}$。
- **建议**：「在标准正交基下 $T^{*}$ 的矩阵是 $A^{*}$，故 $T^{*}T = TT^{*}$ 给出 $A^{*}A = AA^{*}$。」

## SR-5 · 谱定理（算子版 ⟹ 矩阵版）·$\Lambda$ 未交代
- **原文**：「…由 $AU = U\Lambda$ 得 $U^{*}AU = \Lambda$ 对角。」
- **问题**：$\Lambda$ 第一次出现时没有说明是由特征值构成的对角矩阵。（低优先级的清晰度问题。）
- **建议**：在取特征基时补一句「设对应特征值为 $\lambda_1,\ldots,\lambda_n$，$\Lambda = \operatorname{diag}(\lambda_1,\ldots,\lambda_n)$」。

## SR-6 · Lax–Milgram·「与本图内积约定一致」
- **原文**：「**半双线性**：$L$ 对第一变量线性，对第二变量共轭线性（与本图内积约定一致）；」
- **问题**：违反内容准则（AGENTS §4：节点正文不得出现「本图约定」之类指代）。读者拿不到「本图」。
- **建议**：直接写出约定：「（与内积的约定一致：$\langle\cdot,\cdot\rangle$ 对第一变量线性、对第二变量共轭线性）」——**前提**是作者确认内积节点确实采用这一约定。

## SR-7 · 行列式·证法二·指代「本图」
- **原文**：「⚠ 这一路依赖外幂（…）：本图那条链是 `imp.det-as-exterior`，它从本条出发讲外积 —— 所以这里只记思路，不声称「不依赖行列式」。」
- **问题**：同 SR-6。
- **建议**：「外幂一侧的推导 `imp.det-as-exterior` 又以行列式为起点，因此这里只记思路，不声称「不依赖行列式」。」
- **全站规模**（2026-11-24 脚本计数，匹配「本图/本星图/用户拍板/之前说过」）：节点陈述+说明 205 个字段、边说明 24 条、证明 34 条。需要单独的内容清理任务（不在翻译流水线里处理）；这些指代会被忠实地译成 "in this graph" 之类，所以译后也要一并改。

## SR-8 · 「反斜杠+反引号」——已判明是项目约定，不是损坏
- **现象**：`def.exterior-power` 等节点 id 在中文里以「反斜杠+反引号」包住（加载后的字符串含字符 92 紧跟 96）。全站 **1011 个字段**有此写法。
- **证据**：已有英文译文里，含此写法的中文字段 415 个，其中 **325 个英文逐字保留了反斜杠**，没有任何一个把它改成不带反斜杠的反引号，其余 90 个把这处引用改写掉了。所以这是**既有约定**，不是单个文件的转义错误。
- **真正的问题在翻译侧**：pilot 的模型把反斜杠丢掉了。已加提示规则「反引号连同其前面的反斜杠原样照抄」+ **错误级**确定性校验（`validate.mjs`：反引号及前导反斜杠的序列必须与原文一致），pilot 里受影响的 1 条（证法二）在新校验下判 invalid。
- **未验证**：应用/构建如何渲染这一写法（是否会在页面上露出一个多余的反斜杠）。若会露出，则是 1011 处共同的源文/渲染缺陷，应另立任务；这与翻译流水线无关。

## 复核命令（只读）
```bash
bun tools/mg.mjs show def.convex-function --proof | head -30
bun tools/llm/runner.mjs show --identities <identity> --pilot      # 并排看 pilot 译文
```

## Task 5F.4 - 2026-12-01
- SR-9 through SR-16: open -> resolved.
- Reviewed corrections applied to the canonical graph; v0.9.5 build and preflight passed.
- Translation status remains draft; formal certification remains false.
