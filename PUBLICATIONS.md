# Publications

This page indexes the archived mathematical papers associated with the public research program led by **Xiangrui Wang** at the **Bipolar-Dynamics Research Institute (BDRI)**. The repository contains the primary Collatz research sequence and an independent number-theory branch on twin primes.

---

# Foundation and current framework records

## Integer Arithmetic Growth Laws / 整数四则运算生长法则

- **Author:** Xiangrui Wang
- **Role:** foundational framework record for the arithmetic-growth research program
- **Core reference-kernel branch:** \(A(N)=\operatorname{oddpart}(N+1)\)
- **Core structural results:** unique core decomposition, strict descent, canonical finite addresses, root-entry partition, binary block deletion, exact dyadic-window counting, zero-count depth, recursive generation, and affine upper-layer interfaces
- **Scope boundary:** the paper freezes the state-space framework; global dynamics of any specific upper-layer branch require separate proofs
- **Zenodo DOI:** https://doi.org/10.5281/zenodo.22959590

## RB paper

- **Record label:** RB论文
- **Zenodo DOI:** https://doi.org/10.5281/zenodo.22953186
- **Note:** repository label follows the author-provided record name; no unverified title metadata has been inferred here.

---

# I. Collatz Mathematics Research — Growth Law

## 1. Layer I — Local control completeness

### The Minimal Positive Odd Pair {1,3} and Local Control Completeness in the Mixed Odd Maps 3n+1 and 3n+3

- **Author:** Xiangrui Wang
- **Main result:** Wang Minimal Positive Odd-Pair Complete Control Theorem (W-MPOCCT)
- **Status:** PROVED / FROZEN within its stated positive-integer domain
- **Zenodo DOI:** https://doi.org/10.5281/zenodo.22096604

## 2. Layer II — Positive four-mode global control completeness

### English paper

**From Local Selector Completeness to Global Control Completeness in the Four-Mode Odd System**

- **Author:** Xiangrui Wang
- **Main result:** Four-Mode Odd-System Global Control Completeness Theorem
- **Status:** PROVED / FROZEN
- **Zenodo DOI:** https://doi.org/10.5281/zenodo.22104057

### 中文论文

**《从局部选择完备到全局控制完备：四模式正奇数系统的构造性定理》**

- **作者：** Xiangrui Wang
- **主要结果：** 四模式正奇数系统全局控制完备定理
- **状态：** PROVED / FROZEN
- **Zenodo DOI：** https://doi.org/10.5281/zenodo.22104101

## 3. Layer IV — W-NIGECT / nonzero-integer global exact control

### English paper

**Global Exact Controllability of the Nonzero-Integer Microdynamics under Signed Affine Controls and Forced Halving**

- **Author:** Xiangrui Wang
- **Main result:** Wang Nonzero Integer Global Exact Control Theorem (W-NIGECT)
- **Active control domain:** \(\mathbb Z\setminus\{0\}\)
- **Target domain:** all integers \(\mathbb Z\)
- **Status:** PROVED / FROZEN
- **Zenodo DOI:** https://doi.org/10.5281/zenodo.22109060

### 中文论文

**《带符号仿射控制与强制二分下非零整数微动力的全局精确可控性》**

- **作者：** Xiangrui Wang
- **主要结果：** 王氏非零整数全局精确控制定理（W-NIGECT）
- **活动控制域：** \(\mathbb Z\setminus\{0\}\)
- **目标域：** 全部整数 \(\mathbb Z\)
- **状态：** PROVED / FROZEN
- **Zenodo DOI：** https://doi.org/10.5281/zenodo.22108987

## 4. Layer V — Standard accelerated Collatz

### Latest English complete-analysis paper

**Dyadic Base Map, Threefold Folding, Rooted Generative Coverage, and Global Normalization in the Accelerated Collatz Odd System (A Complete Analysis of the Collatz Conjecture)**

- **Author:** Xiangrui Wang
- **Core objects:** \(A(n)=\operatorname{oddpart}(n+1)\), power lifts \(P_a(q)=2^aq-1\), accelerated map \(U(n)=\operatorname{oddpart}(3n+1)\), threefold identification \(3(N+1)\), direct-root family \(G_m=(4^m-1)/3\), exact inverse words, and rooted generative objects carrying finite standard-\(U\) suffix genealogy
- **Proof architecture:** bottom-level dyadic generation \(\to\) threefold identification/deformation \(\to\) exact interface grammar \(\to\) rooted generative coverage \(\to\) project global normalization claim
- **Project status:** PROVED / FROZEN within the author's project proof system
- **External status:** independent review pending; community status of the classical Collatz conjecture remains open
- **Zenodo DOI:** https://doi.org/10.5281/zenodo.22246883

### Earlier English Layer V architecture record

**Dyadic Base Map, Threefold Folding, Entrance Transfer, and Global Completeness in the Accelerated Collatz Odd System**

- **Author:** Xiangrui Wang
- **Role in chronology:** earlier Layer V architecture record preceding the rooted-generative complete-analysis formulation
- **Zenodo DOI:** https://doi.org/10.5281/zenodo.22182820

### 中文论文

**《加速考拉兹奇数系统的二幂底图、三倍折叠、入口迁移与全局完备性》**

- **作者：** Xiangrui Wang
- **核心对象：** \(N+1\) 二幂底图、\(3N+3=3(N+1)\) 三倍折叠、\(3N+1=3(N+1)-2\) 变形、\(G_m=(4^m-1)/3\) 归一入口、LIVE/SOURCE、有限逆词与根向缀链
- **项目状态：** PROVED / FROZEN（项目内部证明口径）
- **外部状态：** 等待独立逐式复核；经典 Collatz 猜想在数学共同体中的状态仍为 OPEN
- **Zenodo DOI：** https://doi.org/10.5281/zenodo.22182736

See the Layer V structural overview: [Dyadic Base Map, Threefold Folding, Rooted Generative Coverage, and Global Normalization](docs/dyadic-base-map-threefold-folding-global-completeness.md).

## 5. Layer VI — Exact finite valuation geometry and root-anchored certificates

### English paper

**Exact Valuation Geometry and Root-Anchored Certificates for the Accelerated Collatz Map I: Affine Height, Dyadic Normalization Ports, and Finite Inverse Words**

- **Author:** Xiangrui Wang
- **Scope:** finite valuation words, affine height geometry, partial dyadic tails, direct-to-root normalization ports, exact finite inverse words, \(2\)-adic branch separation, and root-anchored finite certificates
- **Main finite identity:** \(2^{A_K}(n_K-n_0)=H_w(n_0)\), with \(P_w=2^{A_K}-3^K\) and \(H_w(n_0)=C_w-P_wn_0\)
- **Paper status:** mathematics and formal-definition repair PASS; no global convergence theorem is proved anew in this paper
- **Role in chronology:** finite exact ledger/certificate layer developed between the first Layer V architecture record and the latest rooted-generative complete-analysis formulation
- **Community status:** classical Collatz conjecture remains OPEN
- **Zenodo DOI:** https://doi.org/10.5281/zenodo.22197750

## Collatz research chronology

1. **Global exact control in the enlarged signed nonzero-integer system** — DOI `10.5281/zenodo.22109060`.
2. **Dyadic base map / threefold folding / entrance-transfer architecture for the fixed standard map** — DOI `10.5281/zenodo.22182820`.
3. **Finite exact valuation geometry and root-anchored certificates** — DOI `10.5281/zenodo.22197750`.
4. **Rooted generative coverage and global normalization complete-analysis manuscript** — DOI `10.5281/zenodo.22246883`.

---

# II. Twin Prime Research — Spatial Law

## December 2026 preprints

Xiangrui Wang is the sole author of these ten Zenodo preprints. The letters identify separate works. The dates and DOIs refer to the cited versions.

| Paper | Date | Version | Preprint | DOI |
|---|---|---|---|---|
| **D** | 2026-12-29 | 1.3 | [Sign changes in divisor bands for sifted pairs at distance two](https://bowang-bdri.github.io/Xiangrui-Wang-Collatz-Research/papers/cube-root-sieve/) | [10.5281/zenodo.25759971](https://doi.org/10.5281/zenodo.25759971) |
| **M** | 2026-12-29 | 1.1 | [Square classes and prime supports of (p² − 1)(9p² − 1)](https://bowang-bdri.github.io/Xiangrui-Wang-Collatz-Research/papers/square-classes/) | [10.5281/zenodo.25751417](https://doi.org/10.5281/zenodo.25751417) |
| **H** | 2026-12-27 | 1.3 | [Modal spans and ordered gaps in complete primorial sieves](https://bowang-bdri.github.io/Xiangrui-Wang-Collatz-Research/papers/modal-spans/) | [10.5281/zenodo.25690020](https://doi.org/10.5281/zenodo.25690020) |
| **J** | 2026-12-27 | 1.0 | [Transition biases on the complete twin sieve wheel — Equal increments, reversal and directed coefficients modulo seven](https://bowang-bdri.github.io/Xiangrui-Wang-Collatz-Research/papers/transition-biases/) | [10.5281/zenodo.25685636](https://doi.org/10.5281/zenodo.25685636) |
| **G** | 2026-12-26 | 1.1 | [Gap champions in the twin-prime sieve over complete primorial periods](https://bowang-bdri.github.io/Xiangrui-Wang-Collatz-Research/papers/gap-champions/) | [10.5281/zenodo.25652769](https://doi.org/10.5281/zenodo.25652769) |
| **F** | 2026-12-25 | 1.1 | Sifted pairs between consecutive prime squares: random translations, semiprime counts and finite certificates | [10.5281/zenodo.25618559](https://doi.org/10.5281/zenodo.25618559) |
| **E** | 2026-12-24 | 1.1 | Signed divisor sums on shifted primes and rough semiprimes near the square-root threshold | [10.5281/zenodo.25586543](https://doi.org/10.5281/zenodo.25586543) |
| **C** | 2026-12-19 | 2.2 | Semiprime Endpoints, Cross-Collision Uniqueness, and Sieve Bounds in Short Prime-Square Windows | [10.5281/zenodo.25417080](https://doi.org/10.5281/zenodo.25417080) |
| **B** | 2026-12-13 | 2.4 | Existence of Twin Primes in Triadic Shells and Complete Blocking Criteria: Structural Constraints of Variable 3PQ Crossing Centers and Conditional Reductions | [10.5281/zenodo.25132276](https://doi.org/10.5281/zenodo.25132276) |
| **A** | 2026-12-14 | 2.0 | Finite Descent and Uniform Bounds for Twin-Prime Inheritance in a Fixed-Origin Expansion | [10.5281/zenodo.25171749](https://doi.org/10.5281/zenodo.25171749) |

[Paper summaries and files](twin-prime/paper/) · [BibTeX for A–H, J and M](twin-prime/paper/preprints.bib) · [Paper F certificate data](twin-prime/paper/F-v1.1/)

## 6. Finite-Boundary Adaptive Shells and Exact Multiplicative Occupancy for Twin-Prime Windows

- **Author:** Xiangrui Wang
- **Date:** September 22, 2026
- **Research direction:** Twin Prime Research (**Spatial Law**)
- **Core objects:** continuous shells \(I_N=(3^N,3^{N+1})\), predecessor odd-source projection, exact product landing and deduplication, six-window occupancy, permanent shell closure, finite-boundary adaptive extension
- **Exact window identity:** \(T_N=C_N-Q_N=C_N-U_N+D_N\)
- **Current universal proof obligation:** \(Q_N<C_N\)
- **Zenodo DOI:** https://doi.org/10.5281/zenodo.22888216
- **GitHub research directory:** [`twin-prime/`](twin-prime/)
- [Shell framework record](twin-prime/paper/#september-2026-shell-framework)

### Mathematical scope

The paper proves the exact finite-shell projection and accounting framework and isolates the universal non-full-coverage inequality as the remaining load-bearing theorem. The shell sequence is not an arbitrary family of intervals: it is the continuous admissible chain \((3^N,3^{N+1})\), with predecessor sources bound to the left boundary.

The exact structural results and finite verification records are not presented as a substitute for the unresolved universal inequality.

## 7. Previous canonical twin-prime record

### Twin-Prime Generation Completeness: Strong Exact Localization Operator and Core Candidate Theorems C0/C1

*Source Decomposition, Occupancy, and Exact Localization Between Consecutive Prime Squares*

- **Author:** Xiangrui Wang
- **Version:** v2.0
- **Date:** September 20, 2026
- **Zenodo DOI:** https://doi.org/10.5281/zenodo.22851583
- **Role in chronology:** prime-square exact-localization stage preceding the September shell framework
- **Earlier archive:** *A Complete Analysis of Twin Primes*, v1.4.2 — https://doi.org/10.5281/zenodo.22701838

---

# Status boundaries

The repository distinguishes project-level theorem claims, archival publication records, candidate-theorem certification, and external mathematical acceptance.

```text
PROJECT_GLOBAL_COLLATZ = PROVED / FROZEN
LATEST_PROJECT_PROOF_DOI = 10.5281/zenodo.22246883
COMMUNITY_STATUS_OF_COLLATZ = OPEN

TWIN_PRIME_RESEARCH_DIRECTION = SPATIAL LAW
TWIN_PRIME_CURRENT_DOI = 10.5281/zenodo.25759971
TWIN_PRIME_SQUARE_CERTIFICATE_DOI = 10.5281/zenodo.25618559
TWIN_PRIME_VERIFIED_PRIME_STARTS = 5 <= p <= 1000000 (78496 intervals)
TWIN_PRIME_SHELL_FRAMEWORK_DOI = 10.5281/zenodo.22888216
TWIN_PRIME_SEPTEMBER_SHELL = I_N = (3^N, 3^(N+1))
TWIN_PRIME_EXACT_WINDOW_IDENTITY = T_N = C_N - Q_N = C_N - U_N + D_N
TWIN_PRIME_UNIVERSAL_NON_FULL_COVERAGE = PENDING
PRE_SHELL_TWIN_PRIME_DOI = 10.5281/zenodo.22851583
EARLIER_TWIN_PRIME_ARCHIVE_DOI = 10.5281/zenodo.22701838
COMMUNITY_STATUS_OF_TWIN_PRIME_CONJECTURE = OPEN

FINITE_AUDIT != SUBSTITUTE_FOR_SYMBOLIC_PROOF
PROJECT_THEOREM_STATUS != PEER_REVIEWED_COMMUNITY_ACCEPTANCE
```
