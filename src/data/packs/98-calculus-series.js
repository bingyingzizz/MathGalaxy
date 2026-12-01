/* ==========================================================================
   内容包 · 初等微积分 ⑤：数项级数的敛散性
   --------------------------------------------------------------------------
   新星团 `analysis.series`（13 点）。这一包造的是**判据**：

     正项级数：比较 → Kummer（总纲）→ 根值 / 积分 / 凝聚
     一般项：  Cauchy 准则 → Abel–Dirichlet
     分水岭：  绝对收敛（可重排、可相乘） vs 条件收敛（什么都可能）

   ⭐ 约定：**判别法以 Kummer 为总纲** ——
      d'Alembert（比值）/ Raabe / Bertrand / Gauss 全是它在 $c_n = 1,\\ n,\\ n\\ln n,\\ \\ldots$
      下的特例，写进 `thm.kummer` 的 notes，**不单独建节点**；
      Leibniz 同理是 Abel–Dirichlet 的特例。
   ⚠️ 但比较判别法、根值判别法、积分判别法、凝聚判别法**不是** Kummer 的推论（各有独立机制），
      保留独立节点 —— 理由写在各自的 notes 里，免得以后被「精简」掉。
   ========================================================================== */
window.MG = window.MG || {};
(window.MG.packs = window.MG.packs || []).push({

  name: '初等微积分：数项级数的敛散性',
  nodes: [
    {
      id: "def.series-positive-negative-part",
      cluster: "analysis.series",
      type: "definition",
      label: "级数的正部与负部",
      title: "级数的正部与负部",
      regions: ["analysis"],
      tags: ["定义", "级数"],
      statement: "设 $(u_n)$ 为实数列，定义正部 $u_n^+=\\max\\{u_n,0\\}$ 与负部 $u_n^-=\\max\\{-u_n,0\\}$。级数 $\\sum u_n^+$ 与 $\\sum u_n^-$ 分别称为 $\\sum u_n$ 的正部级数与负部级数。",
    },
    {
      id: "thm.absolute-convergence-positive-negative-parts",
      cluster: "analysis.series",
      type: "theorem",
      label: "绝对收敛的正负部刻画",
      title: "绝对收敛的正负部刻画",
      regions: ["analysis"],
      tags: ["定理", "级数"],
      statement: "实级数 $\\sum u_n$ 绝对收敛当且仅当其正部级数 $\\sum u_n^+$ 与负部级数 $\\sum u_n^-$ 均收敛。",
    },
    {
      id: "thm.conditional-convergence-positive-negative-parts-diverge",
      cluster: "analysis.series",
      type: "theorem",
      label: "条件收敛的正负部均发散",
      title: "条件收敛的正负部均发散",
      regions: ["analysis"],
      tags: ["定理", "级数"],
      statement: "若实级数 $\\sum u_n$ 条件收敛，则其正部级数 $\\sum u_n^+$ 与负部级数 $\\sum u_n^-$ 的部分和均趋于 $+\\infty$。",
    },
    {
      id: "thm.series-linearity",
      cluster: "analysis.series",
      type: "theorem",
      label: "收敛级数的线性组合",
      title: "收敛级数的线性组合",
      regions: ["analysis"],
      tags: ["定理", "级数"],
      statement: [
        "设 $\\sum a_n$ 与 $\\sum b_n$ 是收敛的实级数，$\\lambda,\\mu\\in\\mathbb{R}$。则 $\\sum(\\lambda a_n+\\mu b_n)$ 收敛，且",
        "",
        "$$\\sum_{n=1}^{\\infty}(\\lambda a_n+\\mu b_n)=\\lambda\\sum_{n=1}^{\\infty}a_n+\\mu\\sum_{n=1}^{\\infty}b_n.$$"
      ].join('\n'),
    },
    {
      id: "thm.series-square-and-product-equiconvergence",
      cluster: "analysis.series",
      type: "theorem",
      label: "平方项级数与无穷乘积同敛散",
      title: "平方项级数与无穷乘积同敛散",
      regions: ["analysis"],
      tags: ["定理", "级数", "无穷乘积"],
      statement: "设 $(\\alpha_n)$ 为实数列，$\\sum\\alpha_n$ 收敛，且对所有 $n$ 有 $1+\\alpha_n\\ne0$。则 $\\sum\\alpha_n^2$ 收敛当且仅当无穷乘积 $\\prod_{n=1}^{\\infty}(1+\\alpha_n)$ 收敛于非零极限。",
    },
    {
      id: "thm.infinite-product-absolute-convergence",
      cluster: "analysis.series",
      type: "theorem",
      label: "无穷乘积的绝对收敛充分判据",
      title: "无穷乘积的绝对收敛充分判据",
      regions: ["analysis"],
      tags: ["定理", "级数", "无穷乘积"],
      statement: "设 $(\\alpha_n)$ 为实数列，且对所有 $n$ 有 $1+\\alpha_n\\ne0$。若无穷乘积 $\\prod_{n=1}^{\\infty}(1+|\\alpha_n|)$ 收敛，则 $\\prod_{n=1}^{\\infty}(1+\\alpha_n)$ 收敛于非零极限。",
    },

    {
      id: 'thm.cauchy-criterion-series',
      cluster: 'analysis.series',
      type: 'theorem',
      label: '级数的 Cauchy 准则',
      title: '定理：级数收敛 $\\iff$ 尾部可以任意小',
      regions: ['analysis'],
      tags: ['定理', '级数', '收敛'],
      statement: [
        '设 $\\{a_n\\} \\subseteq \\mathbb{R}$，$s_N := \\sum_{n=1}^{N} a_n$。则 $\\sum a_n$ 收敛，当且仅当',
        '',
        '$$\\forall \\varepsilon > 0,\\ \\exists N,\\ \\forall n > m \\ge N :\\ \\Bigl| \\sum_{k=m+1}^{n} a_k \\Bigr| < \\varepsilon$$',
        '',
        '**必要条件**：$\\sum a_n$ 收敛 $\\implies$ $a_n \\to 0$。'
      ].join('\n'),
      notes: '⭐ 这条准则的作用是**把级数问题变成数列问题**：它不过是 $\\mathbb{R}$ 的 Cauchy 收敛准则用在部分和数列 $\\{s_N\\}$ 上（配上区间可加性把 $s_n - s_m$ 写成一段尾巴）。\n\n⚠ 「$a_n \\to 0$」只是**必要**条件：调和级数 $\\sum 1/n$ 的通项趋于零而级数发散。\n\n判发散时它很有用（通项不趋于零就直接发散），判收敛时它什么也说明不了。\n\n⭐ 整个这一包的一切判据都以它为母体：比较判别法用「尾巴被更大的尾巴压住」，Abel–Dirichlet 用「尾巴被部分和的有界性压住」。',
      refs: ['Rudin, Principles of Mathematical Analysis, Ch. 3']
    },
    {
      id: 'thm.comparison-test',
      cluster: 'analysis.series',
      type: 'theorem',
      label: '比较判别法',
      title: '定理：比较判别法',
      regions: ['analysis'],
      tags: ['定理', '级数', '收敛'],
      statement: [
        '设 $0 \\le a_n \\le b_n$ 对充分大的 $n$ 成立。则',
        '',
        '- $\\sum b_n$ 收敛 $\\implies$ $\\sum a_n$ 收敛；',
        '- $\\sum a_n$ 发散 $\\implies$ $\\sum b_n$ 发散。',
        '',
        '**极限形式**：若 $a_n, b_n > 0$ 且 $\\dfrac{a_n}{b_n} \\to L$，则 $L \\in (0, +\\infty)$ 时两者**同敛散**；$L = 0$ 时由 $\\sum b_n$ 收敛推出 $\\sum a_n$ 收敛。'
      ].join('\n'),
      notes: '⭐ 这是**所有正项级数判据的地基**，而它自己只是「部分和单调有界 $\\implies$ 收敛」的直接翻译：$\\sum a_n$ 的部分和被 $\\sum b_n$ 的部分和压住。\n\n⚠ 前提是**非负**（或至少最终非负）：有正有负时部分和不再单调，「压住」什么也不意味着。\n\n⚠ 它**不是** Kummer 判别法的推论 —— 方向相反：Kummer 判别法的证明本身就要用到「部分和单调有界」这一套（即比较的思想）。\n\n把这条删掉会让整包判据失去落脚点。',
      refs: ['Rudin, Principles of Mathematical Analysis, Ch. 3']
    },
    {
      id: 'thm.kummer',
      cluster: 'analysis.series',
      type: 'theorem',
      label: 'Kummer 判别法',
      title: '定理：Kummer 判别法（正项级数判据的总纲）',
      regions: ['analysis'],
      tags: ['定理', '级数', '收敛', 'Kummer'],
      statement: [
        '设 $\\sum a_n$ 是**正项**级数（$a_n > 0$），$\\{c_n\\}$ 是一列正数。令',
        '',
        '$$K_n := c_n \\cdot \\frac{a_n}{a_{n+1}} - c_{n+1}$$',
        '',
        '则：',
        '',
        '- **收敛**：若 $\\liminf_{n \\to \\infty} K_n > 0$，则 $\\sum a_n$ 收敛；',
        '- **发散**：若 $\\sum \\frac{1}{c_n}$ 发散，且 $K_n \\le 0$ 对充分大的 $n$ 成立，则 $\\sum a_n$ 发散。'
      ].join('\n'),
      notes: '⭐ 这一条是**正项级数判据的总纲**：所有「比值型」的判别法都是它取不同的 $\\{c_n\\}$ 得到的 ——\n\n- $c_n = 1$：**d\'Alembert（比值）判别法** —— $\\lim \\frac{a_{n+1}}{a_n} < 1$ 收敛、$> 1$ 发散；\n\n\n- $c_n = n$：**Raabe 判别法** —— $\\lim n\\bigl(\\frac{a_n}{a_{n+1}} - 1\\bigr) > 1$ 收敛；\n\n\n- $c_n = n \\ln n$：**Bertrand 判别法** —— 比 Raabe 更细的一档；\n\n\n- $c_n$ 由 Gauss 展开给出：**Gauss 判别法** —— 处理 $a_n/a_{n+1} = 1 + \\frac{\\mu}{n} + O(n^{-1-\\delta})$ 那一类。\n\n⚠ 收敛那一支要求的是 $\\liminf K_n > 0$（不是 $\\lim K_n$，也不是某一个 $K_n > 0$）。\n\n⚠ 发散那一支多一个条件「$\\sum 1/c_n$ 发散」—— 取 $c_n = 1$ 时它就是 $\\sum 1$ 发散，取 $c_n = n$ 时是调和级数发散，都不是免费的。\n\n⚠ **哪些不是它的推论**：比较判别法（更基础）、根值判别法（走 $\\limsup$ 与几何级数比较那条路，与 Kummer 不可互推；\n\n反倒是「比值极限存在 $\\implies$ 根值极限存在且相等」，所以根值更强）、积分判别法与凝聚判别法（一个换成反常积分、一个按 $2^k$ 分组）。\n\n这四条各留一个节点。',
      refs: ['Knopp, Theory and Application of Infinite Series', 'Rudin, Principles of Mathematical Analysis, Ch. 3']
    },
    {
      id: 'thm.root-test',
      cluster: 'analysis.series',
      type: 'theorem',
      label: '根值判别法',
      title: '定理：根值判别法（Cauchy，用 $\\limsup \\sqrt[n]{a_n}$）',
      regions: ['analysis'],
      tags: ['定理', '级数', '收敛'],
      statement: [
        '设 $a_n \\ge 0$，记',
        '',
        '$$\\alpha := \\limsup_{n \\to \\infty} \\sqrt[n]{a_n}$$',
        '',
        '则：$\\alpha < 1$ 时 $\\sum a_n$ 收敛；$\\alpha > 1$ 时 $\\sum a_n$ 发散；$\\alpha = 1$ 时**无结论**。'
      ].join('\n'),
      notes: '⭐ 机制是「与几何级数比较」：$\\alpha < q < 1$ 时最终有 $\\sqrt[n]{a_n} \\le q$，即 $a_n \\le q^{n}$，而几何级数收敛。\n\n⭐ 与比值判别法的关系：**根值更强**。\n\n若 $\\lim a_{n+1}/a_n$ 存在，则 $\\lim \\sqrt[n]{a_n}$ 也存在且相等；\n\n反之不然（$a_n = 2^{-n}$ 与 $a_n = 2^{-n - (-1)^n}$ 之类的例子）。\n\n所以「比值判别法判不了的，根值可能能判」。\n\n⚠ 用到的是 **$\\limsup$** 而不是 $\\lim$：数列 $\\sqrt[n]{a_n}$ 未必收敛，但 $\\limsup$ 总有定义。\n\n⚠ $\\alpha = 1$ 时它完全失灵：$\\sum 1/n$ 发散与 $\\sum 1/n^{2}$ 收敛都有 $\\alpha = 1$。',
      refs: ['Rudin, Principles of Mathematical Analysis, Ch. 3']
    },
    {
      id: 'thm.integral-test',
      cluster: 'analysis.series',
      type: 'theorem',
      label: '积分判别法',
      title: '定理：积分判别法（Cauchy 积分判别法）',
      regions: ['analysis'],
      tags: ['定理', '级数', '收敛', '积分'],
      statement: [
        '设 $f : [1, +\\infty) \\to [0, +\\infty)$ **非负且递减**。则级数 $\\sum f(n)$ 与反常积分 $\\int_1^{+\\infty} f$ 同敛散，即',
        '',
        '$$\\sum_{n=1}^{\\infty} f(n) < +\\infty \\iff \\int_1^{+\\infty} f(x)\\,dx < +\\infty$$',
        '',
        '更精确地，对每个 $N$ 有不等式',
        '',
        '$$\\int_1^{N+1} f \\le \\sum_{n=1}^{N} f(n) \\le f(1) + \\int_1^{N} f$$'
      ].join('\n'),
      notes: '⭐ 一句话：**级数与积分被同一把尺子夹住**。\n\n上界 $f(n) \\le \\int_{n-1}^{n} f$ 与下界 $\\int_{n}^{n+1} f \\le f(n)$ 各出自单调性，逐段相加即得夹逼的不等式。\n\n⭐ 最经典的用途：$\\sum 1/n^{s}$ 在 $s > 1$ 时收敛、$s \\le 1$ 时发散 —— 因为 $\\int_1^{\\infty} x^{-s}\\,dx$ 的同一条分界就在 $s = 1$。\n\n⚠ 必须是**单调递减**的非负函数：$f$ 只是在整数点上被定义、或者上下起伏时，不等式两边都不成立。\n\n⚠ 它**不是** Kummer 的推论：这里走的是「把求和翻译成反常积分」这条完全不同的路。',
      refs: ['Rudin, Principles of Mathematical Analysis, Ch. 3']
    },
    {
      id: 'thm.cauchy-condensation',
      cluster: 'analysis.series',
      type: 'theorem',
      label: 'Cauchy 凝聚判别法',
      title: '定理：Cauchy 凝聚判别法（按 $2^{k}$ 分组）',
      regions: ['analysis'],
      tags: ['定理', '级数', '收敛'],
      statement: [
        '设 $a_n \\ge 0$ 且**递减**。则原级数与「按 $2^{k}$ 抽出来的那一个」同敛散，即',
        '',
        '$$\\sum_{n=1}^{\\infty} a_n < +\\infty \\iff \\sum_{k=0}^{\\infty} 2^{k}\\, a_{2^{k}} < +\\infty$$'
      ].join('\n'),
      notes: '⭐ 它是「**按 $2$ 的幂分组**」的正式化：把下标落在 $[2^{k}, 2^{k+1})$ 里的项全部换成该段最小的那一项（$a_{2^{k+1}}$）或最大的那一项（$a_{2^{k}}$），两边夹住即得。\n\n⭐ 威力示例：$\\sum \\frac{1}{n \\ln n}$ 的敛散性 —— 凝聚后变成 $\\sum \\frac{2^{k}}{2^{k} \\ln 2^{k}} = \\frac{1}{\\ln 2}\\sum \\frac{1}{k}$，一眼看出**发散**。\n\n⚠ 条件是 $a_n$ 非负且**递减**（分组替换才成立）。\n\n⚠ 它同样不是 Kummer 的推论 —— 它连「比值」都不看。',
      refs: ['Rudin, Principles of Mathematical Analysis, Ch. 3']
    },
    {
      id: 'thm.abel-dirichlet-series',
      cluster: 'analysis.series',
      type: 'theorem',
      label: 'Abel–Dirichlet 判别法',
      title: '定理：Abel 与 Dirichlet 判别法（非绝对收敛那一族）',
      regions: ['analysis'],
      tags: ['定理', '级数', '收敛'],
      statement: [
        '**(Dirichlet)** 设 $\\{b_n\\}$ 单调且 $b_n \\to 0$，而 $\\sum a_n$ 的**部分和有界**（存在 $M$ 使 $\\bigl| \\sum_{n \\le N} a_n \\bigr| \\le M$ 对一切 $N$ 成立）。则 $\\sum a_n b_n$ 收敛。',
        '',
        '**(Abel)** 设 $\\{b_n\\}$ 单调**有界**，而 $\\sum a_n$ 收敛。则 $\\sum a_n b_n$ 收敛。'
      ].join('\n'),
      notes: '⭐ 这两个判别法处理的是**一般来说不绝对收敛**的级数 —— 正项那一族的判据（比较、Kummer、根值、积分）在这里全都用不上。\n\n⭐ **Leibniz 交错级数判别法是 Dirichlet 的特例**：取 $a_n = (-1)^{n}$（部分和只取 $0, 1$ 两个值，有界），$b_n$ 单调趋于 $0$，就得到「交错级数收敛」。\n\n所以图上**不单独建 Leibniz 节点**。\n\n⭐ 证明的核心是 **Abel 求和（分部求和）**：把 $\\sum_{k \\le n} a_k b_k$ 改写成 $A_n b_n - A_m b_{m+1} - \\sum_{k} A_k (b_{k+1} - b_k)$，于是「$A$ 有界」与「$b$ 单调」各发挥一次作用，再用 Cauchy 准则收尾。',
      refs: ['Rudin, Principles of Mathematical Analysis, Ch. 3']
    },
    {
      id: 'def.absolute-convergence',
      cluster: 'analysis.series',
      type: 'definition',
      label: '绝对收敛',
      title: '绝对收敛',
      regions: ['analysis'],
      tags: ['定义', '级数', '收敛'],
      statement: [
        '设 $\\{a_n\\} \\subseteq \\mathbb{R}$（或 $\\mathbb{C}$）。称级数 $\\sum a_n$ **绝对收敛**，当且仅当非负项级数',
        '',
        '$$\\sum_{n=1}^{\\infty} |a_n|$$',
        '',
        '收敛。'
      ].join('\n'),
      notes: [
        "绝对收敛的级数可以任意重排而保持原和，也可按原顺序任意分成非空有限连续块。两个绝对收敛的级数的乘积可用 Cauchy 卷积计算。",
        "",
        "任意收敛级数按原顺序分成非空有限连续块后，仍收敛到原和，因为分组部分和是原部分和的子列。仅有条件收敛时，重排与 Cauchy 乘积的收敛性都需要另行判断。",
        "",
        "绝对收敛蕴含收敛。反过来不成立，交错调和级数就是反例。"
      ].join('\n'),
      refs: ['Rudin, Principles of Mathematical Analysis, Ch. 3']
    },
    {
      id: 'def.conditional-convergence',
      cluster: 'analysis.series',
      type: 'definition',
      label: '条件收敛',
      title: '条件收敛',
      regions: ['analysis'],
      tags: ['定义', '级数', '收敛'],
      statement: [
        '称实（或复）级数 $\\sum a_n$ **条件收敛**，当且仅当它收敛，但 $\\sum |a_n|$ **发散**。',
        '',
        '典型例子是交错调和级数：',
        '',
        '$$\\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{n} = \\ln 2$$',
        '',
        '它收敛，而取绝对值之后就是发散的调和级数。'
      ].join('\n'),
      notes: [
        "对条件收敛的实级数，Riemann 重排定理给出趋于任意指定实数或趋于 $+\\infty$、$-\\infty$ 的重排。交错调和级数的原和是 $\\ln 2$；依原顺序交替取一个正项、两个负项，则和为 $\\frac{1}{2}\\ln 2$。",
        "",
        "复级数的条件收敛本身不足以保证能任意指定复数和。Abel 与 Dirichlet 判别法是检验级数收敛的两种方法，交错级数也可直接用 Leibniz 判别法检验。"
      ].join('\n'),
      refs: ['Rudin, Principles of Mathematical Analysis, Ch. 3']
    },
    {
      id: 'thm.absolute-implies-convergent',
      cluster: 'analysis.series',
      type: 'theorem',
      label: '绝对收敛 ⟹ 收敛',
      title: '定理：绝对收敛蕴含收敛',
      regions: ['analysis'],
      tags: ['定理', '级数', '收敛'],
      statement: [
        '设 $(a_n)$ 为实数列或复数列。若 $\\sum |a_n|$ 收敛，则 $\\sum a_n$ 收敛，且',
        '',
        '$$\\Bigl| \\sum_{n=1}^{\\infty} a_n \\Bigr| \\le \\sum_{n=1}^{\\infty} |a_n|$$'
      ].join('\n'),
      notes: "实级数的证明用实数的三角不等式与实级数的 Cauchy 准则。复级数可以先检验实部和虚部的绝对收敛。\n\n交错调和级数收敛但不绝对收敛。",
      refs: ['Rudin, Principles of Mathematical Analysis, Ch. 3']
    },
    {
      id: 'thm.rearrangement',
      cluster: 'analysis.series',
      type: 'theorem',
      label: '重排不变性',
      title: '定理：绝对收敛级数任意重排后和不变',
      regions: ['analysis'],
      tags: ['定理', '级数', '收敛'],
      statement: [
        "设 $(a_n)$ 为实数列或复数列，$\\sum a_n$ **绝对收敛**，$\\sigma : \\mathbb{N} \\to \\mathbb{N}$ 为任意双射。则 $\\sum a_{\\sigma(n)}$ 也绝对收敛，且",
        "",
        "$$\\sum_{n=1}^{\\infty} a_{\\sigma(n)} = \\sum_{n=1}^{\\infty} a_n$$"
      ].join('\n'),
      notes: "任意重排最终都包含原级数的任一有限前缀，余下项对部分和的影响由绝对值级数的尾和控制。",
      refs: ['Rudin, Principles of Mathematical Analysis, Ch. 3']
    },
    {
      id: 'thm.riemann-rearrangement',
      cluster: 'analysis.series',
      type: 'theorem',
      label: 'Riemann 重排定理',
      title: '定理（Riemann）：条件收敛级数可以重排成任意和',
      regions: ['analysis'],
      tags: ['定理', '级数', '收敛', '反例'],
      statement: [
        "设实级数 $\\sum a_n$ **条件收敛**（收敛但不绝对收敛）。则对任意 $s\\in\\overline{\\mathbb{R}}$（实数或 $\\pm\\infty$），都存在双射 $\\sigma:\\mathbb{N}\\to\\mathbb{N}$ 使",
        "",
        "$$\\sum_{n=1}^{\\infty} a_{\\sigma(n)}=s$$",
        "",
        "并且存在重排使部分和不存在扩展实极限。"
      ].join('\n'),
      notes: "有限目标的构造交替越过目标值。各次越界的误差由最后一项控制，严格正负项及零项都按各自下标顺序取出。",
      refs: ['Rudin, Principles of Mathematical Analysis, Ch. 3']
    },
    {
      id: 'thm.series-product',
      cluster: 'analysis.series',
      type: 'theorem',
      /* 同词不同物（已核对）—— 与 def.cauchy-sequence 不是同一个概念，别合并。 */
      distinctFrom: ['def.cauchy-sequence'],
      label: 'Cauchy 乘积',
      title: '定理：绝对收敛级数的 Cauchy 乘积',
      regions: ['analysis'],
      tags: ['定理', '级数', '收敛'],
      statement: [
        "设 $(a_n)_{n\\ge0}$ 与 $(b_n)_{n\\ge0}$ 同为实数列或同为复数列，且 $\\sum a_n$ 与 $\\sum b_n$ 都**绝对收敛**。令",
        "",
        "$$c_n := \\sum_{k=0}^{n} a_k b_{n-k}$$",
        "",
        "为 Cauchy 乘积的系数。则 $\\sum c_n$ 绝对收敛，且",
        "",
        "$$\\sum_{n=0}^{\\infty} c_n = \\Bigl( \\sum_{n=0}^{\\infty} a_n \\Bigr)\\Bigl( \\sum_{n=0}^{\\infty} b_n \\Bigr)$$"
      ].join('\n'),
      notes: [
        "两个绝对收敛的幂级数相乘时，所得系数由 Cauchy 卷积给出。",
        "",
        "若两个级数都只条件收敛，Cauchy 乘积可能发散。例如 $a_n=b_n=(-1)^n/\\sqrt{n+1}$，两级数均由交错级数判别法收敛。由 $\\sqrt{(k+1)(n-k+1)}\\le(n+2)/2$ 得 $|c_n|\\ge 2(n+1)/(n+2)$，故通项不趋零。"
      ].join('\n'),
      refs: ['Rudin, Principles of Mathematical Analysis, Ch. 3']
    },
    {
      id: 'thm.ratio-test',
      cluster: 'analysis.series',
      type: 'theorem',
      label: '比值判别法（d\'Alembert）',
      title: '比值判别法：$\\lim a_{n+1}/a_n$ 与收敛性',
      regions: ['analysis'],
      tags: ['定理', '级数', '收敛判别', '比值判别法'],
      statement: [
        '设 $a_n>0$，$q=\\lim_{n\\to\\infty}\\frac{a_{n+1}}{a_n}$（极限可以为 $+\\infty$）。则',
        '1. $q<1$ 时 $\\sum a_n$ 收敛；',
        '2. $q>1$ 时 $\\sum a_n$ 发散；',
        '3. $q=1$ 时判别法失效（收敛、发散都可能）。'
      ].join('\n'),
      notes: [
        '**证明**：$q<1$ 时取 $r$ 使 $q<r<1$，则存在 $N$，当 $n\\ge N$ 时 $a_{n+1}\\le r a_n$，故 $a_n\\le C r^n$；与几何级数比较即得收敛。$q>1$ 时取 $r>1$，最终 $a_{n+1}\\ge r a_n$，故 $a_n$ 递增且不趋于 $0$，级数发散。',
        '**$q=1$ 的两个例子**：$\\sum 1/n$ 发散而 $\\sum 1/n^2$ 收敛，两者都有 $q=1$。',
        '**极限不存在时**：可用上极限形式 $\\limsup a_{n+1}/a_n<1$ 判收敛、$\\liminf a_{n+1}/a_n>1$ 判发散。',
        '📌 与根值判别法比较：由 $\\limsup a_n^{1/n}\\le\\limsup a_{n+1}/a_n$（Cauchy 定理），凡比值判别法能判的情形根值判别法也能判；反之不然（如 $a_n=2^{-n}$ 在奇数项加扰动）。'
      ].join('\n\n'),
      refs: ['Rudin, Principles of Mathematical Analysis, Ch. 3', 'Knopp, Theory and Application of Infinite Series']
    },
    {
      id: 'thm.raabe-test',
      cluster: 'analysis.series',
      type: 'theorem',
      label: '拉阿伯判别法（Raabe）',
      title: 'Raabe 判别法：$n(a_n/a_{n+1}-1)$ 的极限',
      regions: ['analysis'],
      tags: ['定理', '级数', '收敛判别', 'Raabe 判别法'],
      statement: [
        '设 $a_n>0$，$R=\\lim_{n\\to\\infty} n\\Bigl(\\frac{a_n}{a_{n+1}}-1\\Bigr)$。则',
        '1. $R>1$ 时 $\\sum a_n$ 收敛；',
        '2. $R<1$ 时 $\\sum a_n$ 发散；',
        '3. $R=1$ 时判别法失效。'
      ].join('\n'),
      notes: "**与 Kummer 判别法的关系**：在 Kummer 判别法中取 $c_n=n$，则\n\n$$K_n=c_n\\frac{a_n}{a_{n+1}}-c_{n+1}=n\\frac{a_n}{a_{n+1}}-(n+1)=n\\Bigl(\\frac{a_n}{a_{n+1}}-1\\Bigr)-1\\to R-1 .$$\n\n$R>1$ 时 $K_n\\ge\\delta>0$，且 $\\sum 1/c_n=\\sum 1/n$ 发散，故收敛；$R<1$ 时 $K_n\\le-\\delta$，故发散（见 `thm.kummer`）。\n\n**$R=1$ 的两个例子**：$\\sum 1/n$ 有 $R=1$ 且发散；$\\sum_{n\\ge2}1/(n(\\log n)^2)$ 由积分判别收敛，且 $n(a_n/a_{n+1}-1)\\to1$（因为 $\\log(n+1)/\\log n=1+O(1/(n\\log n))$）。\n\n📌 比值判别法失效（$q=1$）时可用 Raabe；Raabe 仍失效时用 Bertrand 或 Gauss（`thm.bertrand-test`、`thm.gauss-test`）。",
      refs: ['Knopp, Theory and Application of Infinite Series', 'Rudin, Principles of Mathematical Analysis, Ch. 3']
    },
    {
      id: 'thm.gauss-test',
      cluster: 'analysis.series',
      type: 'theorem',
      label: '高斯判别法（Gauss）',
      title: 'Gauss 判别法：比值展开到 $1/n$ 项',
      regions: ['analysis'],
      tags: ['定理', '级数', '收敛判别', 'Gauss 判别法'],
      statement: [
        '设 $a_n>0$，且存在 $\\mu\\in\\mathbb{R}$ 与 $\\delta>0$，使',
        '$$\\frac{a_n}{a_{n+1}}=1+\\frac{\\mu}{n}+O\\Bigl(\\frac{1}{n^{1+\\delta}}\\Bigr)\\qquad(n\\to\\infty).$$',
        '则 $\\mu>1$ 时 $\\sum a_n$ 收敛；$\\mu\\le1$ 时 $\\sum a_n$ 发散。'
      ].join('\n'),
      notes: [
        '**证明**：$\\mu\\ne1$ 时 Raabe 量 $n(a_n/a_{n+1}-1)=\\mu+O(n^{-\\delta})\\to\\mu$，故 $\\mu>1$ 收敛、$\\mu<1$ 发散（`thm.raabe-test`）。',
        '$\\mu=1$ 时令 $b_n=n a_n>0$。由展开，',
        '$$\\frac{b_n}{b_{n+1}}=\\frac{n}{n+1}\\Bigl(1+\\frac1n+O(n^{-1-\\delta})\\Bigr)=1+O(n^{-1-\\delta}).$$',
        '于是 $\\prod (b_n/b_{n+1})$ 收敛（因为 $\\sum n^{-1-\\delta}<\\infty$），即 $b_n\\to b>0$；故 $a_n\\sim b/n$，由 $p$-级数（$p=1$）发散。',
        '**例**：$\\sum 1/n$（$\\mu=1$，发散）；$\\sum 1/n^{1+\\varepsilon}$（$\\mu=1+\\varepsilon>1$，收敛）。',
        '⚠ 展开中的 $O(n^{-1-\\delta})$ 不能放宽成 $O(1/n\\log n)$：后者正是 Bertrand 判别法处理的情形（`thm.bertrand-test`）。'
      ].join('\n\n'),
      refs: ['Knopp, Theory and Application of Infinite Series', 'Bromwich, An Introduction to the Theory of Infinite Series']
    },
    {
      id: 'thm.bertrand-test',
      cluster: 'analysis.series',
      type: 'theorem',
      label: '贝特朗判别法（Bertrand）',
      title: 'Bertrand 判别法：比值展开到 $1/(n\\log n)$ 项',
      regions: ['analysis'],
      tags: ['定理', '级数', '收敛判别', 'Bertrand 判别法'],
      statement: [
        '设 $a_n>0$，且存在 $\\beta\\in\\mathbb{R}$，使',
        '$$\\frac{a_n}{a_{n+1}}=1+\\frac1n+\\frac{\\beta}{n\\log n}+o\\Bigl(\\frac{1}{n\\log n}\\Bigr)\\qquad(n\\to\\infty).$$',
        '则 $\\beta>1$ 时 $\\sum a_n$ 收敛；$\\beta<1$ 时 $\\sum a_n$ 发散；$\\beta=1$ 时判别法失效。'
      ].join('\n'),
      notes: [
        '**与 Kummer 判别法的关系**：取 $c_n=n\\log n$（$n\\ge2$），则',
        '$$K_n=c_n\\frac{a_n}{a_{n+1}}-c_{n+1}=n\\log n\\Bigl(1+\\frac1n+\\frac{\\beta}{n\\log n}+o(\\cdot)\\Bigr)-(n+1)\\log(n+1).$$',
        '用 $(n+1)\\log(n+1)=n\\log n+\\log n+1+O(1/n)$ 展开，得 $K_n=\\beta-1+o(1)$。又 $\\sum 1/c_n=\\sum 1/(n\\log n)$ 发散（`thm.integral-test`，$\\int dx/(x\\log x)=\\log\\log x$），故 $\\beta>1$ 收敛、$\\beta<1$ 发散。',
        '**$\\beta=1$ 的两个例子**：$\\sum 1/(n\\log n)$ 发散（$\\beta=1$）；$\\sum 1/(n\\log n(\\log\\log n)^2)$ 收敛（同样 $\\beta=1$，但积分 $\\int dx/(x\\log x(\\log\\log x)^2)$ 收敛）。',
        '⚠ 这里的「发散/收敛」来自 Kummer 判别法的两个方向，不是单靠 Raabe：Raabe 在 $\\beta$ 任意时都只看到 $R=1$。'
      ].join('\n\n'),
      refs: ['Knopp, Theory and Application of Infinite Series', 'Bromwich, An Introduction to the Theory of Infinite Series']
    },
    {
      id: 'def.bernoulli-number',
      cluster: 'analysis.series',
      type: 'definition',
      label: '伯努利数',
      title: 'Bernoulli 数：递推与生成函数',
      regions: ['analysis'],
      tags: ['定义', '伯努利数', '生成函数', 'Euler–Maclaurin'],
      statement: [
        '**Bernoulli 数** $B_n$ 由 $B_0=1$ 与递推',
        '$$\\sum_{k=0}^{n}\\binom{n+1}{k}B_k=0\\qquad(n\\ge1)$$',
        '确定。等价地，作为形式幂级数（`def.formal-power-series`）',
        '$$\\frac{t}{e^t-1}=\\sum_{n\\ge0}B_n\\frac{t^n}{n!}.$$',
        '前几项：$B_0=1$，$B_1=-\\tfrac12$，$B_2=\\tfrac16$，$B_3=0$，$B_4=-\\tfrac1{30}$，$B_6=\\tfrac1{42}$；且 $B_{2k+1}=0$ 对 $k\\ge1$。'
      ].join('\n'),
      notes: [
        '**递推的来历**：$\\frac{t}{e^t-1}\\cdot\\frac{e^t-1}{t}=1$，而 $\\frac{e^t-1}{t}=\\sum_{n\\ge0}\\frac{t^n}{(n+1)!}$；比较 $t^n$ 系数即得递推。',
        '**Bernoulli 多项式**：$B_n(x)=\\sum_{k=0}^{n}\\binom{n}{k}B_k x^{n-k}$，满足 $B_n\'(x)=nB_{n-1}(x)$ 与 $B_n(x+1)-B_n(x)=nx^{n-1}$；Euler–Maclaurin 公式里的周期函数是 $B_n(\\{x\\})$。',
        '**约定警告**：不同教材对 $B_1$ 取 $+\\frac12$ 或 $-\\frac12$；本图取 $B_1=-\\frac12$，与生成函数 $t/(e^t-1)$ 一致。',
        '📌 用途：Euler–Maclaurin 求和（`thm.euler-maclaurin`）、$\\zeta(2n)$ 的闭式、Stirling 公式的渐近展开、数值积分中的梯形修正。'
      ].join('\n\n'),
      refs: ['Aigner–Ziegler, Proofs from THE BOOK', 'Graham–Knuth–Patashnik, Concrete Mathematics, Ch. 6']
    },
    {
      id: 'thm.euler-maclaurin',
      cluster: 'analysis.series',
      type: 'theorem',
      label: '欧拉–麦克劳林公式',
      title: 'Euler–Maclaurin 求和公式',
      regions: ['analysis'],
      tags: ['定理', '求和', '伯努利数', '渐近展开'],
      statement: [
        '设 $f\\in C^{2m}[a,b]$，$a<b$ 为整数。记 $B_n(\\{x\\})$ 为周期 Bernoulli 多项式（$B_1(\\{x\\})=\\{x\\}-\\tfrac12$）。则',
        '$$\\sum_{k=a}^{b}f(k)=\\int_a^b f(x)\\,dx+\\frac{f(a)+f(b)}{2}+\\sum_{r=1}^{m}\\frac{B_{2r}}{(2r)!}\\bigl(f^{(2r-1)}(b)-f^{(2r-1)}(a)\\bigr)+R_m,$$',
        '其中余项',
        '$$R_m=-\\int_a^b\\frac{B_{2m}(\\{x\\})}{(2m)!}\\,f^{(2m)}(x)\\,dx .$$'
      ].join('\n'),
      notes: [
        '**证明路线（分部积分 + 望远镜）**：在 $[k,k+1]$ 上对 $f$ 与 $B_1(\\{x\\})=\\{x\\}-\\frac12$ 分部积分，得',
        '$$f(k)=\\int_k^{k+1}f(x)\\,dx-\\int_k^{k+1}B_1(\\{x\\})f\'(x)\\,dx+\\frac{f(k)-f(k+1)}{2}.$$',
        '对 $k=a,\\ldots,b-1$ 求和，端点项合并为 $\\frac{f(a)+f(b)}{2}$。再用 $B_n\'(x)=nB_{n-1}(x)$ 反复分部积分（每次把 $B_{2r-1}$ 换成 $\\frac{1}{2r}B_{2r}$），周期函数在整数点连续、边界项望远镜，即得 $2r$ 阶项；归纳到 $2m$ 阶余项。',
        '**$m=1$ 检验**：取 $f(x)=x^2$、$[a,b]=[0,2]$：左端 $0+1+4=5$；右端 $\\frac83+\\frac{0+4}{2}+\\frac{1}{12}(4-0)=5$，余项 $R_1=-\\int_0^2\\frac{B_2(\\{x\\})}{2}\\cdot2\\,dx=0$（$B_2$ 在 $[0,1]$ 上积分为零）。',
        '**用途**：调和数 $H_n=\\log n+\\gamma+\\frac1{2n}-\\frac1{12n^2}+O(n^{-4})$、Stirling 公式、$\\zeta(2n)$ 的闭式、梯形公式的误差展开。',
        '⚠ 余项只保证 $C^{2m}$ 时的积分形式；若 $f^{(2m)}$ 不变号，可给出余项的符号与大小估计。'
      ].join('\n\n'),
      refs: ['Apostol, Mathematical Analysis, Ch. 12', 'Graham–Knuth–Patashnik, Concrete Mathematics, Ch. 9']
    },
    {
      id: 'lem.abel-summation',
      cluster: 'analysis.series',
      type: 'lemma',
      label: '阿贝尔求和（分部求和）',
      title: 'Abel 分部求和：有限和恒等式与 Dirichlet 判别法',
      regions: ['analysis'],
      tags: ['引理', '级数', '分部求和', 'Dirichlet 判别法'],
      statement: [
        '设 $(a_n),(b_n)$ 为数列，$A_n=\\sum_{k=1}^{n}a_k$（$A_0=0$）。则对 $n\\ge1$，',
        '$$\\sum_{k=1}^{n}a_kb_k=A_nb_n-\\sum_{k=1}^{n-1}A_k(b_{k+1}-b_k).$$',
        '**推论（Dirichlet 判别法）**：若 $A_n$ 有界、$b_n$ 单调递减且 $b_n\\to0$，则 $\\sum a_nb_n$ 收敛。'
      ].join('\n'),
      notes: [
        '**证明**：由 $a_k=A_k-A_{k-1}$，',
        '$$\\sum_{k=1}^{n}a_kb_k=\\sum_{k=1}^{n}(A_k-A_{k-1})b_k=\\sum_{k=1}^{n}A_kb_k-\\sum_{k=1}^{n-1}A_kb_{k+1}=A_nb_n-\\sum_{k=1}^{n-1}A_k(b_{k+1}-b_k).$$',
        '**推论的证明**：设 $|A_n|\\le M$、$b_n\\downarrow0$。对 $n>m$，',
        '$$\\Bigl|\\sum_{k=m+1}^{n}a_kb_k\\Bigr|=\\Bigl|A_nb_n-A_mb_m+\\sum_{k=m+1}^{n-1}A_k(b_k-b_{k+1})\\Bigr|\\le M\\Bigl(b_n+b_m+\\sum_{k=m+1}^{n-1}(b_k-b_{k+1})\\Bigr)\\le3Mb_{m+1}\\to0,$$',
        '由 Cauchy 准则得收敛（`thm.cauchy-criterion-series`）。',
        '📌 这条是 `thm.abel-dirichlet-series` 里 Dirichlet 判别法的离散原型：后者把 $A_n$ 换成部分和、$b_n$ 换成 $b(x)$，连续情形用第二中值定理。'
      ].join('\n\n'),
      refs: ['Rudin, Principles of Mathematical Analysis, Ch. 3', 'Knopp, Theory and Application of Infinite Series']
    },
  ],

  edges: [
    {"id": "dep.5f3-real-absolute-implies-convergent", "kind": "definition", "definition": "def.real", "usedBy": "thm.absolute-implies-convergent"},
    {"id": "dep.5f3-complex-absolute-implies-convergent", "kind": "definition", "definition": "def.complex", "usedBy": "thm.absolute-implies-convergent"},
    {"id": "dep.5f3-series-absolute-implies-convergent", "kind": "definition", "definition": "def.series", "usedBy": "thm.absolute-implies-convergent"},
    {"id": "dep.5f3-complex-series", "kind": "definition", "definition": "def.complex", "usedBy": "def.series"},
    {"id": "dep.real-series-positive-negative-part", "kind": "definition", "definition": "def.real", "usedBy": "def.series-positive-negative-part"},
    {"id": "dep.series-series-positive-negative-part", "kind": "definition", "definition": "def.series", "usedBy": "def.series-positive-negative-part"},
    {"id": "dep.real-absolute-convergence-positive-negative-parts", "kind": "definition", "definition": "def.real", "usedBy": "thm.absolute-convergence-positive-negative-parts"},
    {"id": "dep.series-absolute-convergence-positive-negative-parts", "kind": "definition", "definition": "def.series", "usedBy": "thm.absolute-convergence-positive-negative-parts"},
    {"id": "dep.series-positive-negative-part-absolute-convergence-positive-negative-parts", "kind": "definition", "definition": "def.series-positive-negative-part", "usedBy": "thm.absolute-convergence-positive-negative-parts"},
    {"id": "dep.absolute-convergence-absolute-convergence-positive-negative-parts", "kind": "definition", "definition": "def.absolute-convergence", "usedBy": "thm.absolute-convergence-positive-negative-parts"},
    {"id": "dep.real-conditional-convergence-positive-negative-parts-diverge", "kind": "definition", "definition": "def.real", "usedBy": "thm.conditional-convergence-positive-negative-parts-diverge"},
    {"id": "dep.series-conditional-convergence-positive-negative-parts-diverge", "kind": "definition", "definition": "def.series", "usedBy": "thm.conditional-convergence-positive-negative-parts-diverge"},
    {"id": "dep.series-positive-negative-part-conditional-convergence-positive-negative-parts-diverge", "kind": "definition", "definition": "def.series-positive-negative-part", "usedBy": "thm.conditional-convergence-positive-negative-parts-diverge"},
    {"id": "dep.conditional-convergence-conditional-convergence-positive-negative-parts-diverge", "kind": "definition", "definition": "def.conditional-convergence", "usedBy": "thm.conditional-convergence-positive-negative-parts-diverge"},
    {"id": "dep.real-series-linearity", "kind": "definition", "definition": "def.real", "usedBy": "thm.series-linearity"},
    {"id": "dep.series-series-linearity", "kind": "definition", "definition": "def.series", "usedBy": "thm.series-linearity"},
    {"id": "dep.real-series-square-and-product-equiconvergence", "kind": "definition", "definition": "def.real", "usedBy": "thm.series-square-and-product-equiconvergence"},
    {"id": "dep.series-series-square-and-product-equiconvergence", "kind": "definition", "definition": "def.series", "usedBy": "thm.series-square-and-product-equiconvergence"},
    {"id": "dep.infinite-product-series-square-and-product-equiconvergence", "kind": "definition", "definition": "def.infinite-product", "usedBy": "thm.series-square-and-product-equiconvergence"},
    {"id": "dep.real-infinite-product-absolute-convergence", "kind": "definition", "definition": "def.real", "usedBy": "thm.infinite-product-absolute-convergence"},
    {"id": "dep.infinite-product-infinite-product-absolute-convergence", "kind": "definition", "definition": "def.infinite-product", "usedBy": "thm.infinite-product-absolute-convergence"},
    {"id": "dep.5f3-real-rearrangement", "kind": "definition", "definition": "def.real", "usedBy": "thm.rearrangement"},
    {"id": "dep.5f3-complex-rearrangement", "kind": "definition", "definition": "def.complex", "usedBy": "thm.rearrangement"},
    {"id": "dep.5f3-bijection-rearrangement", "kind": "definition", "definition": "def.bijection", "usedBy": "thm.rearrangement"},
    {"id": "dep.5f3-series-rearrangement", "kind": "definition", "definition": "def.series", "usedBy": "thm.rearrangement"},
    {"id": "dep.5f3-absolute-convergence-rearrangement", "kind": "definition", "definition": "def.absolute-convergence", "usedBy": "thm.rearrangement"},
    {"id": "dep.5f3-real-riemann-rearrangement", "kind": "definition", "definition": "def.real", "usedBy": "thm.riemann-rearrangement"},
    {"id": "dep.5f3-extended-real-riemann-rearrangement", "kind": "definition", "definition": "def.extended-real", "usedBy": "thm.riemann-rearrangement"},
    {"id": "dep.5f3-bijection-riemann-rearrangement", "kind": "definition", "definition": "def.bijection", "usedBy": "thm.riemann-rearrangement"},
    {"id": "dep.5f3-series-riemann-rearrangement", "kind": "definition", "definition": "def.series", "usedBy": "thm.riemann-rearrangement"},
    {"id": "dep.5f3-conditional-convergence-riemann-rearrangement", "kind": "definition", "definition": "def.conditional-convergence", "usedBy": "thm.riemann-rearrangement"},
    {"id": "dep.5f3-real-series-product", "kind": "definition", "definition": "def.real", "usedBy": "thm.series-product"},
    {"id": "dep.5f3-complex-series-product", "kind": "definition", "definition": "def.complex", "usedBy": "thm.series-product"},
    {"id": "dep.5f3-series-series-product", "kind": "definition", "definition": "def.series", "usedBy": "thm.series-product"},
    {"id": "dep.5f3-absolute-convergence-series-product", "kind": "definition", "definition": "def.absolute-convergence", "usedBy": "thm.series-product"},
    {"id": "dep.5f3-real-conditional-convergence", "kind": "definition", "definition": "def.real", "usedBy": "def.conditional-convergence"},
    {"id": "dep.5f3-complex-conditional-convergence", "kind": "definition", "definition": "def.complex", "usedBy": "def.conditional-convergence"},
    {"id": "dep.5f3-series-conditional-convergence", "kind": "definition", "definition": "def.series", "usedBy": "def.conditional-convergence"},
    {"id": "dep.5f3-log-function-product-log", "kind": "definition", "definition": "def.log-function", "usedBy": "thm.product-log"},
    {"id": "dep.5f3-real-infinite-product", "kind": "definition", "definition": "def.real", "usedBy": "def.infinite-product"},
    {"id": "dep.5f3-module-scalar-restriction", "kind": "definition", "definition": "def.module", "usedBy": "def.scalar-restriction"},
    {"id": "dep.5f3-ring-hom-scalar-restriction", "kind": "definition", "definition": "def.ring-hom", "usedBy": "def.scalar-restriction"},
    {
      id: "imp.series-linearity",
      kind: "implication",
      sources: ["prop.limit-arithmetic"],
      target: "thm.series-linearity",
      title: "部分和的线性性与极限运算",
      proof: "设 $A_N=\\sum_{n=1}^N a_n$ 与 $B_N=\\sum_{n=1}^N b_n$，其极限分别为 $A$ 与 $B$。由有限和的线性性，$\\sum_{n=1}^N(\\lambda a_n+\\mu b_n)=\\lambda A_N+\\mu B_N$。由极限的四则运算，右侧趋于 $\\lambda A+\\mu B$。∎",
    },
    {
      id: "imp.absolute-convergence-positive-negative-parts",
      kind: "implication",
      sources: ["thm.comparison-test", "thm.series-linearity"],
      target: "thm.absolute-convergence-positive-negative-parts",
      title: "比较判别法与收敛级数的线性性",
      proof: "逐项有 $0\\le u_n^+\\le|u_n|$、$0\\le u_n^-\\le|u_n|$，且 $|u_n|=u_n^++u_n^-$。若 $\\sum|u_n|$ 收敛，比较判别法分别给出 $\\sum u_n^+$ 和 $\\sum u_n^-$ 收敛。若两者都收敛，级数线性性给出 $\\sum(u_n^++u_n^-)$ 收敛，即 $\\sum u_n$ 绝对收敛。∎",
    },
    {
      id: "imp.conditional-convergence-positive-negative-parts-diverge",
      kind: "implication",
      sources: ["thm.absolute-convergence-positive-negative-parts", "thm.series-linearity", "thm.monotone-convergence"],
      target: "thm.conditional-convergence-positive-negative-parts-diverge",
      title: "正负部刻画与非负部分和",
      proof: "若两部级数都收敛，正负部刻画给出 $\\sum u_n$ 绝对收敛，与假设矛盾。若 $\\sum u_n^+$ 收敛，由 $u_n^-=u_n^+-u_n$ 和收敛级数的线性性，$\\sum u_n^-$ 也收敛。若 $\\sum u_n^-$ 收敛，由 $u_n^+=u_n+u_n^-$ 同理得 $\\sum u_n^+$ 收敛。因此两部级数都发散。两列部分和非递减，由单调有界定理知它们均无上界，故均趋于 $+\\infty$。∎",
    },
    {
      id: "imp.series-square-and-product-equiconvergence",
      kind: "implication",
      sources: ["thm.series-term-zero", "thm.product-log", "def.log-function", "thm.derivative-rules", "thm.taylor", "thm.comparison-test", "thm.series-linearity", "prop.limit-arithmetic"],
      target: "thm.series-square-and-product-equiconvergence",
      title: "正尾乘积的对数与平方项估计",
      proof: [
        "由 $\\sum\\alpha_n$ 收敛知 $\\alpha_n\\to0$。取 $N$ 使 $n\\ge N$ 时 $|\\alpha_n|\\le 1/2$。前 $N-1$ 个因子的乘积为非零实数，由极限的乘除法，原积趋于非零极限当且仅当正因子尾积趋于非零极限。由正项无穷乘积的对数判据，这等价于 $\\sum_{n\\ge N}\\log(1+\\alpha_n)$ 收敛。",
        "",
        "令 $h(x)=x-\\log(1+x)$。有 $h(0)=h'(0)=0$，$h''(x)=1/(1+x)^2$。对 $0<|x|\\le1/2$，Taylor 公式给出 $h(x)=x^2/(2(1+\\xi)^2)$，其中 $\\xi$ 在 $0$ 与 $x$ 之间。因此 $(2/9)x^2\\le h(x)\\le2x^2$，且 $x=0$ 时也成立。比较判别法给出 $\\sum_{n\\ge N}h(\\alpha_n)$ 与 $\\sum_{n\\ge N}\\alpha_n^2$ 同敛散。因 $\\sum_{n\\ge N}\\alpha_n$ 已收敛，由级数线性性和 $\\log(1+\\alpha_n)=\\alpha_n-h(\\alpha_n)$，对数级数收敛当且仅当 $\\sum_{n\\ge N}h(\\alpha_n)$ 收敛。有限首项不影响级数收敛，故得结论。∎"
      ].join('\n'),
    },
    {
      id: "imp.infinite-product-absolute-convergence",
      kind: "implication",
      sources: ["thm.positive-product", "thm.absolute-implies-convergent", "thm.series-term-zero", "thm.comparison-test", "thm.series-square-and-product-equiconvergence"],
      target: "thm.infinite-product-absolute-convergence",
      title: "非负增量判据与平方项级数",
      proof: "由非负增量无穷乘积判据，$\\prod_{n=1}^{\\infty}(1+|\\alpha_n|)$ 收敛推出 $\\sum|\\alpha_n|$ 收敛，故 $\\sum\\alpha_n$ 收敛，且 $|\\alpha_n|\\to0$。充分靠后有 $\\alpha_n^2\\le|\\alpha_n|$，比较判别法给出 $\\sum\\alpha_n^2$ 收敛。结合 $1+\\alpha_n\\ne0$，平方项级数判据给出 $\\prod_{n=1}^{\\infty}(1+\\alpha_n)$ 收敛于非零极限。∎",
    },

    /* ------------------------------------------------------------ 定义依赖 */
    {
      id: 'dep.series-absolute',
      kind: 'definition',
      definition: 'def.series',
      usedBy: 'def.absolute-convergence',
      note: '绝对收敛是**关于另一个级数**（$\\sum |a_n|$）的性质，而那个级数是正项级数 —— 用到的还是级数收敛的定义。'
    },
    {
      id: 'dep.absolute-conditional',
      kind: 'definition',
      definition: 'def.absolute-convergence',
      usedBy: 'def.conditional-convergence',
      note: '条件收敛 = 收敛 **且** 不绝对收敛，所以它的定义必须先有「绝对收敛」这个词。'
    },

    /* ---------------------------------------------------------------- 证明 */
    {
      id: 'imp.series-cauchy',
      kind: 'implication',
      sources: ['thm.cauchy-criterion', 'def.series'],
      target: 'thm.cauchy-criterion-series',
      title: '实数的 Cauchy 准则 $\\implies$ 级数的 Cauchy 准则',
      proof: [
        '设 $s_N = \\sum_{n \\le N} a_n$。由定义，$\\sum a_n$ 收敛 $\\iff$ 数列 $\\{s_N\\}$ 收敛；而由实数的 Cauchy 收敛准则，$\\{s_N\\}$ 收敛 $\\iff$ $\\{s_N\\}$ 是 Cauchy 列，即',
        '',
        '$$\\forall \\varepsilon > 0,\\ \\exists N,\\ \\forall n > m \\ge N :\\ |s_n - s_m| < \\varepsilon$$',
        '',
        '把 $s_n - s_m = \\sum_{k=m+1}^{n} a_k$ 代进去即得所证。',
        '',
        '**必要条件**：$\\sum a_n$ 收敛时 $a_n = s_n - s_{n-1} \\to 0$（两个收敛数列之差）。∎'
      ].join('\n'),
      note: '这条准则里**唯一**的外来输入是实数的完备性 —— 换句话说，级数收敛的判别本质上是在用 $\\mathbb{R}$ 没有洞。'
    },
    {
      id: 'imp.comparison-test',
      kind: 'implication',
      sources: ['def.series', 'thm.monotone-convergence'],
      target: 'thm.comparison-test',
      title: '非负项级数 + 单调有界 $\\implies$ 比较判别法',
      proof: [
        '设 $0 \\le a_n \\le b_n$ 对 $n \\ge N_0$ 成立。记 $A_N := \\sum_{n \\le N} a_n$、$B_N := \\sum_{n \\le N} b_n$，两者都（最终）单调递增。',
        '',
        '1. 若 $\\sum b_n$ 收敛，则 $\\{B_N\\}$ 有界；由 $A_N \\le B_N + \\text{const}$（前 $N_0$ 项之差），$\\{A_N\\}$ 也有界。',
        '2. 单调有界 $\\implies$ $\\{A_N\\}$ 收敛，即 $\\sum a_n$ 收敛。',
        '3. 第二条是第一条的逆否命题。',
        '',
        '**极限形式**：设 $a_n / b_n \\to L \\in (0, +\\infty)$，则存在 $N_0$ 使 $n \\ge N_0$ 时 $\\frac{L}{2} b_n \\le a_n \\le 2L\\, b_n$ —— 两边比较即得同敛散性。$L = 0$ 时只有右半边不等式，故只单向成立。∎'
      ].join('\n'),
      note: '比较判别法对「非负」的依赖是本质的：$b_n$ 收敛给出 $\\{B_N\\}$ 有界，而 $\\{A_N\\}$ 有界只有在它单调（即 $a_n \\ge 0$）时才等价于收敛。'
    },
    {
      id: 'imp.kummer',
      kind: 'implication',
      sources: ['thm.comparison-test'],
      target: 'thm.kummer',
      title: '比较判别法 $\\implies$ Kummer 判别法',
      proof: [
        '记 $K_n := c_n \\frac{a_n}{a_{n+1}} - c_{n+1}$。',
        '',
        '**收敛支**：设 $n \\ge N_0$ 时 $K_n \\ge \\delta > 0$。把它写成',
        '',
        '$$c_n a_n - c_{n+1} a_{n+1} \\ge \\delta\\, a_{n+1}$$',
        '',
        '对 $n = N_0, \\ldots, M-1$ 求和，左端**裂项**：$c_{N_0} a_{N_0} - c_M a_M \\ge \\delta \\sum_{n = N_0}^{M-1} a_{n+1}$。左端 $\\le c_{N_0} a_{N_0}$（因为 $c_M a_M > 0$），故',
        '',
        '$$\\sum_{n = N_0}^{M-1} a_{n+1} \\le \\frac{c_{N_0} a_{N_0}}{\\delta}$$',
        '',
        '对一切 $M$ 成立 —— 部分和有界，由比较判别法（或直接由单调有界）收敛。',
        '',
        '**发散支**：设 $\\sum 1/c_n$ 发散且 $n \\ge N_0$ 时 $K_n \\le 0$，即 $c_n a_n \\le c_{n+1} a_{n+1}$。于是 $\\{c_n a_n\\}$ 递增，特别地 $c_n a_n \\ge c_{N_0} a_{N_0} =: \\gamma > 0$，从而',
        '',
        '$$a_n \\ge \\frac{\\gamma}{c_n}$$',
        '',
        '由 $\\sum 1/c_n$ 发散与比较判别法，$\\sum a_n$ 发散。∎'
      ].join('\n'),
      note: '**裂项**是这一族判别法的共同机制：$K_n$ 的设计就是要让 $c_n a_n - c_{n+1}a_{n+1}$ 塌缩成一个望远镜和。（把 $c_n$ 取成 $1, n, n\\ln n$ 就分别得到 d\'Alembert、Raabe、Bertrand。）'
    },
    {
      id: 'imp.root-test',
      kind: 'implication',
      sources: ['thm.comparison-test'],
      target: 'thm.root-test',
      title: '与几何级数比较 $\\implies$ 根值判别法',
      proof: [
        '**$\\alpha < 1$**：取 $q$ 使 $\\alpha < q < 1$。\n\n由 $\\limsup \\sqrt[n]{a_n} = \\alpha < q$，存在 $N$ 使 $n \\ge N$ 时 $\\sqrt[n]{a_n} < q$，即 $a_n < q^{n}$。\n\n几何级数 $\\sum q^{n}$ 收敛，由比较判别法 $\\sum a_n$ 收敛。',
        '',
        '**$\\alpha > 1$**：此时 $\\sqrt[n]{a_n} > 1$ 对无穷多个 $n$ 成立（否则 $\\limsup \\le 1$），即 $a_n > 1$ 对无穷多个 $n$ 成立。于是 $a_n \\not\\to 0$，由级数的必要条件（Cauchy 准则）发散。',
        '',
        '**$\\alpha = 1$**：$a_n = 1/n$（发散）与 $a_n = 1/n^{2}$（收敛）都满足 $\\limsup \\sqrt[n]{a_n} = 1$，故无结论。',
        '',
        '**与比值判别法的比较**：若 $a_{n+1}/a_n \\to L$，则 $\\sqrt[n]{a_n} \\to L$（取对数后用 Cesàro 平均），故比值能判的根值也能判；反之（$a_n = 2^{-n+(-1)^{n}}$）不成立。∎'
      ].join('\n'),
      note: '$\\alpha > 1$ 那一支其实不需要比较判别法 —— 它只用到「通项必须趋于零」这个必要条件。'
    },
    {
      id: 'imp.integral-test',
      kind: 'implication',
      sources: ['thm.comparison-test', 'def.improper-integral'],
      target: 'thm.integral-test',
      title: '单调性 + 反常积分 $\\implies$ 积分判别法',
      proof: [
        '设 $f \\ge 0$ 递减。对每个 $n \\ge 1$ 与 $x \\in [n, n+1]$ 有 $f(n+1) \\le f(x) \\le f(n)$，逐段积分得',
        '',
        '$$f(n+1) \\le \\int_{n}^{n+1} f \\le f(n)$$',
        '',
        '对 $n = 1, \\ldots, N$ 求和（裂项式的夹逼）：',
        '',
        '$$\\int_1^{N+1} f \\le \\sum_{n=1}^{N} f(n) \\le f(1) + \\int_1^{N} f$$',
        '',
        '1. 若 $\\int_1^{+\\infty} f$ 收敛，则右端的不等式给出部分和 $\\sum_{n \\le N} f(n)$ 有界，由比较判别法（非负项）级数收敛。',
        '2. 若 $\\int_1^{+\\infty} f$ 发散，则左端的不等式给出部分和数列无界，级数发散。∎'
      ].join('\n'),
      note: '左、右两个不等式是同一个单调性的两次使用：一段上 $f$ 的最大值在左端点、最小值在右端点。'
    },
    {
      id: 'imp.cauchy-condensation',
      kind: 'implication',
      sources: ['thm.comparison-test'],
      target: 'thm.cauchy-condensation',
      title: '按 $2^{k}$ 分组 + 比较 $\\implies$ 凝聚判别法',
      proof: [
        '设 $a_n \\ge 0$ 递减。对每个 $k \\ge 0$，下标落在 $[2^{k}, 2^{k+1})$ 里的项共 $2^{k}$ 个，且都在 $a_{2^{k+1}}$ 与 $a_{2^{k}}$ 之间。于是',
        '',
        '$$2^{k}\\, a_{2^{k+1}} \\le \\sum_{n = 2^{k}}^{2^{k+1}-1} a_n \\le 2^{k}\\, a_{2^{k}}$$',
        '',
        '对 $k = 0, \\ldots, K-1$ 求和：',
        '',
        '$$\\frac{1}{2}\\sum_{k=1}^{K} 2^{k} a_{2^{k}} \\le \\sum_{n=1}^{2^{K}-1} a_n \\le \\sum_{k=0}^{K-1} 2^{k} a_{2^{k}}$$',
        '',
        '（左端用了 $\\sum_k 2^{k} a_{2^{k+1}} = \\frac{1}{2}\\sum_{j} 2^{j} a_{2^{j}}$ 的重编号。）两个不等式把「原级数的部分和」与「凝聚级数的部分和」互相压住，由比较判别法两者同敛散。∎'
      ].join('\n'),
      note: '「$\\frac{1}{2}$ 因子」说明为什么两边的常数不重要 —— 有界性只关心有没有界，不关心界是多少。'
    },
    {
      id: 'imp.abel-dirichlet',
      kind: 'implication',
      sources: ['thm.cauchy-criterion-series'],
      target: 'thm.abel-dirichlet-series',
      title: 'Cauchy 准则 + 分部求和 $\\implies$ Abel–Dirichlet 判别法',
      proof: [
        '记 $A_n := \\sum_{k \\le n} a_k$，$A_{-1} := 0$，并设 $|A_n| \\le M$ 对一切 $n$ 成立。',
        '',
        '**分部求和（Abel 求和）**：对 $m < n$，',
        '',
        '$$\\sum_{k=m+1}^{n} a_k b_k = \\sum_{k=m+1}^{n} (A_k - A_{k-1}) b_k = A_n b_n - A_m b_{m+1} - \\sum_{k=m+1}^{n-1} A_k (b_{k+1} - b_k)$$',
        '',
        '（把 $A_k b_k - A_{k-1} b_k$ 重排并与下一项合并。）',
        '',
        '**Dirichlet 支**：$b_n \\downarrow 0$ 单调时 $b_{k+1} - b_k \\le 0$，于是右边三项的绝对值分别被下式控制：',
        '',
        '$$|A_n b_n| + |A_m b_{m+1}| + \\sum_{k=m+1}^{n-1} |A_k|\\,|b_{k+1} - b_k| \\le M\\Bigl( |b_n| + |b_{m+1}| + \\sum_{k=m+1}^{n-1} (b_k - b_{k+1}) \\Bigr) \\le M\\bigl( b_n + b_{m+1} + b_{m+1} - b_n \\bigr) \\le 4M\\, b_{m+1}$$',
        '',
        '最后一步用了**望远镜和** $\\sum_{k=m+1}^{n-1}(b_k - b_{k+1}) = b_{m+1} - b_n$。由 $b \\to 0$，给定 $\\varepsilon > 0$ 取 $m$ 足够大便可使尾巴 $< \\varepsilon$；由级数的 Cauchy 准则，$\\sum a_n b_n$ 收敛。',
        '',
        '**Abel 支**：$b_n$ 单调有界时令 $b := \\lim b_n$，则 $\\{b_n - b\\}$ 单调趋于 $0$，对 $\\sum a_n (b_n - b)$ 用 Dirichlet 支；又 $\\sum a_n b$ 收敛，两者相加即得。∎'
      ].join('\n'),
      note: '分部求和是这一族判别法的引擎 —— 它把「$\\sum a_n b_n$ 的尾巴」换成了「$A_k$ 与 $b$ 的增量」，于是**部分和有界**（$A$）与**单调趋于零**（$b$）各自发挥一次作用。Leibniz 判别法取 $a_n = (-1)^{n}$ 即得。'
    },
    {
      id: 'imp.absolute-implies',
      kind: 'implication',
      sources: ["thm.cauchy-criterion-series", "thm.triangle", "thm.comparison-test", "prop.complex-triangle", "prop.limit-arithmetic"],
      target: 'thm.absolute-implies-convergent',
      title: "实数 Cauchy 准则与复级数的分量比较",
      proof: [
        '**实数情形。** 设 $(a_n)$ 为实数列且 $\\sum |a_n|$ 收敛。由级数的 Cauchy 准则，给定 $\\varepsilon > 0$ 存在 $N$ 使 $n > m \\ge N$ 时 $\\sum_{k=m+1}^{n} |a_k| < \\varepsilon$。由三角不等式',
        '',
        '$$\\Bigl| \\sum_{k=m+1}^{n} a_k \\Bigr| \\le \\sum_{k=m+1}^{n} |a_k| < \\varepsilon$$',
        '',
        '再一次用 Cauchy 准则，$\\sum a_n$ 收敛。',
        '',
        '关于和的不等式：对每个 $N$ 有 $|\\sum_{n \\le N} a_n| \\le \\sum_{n \\le N} |a_n|$，两边令 $N \\to \\infty$ 并用绝对值函数的连续性和极限的保序性即得。',
        "",
        "**复数情形。** 写 $a_n=x_n+iy_n$，其中 $x_n,y_n\\in\\mathbb{R}$。由复数模的公式，$|x_n|\\le |a_n|$ 且 $|y_n|\\le |a_n|$。比较判别法给出 $\\sum |x_n|$ 与 $\\sum |y_n|$ 收敛。由上面已经证明的实数情形，$\\sum x_n$ 与 $\\sum y_n$ 分别收敛到 $x$ 与 $y$。",
        "令 $X_N=\\sum_{n=1}^{N}x_n$、$Y_N=\\sum_{n=1}^{N}y_n$。复部分和 $S_N=X_N+iY_N$ 满足 $|S_N-(x+iy)|\\le |X_N-x|+|Y_N-y|\\to0$，故 $\\sum a_n=x+iy$。",
        "复数的有限三角不等式给出 $|S_N|\\le\\sum_{n=1}^{N}|a_n|$。对两种顺序应用三角不等式可得 $\\big||S_N|-|x+iy|\\big|\\le |S_N-(x+iy)|$，所以取模连续。对有限和不等式取极限，由实数极限的保序性得 $|x+iy|\\le\\sum_{n=1}^{\\infty}|a_n|$。∎",
      ].join('\n'),
      note: "实项与复项共用绝对收敛的假设。复项的收敛由实部和虚部的级数收敛得到。"
    },
    {
      id: 'imp.rearrangement',
      kind: 'implication',
      sources: ["def.absolute-convergence", "thm.absolute-implies-convergent", "prop.complex-triangle"],
      target: 'thm.rearrangement',
      title: '绝对收敛 $\\implies$ 重排不变',
      proof: [
        "先设 $b_n\\ge0$。非负级数的和是部分和的上确界。重排的任意有限部分和所用原下标有最大值 $J$，由非负性可知该和不超过原级数的第 $J$ 个部分和。取上确界，再对反排列 $\\sigma^{-1}$ 做同样的比较，得两个非负级数的和相等（允许为 $+\\infty$）。取 $b_n=|a_n|$，可知重排后仍绝对收敛。",
        "",
        "由绝对收敛蕴含收敛，记原和为 $S$，原部分和为 $S_M$。给定 $\\varepsilon>0$，取 $M$ 使 $\\sum_{n>M}|a_n|<\\varepsilon$。因 $\\sigma$ 为双射，存在 $K$ 使 $\\{1,\\ldots,M\\}\\subseteq\\sigma(\\{1,\\ldots,K\\})$。当 $k\\ge K$ 时，重排部分和与 $S_M$ 的差是有限个原尾项之和，由有限三角不等式，其模小于 $\\varepsilon$。对从原下标 $M+1$ 开始的尾级数应用绝对收敛不等式，得到 $|S-S_M|\\le\\sum_{n>M}|a_n|<\\varepsilon$。故重排部分和与 $S$ 的距离小于 $2\\varepsilon$，从而趋于 $S$。∎"
      ].join('\n'),
      note: "绝对值级数的非负项比较控制任意有限尾项。"
    },
    {
      id: 'imp.riemann-rearrangement',
      kind: 'implication',
      sources: ["thm.conditional-convergence-positive-negative-parts-diverge", "thm.series-term-zero"],
      target: 'thm.riemann-rearrangement',
      title: '条件收敛 $\\implies$ 重排可以任意指定和',
      proof: [
        "由条件收敛的正负部发散定理，严格正项总和为 $+\\infty$，严格负项的相反数总和也为 $+\\infty$。这两个下标池各有无穷多个下标。由级数收敛知 $a_n\\to0$。把严格正项、严格负项、零项的下标分别按原顺序列出。每次从所在池取最早未使用的下标，每轮末尾若还有零项就取一个。去掉任一有限前缀后，两个严格符号池仍可分别把和抬升或降低任意多。",
        "",
        "**有限目标。** 给定 $s\\in\\mathbb{R}$，每轮先取正项直至部分和严格大于 $s$，再取负项直至部分和严格小于 $s$。各段有限。从第二轮起，各段至少取一项，因此两个符号池以及零项池的每个下标都恰被取一次。每次真正越界时与 $s$ 的距离不超过越界项的绝对值。越界下标互异且 $a_n\\to0$，故这些误差趋于零。相邻停点之间部分和单调，插零时不变，因此全部部分和趋于 $s$。",
        "",
        "**目标 $+\\infty$。** 第 $k$ 轮先至少取一个正项，再取正项直至和严格大于 $k$，随后恰取一个负项 $a_{j_k}$。轮末和大于 $k-|a_{j_k}|$，此下界趋于 $+\\infty$。每轮正项阶段的部分和不低于上轮轮末和，取负项后及插零时不低于本轮轮末和，故全部部分和趋于 $+\\infty$。两池每轮各取至少一项，插零规则亦耗尽零项，所以得到双射。对 $-a_n$ 作此构造得到原级数趋于 $-\\infty$ 的重排。",
        "",
        "**无扩展实极限。** 第 $k$ 轮取正项使和严格大于 $k$，再取负项使和严格小于 $-k$。两段有限且各至少取一项（初始和为零），插零规则不变，因此仍是双射。正负停点分别趋于 $+\\infty$ 和 $-\\infty$，故部分和不存在扩展实极限。∎"
      ].join('\n'),
      note: "两个符号池提供越界所需的项，通项趋零控制有限目标的误差。"
    },
    {
      id: 'imp.series-product',
      kind: 'implication',
      sources: ["thm.absolute-implies-convergent", "prop.limit-arithmetic", "thm.monotone-convergence", "prop.complex-triangle"],
      target: 'thm.series-product',
      title: "有限三角部分和与尾项估计推出 Cauchy 乘积公式",
      proof: [
        "记 $A_N=\\sum_{n=0}^N a_n$、$B_N=\\sum_{n=0}^N b_n$，以及 $U=\\sum_{n=0}^{\\infty}|a_n|$、$V=\\sum_{n=0}^{\\infty}|b_n|$。由绝对收敛蕴含收敛，$A_N\\to A$、$B_N\\to B$。实数乘积的极限由极限四则运算给出。对复数情形，把乘法展开为实部和虚部的实数乘积与和，仍由同一运算律得 $A_NB_N\\to AB$（实部与虚部的收敛等价于复数收敛，由模的上下界可见）。",
        "",
        "令 $T_N=\\sum_{k=0}^N c_k=\\sum_{m+n\\le N}a_mb_n$，这里 $m,n\\ge0$，等式只重组有限项。取 $M=\\lfloor N/2\\rfloor$。方形 $0\\le m,n\\le M$ 包含于三角形 $m+n\\le N$，其和为 $A_MB_M$。差集中每项满足 $m>M$ 或 $n>M$，故由有限三角不等式、模的乘法性与有限和分配律，",
        "",
        "$$|T_N-A_MB_M|\\le V\\sum_{m>M}|a_m|+U\\sum_{n>M}|b_n|\\longrightarrow0.$$",
        "",
        "因为 $A_MB_M\\to AB$，所以 $T_N\\to AB$。另有",
        "",
        "$$\\sum_{k=0}^N|c_k|\\le \\sum_{m+n\\le N}|a_m b_n|\\le \\left(\\sum_{m=0}^N|a_m|\\right)\\left(\\sum_{n=0}^N|b_n|\\right)\\le UV.$$",
        "",
        "各非负绝对值级数的部分和分别以其和为上界。上式表明卷积系数的绝对值部分和非递减且有上界，由单调有界定理收敛。∎"
      ].join('\n'),
      note: "三角部分和与内接方形部分和之差由两列绝对值级数的尾和控制。"
    },
    {
      id: 'imp.kummer-ratio',
      kind: 'implication',
      sources: ['thm.kummer'],
      target: 'thm.ratio-test',
      title: '比值判别法：Kummer 取 $c_n=1$',
      proof: [
        '在 Kummer 判别法（`thm.kummer`）中取 $c_n=1$。则 $K_n=\\frac{a_n}{a_{n+1}}-1\\to q-1$。',
        '$q>1$：$\\liminf K_n=q-1>0$，由 Kummer 的收敛支得 $\\sum a_n$ 收敛。',
        '$q<1$：$K_n\\to q-1<0$，故最终 $K_n\\le0$；又 $\\sum 1/c_n=\\sum1$ 发散，由 Kummer 的发散支得发散。',
        '$q=1$：$K_n\\to0$，Kummer 两支都不适用（$\\sum1/n$ 与 $\\sum1/n^2$ 都是 $q=1$ 而敛散不同）。$\\blacksquare$'
      ].join('\n')
    },
    {
      id: 'def-link.ratio-series',
      kind: 'definition',
      definition: 'def.series',
      usedBy: 'thm.ratio-test',
      note: '比值判别法判的是正项级数的收敛性。' },
    {
      id: 'imp.kummer-raabe',
      kind: 'implication',
      sources: ['thm.kummer'],
      target: 'thm.raabe-test',
      title: 'Raabe 判别法：Kummer 取 $c_n=n$',
      proof: "在 Kummer 判别法中取 $c_n=n$。则\n$$K_n=n\\frac{a_n}{a_{n+1}}-(n+1)=n\\Bigl(\\frac{a_n}{a_{n+1}}-1\\Bigr)-1\\to R-1 .$$\n$R>1$：$\\liminf K_n=R-1>0$，由收敛支得收敛；且 $\\sum1/c_n=\\sum1/n$ 发散，符合 Kummer 的假设（收敛支只需要 $c_n>0$，此处仍可用）。\n$R<1$：$K_n\\to R-1<0$，最终 $K_n\\le0$；$\\sum1/n$ 发散，由发散支得发散。\n$R=1$：调和级数发散；$\\sum_{n\\ge2}1/(n(\\log n)^2)$ 由积分判别收敛，且两者均有 $R=1$。后一例可由 $\\log(n+1)/\\log n=1+O(1/(n\\log n))$ 验证。故无结论。$\\blacksquare$"
    },
    {
      id: 'imp.kummer-gauss',
      kind: 'implication',
      sources: ['thm.raabe-test', 'thm.p-series'],
      target: 'thm.gauss-test',
      title: 'Gauss 判别法：由 Raabe 处理 $\\mu\\ne1$，$\\mu=1$ 单独比较',
      proof: [
        '设 $\\frac{a_n}{a_{n+1}}=1+\\frac{\\mu}{n}+O(n^{-1-\\delta})$，$\\delta>0$。',
        '$\\mu\\ne1$：Raabe 量 $n\\bigl(\\frac{a_n}{a_{n+1}}-1\\bigr)=\\mu+O(n^{-\\delta})\\to\\mu$，故 $\\mu>1$ 收敛、$\\mu<1$ 发散（`thm.raabe-test`）。',
        '$\\mu=1$：令 $b_n=na_n>0$。由展开',
        '$$\\frac{b_n}{b_{n+1}}=\\frac{n}{n+1}\\Bigl(1+\\frac1n+O(n^{-1-\\delta})\\Bigr)=1+O(n^{-1-\\delta}).$$',
        '因为 $\\sum n^{-1-\\delta}<\\infty$，无穷乘积 $\\prod b_n/b_{n+1}$ 收敛到正数，故 $b_n\\to b>0$，即 $a_n\\sim b/n$。由 $p$-级数 $p=1$ 发散（`thm.p-series`）得 $\\sum a_n$ 发散。$\\blacksquare$'
      ].join('\n')
    },
    {
      id: 'imp.kummer-bertrand',
      kind: 'implication',
      sources: ['thm.kummer', 'thm.integral-test', 'def.log-function'],
      target: 'thm.bertrand-test',
      title: 'Bertrand 判别法：Kummer 取 $c_n=n\\log n$',
      proof: [
        '设 $\\frac{a_n}{a_{n+1}}=1+\\frac1n+\\frac{\\beta}{n\\log n}+o\\bigl(\\frac1{n\\log n}\\bigr)$，取 $c_n=n\\log n$（$n\\ge2$）。则',
        '$$K_n=n\\log n\\cdot\\frac{a_n}{a_{n+1}}-(n+1)\\log(n+1).$$',
        '把 $(n+1)\\log(n+1)=n\\log n+\\log n+1+O(1/n)$ 与 $n\\log n\\cdot\\frac{a_n}{a_{n+1}}=n\\log n+\\log n+\\beta+o(1)$ 相减，得 $K_n=\\beta-1+o(1)$。',
        '$\\beta>1$：$\\liminf K_n>0$，由 Kummer 收敛支得收敛（收敛支不需要 $\\sum1/c_n$ 的条件）。',
        '$\\beta<1$：最终 $K_n\\le0$；又 $\\sum1/(n\\log n)$ 发散（`thm.integral-test`，$\\int_2^{N}\\frac{dx}{x\\log x}=\\log\\log N$），由发散支得发散。',
        '$\\beta=1$：$K_n\\to0$，两个例子 $\\sum1/(n\\log n)$ 与 $\\sum1/(n\\log n(\\log\\log n)^2)$ 都满足 $\\beta=1$ 而敛散不同，故无结论。$\\blacksquare$'
      ].join('\n')
    },
    {
      id: 'def-link.bern-power',
      kind: 'definition',
      definition: 'def.power-series',
      usedBy: 'def.bernoulli-number',
      note: 'Bernoulli 数的生成函数 $t/(e^t-1)$ 是形式幂级数；解析上它在 $|t|<2\\pi$ 内收敛。' },
    {
      id: 'def-link.bern-exp',
      kind: 'definition',
      definition: 'def.exp-function',
      usedBy: 'def.bernoulli-number',
      note: '生成函数的分母 $e^t-1$ 用指数函数。' },
    {
      id: 'def-link.bern-euler',
      kind: 'definition',
      definition: 'def.bernoulli-number',
      usedBy: 'thm.euler-maclaurin',
      note: 'Euler–Maclaurin 的修正项系数是 Bernoulli 数 $B_{2r}/(2r)!$。' },
    {
      id: 'imp.euler-maclaurin',
      kind: 'implication',
      sources: ['def.bernoulli-number', 'prop.integration-by-parts', 'def.riemann-integrable'],
      target: 'thm.euler-maclaurin',
      title: 'Euler–Maclaurin 公式：逐区间分部积分再望远镜',
      proof: [
        '记 $P_n(x)=B_n(\\{x\\})$（周期 Bernoulli 多项式），则 $P_1(x)=\\{x\\}-\\frac12$，且对 $n\\ge2$，$P_n\'=nP_{n-1}$（整数点外），$P_n$ 在整数点连续。',
        '**第一步**：在 $[k,k+1]$ 上分部积分（`prop.integration-by-parts`，$f\\in C^{2m}$ 故可积），',
        '$$\\int_k^{k+1}P_1(x)f\'(x)\\,dx=\\Bigl[P_1f\\Bigr]_k^{k+1}-\\int_k^{k+1}P_1\'f=\\frac{f(k+1)+f(k)}{2}-\\int_k^{k+1}f .$$',
        '（$P_1$ 在整数点的跳跃贡献恰为端点值。）移项得',
        '$$f(k)=\\int_k^{k+1}f(x)\\,dx+\\frac{f(k)-f(k+1)}{2}+\\int_k^{k+1}P_1(x)f\'(x)\\,dx .$$',
        '**第二步**：对 $k=a,\\ldots,b-1$ 求和，左端加 $f(b)$ 后得',
        '$$\\sum_{k=a}^{b}f(k)=\\int_a^bf(x)\\,dx+\\frac{f(a)+f(b)}{2}+\\int_a^bP_1(x)f\'(x)\\,dx .$$',
        '**第三步（归纳）**：设已有 $\\int_a^bP_{2r-1}f^{(2r-1)}=\\frac{B_{2r}}{(2r)!}\\bigl(f^{(2r-1)}(b)-f^{(2r-1)}(a)\\bigr)-\\int_a^b\\frac{P_{2r}}{(2r)!}f^{(2r)}$。用 $P_{2r}\'=2rP_{2r-1}$ 与 $P_{2r}$ 在整数点连续，逐区间分部积分并求和，边界项只剩 $a,b$ 两端，得 $2r$ 阶项与下一阶余项。归纳到 $2m$ 即得公式与余项。',
        '**$m=1$ 检验**：$f=x^2$、$[0,2]$：左端 $0+1+4=5$；右端 $\\frac83+2+\\frac1{12}(4-0)=5$，$R_1=-\\int_0^2\\frac{P_2}{2}\\cdot2\\,dx=0$（$P_2$ 在一个周期上积分为零）。$\\blacksquare$'
      ].join('\n')
    },
    {
      id: 'def-link.em-derivative',
      kind: 'definition',
      definition: 'def.derivative',
      usedBy: 'thm.euler-maclaurin',
      note: '公式中的 $f^{(2r-1)}$ 是普通高阶导数。' },
    {
      id: 'imp.abel-summation',
      kind: 'implication',
      sources: ['def.series', 'thm.cauchy-criterion-series'],
      target: 'lem.abel-summation',
      title: 'Abel 分部求和与 Dirichlet 判别法',
      proof: [
        '**恒等式**：由 $a_k=A_k-A_{k-1}$（$A_0=0$），',
        '$$\\sum_{k=1}^{n}a_kb_k=\\sum_{k=1}^{n}(A_k-A_{k-1})b_k=\\sum_{k=1}^{n}A_kb_k-\\sum_{k=1}^{n-1}A_kb_{k+1}=A_nb_n-\\sum_{k=1}^{n-1}A_k(b_{k+1}-b_k).$$',
        '**Dirichlet 判别法**：设 $|A_n|\\le M$、$b_n\\downarrow0$。对 $n>m$，',
        '$$\\sum_{k=m+1}^{n}a_kb_k=A_nb_n-A_mb_m+\\sum_{k=m+1}^{n-1}A_k(b_k-b_{k+1}),$$',
        '故',
        '$$\\Bigl|\\sum_{k=m+1}^{n}a_kb_k\\Bigr|\\le M\\Bigl(b_n+b_m+\\sum_{k=m+1}^{n-1}(b_k-b_{k+1})\\Bigr)\\le3Mb_{m+1}\\to0\\qquad(m\\to\\infty).$$',
        '由 Cauchy 准则（`thm.cauchy-criterion-series`）得 $\\sum a_nb_n$ 收敛。$\\blacksquare$'
      ].join('\n')
    },
    { id: 'dep.sym-complex-def-absolute-convergence', kind: 'definition', definition: 'def.complex', usedBy: 'def.absolute-convergence', note: '陈述以复数 $\\mathbb{C}$ 为对象（符号依赖）' }
  ]
});
