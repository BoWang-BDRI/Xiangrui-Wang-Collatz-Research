# Paper F v1.1 · Finite certificates

Xiangrui Wang, *Sifted pairs between consecutive prime squares: random translations, semiprime counts and finite certificates*. [Zenodo preprint, 25 December 2026](https://doi.org/10.5281/zenodo.25618559).

[Paper (PDF)](https://zenodo.org/records/25618559/files/Wang_Sifted_Pairs_v1.1.pdf) · [Full reproduction package (ZIP)](https://zenodo.org/records/25618559/files/Wang_Sifted_Pairs_v1.1_Reproduction.zip)

## Check the finite certificate

Run `python verify.py` here with Python 3.10 or later. The checker uses only the standard library. Its expected output is

```text
PASS 78,496 windows, 91 witnesses, minimum 1, total lower bound 977,605,660
```

The two CSVs are byte-for-byte copies from `Twin_Square_Absorb_v03.zip` inside the Zenodo package. [verify.py](verify.py) is a separate repository checker for Section 6. It verifies the [checksums](SHA256SUMS.txt), consecutive prime starts, cutoffs, witness factorizations and four integer inequalities per window. It takes the enumerated counts as inputs. Appendix B and the full package provide the enumeration programs, independent comparisons and Lean checks.

## Reading the tables

[base.csv](base.csv) has one row for every prime $5\le p\le 10^6$. The last start is 999,983 and its successor is 1,000,003.

| Fields | Definition |
|---|---|
| `p,P` | Consecutive primes defining the open interval $(p^2,P^2)$. |
| `t,y` | Integer cutoffs with $t^3<P^2\le(t+1)^3$ and $y^5\le p^4<(y+1)^5$. |
| `L,Z` | Number of complete cells $(p^2+4+6j,p^2+6+6j)$ with $0\le j<L$, and number whose endpoints both avoid prime factors through $t$. |
| `FL,FR` | Left and right endpoints in those $Z$ cells with least prime factor in $(t,y]$. |
| `BL,BR` | Left and right endpoints in those $Z$ cells with least prime factor in $(y,p]$. |

[credits.csv](credits.csv) lists 91 distinct cells in 24 windows. For each `p,j`, put $m=p^2+5+6j$. The sign `sigma` gives $sr=m+\sigma$ and $qv=m-\sigma$ with primes $t<s<q\le p<P\le v<r$ and $s\le y$. The auxiliary fields are $d=(q-s)/2$, $e=(r-v)/2$ and $h=e-d$. A `credit` of 4 means $q\le y$ and a credit of 5 means $q>y$.

Per window, let $F=F_L+F_R$, $B=B_L+B_R$ and let $f,g$ count witnesses of credit 4 and 5 respectively. The certified lower bound on twin pairs is $Z-F-B+f+g$. Its sum is a lower bound over the stated finite range. Positivity for every consecutive prime-square interval remains open.

Copyright © 2026 Xiangrui Wang. All rights reserved.
