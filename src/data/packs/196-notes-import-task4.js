/* Task 4 notes import: new nodes/edges. English is draft; mathematics awaits independent certification (docs/STATUS.md). */
window.MG = window.MG || {};
(window.MG.packs = window.MG.packs || []).push({
  "name": "笔记导入：Task 4 第一批",
  "nodes": [
    {
      "id": "def.infinite-product",
      "cluster": "analysis.series",
      "type": "definition",
      "label": "无穷乘积的收敛",
      "title": "无穷乘积的收敛",
      "regions": [
        "analysis"
      ],
      "tags": [],
      "statement": "对实数列 $(u_n)_{n\\ge1}$，令 $P_n=\\prod_{k=1}^n u_k$。称无穷乘积 $\\prod_{n\\ge1}u_n$ 收敛，当且仅当 $P_n$ 收敛到非零实数。"
    },
    {
      "id": "thm.product-necessary",
      "cluster": "analysis.series",
      "type": "theorem",
      "label": "无穷乘积收敛的必要条件",
      "title": "无穷乘积收敛的必要条件",
      "regions": [
        "analysis"
      ],
      "tags": [],
      "statement": "若实无穷乘积 $\\prod_{n\\ge1}u_n$ 收敛，则所有 $u_n\\ne0$，$u_n\\to1$，且 $\\lim_{k\\to\\infty}\\prod_{n=k}^\\infty u_n=1$。"
    },
    {
      "id": "thm.product-log",
      "cluster": "analysis.series",
      "type": "theorem",
      "label": "正项无穷乘积的对数判据",
      "title": "正项无穷乘积的对数判据",
      "regions": [
        "analysis"
      ],
      "tags": [],
      "statement": "设 $u_n>0$。无穷乘积 $\\prod_{n\\ge1}u_n$ 收敛当且仅当实级数 $\\sum_{n\\ge1}\\log u_n$ 收敛。"
    },
    {
      "id": "thm.positive-product",
      "cluster": "analysis.series",
      "type": "theorem",
      "label": "非负增量无穷乘积判据",
      "title": "非负增量无穷乘积判据",
      "regions": [
        "analysis"
      ],
      "tags": [],
      "statement": "设 $\\alpha_n\\ge0$。则 $\\prod_{n\\ge1}(1+\\alpha_n)$ 收敛当且仅当 $\\sum_{n\\ge1}\\alpha_n$ 收敛。"
    },
    {
      "id": "def.simple-module",
      "cluster": "hom.module",
      "type": "definition",
      "label": "单模",
      "title": "单模",
      "regions": [
        "homology"
      ],
      "tags": [],
      "statement": "设 $R$ 为含幺环，$M$ 为含幺左 $R$-模。若 $M\\ne0$ 且其仅有子模 $0$ 与 $M$，则称 $M$ 为单模。"
    },
    {
      "id": "def.semisimple-module",
      "cluster": "hom.module",
      "type": "definition",
      "label": "半单模",
      "title": "半单模",
      "regions": [
        "homology"
      ],
      "tags": [],
      "statement": "设 $R$ 为含幺环，$M$ 为含幺左 $R$-模。若 $M$ 是其所有单子模之和，则称 $M$ 为半单模（允许零模）。"
    },
    {
      "id": "lem.finite-domain-field",
      "cluster": "algebra.rings",
      "type": "lemma",
      "label": "有限整环是域",
      "title": "有限整环是域",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "任意有限整环均为域。"
    },
    {
      "id": "thm.burnside",
      "cluster": "algebra.group-action",
      "type": "theorem",
      "label": "Burnside 计数引理",
      "title": "Burnside 计数引理",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设有限群 $G$ 作用于有限集合 $X$，则 $|X/G|=\\frac1{|G|}\\sum_{g\\in G}|\\{x\\in X:gx=x\\}|$。"
    },
    {
      "id": "thm.finite-field-galois",
      "cluster": "algebra.galois",
      "type": "theorem",
      "label": "有限域扩张的 Galois 群",
      "title": "有限域扩张的 Galois 群",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设 $q$ 为素数幂，$n\\ge1$，将 $\\mathbb F_q$ 视为 $\\mathbb F_{q^n}$ 中唯一的 $q$ 元子域。则 $\\operatorname{Gal}(\\mathbb F_{q^n}/\\mathbb F_q)$ 是由 $x\\mapsto x^q$ 生成的 $n$ 阶循环群。"
    },
    {
      "id": "def.noetherian-ring",
      "cluster": "algebra.rings",
      "type": "definition",
      "label": "Noether 环",
      "title": "Noether 环",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "含单位交换环 $R$ 称为 Noether 环，若其每个理想均有限生成。"
    },
    {
      "id": "prop.noetherian-acc",
      "cluster": "algebra.rings",
      "type": "proposition",
      "label": "Noether 环的升链判据",
      "title": "Noether 环的升链判据",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "含单位交换环 $R$ 为 Noether 环当且仅当每个理想升链 $I_1\\subseteq I_2\\subseteq\\cdots$ 最终稳定。"
    },
    {
      "id": "lem.field-hom-injective",
      "cluster": "algebra.galois",
      "type": "lemma",
      "label": "保单位域同态为单射",
      "title": "保单位域同态为单射",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "任意保单位域同态 $\\varphi:F\\to K$ 均为单射。"
    },
    {
      "id": "def.cyclic-extension",
      "cluster": "algebra.galois",
      "type": "definition",
      "label": "循环扩张",
      "title": "循环扩张",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "有限 Galois 扩张 $K/F$ 称为循环扩张，若 $\\operatorname{Gal}(K/F)$ 为循环群。"
    },
    {
      "id": "prop.prime-preimage",
      "cluster": "algebra.rings",
      "type": "proposition",
      "label": "素理想的逆像",
      "title": "素理想的逆像",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设 $\\varphi:R\\to S$ 为含单位交换环之间的保单位同态。若 $\\mathfrak q\\subset S$ 为素理想，则 $\\varphi^{-1}(\\mathfrak q)$ 为 $R$ 的素理想。"
    },
    {
      "id": "prop.pid-prime-maximal",
      "cluster": "algebra.rings",
      "type": "proposition",
      "label": "PID 的非零素理想是极大理想",
      "title": "PID 的非零素理想是极大理想",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设 $R$ 为主理想整环。则 $R$ 的任意非零素理想都是极大理想。"
    },
    {
      "id": "cor.tensor-quotient",
      "cluster": "hom.module",
      "type": "corollary",
      "label": "商环与模的张量积",
      "title": "商环与模的张量积",
      "regions": [
        "homology"
      ],
      "tags": [],
      "statement": "设 $R$ 为含幺交换环，$I$ 为理想，$M$ 为 $R$-模。记 $IM$ 为所有有限和 $\\sum_j i_jm_j$ 构成的子模。存在关于 $M$ 自然的 $R$-模同构 $(R/I)\\otimes_R M\\cong M/IM$。"
    },
    {
      "id": "def.abelian-extension",
      "cluster": "algebra.galois",
      "type": "definition",
      "label": "Abel 扩张",
      "title": "Abel 扩张",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "有限 Galois 扩张 $K/F$ 称为 Abel 扩张，若其 Galois 群为 Abel 群。"
    },
    {
      "id": "def.generated-field",
      "cluster": "algebra.galois",
      "type": "definition",
      "label": "生成的中间域",
      "title": "生成的中间域",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设 $K/F$ 为域扩张，$\\alpha_1,\\ldots,\\alpha_n\\in K$。$F(\\alpha_1,\\ldots,\\alpha_n)$ 表示 $K$ 中包含 $F$ 与这些元素的最小子域。"
    },
    {
      "id": "thm.finite-extension-characterization",
      "cluster": "algebra.galois",
      "type": "theorem",
      "label": "有限扩张的刻画",
      "title": "有限扩张的刻画",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "域扩张 $K/F$ 有限当且仅当其为有限生成的代数扩张。"
    },
    {
      "id": "lem.minimal-polynomial-base-change",
      "cluster": "algebra.galois",
      "type": "lemma",
      "label": "扩大基域后的极小多项式",
      "title": "扩大基域后的极小多项式",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设 $F\\subseteq E\\subseteq K$ 为域，$\\alpha\\in K$ 在 $F$ 上代数，则 $\\alpha$ 在 $E$ 上代数，且 $m_{\\alpha,E}\\mid m_{\\alpha,F}$ 于 $E[X]$，特别地 $[E(\\alpha):E]\\le[F(\\alpha):F]$。"
    },
    {
      "id": "def.compositum",
      "cluster": "algebra.galois",
      "type": "definition",
      "label": "复合域",
      "title": "复合域",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设 $K_1,K_2$ 是域扩张 $K/F$ 的中间域。复合域 $K_1K_2$ 是 $K$ 中包含 $K_1,K_2$ 的最小子域。"
    },
    {
      "id": "cor.compositum-degree",
      "cluster": "algebra.galois",
      "type": "corollary",
      "label": "有限复合域的次数上界",
      "title": "有限复合域的次数上界",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设 $K_1,K_2$ 为共同扩张 $K/F$ 的有限中间扩张，则 $[K_1K_2:F]\\le[K_1:F][K_2:F]$。"
    },
    {
      "id": "cor.algebraic-elements-closed",
      "cluster": "algebra.galois",
      "type": "corollary",
      "label": "代数元对四则运算封闭",
      "title": "代数元对四则运算封闭",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设 $K/F$ 为域扩张，$\\alpha,\\beta\\in K$ 在 $F$ 上代数。则 $\\alpha\\pm\\beta,\\alpha\\beta$ 在 $F$ 上代数；若 $\\beta\\ne0$，则 $\\alpha/\\beta$ 亦在 $F$ 上代数。"
    },
    {
      "id": "def.relative-algebraic-closure",
      "cluster": "algebra.galois",
      "type": "definition",
      "label": "相对代数闭包",
      "title": "相对代数闭包",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设 $K/F$ 为域扩张。$K$ 中在 $F$ 上代数的元素组成的集合称为 $F$ 在 $K$ 中的相对代数闭包。"
    },
    {
      "id": "prop.algebraic-transitivity",
      "cluster": "algebra.galois",
      "type": "proposition",
      "label": "代数扩张的传递性",
      "title": "代数扩张的传递性",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设 $F\\subseteq E\\subseteq K$ 为域，若 $K/E$ 与 $E/F$ 都是代数扩张，则 $K/F$ 是代数扩张。"
    },
    {
      "id": "cor.normal-upstairs",
      "cluster": "algebra.galois",
      "type": "corollary",
      "label": "正规扩张扩大基域仍正规",
      "title": "正规扩张扩大基域仍正规",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设 $K/F$ 为有限正规扩张，$E$ 为中间域，则 $K/E$ 正规。"
    },
    {
      "id": "lem.splitting-field-same-ambient",
      "cluster": "algebra.galois",
      "type": "lemma",
      "label": "共同扩张内分裂域唯一",
      "title": "共同扩张内分裂域唯一",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设 $K/F$ 为域扩张，$f\\in F[X]$ 非常数。若中间域 $E,E^{\\prime}$ 都是 $f$ 在 $F$ 上的分裂域，则 $E=E^{\\prime}$。"
    },
    {
      "id": "thm.series-term-zero",
      "cluster": "analysis.series",
      "type": "theorem",
      "label": "级数收敛的必要条件",
      "title": "级数收敛的必要条件",
      "regions": [
        "analysis"
      ],
      "tags": [],
      "statement": "若实级数 $\\sum_{n\\ge1}u_n$ 收敛，则 $u_n\\to0$。"
    },
    {
      "id": "thm.series-grouping",
      "cluster": "analysis.series",
      "type": "theorem",
      "label": "收敛级数的加括号定理",
      "title": "收敛级数的加括号定理",
      "regions": [
        "analysis"
      ],
      "tags": [],
      "statement": "若实级数 $\\sum_{j\\ge1}u_j$ 收敛，取整数 $0=n_0<n_1<\\cdots$，令 $U_k=\\sum_{j=n_k+1}^{n_{k+1}}u_j$，则 $\\sum_{k\\ge0}U_k$ 收敛且与原级数同和。"
    },
    {
      "id": "thm.normal-splitting",
      "cluster": "algebra.galois",
      "type": "theorem",
      "label": "有限正规扩张的分裂域刻画",
      "title": "有限正规扩张的分裂域刻画",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "有限域扩张 $K/F$ 正规当且仅当 $K$ 是某个非零多项式 $f\\in F[X]$ 在 $F$ 上的分裂域。"
    },
    {
      "id": "def.perfect-positive-char",
      "cluster": "algebra.galois",
      "type": "definition",
      "label": "正特征完全域",
      "title": "正特征完全域",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设域 $F$ 的特征为素数 $p>0$。若 Frobenius 同态 $x\\mapsto x^p$ 满射，则称 $F$ 为完全域。"
    },
    {
      "id": "thm.multiple-root-gcd",
      "cluster": "algebra.galois",
      "type": "theorem",
      "label": "重根的最大公因式判据",
      "title": "重根的最大公因式判据",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设 $F$ 为域且 $0\\ne f\\in F[X]$。则 $f$ 在分裂域中有重根当且仅当 $\\gcd(f,f^{\\prime})\\ne1$，其中最大公因式取首一形式。"
    },
    {
      "id": "cor.irreducible-inseparable",
      "cluster": "algebra.galois",
      "type": "corollary",
      "label": "不可约多项式的重根判据",
      "title": "不可约多项式的重根判据",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设 $F$ 为域，$f\\in F[X]$ 为非常数不可约多项式。则 $f$ 有重根当且仅当其形式导数 $f^{\\prime}=0$。"
    },
    {
      "id": "def.separable-element",
      "cluster": "algebra.galois",
      "type": "definition",
      "label": "可分代数元",
      "title": "可分代数元",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设 $K/F$ 为域扩张，$\\alpha\\in K$ 在 $F$ 上代数。若其在 $F$ 上的极小多项式在分裂域中无重根，则称 $\\alpha$ 在 $F$ 上可分。"
    },
    {
      "id": "thm.finite-field-existence",
      "cluster": "algebra.galois",
      "type": "theorem",
      "label": "有限域的存在与唯一性",
      "title": "有限域的存在与唯一性",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "对每个素数 $p$ 与整数 $n\\ge1$，存在唯一到同构的 $p^n$ 元域 $\\mathbb F_{p^n}$；它是 $X^{p^n}-X$ 在 $\\mathbb F_p$ 上的分裂域。"
    },
    {
      "id": "thm.finite-field-cardinality",
      "cluster": "algebra.galois",
      "type": "theorem",
      "label": "有限域的元素个数",
      "title": "有限域的元素个数",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "若 $F$ 为有限域，则 $\\operatorname{char}F=p$ 为素数，且 $|F|=p^{[F:\\mathbb F_p]}$。 更一般地，若 $E/F$ 为有限域扩张（$F,E$ 均为有限域），则 $|E|=|F|^{[E:F]}$。"
    },
    {
      "id": "cor.finite-field-separable",
      "cluster": "algebra.galois",
      "type": "corollary",
      "label": "有限域扩张可分",
      "title": "有限域扩张可分",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "有限域之间的有限扩张都是可分扩张。"
    },
    {
      "id": "thm.finite-field-subfield",
      "cluster": "algebra.galois",
      "type": "theorem",
      "label": "有限域的子域判据",
      "title": "有限域的子域判据",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设 $p$ 为素数，$m,n\\ge1$。存在保单位域嵌入 $\\mathbb F_{p^m}\\hookrightarrow\\mathbb F_{p^n}$ 当且仅当 $m\\mid n$；此时像为唯一的 $p^m$ 元子域。"
    },
    {
      "id": "def.absolute-value",
      "cluster": "number.basic",
      "type": "definition",
      "label": "域上的绝对值",
      "title": "域上的绝对值",
      "regions": [
        "number"
      ],
      "tags": [],
      "statement": "设 $F$ 为域。函数 $|\\cdot|:F\\to\\mathbb R_{\\ge0}$ 称为绝对值，若 $|x|=0\\iff x=0$，$|xy|=|x||y|$，且 $|x+y|\\le |x|+|y|$。"
    },
    {
      "id": "def.nonarch-absolute-value",
      "cluster": "number.basic",
      "type": "definition",
      "label": "非 Archimedes 绝对值",
      "title": "非 Archimedes 绝对值",
      "regions": [
        "number"
      ],
      "tags": [],
      "statement": "若域上的绝对值满足 $|x+y|\\le\\max\\{|x|,|y|\\}$，则称其为非 Archimedes 绝对值。"
    },
    {
      "id": "def.p-adic-valuation",
      "cluster": "number.basic",
      "type": "definition",
      "label": "有理数上的 p 进赋值",
      "title": "有理数上的 p 进赋值",
      "regions": [
        "number"
      ],
      "tags": [],
      "statement": "固定素数 $p$。定义 $v_p(0)=+\\infty$；对于非零有理数 $x=p^m a/b$，其中 $m\\in\\mathbb Z$，$a,b\\in\\mathbb Z$ 且 $p\\nmid ab$，令 $v_p(x)=m$。"
    },
    {
      "id": "lem.valuation-laws",
      "cluster": "number.basic",
      "type": "lemma",
      "label": "p 进赋值的基本性质",
      "title": "p 进赋值的基本性质",
      "regions": [
        "number"
      ],
      "tags": [],
      "statement": "对有理数 $x,y$，$v_p(xy)=v_p(x)+v_p(y)$ 且 $v_p(x+y)\\ge\\min\\{v_p(x),v_p(y)\\}$，采用 $+\\infty$ 的通常约定。"
    },
    {
      "id": "def.p-adic-absolute-value",
      "cluster": "number.basic",
      "type": "definition",
      "label": "p 进绝对值",
      "title": "p 进绝对值",
      "regions": [
        "number"
      ],
      "tags": [],
      "statement": "固定素数 $p$。对 $x\\in\\mathbb Q$ 定义 $|0|_p=0$，且 $x\\ne0$ 时 $|x|_p=p^{-v_p(x)}$。"
    },
    {
      "id": "prop.p-adic-nonarch",
      "cluster": "number.basic",
      "type": "proposition",
      "label": "p 进绝对值为非 Archimedes 绝对值",
      "title": "p 进绝对值为非 Archimedes 绝对值",
      "regions": [
        "number"
      ],
      "tags": [],
      "statement": "有理数域上的 $p$ 进绝对值 $|\\cdot|_p$ 是非 Archimedes 绝对值。"
    },
    {
      "id": "def.p-adic-field",
      "cluster": "number.basic",
      "type": "definition",
      "label": "p 进数域",
      "title": "p 进数域",
      "regions": [
        "number"
      ],
      "tags": [],
      "statement": "固定素数 $p$。$\\mathbb Q_p$ 是 $\\mathbb Q$ 关于距离 $d_p(x,y)=|x-y|_p$ 的完备化。"
    },
    {
      "id": "def.p-adic-integers",
      "cluster": "number.basic",
      "type": "definition",
      "label": "p 进整数环",
      "title": "p 进整数环",
      "regions": [
        "number"
      ],
      "tags": [],
      "statement": "定义 $\\mathbb Z_p$ 为 $\\mathbb Z$ 在 $\\mathbb Q_p$ 中的闭包。"
    },
    {
      "id": "prop.p-adic-integer-ball",
      "cluster": "number.basic",
      "type": "proposition",
      "label": "p 进整数的单位闭球刻画",
      "title": "p 进整数的单位闭球刻画",
      "regions": [
        "number"
      ],
      "tags": [],
      "statement": "对于延拓到 $\\mathbb Q_p$ 的 $p$ 进绝对值，有 $\\mathbb Z_p=\\{x\\in\\mathbb Q_p:|x|_p\\le1\\}$。"
    },
    {
      "id": "cor.p-adic-fraction-field",
      "cluster": "number.basic",
      "type": "corollary",
      "label": "p 进整数环的分式域",
      "title": "p 进整数环的分式域",
      "regions": [
        "number"
      ],
      "tags": [],
      "statement": "自然嵌入 $\\mathbb Z_p\\subseteq\\mathbb Q_p$ 诱导 $\\operatorname{Frac}(\\mathbb Z_p)\\cong\\mathbb Q_p$。"
    },
    {
      "id": "cor.p-adic-units",
      "cluster": "number.basic",
      "type": "corollary",
      "label": "p 进整数的单位",
      "title": "p 进整数的单位",
      "regions": [
        "number"
      ],
      "tags": [],
      "statement": "$\\mathbb Z_p^\\times=\\{x\\in\\mathbb Q_p:|x|_p=1\\}$。"
    },
    {
      "id": "thm.p-adic-compact",
      "cluster": "number.basic",
      "type": "theorem",
      "label": "p 进整数环紧致",
      "title": "p 进整数环紧致",
      "regions": [
        "number"
      ],
      "tags": [],
      "statement": "对于 $p$ 进拓扑，$\\mathbb Z_p$ 是紧致空间。"
    },
    {
      "id": "def.annihilator-element",
      "cluster": "hom.module",
      "type": "definition",
      "label": "模元素的零化子",
      "title": "模元素的零化子",
      "regions": [
        "homology"
      ],
      "tags": [],
      "statement": "设 $R$ 为含幺环，$M$ 为左 $R$-模，$m\\in M$。定义 $\\operatorname{Ann}_R(m)=\\{r\\in R:rm=0\\}$，称为 $m$ 的零化子。"
    },
    {
      "id": "def.torsion-element",
      "cluster": "hom.module",
      "type": "definition",
      "label": "挠元",
      "title": "挠元",
      "regions": [
        "homology"
      ],
      "tags": [],
      "statement": "设 $R$ 为交换整环，$M$ 为 $R$-模。若存在非零 $r\\in R$ 使 $rm=0$，则称 $m\\in M$ 为挠元。"
    },
    {
      "id": "lem.group-hom-injective",
      "cluster": "algebra.group-action",
      "type": "lemma",
      "label": "群同态的单射判据",
      "title": "群同态的单射判据",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设 $\\varphi:G\\to H$ 为群同态，则 $\\varphi$ 单射当且仅当 $\\ker\\varphi=\\{e_G\\}$。"
    },
    {
      "id": "thm.second-group-iso",
      "cluster": "algebra.group-action",
      "type": "theorem",
      "label": "群的第二同构定理",
      "title": "群的第二同构定理",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设 $A\\le G$，$B\\triangleleft G$。则 $AB\\le G$，$B\\triangleleft AB$，$A\\cap B\\triangleleft A$，且 $AB/B\\cong A/(A\\cap B)$。"
    },
    {
      "id": "thm.simple-algebraic-degree",
      "cluster": "algebra.galois",
      "type": "theorem",
      "label": "单生成代数扩张的次数公式",
      "title": "单生成代数扩张的次数公式",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "若 $\\alpha$ 在 $F$ 上代数，$m=m_{\\alpha,F}$ 为首一极小多项式，则 $[F(\\alpha):F]=\\deg m$。"
    },
    {
      "id": "thm.tower-degree",
      "cluster": "algebra.galois",
      "type": "theorem",
      "label": "有限扩张的塔式次数公式",
      "title": "有限扩张的塔式次数公式",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "若 $F\\subseteq E\\subseteq K$ 且 $E/F,K/E$ 有限，则 $[K:F]=[K:E][E:F]$。"
    },
    {
      "id": "thm.p-adic-completion",
      "cluster": "number.basic",
      "type": "theorem",
      "label": "p 进完备化的域结构及绝对值延拓",
      "title": "p 进完备化的域结构及绝对值延拓",
      "regions": [
        "number"
      ],
      "tags": [],
      "statement": "$\\mathbb Q$ 关于 $d_p(x,y)=|x-y|_p$ 的度量完备化具有唯一延拓有理数域运算的拓扑域结构，$p$ 进绝对值延拓为乘法非 Archimedes 绝对值。"
    },
    {
      "id": "prop.relative-algebraic-closure-field",
      "cluster": "algebra.galois",
      "type": "proposition",
      "label": "相对代数闭包是中间域",
      "title": "相对代数闭包是中间域",
      "regions": [
        "algebra"
      ],
      "tags": [],
      "statement": "设 $K/F$ 为域扩张。$F$ 在 $K$ 中的相对代数闭包是 $K/F$ 的中间域。"
    },
    {
      "id": "prop.p-adic-integers-ring",
      "cluster": "number.basic",
      "type": "proposition",
      "label": "p 进整数构成子环",
      "title": "p 进整数构成子环",
      "regions": [
        "number"
      ],
      "tags": [],
      "statement": "$\\mathbb Z_p$ 是 $\\mathbb Q_p$ 的含幺子环，因而是整环。"
    },
    {
      "id": "prop.annihilator-element-ideal",
      "cluster": "hom.module",
      "type": "proposition",
      "label": "元素的零化子是左理想",
      "title": "元素的零化子是左理想",
      "regions": [
        "homology"
      ],
      "tags": [],
      "statement": "设 $R$ 为含幺环，$M$ 为左 $R$-模，$m\\in M$。则 $\\operatorname{Ann}_R(m)$ 是 $R$ 的左理想。"
    }
  ],
  "edges": [
    {
      "id": "imp.mg4h1-positive-product",
      "kind": "implication",
      "sources": ["thm.product-log", "thm.product-necessary", "thm.series-term-zero", "thm.comparison-test", "def.log-function"],
      "target": "thm.positive-product",
      "title": "非负增量无穷乘积判据",
      "proof": "若 $\\sum\\alpha_n$ 收敛，由通项必要条件得 $\\alpha_n\\to0$。若 $\\prod_{n\\ge1}(1+\\alpha_n)$ 收敛，由乘积收敛的必要条件也得 $\\alpha_n\\to0$，且正项乘积的对数判据给出 $\\sum\\log(1+\\alpha_n)$ 收敛。因为 $\\log 1=0$ 且 $\\log$ 在 $1$ 的导数为 $1$，有 $\\lim_{t\\to0}\\log(1+t)/t=1$。因而对充分大的 $n$，$\\alpha_n/2\\le\\log(1+\\alpha_n)\\le2\\alpha_n$，零项也满足。两个方向均可用比较判别法，再由正项乘积的对数判据换回乘积。"
    },
    {
      "id": "imp.mg4h1-finite-domain-field",
      "kind": "implication",
      "sources": [
        "def.int-domain",
        "def.field"
      ],
      "target": "lem.finite-domain-field",
      "title": "有限整环是域",
      "proof": "取 $a\\ne0$。乘法映射 $R\\to R,\\ x\\mapsto ax$ 因无零因子而单射。有限集合上的单射为满射，故存在 $b\\in R$ 使 $ab=1$。所以每个非零元素可逆。"
    },
    {
      "id": "imp.mg4h1-field-hom-injective",
      "kind": "implication",
      "sources": [
        "lem.group-hom-injective"
      ],
      "target": "lem.field-hom-injective",
      "title": "保单位域同态为单射",
      "proof": "若 $a\\ne0$，则 $\\varphi(a)\\varphi(a^{-1})=\\varphi(1)=1$，从而 $\\varphi(a)\\ne0$。因此核为零，由加法群同态的单射判据可知 $\\varphi$ 单射。"
    },
    {
      "id": "imp.mg4h1-minimal-polynomial-base-change",
      "kind": "implication",
      "sources": [
        "thm.simple-algebraic-degree",
        "def.algebraic-element"
      ],
      "target": "lem.minimal-polynomial-base-change",
      "title": "扩大基域后的极小多项式",
      "proof": "因 $m_{\\alpha,F}\\in F[X]\\subseteq E[X]$ 且在 $\\alpha$ 处取零，$\\alpha$ 在 $E$ 上代数。由极小多项式整除所有消去多项式，$m_{\\alpha,E}\\mid m_{\\alpha,F}$。再用单生成代数扩张的次数等于极小多项式次数，得到所述不等式。"
    },
    {
      "id": "imp.mg4h1-compositum-degree",
      "kind": "implication",
      "sources": [
        "thm.rank-nullity",
        "def.vs"
      ],
      "target": "cor.compositum-degree",
      "title": "有限复合域的次数上界",
      "proof": "取 $K_1/F,K_2/F$ 的基 $(a_i),(b_j)$。在共同扩张内，所有 $a_i b_j$ 的 $F$-线性张成空间 $V$ 包含 $K_1,K_2$，且对乘法封闭，因为两个基各自的乘积仍可在各自基中展开。$V$ 是有限维含单位整环；对 $0\\ne v\\in V$，乘以 $v$ 的线性映射单射，故满射，因而 $v^{-1}\\in V$。所以 $V=K_1K_2$，其维数不超过基元素乘积的个数。"
    },
    {
      "id": "imp.mg4h1-algebraic-elements-closed",
      "kind": "implication",
      "sources": [
        "thm.simple-algebraic-degree",
        "cor.compositum-degree",
        "thm.finite-extension-characterization"
      ],
      "target": "cor.algebraic-elements-closed",
      "title": "代数元对四则运算封闭",
      "proof": "由 $\\alpha,\\beta$ 代数，$F(\\alpha),F(\\beta)$ 均为有限扩张。复合域次数上界给出 $[F(\\alpha,\\beta):F]<\\infty$。有限扩张为代数扩张，而所列四则运算结果均属于该域（除法需 $\\beta\\ne0$）。"
    },
    {
      "id": "imp.mg4h1-finite-extension-characterization",
      "kind": "implication",
      "sources": [
        "thm.simple-algebraic-degree",
        "cor.compositum-degree",
        "thm.dimension"
      ],
      "target": "thm.finite-extension-characterization",
      "title": "有限扩张的刻画",
      "proof": "若 $[K:F]=d<\\infty$，任取 $\\alpha\\in K$，$1,\\alpha,\\ldots,\\alpha^d$ 线性相关，故 $\\alpha$ 代数；任取一组 $F$-基即为有限域生成集。反之若 $K=F(\\alpha_1,\\ldots,\\alpha_n)$ 且各 $\\alpha_i$ 在 $F$ 上代数，则它们生成的单扩张有限，反复应用复合域次数上界即知 $K/F$ 有限。"
    },
    {
      "id": "imp.mg4h1-algebraic-transitivity",
      "kind": "implication",
      "sources": [
        "thm.finite-extension-characterization",
        "thm.simple-algebraic-degree",
        "thm.tower-degree"
      ],
      "target": "prop.algebraic-transitivity",
      "title": "代数扩张的传递性",
      "proof": "取 $\\alpha\\in K$，其在 $E$ 上的某个首一消去多项式的系数为 $a_0,\\ldots,a_{n-1}\\in E$。令 $L=F(a_0,\\ldots,a_{n-1})$。各系数在 $F$ 上代数，故 $L/F$ 有限。$\\alpha$ 在 $L$ 上代数，故 $L(\\alpha)/L$ 有限。塔式次数公式得 $L(\\alpha)/F$ 有限，故 $\\alpha$ 在 $F$ 上代数。"
    },
    {
      "id": "imp.mg4h1-normal-upstairs",
      "kind": "implication",
      "sources": [
        "thm.normal-splitting"
      ],
      "target": "cor.normal-upstairs",
      "title": "正规扩张扩大基域仍正规",
      "proof": "由正规扩张的分裂域刻画，$K$ 为某个 $f\\in F[X]$ 的分裂域。设其在 $K$ 中的根集为 $A$，则 $K=F(A)=E(A)$，所以 $K$ 亦为 $f$ 在 $E$ 上的分裂域，故 $K/E$ 正规。"
    },
    {
      "id": "imp.mg4h1-series-term-zero",
      "kind": "implication",
      "sources": [
        "prop.limit-arithmetic"
      ],
      "target": "thm.series-term-zero",
      "title": "级数收敛的必要条件",
      "proof": "记 $S_n=\\sum_{k=1}^n u_k$。若 $S_n\\to S$，则 $u_n=S_n-S_{n-1}\\to S-S=0$。"
    },
    {
      "id": "imp.mg4h1-series-grouping",
      "kind": "implication",
      "sources": [
        "def.sequence-limit"
      ],
      "target": "thm.series-grouping",
      "title": "收敛级数的加括号定理",
      "proof": "分组后的第 $m$ 个部分和为 $\\sum_{k=0}^{m-1}U_k=S_{n_m}$。它是原部分和序列的子列，故收敛到同一个极限。"
    },
    {
      "id": "imp.mg4h1-irreducible-inseparable",
      "kind": "implication",
      "sources": [
        "thm.multiple-root-gcd"
      ],
      "target": "cor.irreducible-inseparable",
      "title": "不可约多项式的重根判据",
      "proof": "由重根判据，$f$ 有重根当且仅当 $\\gcd(f,f^{\\prime})\\ne1$。因 $f$ 不可约，这等价于 $f\\mid f^{\\prime}$。而非零形式导数的次数严格低于 $\\deg f$，故等价于 $f^{\\prime}=0$。"
    },
    {
      "id": "imp.mg4h1-finite-field-separable",
      "kind": "implication",
      "sources": [
        "thm.multiple-root-gcd",
        "thm.finite-field-cardinality",
        "thm.lagrange",
        "def.algebraic-element"
      ],
      "target": "cor.finite-field-separable",
      "title": "有限域扩张可分",
      "proof": "设 $E/F$ 为有限域扩张，$|E|=p^n$ 且 $\\operatorname{char}E=p$。由 Lagrange 定理，$a^{p^n}=a$ 对每个 $a\\in E$ 成立。$X^{p^n}-X\\in F[X]$ 的导数为 $-1$，故在分裂域中无重根。每个 $a$ 在 $F$ 上的极小多项式整除该多项式，故无重根。于是 $E/F$ 可分。"
    },
    {
      "id": "imp.mg4h1-finite-field-subfield",
      "kind": "implication",
      "sources": [
        "thm.finite-field-existence",
        "thm.finite-field-cardinality",
        "thm.multiple-root-gcd",
        "thm.lagrange"
      ],
      "target": "thm.finite-field-subfield",
      "title": "有限域的子域判据",
      "proof": "若存在嵌入，$\\mathbb F_{p^n}$ 作为像域上的有限维向量空间给出 $p^n=(p^m)^d$，故 $m\\mid n$。反之若 $m\\mid n$，则 $p^m-1\\mid p^n-1$，由 $T^a-1\\mid T^b-1$（$a\\mid b$）得 $X^{p^m}-X\\mid X^{p^n}-X$。前者在 $\\mathbb F_{p^n}$ 中分裂且导数为 $-1$，故有恰 $p^m$ 个互异根。根集是 $x\\mapsto x^{p^m}$ 的固定点，包含0、1并对四则封闭（除数非零），因而为子域。有限域唯一性给它与 $\\mathbb F_{p^m}$ 的同构，从而给出嵌入。任何 $p^m$ 元子域的元素由 Lagrange 定理都属于该根集，故像唯一。"
    },
    {
      "id": "imp.mg4h1-p-adic-fraction-field",
      "kind": "implication",
      "sources": [
        "prop.p-adic-integer-ball",
        "thm.p-adic-completion",
        "prop.p-adic-integers-ring",
        "def.field-of-fractions"
      ],
      "target": "cor.p-adic-fraction-field",
      "title": "p 进整数环的分式域",
      "proof": "对任意 $x\\in\\mathbb Q_p^\\times$，若 $|x|_p\\le1$，则 $x\\in\\mathbb Z_p$；否则 $|x^{-1}|_p<1$，于是 $x^{-1}\\in\\mathbb Z_p\\setminus\\{0\\}$，且 $x=1/x^{-1}$。零也在分式域中，故结论成立。"
    },
    {
      "id": "imp.mg4h1-burnside",
      "kind": "implication",
      "sources": [
        "thm.orbit-stabilizer"
      ],
      "target": "thm.burnside",
      "title": "Burnside 计数引理",
      "proof": "计数集合 $A=\\{(g,x)\\in G\\times X:gx=x\\}$。按 $g$ 求和得 $|A|=\\sum_g|X^g|$；按 $x$ 求和得 $|A|=\\sum_x|G_x|$。轨道稳定子定理给出每一轨道 $O$ 上 $\\sum_{x\\in O}|G_x|=|O|\\cdot |G|/|O|=|G|$，故 $|A|=|X/G|\\,|G|$。"
    },
    {
      "id": "imp.mg4h1-group-hom-injective",
      "kind": "implication",
      "sources": [
        "def.group-hom"
      ],
      "target": "lem.group-hom-injective",
      "title": "群同态的单射判据",
      "proof": "若 $\\varphi$ 单射，则 $\\varphi(g)=e_H=\\varphi(e_G)$ 蕴含 $g=e_G$。反之若核平凡且 $\\varphi(g)=\\varphi(h)$，则 $\\varphi(h^{-1}g)=e_H$，故 $h^{-1}g=e_G$，从而 $g=h$。"
    },
    {
      "id": "imp.mg4h1-p-adic-nonarch",
      "kind": "implication",
      "sources": [
        "lem.valuation-laws"
      ],
      "target": "prop.p-adic-nonarch",
      "title": "p 进绝对值为非 Archimedes 绝对值",
      "proof": "非零有理数的赋值为有限整数，故 $|x|_p>0$；且 $|0|_p=0$。若 $xy\\ne0$，赋值加法律给 $|xy|_p=|x|_p|y|_p$，有零因子时同样成立。由 $v_p(x+y)\\ge\\min(v_p(x),v_p(y))$（规定 $p^{-\\infty}=0$）得 $|x+y|_p\\le\\max(|x|_p,|y|_p)\\le|x|_p+|y|_p$。因此为非 Archimedes 绝对值。"
    },
    {
      "id": "imp.mg4h1-product-necessary",
      "kind": "implication",
      "sources": [
        "prop.limit-arithmetic"
      ],
      "target": "thm.product-necessary",
      "title": "无穷乘积收敛的必要条件",
      "proof": "记 $P_n=\\prod_{j=1}^n u_j$，$P_0=1$，且 $P_n\\to L\\ne0$。若某因子为零，则其后的部分积恒为零，矛盾。因此 $u_n=P_n/P_{n-1}\\to1$。固定 $k$，尾乘积的部分积为 $P_m/P_{k-1}$，故尾乘积存在且等于 $L/P_{k-1}$；当 $k\\to\\infty$ 时趋于1。"
    },
    {
      "id": "imp.mg4h1-product-log",
      "kind": "implication",
      "sources": ["def.log-function", "def.exp-function", "prop.differentiable-implies-continuous", "prop.limit-arithmetic"],
      "target": "thm.product-log",
      "title": "正项无穷乘积的对数判据",
      "proof": "因 $u_n>0$，部分积 $P_n>0$，且 $\\log P_n=\\sum_{j=1}^n\\log u_j$。实对数与实指数可导，故连续。若 $P_n\\to L\\ne0$，由极限保序知 $L>0$，从而 $\\log P_n\\to\\log L$。反之若对数部分和趋于 $s\\in\\mathbb R$，则 $P_n=\\exp(\\log P_n)\\to\\exp s>0$。"
    },
    {
      "id": "imp.mg4h1-finite-field-galois",
      "kind": "implication",
      "sources": [
        "thm.finite-field-subfield",
        "thm.finite-field-cardinality",
        "cor.finite-field-separable",
        "thm.normal-splitting",
        "thm.galois-correspondence"
      ],
      "target": "thm.finite-field-galois",
      "title": "有限域扩张的 Galois 群",
      "proof": "写 $q=p^r$。由有限域子域判据，$F=\\mathbb F_q\\subseteq E=\\mathbb F_{q^n}$，基计数得 $[E:F]=n$。$E$ 是 $X^{q^n}-X$ 在 $F$ 上的分裂域，导数为 $-1$，故有限 Galois。$\\sigma(x)=x^q$ 是固定 $F$ 的域自同构，且 $\\sigma^n=1$。若 $1\\le d<n$ 且 $\\sigma^d=1$，则 $q^n$ 个元素均为次数 $q^d$ 的非零多项式 $X^{q^d}-X$ 的根，矛盾。因此 $\\sigma$ 阶为 $n$；由有限 Galois 群阶等于扩张次数，$\\langle\\sigma\\rangle=\\operatorname{Gal}(E/F)$。"
    },
    {
      "id": "imp.mg4h1-noetherian-acc",
      "kind": "implication",
      "sources": [
        "def.noetherian-ring"
      ],
      "target": "prop.noetherian-acc",
      "title": "Noether 环的升链判据",
      "proof": "若所有理想有限生成，对升链 $I_1\\subseteq I_2\\subseteq\\cdots$，并集 $I$ 是理想。其有限生成元都位于某个共同的 $I_N$ 中，故 $I=I_N$，以后稳定。反之若有非有限生成理想 $I$，从 $I_0=(0)$ 开始递归取 $x_n\\in I\\setminus I_{n-1}$ 并令 $I_n=I_{n-1}+(x_n)$。每个 $I_n$ 有限生成而不等于 $I$，得到严格升链，矛盾。"
    },
    {
      "id": "imp.mg4h1-prime-preimage",
      "kind": "implication",
      "sources": [
        "def.prime-ideal",
        "def.ring-hom"
      ],
      "target": "prop.prime-preimage",
      "title": "素理想的逆像",
      "proof": "令 $P=\\varphi^{-1}(\\mathfrak q)$。它是理想，且 $\\varphi(1)=1\\notin\\mathfrak q$ 故为真理想。若 $ab\\in P$，则 $\\varphi(a)\\varphi(b)\\in\\mathfrak q$，由素性得 $\\varphi(a)\\in\\mathfrak q$ 或 $\\varphi(b)\\in\\mathfrak q$，即 $a\\in P$ 或 $b\\in P$。"
    },
    {
      "id": "imp.mg4h1-pid-prime-maximal",
      "kind": "implication",
      "sources": [
        "def.pid",
        "def.prime-ideal",
        "def.int-domain"
      ],
      "target": "prop.pid-prime-maximal",
      "title": "PID 的非零素理想是极大理想",
      "proof": "设 $P=(p)$ 为非零素理想，故 $p\\ne0$ 且非单位。若 $P\\subseteq I=(a)$，则 $p=ab$。由素性，$a\\in(p)$ 或 $b\\in(p)$。前者给出 $I=P$；后者写 $b=pc$，由 $p=apc$ 消去非零 $p$ 得 $ac=1$，从而 $I=R$。故 $P$ 极大。"
    },
    {
      "id": "imp.mg4h1-tensor-quotient",
      "kind": "implication",
      "sources": [
        "def.tensor-module"
      ],
      "target": "cor.tensor-quotient",
      "title": "商环与模的张量积",
      "proof": "映射 $(r+I,m)\\mapsto rm+IM$ 良定、双线性且 $R$-平衡，诱导 $f:(R/I)\\otimes_R M\\to M/IM$。反向映射 $g(m+IM)=(1+I)\\otimes m$ 良定，因为对 $i\\in I$，$(1+I)\\otimes im=(i+I)\\otimes m=0$。两复合在生成元 $m+IM$ 与纯张量 $(r+I)\\otimes m$ 上恒等，故互逆。若 $h:M\\to N$ 为模同态，$h(IM)\\subseteq IN$，由上述公式知同构与 $h$ 诱导的两侧映射交换。 由 $f((sr+I)\\otimes m)=s(rm+IM)$ 及 $g(sm+IM)=(1+I)\\otimes sm=s((1+I)\\otimes m)$，两映射均为 $R$-线性。"
    },
    {
      "id": "imp.mg4h1-splitting-field-same-ambient",
      "kind": "implication",
      "sources": [
        "def.splitting-field"
      ],
      "target": "lem.splitting-field-same-ambient",
      "title": "共同扩张内分裂域唯一",
      "proof": "令 $S$ 为 $f$ 在 $K$ 中的全部根。因 $f$ 在 $E$ 中分裂，它在 $K$ 中的每个根都属于 $E$；同理都属于 $E^{\\prime}$。分裂域的最小性给 $E=F(S)=E^{\\prime}$。"
    },
    {
      "id": "imp.mg4h1-normal-splitting",
      "kind": "implication",
      "sources": [
        "def.normal-extension",
        "def.vs"
      ],
      "target": "thm.normal-splitting",
      "title": "有限正规扩张的分裂域刻画",
      "proof": "使用现有正规扩张的多项式族分裂域刻画。若 $K/F$ 有限，取有限 $F$-基 $a_1,\\ldots,a_d$。每个 $a_i$ 都属于有限多个该族多项式根所生成的子域；合并这些有限子族，取其中多项式的乘积 $f$。其在 $K$ 中分裂，且全部根生成的子域包含所有 $a_i$，故为 $K$。若 $K=F$ 可取 $f=X$。反向由已有多项式族刻画（单元素族）立即得到。"
    },
    {
      "id": "imp.mg4h1-multiple-root-gcd",
      "kind": "implication",
      "sources": [
        "thm.division-algorithm"
      ],
      "target": "thm.multiple-root-gcd",
      "title": "重根的最大公因式判据",
      "proof": "在分裂域 $L$ 中，写 $f=(X-a)^m g$ 且 $g(a)\\ne0$。若 $m\\ge2$ 则 $f^{\\prime}(a)=0$；若 $m=1$ 则 $f^{\\prime}(a)=g(a)\\ne0$。故重根等价于 $f,f^{\\prime}$ 在 $L$ 中有共同根。若 $F[X]$ 中 gcd 为1，则 Bézout 恒等式在 $L$ 中仍成立，不能有共同根。反之 gcd 非常数且整除 $f$，故在 $L$ 中有根，且也是 $f^{\\prime}$ 的根。非零常数的 gcd 为1。 所用 Bézout 恒等式可直接由带余除法得到：理想 $(f,f^{\\prime})$ 非零，取其中次数最小的非零首一多项式 $d$，任一理想元素除以 $d$ 的余式仍在理想中，只能为零，故该理想为 $(d)$。于是 $d$ 是首一 gcd，且 $d=uf+vf^{\\prime}$。"
    },
    {
      "id": "imp.mg4h1-finite-field-existence",
      "kind": "implication",
      "sources": ["thm.splitting-field-exists","thm.splitting-field-unique","thm.multiple-root-gcd","thm.finite-field-cardinality","thm.lagrange","thm.binomial"],
      "target": "thm.finite-field-existence",
      "title": "有限域的存在与唯一性",
      "proof": "令 $q=p^n$，取 $X^q-X$ 在 $\\mathbb F_p$ 上的分裂域 $L$。形式导数为 $-1$，故有恰好 $q$ 个互异根。根集 $S=\\{a:a^q=a\\}$ 包含0、1，由二项式定理，特征 $p$ 时 $(a+b)^p=a^p+b^p$，且 $(ab)^p=a^pb^p$；迭代 $n$ 次得到 $q$ 次幂映射的加法与乘法性质，故对加减乘封闭，非零根之逆仍为根，故 $S$ 是域。它包含素域且 $L$ 由根生成，故 $S=L$。任意 $q$ 元域的特征为 $p$（由有限域特征与基计数），每个非零元由 Lagrange 定理满足 $a^{q-1}=1$，于是该域也是 $X^q-X$ 的分裂域。分裂域唯一性给所述同构。"
    },
    {
      "id": "imp.mg4h1-finite-field-cardinality",
      "kind": "implication",
      "sources": [
        "def.characteristic",
        "thm.dimension",
        "def.vs"
      ],
      "target": "thm.finite-field-cardinality",
      "title": "有限域的元素个数",
      "proof": "有限域的特征不可能为0，否则包含无限素域 $\\mathbb Q$。域无零因子保证正特征是素数 $p$，素域为 $\\mathbb F_p$。有限集合 $F$ 作为 $\\mathbb F_p$-向量空间必有限维，取基 $e_1,\\ldots,e_d$，每个元素有唯一的 $d$ 元坐标，故 $|F|=p^d$。同理任意有限扩张 $E/F$ 有 $|E|=|F|^{[E:F]}$。"
    },
    {
      "id": "imp.mg4h1-valuation-laws",
      "kind": "implication",
      "sources": [
        "thm.fundamental-arithmetic"
      ],
      "target": "lem.valuation-laws",
      "title": "p 进赋值的基本性质",
      "proof": "非零 $x,y$ 写成 $p^m a/b,p^n c/d$，其中 $a,b,c,d$ 均与 $p$ 互素。乘积的指数为 $m+n$。不妨 $m\\le n$，则 $x+y=p^m(ad+p^{n-m}bc)/(bd)$，分母不被 $p$ 整除，分子若非零其 $p$ 指数非负，故 $v_p(x+y)\\ge m$。和为零或有零加数、零因子时由 $v_p(0)=+\\infty$ 得到。"
    },
    {
      "id": "imp.mg4h1-p-adic-integer-ball",
      "kind": "implication",
      "sources": [
        "thm.p-adic-completion",
        "thm.bezout"
      ],
      "target": "prop.p-adic-integer-ball",
      "title": "p 进整数的单位闭球刻画",
      "proof": "设已构造 $\\mathbb Q_p$ 的延拓绝对值。因每个整数的 $p$ 进绝对值至多1且绝对值连续，闭包 $\\mathbb Z_p$ 包含于闭单位球。反之取 $|x|_p\\le1$，任意 $k\\ge1$ 由 $\\mathbb Q$ 稠密取 $r\\in\\mathbb Q$ 使 $|x-r|_p<p^{-k}$。强三角给 $|r|_p\\le1$，故 $r=a/b$ 可取 $p\\nmid b$。由 Bézout，存在整数 $c$ 使 $bc\\equiv a\\pmod{p^k}$，从而 $|r-c|_p\\le p^{-k}$。强三角得 $|x-c|_p\\le p^{-k}$。令 $k\\to\\infty$ 即 $x\\in\\overline{\\mathbb Z}$。"
    },
    {
      "id": "imp.mg4h1-p-adic-units",
      "kind": "implication",
      "sources": [
        "prop.p-adic-integer-ball",
        "thm.p-adic-completion",
        "prop.p-adic-integers-ring"
      ],
      "target": "cor.p-adic-units",
      "title": "p 进整数的单位",
      "proof": "由闭单位球判据，若 $x$ 为 $\\mathbb Z_p$ 单位，则 $|x|_p,|x^{-1}|_p\\le1$，且两者乘积为1，故 $|x|_p=1$。若 $|x|_p=1$，则 $x\\ne0$，且 $|x^{-1}|_p=1$，所以两者均在 $\\mathbb Z_p$ 中，$x$ 为单位。"
    },
    {
      "id": "imp.mg4h1-p-adic-compact",
      "kind": "implication",
      "sources": [
        "thm.p-adic-completion",
        "thm.metric-compact-equiv",
        "lem.valuation-laws"
      ],
      "target": "thm.p-adic-compact",
      "title": "p 进整数环紧致",
      "proof": "由定义 $\\mathbb Z_p$ 为完备度量空间 $\\mathbb Q_p$ 的闭子集，故完备。给定 $\\varepsilon>0$，取 $k$ 使 $p^{-k}<\\varepsilon$。整数稠密性给每个 $x\\in\\mathbb Z_p$ 一个整数 $a$ 使 $|x-a|_p\\le p^{-k}$；令 $b\\in\\{0,\\ldots,p^k-1\\}$ 为 $a$ 模 $p^k$ 的代表，则 $|a-b|_p\\le p^{-k}$。强三角得 $|x-b|_p<\\varepsilon$。有限个 $\\varepsilon$ 球覆盖，故全有界。完备且全有界的度量空间紧致。"
    },
    {
      "id": "imp.mg4h1-second-group-iso",
      "kind": "implication",
      "sources": [
        "thm.first-iso"
      ],
      "target": "thm.second-group-iso",
      "title": "群的第二同构定理",
      "proof": "由 $B\\triangleleft G$，商映射 $\\pi:G\\to G/B$ 存在。$AB=\\pi^{-1}(\\pi(A))$ 是子群，且 $B\\triangleleft AB$。限制 $\\pi|_A$ 的核为 $A\\cap B$，故其正规于 $A$；像为 $\\pi(A)=\\pi(AB)\\cong AB/B$，由第一群同构定理得到 $A/(A\\cap B)\\cong AB/B$。"
    },
    {
      "id": "imp.mg4h1-simple-algebraic-degree-support",
      "kind": "implication",
      "sources": [
        "def.algebraic-element",
        "def.irreducible-poly",
        "thm.division-algorithm",
        "prop.prime-ideal"
      ],
      "target": "thm.simple-algebraic-degree",
      "title": "单生成代数扩张的次数公式",
      "proof": "求值同态 $F[X]\\to F[\\alpha]$ 的核为 $(m)$。由极小性 $m$ 不可约，故 $F[X]/(m)$ 是域，因而像 $F[\\alpha]$ 已为域，等于 $F(\\alpha)$。Euclid 除法给每个商类唯一的次数小于 $d=\\deg m$ 的代表，所以 $1,\\bar X,\\ldots,\\bar X^{d-1}$ 构成基。 此处极小多项式不可约是因为若 $m=gh$ 且两因子次数均小于 $\\deg m$，则 $0=g(\\alpha)h(\\alpha)$ 迫使其中一项为零，违背极小性。现证 $(m)$ 极大。若理想 $J$ 严格包含 $(m)$，取 $J$ 中非零最低次数多项式 $g$。带余除法说明 $J=(g)$，故 $g$ 整除 $m$；因 $m$ 不可约且 $J$ 严格包含 $(m)$，$g$ 必为非零常数，于是 $J=F[X]$。由极大理想的商域判据，商确为域。"
    },
    {
      "id": "imp.mg4h1-tower-degree-support",
      "kind": "implication",
      "sources": [
        "def.vs",
        "thm.dimension"
      ],
      "target": "thm.tower-degree",
      "title": "有限扩张的塔式次数公式",
      "proof": "取 $E/F$ 的基 $(a_i)$ 与 $K/E$ 的基 $(b_j)$。逐层展开表明 $a_ib_j$ 张成 $K$；若 $\\sum_{ij}c_{ij}a_ib_j=0$，$c_{ij}\\in F$，先用 $b_j$ 在 $E$ 上的线性无关性，再用 $a_i$ 在 $F$ 上的线性无关性得全部系数为零。故乘积族为基。"
    },
    {
      "id": "imp.mg4h1-p-adic-completion-support",
      "kind": "implication",
      "sources": [
        "prop.p-adic-nonarch"
      ],
      "target": "thm.p-adic-completion",
      "title": "p 进完备化的域结构及绝对值延拓",
      "proof": "用有理数 Cauchy 序列模差趋零构造完备化。Cauchy 序列有界，故逐项加、乘产生 Cauchy 序列且与代表无关：例如 $|a_nb_n-a_mb_m|_p\\le\\max(|a_n|_p|b_n-b_m|_p,|b_m|_p|a_n-a_m|_p)$，同样估计比较不同代表。因 $\\big||a|_p-|b|_p\\big|\\le|a-b|_p$，定义 $|[a_n]|_p=\\lim_n|a_n|_p$ 良定，且为零当且仅当该类为零。逐项取极限给乘法性及强三角不等式。若类非零，延拓绝对值为 $L>0$，故最终 $|a_n|_p\\ge L/2$ 且 $a_n\\ne0$。于是 $|a_n^{-1}-a_m^{-1}|_p=|a_n-a_m|_p/(|a_n|_p|a_m|_p)\\to0$，逐项逆元的尾序列给逆元（有限前缀任意填补）。域恒等式逐项继承；有界性估计与逆元公式亦给运算连续性。嵌入有理数为常值序列，稠密性使任何连续延拓唯一；完备性由度量完备化构造给出。 对完备性的细节：对两个 Cauchy 列定义 $d([a_n],[b_n])=\\lim_n|a_n-b_n|_p$，极限存在且与代表无关，由三角不等式验证距离公理。对任一 Cauchy 列 $(a_n)$，常值类 $a_N$ 与 $[a_n]$ 的距离随 $N\\to\\infty$ 趋于零，故常值类稠密。若 $(x_j)$ 是商空间中的 Cauchy 列，取有理数 $q_j$ 使 $d(x_j,q_j)<1/j$。由三角不等式 $(q_j)$ 是有理数 Cauchy 列，令 $x=[q_j]$，则 $q_j\\to x$，从而 $x_j\\to x$。此即完备性。"
    },
    {
      "id": "imp.mg4h1-relative-algebraic-closure-field",
      "kind": "implication",
      "sources": [
        "cor.algebraic-elements-closed"
      ],
      "target": "prop.relative-algebraic-closure-field",
      "title": "相对代数闭包是中间域",
      "proof": "每个 $a\\in F$ 都被 $X-a$ 消去，因此相对代数闭包包含 $F$。由代数元的四则运算封闭性，它对加、减、乘和非零元的取逆封闭，故是中间域。"
    },
    {
      "id": "imp.mg4h1-p-adic-integers-ring",
      "kind": "implication",
      "sources": [
        "thm.p-adic-completion"
      ],
      "target": "prop.p-adic-integers-ring",
      "title": "p 进整数构成子环",
      "proof": "由完备化上的域运算连续性，若 $x,y\\in\\mathbb Z_p$，可取整数序列 $a_n\\to x,b_n\\to y$。于是 $a_n-b_n\\to x-y$，$a_nb_n\\to xy$；左边都是整数，故极限仍在闭包。$0,1$ 属于闭包；子环继承域的无零因子性质。"
    },
    {
      "id": "imp.mg4h1-annihilator-element-ideal",
      "kind": "implication",
      "sources": [
        "def.module",
        "def.ideal"
      ],
      "target": "prop.annihilator-element-ideal",
      "title": "元素的零化子是左理想",
      "proof": "$0m=0$。若 $r,s\\in\\operatorname{Ann}_R(m)$，则 $(r-s)m=rm-sm=0$；若 $t\\in R$，则 $(tr)m=t(rm)=0$。因此零化子是加法子群且对左乘封闭。"
    },
    {
      "id": "dep.mg4h1-83d8f8afd42702b463b0",
      "kind": "definition",
      "definition": "def.sequence-limit",
      "usedBy": "def.infinite-product"
    },
    {
      "id": "dep.mg4h1-d54237657d4ffc28d493",
      "kind": "definition",
      "definition": "def.module",
      "usedBy": "def.simple-module"
    },
    {
      "id": "dep.mg4h1-198c2a97f5900b1022bf",
      "kind": "definition",
      "definition": "def.submodule",
      "usedBy": "def.simple-module"
    },
    {
      "id": "dep.mg4h1-f562bfeca6c1c40ea79f",
      "kind": "definition",
      "definition": "def.simple-module",
      "usedBy": "def.semisimple-module"
    },
    {
      "id": "dep.mg4h1-9be6199e5ecea5e4a9e9",
      "kind": "definition",
      "definition": "def.submodule",
      "usedBy": "def.semisimple-module"
    },
    {
      "id": "dep.mg4h1-4c7c160a09daad9dfdfd",
      "kind": "definition",
      "definition": "def.module",
      "usedBy": "def.semisimple-module"
    },
    {
      "id": "dep.mg4h1-45c04b19b79d88e3b9d3",
      "kind": "definition",
      "definition": "def.ring",
      "usedBy": "def.noetherian-ring"
    },
    {
      "id": "dep.mg4h1-3eb7b13c0cb5a649c98d",
      "kind": "definition",
      "definition": "def.ideal",
      "usedBy": "def.noetherian-ring"
    },
    {
      "id": "dep.mg4h1-18ca06b5a2aadf790f67",
      "kind": "definition",
      "definition": "def.galois-extension",
      "usedBy": "def.cyclic-extension"
    },
    {
      "id": "dep.mg4h1-4c5005d23acdfb71185a",
      "kind": "definition",
      "definition": "def.galois-group",
      "usedBy": "def.cyclic-extension"
    },
    {
      "id": "dep.mg4h1-fc63973df8a164526ae3",
      "kind": "definition",
      "definition": "def.cyclic-group",
      "usedBy": "def.cyclic-extension"
    },
    {
      "id": "dep.mg4h1-dd3f479144e608c6f3dd",
      "kind": "definition",
      "definition": "def.galois-extension",
      "usedBy": "def.abelian-extension"
    },
    {
      "id": "dep.mg4h1-1bb62d1fedd0398805c3",
      "kind": "definition",
      "definition": "def.galois-group",
      "usedBy": "def.abelian-extension"
    },
    {
      "id": "dep.mg4h1-08583a4c838a3eb2bcba",
      "kind": "definition",
      "definition": "def.abelian-group",
      "usedBy": "def.abelian-extension"
    },
    {
      "id": "dep.mg4h1-9c4c5463b4cdc6f10ea2",
      "kind": "definition",
      "definition": "def.field-extension",
      "usedBy": "def.generated-field"
    },
    {
      "id": "dep.mg4h1-d05a2f42b642347dfa54",
      "kind": "definition",
      "definition": "def.field-extension",
      "usedBy": "def.compositum"
    },
    {
      "id": "dep.mg4h1-8442ab97a426ac949663",
      "kind": "definition",
      "definition": "def.algebraic-element",
      "usedBy": "def.relative-algebraic-closure"
    },
    {
      "id": "dep.mg4h1-8d79a7b0dee1db1e73b3",
      "kind": "definition",
      "definition": "def.field-extension",
      "usedBy": "def.relative-algebraic-closure"
    },
    {
      "id": "dep.mg4h1-8745f5d834640bbb1188",
      "kind": "definition",
      "definition": "def.characteristic",
      "usedBy": "def.perfect-positive-char"
    },
    {
      "id": "dep.mg4h1-c493b28ac15ce94218b6",
      "kind": "definition",
      "definition": "def.field",
      "usedBy": "def.perfect-positive-char"
    },
    {
      "id": "dep.mg4h1-365d76e3bc39021c3169",
      "kind": "definition",
      "definition": "def.algebraic-element",
      "usedBy": "def.separable-element"
    },
    {
      "id": "dep.mg4h1-d255ccb20c0188b6d400",
      "kind": "definition",
      "definition": "def.splitting-field",
      "usedBy": "def.separable-element"
    },
    {
      "id": "dep.mg4h1-6e320730124b9ecad519",
      "kind": "definition",
      "definition": "def.field",
      "usedBy": "def.absolute-value"
    },
    {
      "id": "dep.mg4h1-1207f052c23972c01bf2",
      "kind": "definition",
      "definition": "def.absolute-value",
      "usedBy": "def.nonarch-absolute-value"
    },
    {
      "id": "dep.mg4h1-e452eb64e3bf01117156",
      "kind": "definition",
      "definition": "def.prime",
      "usedBy": "def.p-adic-valuation"
    },
    {
      "id": "dep.mg4h1-36f889e64b2be849acb1",
      "kind": "definition",
      "definition": "def.rat",
      "usedBy": "def.p-adic-valuation"
    },
    {
      "id": "dep.mg4h1-c8d98628fe9c69af31c2",
      "kind": "definition",
      "definition": "def.p-adic-valuation",
      "usedBy": "def.p-adic-absolute-value"
    },
    {
      "id": "dep.mg4h1-64507e60bd76bb5d9259",
      "kind": "definition",
      "definition": "def.absolute-value",
      "usedBy": "def.p-adic-absolute-value"
    },
    {
      "id": "dep.mg4h1-5cb609db528d7938bef8",
      "kind": "definition",
      "definition": "prop.p-adic-nonarch",
      "usedBy": "def.p-adic-field"
    },
    {
      "id": "dep.mg4h1-b2c29002a515f7908f8d",
      "kind": "definition",
      "definition": "def.complete",
      "usedBy": "def.p-adic-field"
    },
    {
      "id": "dep.mg4h1-ec8af20e7231dcd90ba6",
      "kind": "definition",
      "definition": "def.metric-space",
      "usedBy": "def.p-adic-field"
    },
    {
      "id": "dep.mg4h1-f11710f08e23fa7ed873",
      "kind": "definition",
      "definition": "def.p-adic-field",
      "usedBy": "def.p-adic-integers"
    },
    {
      "id": "dep.mg4h1-d3506cb96c8d9643310c",
      "kind": "definition",
      "definition": "def.closed-set",
      "usedBy": "def.p-adic-integers"
    },
    {
      "id": "dep.mg4h1-12d832bf68f0935cc93e",
      "kind": "definition",
      "definition": "def.int",
      "usedBy": "def.p-adic-integers"
    },
    {
      "id": "dep.mg4h1-174a52e747cf5a035b99",
      "kind": "definition",
      "definition": "def.module",
      "usedBy": "def.annihilator-element"
    },
    {
      "id": "dep.mg4h1-bb8f5c886dd353723b3b",
      "kind": "definition",
      "definition": "def.module",
      "usedBy": "def.torsion-element"
    },
    {
      "id": "dep.mg4h1-0fefeedd83717e5ac585",
      "kind": "definition",
      "definition": "def.int-domain",
      "usedBy": "def.torsion-element"
    },
    {
      "id": "dep.mg4h1-df88774c6dd9326581d9",
      "kind": "definition",
      "definition": "def.infinite-product",
      "usedBy": "thm.positive-product"
    },
    {
      "id": "dep.mg4h1-1c6ddba46cae35957dc6",
      "kind": "definition",
      "definition": "def.series",
      "usedBy": "thm.positive-product"
    },
    {
      "id": "dep.mg4h1-38cdfd25129d40b92764",
      "kind": "definition",
      "definition": "def.ring",
      "usedBy": "lem.finite-domain-field"
    },
    {
      "id": "dep.mg4h1-97f7583d6ce24d560904",
      "kind": "definition",
      "definition": "def.ring-hom",
      "usedBy": "lem.field-hom-injective"
    },
    {
      "id": "dep.mg4h1-e000f0f068696ff811c8",
      "kind": "definition",
      "definition": "def.field",
      "usedBy": "lem.field-hom-injective"
    },
    {
      "id": "dep.mg4h1-fdead9b782ed16d7fe5e",
      "kind": "definition",
      "definition": "def.group-hom",
      "usedBy": "lem.field-hom-injective"
    },
    {
      "id": "dep.mg4h1-1d194955f34c1b7373d2",
      "kind": "definition",
      "definition": "def.field-extension",
      "usedBy": "lem.minimal-polynomial-base-change"
    },
    {
      "id": "dep.mg4h1-77c896c4be4cf517f80d",
      "kind": "definition",
      "definition": "def.compositum",
      "usedBy": "cor.compositum-degree"
    },
    {
      "id": "dep.mg4h1-7837754cc689e0cc45b3",
      "kind": "definition",
      "definition": "def.field-extension",
      "usedBy": "cor.compositum-degree"
    },
    {
      "id": "dep.mg4h1-fcb85ef3f90bf321ae7c",
      "kind": "definition",
      "definition": "def.generated-field",
      "usedBy": "cor.algebraic-elements-closed"
    },
    {
      "id": "dep.mg4h1-0b3acd90dbdbc8e88f12",
      "kind": "definition",
      "definition": "def.algebraic-element",
      "usedBy": "cor.algebraic-elements-closed"
    },
    {
      "id": "dep.mg4h1-92df02f7b4a5e4b1d589",
      "kind": "definition",
      "definition": "def.algebraic-extension",
      "usedBy": "thm.finite-extension-characterization"
    },
    {
      "id": "dep.mg4h1-a369c267e09c0837790e",
      "kind": "definition",
      "definition": "def.generated-field",
      "usedBy": "thm.finite-extension-characterization"
    },
    {
      "id": "dep.mg4h1-6f625ce84d80a88cffe8",
      "kind": "definition",
      "definition": "def.field-extension",
      "usedBy": "thm.finite-extension-characterization"
    },
    {
      "id": "dep.mg4h1-886743c23717bf5285e0",
      "kind": "definition",
      "definition": "def.vs",
      "usedBy": "thm.finite-extension-characterization"
    },
    {
      "id": "dep.mg4h1-f656433bd3ba0efdb185",
      "kind": "definition",
      "definition": "def.algebraic-extension",
      "usedBy": "prop.algebraic-transitivity"
    },
    {
      "id": "dep.mg4h1-1fd22e58d636b8cd73d3",
      "kind": "definition",
      "definition": "def.generated-field",
      "usedBy": "prop.algebraic-transitivity"
    },
    {
      "id": "dep.mg4h1-5b5bdad032336aa0242e",
      "kind": "definition",
      "definition": "def.normal-extension",
      "usedBy": "cor.normal-upstairs"
    },
    {
      "id": "dep.mg4h1-5e9d1d7d2feaa16146ad",
      "kind": "definition",
      "definition": "def.field-extension",
      "usedBy": "cor.normal-upstairs"
    },
    {
      "id": "dep.mg4h1-d78af59f7d465f631813",
      "kind": "definition",
      "definition": "def.splitting-field",
      "usedBy": "cor.normal-upstairs"
    },
    {
      "id": "dep.mg4h1-717d6e7ba2e89e6be8cc",
      "kind": "definition",
      "definition": "def.series",
      "usedBy": "thm.series-term-zero"
    },
    {
      "id": "dep.mg4h1-d750a84adfcb0f9e3b63",
      "kind": "definition",
      "definition": "def.series",
      "usedBy": "thm.series-grouping"
    },
    {
      "id": "dep.mg4h1-6f1401613de178e65465",
      "kind": "definition",
      "definition": "def.polynomial-ring",
      "usedBy": "cor.irreducible-inseparable"
    },
    {
      "id": "dep.mg4h1-4524126ff1d77ef8254e",
      "kind": "definition",
      "definition": "def.separable-extension",
      "usedBy": "cor.finite-field-separable"
    },
    {
      "id": "dep.mg4h1-8af8772b43667ec4979e",
      "kind": "definition",
      "definition": "def.separable-element",
      "usedBy": "cor.finite-field-separable"
    },
    {
      "id": "dep.mg4h1-3bf2d04930ebedd9c531",
      "kind": "definition",
      "definition": "def.field-extension",
      "usedBy": "thm.finite-field-subfield"
    },
    {
      "id": "dep.mg4h1-93ae1aaf0bdd19237d2e",
      "kind": "definition",
      "definition": "def.characteristic",
      "usedBy": "thm.finite-field-subfield"
    },
    {
      "id": "dep.mg4h1-b23c25df9bd173d62604",
      "kind": "definition",
      "definition": "def.p-adic-field",
      "usedBy": "cor.p-adic-fraction-field"
    },
    {
      "id": "dep.mg4h1-f97980f81b01d61d4b4e",
      "kind": "definition",
      "definition": "def.p-adic-integers",
      "usedBy": "cor.p-adic-fraction-field"
    },
    {
      "id": "dep.mg4h1-90c9f79a5fd223f00163",
      "kind": "definition",
      "definition": "def.orbit",
      "usedBy": "thm.burnside"
    },
    {
      "id": "dep.mg4h1-e8c9cf76f73b93836f51",
      "kind": "definition",
      "definition": "def.stabilizer",
      "usedBy": "thm.burnside"
    },
    {
      "id": "dep.mg4h1-c5f7b699f7a9977cdaf1",
      "kind": "definition",
      "definition": "def.group-action",
      "usedBy": "thm.burnside"
    },
    {
      "id": "dep.mg4h1-78f71dc0782d4413decc",
      "kind": "definition",
      "definition": "def.group",
      "usedBy": "lem.group-hom-injective"
    },
    {
      "id": "dep.mg4h1-b1749bb7d82f2aaa0291",
      "kind": "definition",
      "definition": "def.p-adic-absolute-value",
      "usedBy": "prop.p-adic-nonarch"
    },
    {
      "id": "dep.mg4h1-71a025d1d3147f68addb",
      "kind": "definition",
      "definition": "def.nonarch-absolute-value",
      "usedBy": "prop.p-adic-nonarch"
    },
    {
      "id": "dep.mg4h1-19c258f5fc04e9d0b829",
      "kind": "definition",
      "definition": "def.absolute-value",
      "usedBy": "prop.p-adic-nonarch"
    },
    {
      "id": "dep.mg4h1-655452d985c3829390a4",
      "kind": "definition",
      "definition": "def.infinite-product",
      "usedBy": "thm.product-necessary"
    },
    {
      "id": "dep.mg4h1-3fb939f7814d92428c53",
      "kind": "definition",
      "definition": "def.sequence-limit",
      "usedBy": "thm.product-necessary"
    },
    {
      "id": "dep.mg4h1-c6587d2f59f84467ede1",
      "kind": "definition",
      "definition": "def.infinite-product",
      "usedBy": "thm.product-log"
    },
    {
      "id": "dep.mg4h1-ccb5ac0a2600899c7f55",
      "kind": "definition",
      "definition": "def.series",
      "usedBy": "thm.product-log"
    },
    {
      "id": "dep.mg4h1-d40d0993c268b8064fcb",
      "kind": "definition",
      "definition": "def.galois-extension",
      "usedBy": "thm.finite-field-galois"
    },
    {
      "id": "dep.mg4h1-462fbc448a52a343bbc0",
      "kind": "definition",
      "definition": "def.galois-group",
      "usedBy": "thm.finite-field-galois"
    },
    {
      "id": "dep.mg4h1-385402b08cac418f89d7",
      "kind": "definition",
      "definition": "def.cyclic-group",
      "usedBy": "thm.finite-field-galois"
    },
    {
      "id": "dep.mg4h1-bf3978551d692efb2218",
      "kind": "definition",
      "definition": "def.ideal",
      "usedBy": "prop.noetherian-acc"
    },
    {
      "id": "dep.mg4h1-75b48f71c5c1209d28e1",
      "kind": "definition",
      "definition": "def.ring",
      "usedBy": "prop.noetherian-acc"
    },
    {
      "id": "dep.mg4h1-77fd6f4af6083bc11dcc",
      "kind": "definition",
      "definition": "def.ideal",
      "usedBy": "prop.prime-preimage"
    },
    {
      "id": "dep.mg4h1-143987cf25fdc1507d9c",
      "kind": "definition",
      "definition": "def.maximal-ideal",
      "usedBy": "prop.pid-prime-maximal"
    },
    {
      "id": "dep.mg4h1-625330024f8434414932",
      "kind": "definition",
      "definition": "def.quotient-module",
      "usedBy": "cor.tensor-quotient"
    },
    {
      "id": "dep.mg4h1-9967e4fb92301f58af73",
      "kind": "definition",
      "definition": "def.ideal",
      "usedBy": "cor.tensor-quotient"
    },
    {
      "id": "dep.mg4h1-b0f465dbcc57e84d988d",
      "kind": "definition",
      "definition": "def.module",
      "usedBy": "cor.tensor-quotient"
    },
    {
      "id": "dep.mg4h1-cb88ec1a2e8caef7885a",
      "kind": "definition",
      "definition": "def.generated-field",
      "usedBy": "lem.splitting-field-same-ambient"
    },
    {
      "id": "dep.mg4h1-93978a51295e30006221",
      "kind": "definition",
      "definition": "def.field-extension",
      "usedBy": "lem.splitting-field-same-ambient"
    },
    {
      "id": "dep.mg4h1-75f4a64431659556ce3a",
      "kind": "definition",
      "definition": "def.field-extension",
      "usedBy": "thm.normal-splitting"
    },
    {
      "id": "dep.mg4h1-ae1f244b5096e5d263cb",
      "kind": "definition",
      "definition": "def.splitting-field",
      "usedBy": "thm.normal-splitting"
    },
    {
      "id": "dep.mg4h1-a266b3ff9af3a59764f6",
      "kind": "definition",
      "definition": "def.generated-field",
      "usedBy": "thm.normal-splitting"
    },
    {
      "id": "dep.mg4h1-d462bc4899e79778c5c0",
      "kind": "definition",
      "definition": "def.polynomial-ring",
      "usedBy": "thm.multiple-root-gcd"
    },
    {
      "id": "dep.mg4h1-2d82cb8f2b93c3f04f73",
      "kind": "definition",
      "definition": "def.splitting-field",
      "usedBy": "thm.multiple-root-gcd"
    },
    {
      "id": "dep.mg4h1-4c78f803aed1fd4a3938",
      "kind": "definition",
      "definition": "def.characteristic",
      "usedBy": "thm.finite-field-existence"
    },
    {
      "id": "dep.mg4h1-b7fa70cb399bb69953db",
      "kind": "definition",
      "definition": "def.field",
      "usedBy": "thm.finite-field-existence"
    },
    {
      "id": "dep.mg4h1-2bd00348f326e69f55cf",
      "kind": "definition",
      "definition": "def.field-extension",
      "usedBy": "thm.finite-field-cardinality"
    },
    {
      "id": "dep.mg4h1-85de9f51d75bb49f981f",
      "kind": "definition",
      "definition": "def.field",
      "usedBy": "thm.finite-field-cardinality"
    },
    {
      "id": "dep.mg4h1-58f20401ff8114f86a2c",
      "kind": "definition",
      "definition": "def.p-adic-valuation",
      "usedBy": "lem.valuation-laws"
    },
    {
      "id": "dep.mg4h1-25afc8aec20d5d130364",
      "kind": "definition",
      "definition": "def.p-adic-integers",
      "usedBy": "prop.p-adic-integer-ball"
    },
    {
      "id": "dep.mg4h1-01eca979056a09f0a891",
      "kind": "definition",
      "definition": "def.p-adic-field",
      "usedBy": "prop.p-adic-integer-ball"
    },
    {
      "id": "dep.mg4h1-d61b7b543b507d67c3ed",
      "kind": "definition",
      "definition": "def.p-adic-integers",
      "usedBy": "cor.p-adic-units"
    },
    {
      "id": "dep.mg4h1-e77b2c9aa03bab9abddd",
      "kind": "definition",
      "definition": "def.p-adic-integers",
      "usedBy": "thm.p-adic-compact"
    },
    {
      "id": "dep.mg4h1-b3a74a139d711302b19a",
      "kind": "definition",
      "definition": "def.p-adic-field",
      "usedBy": "thm.p-adic-compact"
    },
    {
      "id": "dep.mg4h1-b6851c90f4c2bfde2e21",
      "kind": "definition",
      "definition": "def.normal-subgroup",
      "usedBy": "thm.second-group-iso"
    },
    {
      "id": "dep.mg4h1-89f3fa832b42bf6b0264",
      "kind": "definition",
      "definition": "def.quotient-group",
      "usedBy": "thm.second-group-iso"
    },
    {
      "id": "dep.mg4h1-afa2bed4a851289f2e95",
      "kind": "definition",
      "definition": "def.subgroup",
      "usedBy": "thm.second-group-iso"
    },
    {
      "id": "dep.mg4h1-e51dffcbd5c46a006115",
      "kind": "definition",
      "definition": "def.field-extension",
      "usedBy": "thm.simple-algebraic-degree"
    },
    {
      "id": "dep.mg4h1-de1b220f40c84f4ac7ba",
      "kind": "definition",
      "definition": "def.generated-field",
      "usedBy": "thm.simple-algebraic-degree"
    },
    {
      "id": "dep.mg4h1-9d7f8fc64729a3006a1d",
      "kind": "definition",
      "definition": "def.vs",
      "usedBy": "thm.simple-algebraic-degree"
    },
    {
      "id": "dep.mg4h1-4202b592963c8f88d7aa",
      "kind": "definition",
      "definition": "def.polynomial-ring",
      "usedBy": "thm.simple-algebraic-degree"
    },
    {
      "id": "dep.mg4h1-c428b23304f94fa5b845",
      "kind": "definition",
      "definition": "def.field-extension",
      "usedBy": "thm.tower-degree"
    },
    {
      "id": "dep.mg4h1-af358992667ac21dad38",
      "kind": "definition",
      "definition": "def.complete",
      "usedBy": "thm.p-adic-completion"
    },
    {
      "id": "dep.mg4h1-5462de94659f34c9ba3f",
      "kind": "definition",
      "definition": "def.metric-space",
      "usedBy": "thm.p-adic-completion"
    },
    {
      "id": "dep.mg4h1-f846f12520c6cc169d01",
      "kind": "definition",
      "definition": "def.p-adic-field",
      "usedBy": "thm.p-adic-completion"
    },
    {
      "id": "dep.mg4h1-667eafeca14f7c0d2a02",
      "kind": "definition",
      "definition": "def.relative-algebraic-closure",
      "usedBy": "prop.relative-algebraic-closure-field"
    },
    {
      "id": "dep.mg4h1-bc8bef88bee05705f8a9",
      "kind": "definition",
      "definition": "def.algebraic-element",
      "usedBy": "prop.relative-algebraic-closure-field"
    },
    {
      "id": "dep.mg4h1-97d950345ae606e6da37",
      "kind": "definition",
      "definition": "def.field-extension",
      "usedBy": "prop.relative-algebraic-closure-field"
    },
    {
      "id": "dep.mg4h1-ef30ea2084d6c55a39c0",
      "kind": "definition",
      "definition": "def.p-adic-integers",
      "usedBy": "prop.p-adic-integers-ring"
    },
    {
      "id": "dep.mg4h1-754b036688f43967bc34",
      "kind": "definition",
      "definition": "def.int-domain",
      "usedBy": "prop.p-adic-integers-ring"
    },
    {
      "id": "dep.mg4h1-a3e7478c469e297bfbba",
      "kind": "definition",
      "definition": "def.annihilator-element",
      "usedBy": "prop.annihilator-element-ideal"
    }
  ]
});
