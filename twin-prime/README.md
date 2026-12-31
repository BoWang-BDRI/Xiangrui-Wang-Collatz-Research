# Twin Prime Research — Spatial Law

**Author:** Xiangrui Wang  
**Research program:** Independent Number Theory Research  
**Current direction:** **Spatial Law**  
**Latest preprints** · [D v1.3](https://bowang-bdri.github.io/Xiangrui-Wang-Collatz-Research/papers/cube-root-sieve/) · [M v1.1](https://bowang-bdri.github.io/Xiangrui-Wang-Collatz-Research/papers/square-classes/) · [H v1.3](https://bowang-bdri.github.io/Xiangrui-Wang-Collatz-Research/papers/modal-spans/) · [J v1.0](https://bowang-bdri.github.io/Xiangrui-Wang-Collatz-Research/papers/transition-biases/) · [G v1.1](https://bowang-bdri.github.io/Xiangrui-Wang-Collatz-Research/papers/gap-champions/)

## Papers A–H, J and M

[Publications and supporting files](paper/) · [BibTeX](paper/preprints.bib) · [Research roadmap](RESEARCH_ROADMAP.md)

| Paper | Topic | Version DOI |
|---|---|---|
| D | [Sign changes in divisor bands](https://bowang-bdri.github.io/Xiangrui-Wang-Collatz-Research/papers/cube-root-sieve/) | [10.5281/zenodo.25759971](https://doi.org/10.5281/zenodo.25759971) |
| M | [Square classes and prime supports](https://bowang-bdri.github.io/Xiangrui-Wang-Collatz-Research/papers/square-classes/) | [10.5281/zenodo.25751417](https://doi.org/10.5281/zenodo.25751417) |
| H | [Modal spans and ordered gaps](https://bowang-bdri.github.io/Xiangrui-Wang-Collatz-Research/papers/modal-spans/) | [10.5281/zenodo.25690020](https://doi.org/10.5281/zenodo.25690020) |
| J | [Directed transitions between residue classes](https://bowang-bdri.github.io/Xiangrui-Wang-Collatz-Research/papers/transition-biases/) | [10.5281/zenodo.25685636](https://doi.org/10.5281/zenodo.25685636) |
| G | [Gap champions in the twin-prime sieve](https://bowang-bdri.github.io/Xiangrui-Wang-Collatz-Research/papers/gap-champions/) | [10.5281/zenodo.25652769](https://doi.org/10.5281/zenodo.25652769) |
| F | Sifted pairs between consecutive prime squares | [10.5281/zenodo.25618559](https://doi.org/10.5281/zenodo.25618559) |
| E | Signed divisor sums near the square-root threshold | [10.5281/zenodo.25586543](https://doi.org/10.5281/zenodo.25586543) |
| C | Semiprimes and collisions in short prime-square windows | [10.5281/zenodo.25417080](https://doi.org/10.5281/zenodo.25417080) |
| B | Crossing centers in triadic shells | [10.5281/zenodo.25132276](https://doi.org/10.5281/zenodo.25132276) |
| A | Finite descent and inheritance bounds | [10.5281/zenodo.25171749](https://doi.org/10.5281/zenodo.25171749) |

## Reproduce the finite certificate

The [Paper F data directory](paper/F-v1.1/) contains the per-window counts and the 91 supplementary witnesses. The check uses integer arithmetic and the Python standard library. The full Zenodo archive also includes the enumeration programs and Lean checks.

## September 2026 shell framework

[Archived September 22](https://doi.org/10.5281/zenodo.22888216)

**Finite-Boundary Adaptive Shells and Exact Multiplicative Occupancy for Twin-Prime Windows**

The September paper studies twin-prime windows through the continuous admissible shell chain

$$
I_N=(3^N,3^{N+1}),\qquad N\ge2.
$$

All predecessor odd integers below the left boundary are retained as sources. Their actual odd products are projected into the current shell, deduplicated by landing position, and only then classified as composite occupancy, prime residuals, and twin-prime windows.

The shell capacity is

$$
C_N=3^{N-1},
$$

and the exact twin-window count is

$$
\boxed{T_N=C_N-Q_N=C_N-U_N+D_N}.
$$

The normalized entry law

$$
1<\frac{a}{A_N}b<3
$$

has the same form at every scale, while

$$
a\ge A_N,\ b\ge3
\Longrightarrow
ab\ge3A_N
$$

gives the no-retroactive-fill property: completed shells are permanent.

The final universal load-bearing condition is

$$
\boxed{Q_N<C_N}.
$$

It is kept explicit rather than hidden inside a definition. Finite computation and exact identities are not substituted for a universal proof.

## Research roadmap

- [`RESEARCH_ROADMAP.md`](RESEARCH_ROADMAP.md) — chronological route from bottom-level occupancy through prime-square localization to the December preprints.

## Repository contents

- `paper/README.md` — versioned preprints, summaries and downloads.
- `CITATION.cff` — preferred citation for the certificate data.
- `code/exact_integer_audit_v1_4.py` — historical exact finite regression audit.
- `code/counterexample_condition_audit_v1_4.py` — historical counterexample-condition audit.

## Previous records

**Twin-Prime Generation Completeness: Strong Exact Localization Operator and Core Candidate Theorems C0/C1**, v2.0  
DOI: https://doi.org/10.5281/zenodo.22851583

**A Complete Analysis of Twin Primes**, v1.4.2  
DOI: https://doi.org/10.5281/zenodo.22701838

## Citation and scope

Cite the version DOI of the work you use. For the certificate data, cite [Paper F v1.1](https://doi.org/10.5281/zenodo.25618559). For the shell identity, cite the [September framework](https://doi.org/10.5281/zenodo.22888216). The finite interval test leaves the universal question open.
