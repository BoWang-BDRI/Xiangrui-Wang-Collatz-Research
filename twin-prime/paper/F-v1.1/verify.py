"""Check the archived Paper F counts and witnesses with integer arithmetic."""
import csv
import hashlib
from itertools import pairwise
from math import isqrt
from pathlib import Path

HERE = Path(__file__).resolve().parent


def check(ok, context):
    if not ok:
        raise ValueError(context)


def rows(filename, header):
    with (HERE / filename).open(encoding="ascii", newline="") as source:
        reader = csv.reader(source, strict=True)
        fields = header.split()
        check(next(reader) == fields, filename)
        for line, row in enumerate(reader, start=2):
            check(len(row) == len(fields), (filename, line))
            yield tuple(map(int, row))


def primes():
    flags = bytearray(b"\x01") * 1_000_004
    for n in range(2, isqrt(len(flags) - 1) + 1):
        if flags[n]:
            multiple = range(n*n, len(flags), n)
            flags[n*n::n] = bytes(len(multiple))
    return [n for n in range(5, len(flags)) if flags[n]]


def prime(n):
    return n >= 2 and all(n % d for d in range(2, isqrt(n) + 1))


def verify():
    manifest = (HERE / "SHA256SUMS.txt").read_text(encoding="ascii")
    for line in manifest.splitlines():
        digest, name = line.split("  ", 1)
        check(hashlib.sha256((HERE / name).read_bytes()).hexdigest() == digest, name)

    by_start = {}
    for p, j, *details in rows("credits.csv", "p j sigma s q r v d e h credit"):
        group = by_start.setdefault(p, {})
        check(j not in group, ("duplicate witness", p, j))
        group[j] = details
    check(len(by_start) == 24, "number of supplemented windows")

    count = middle = mixed = total = 0
    minimum = None
    inputs = rows("base.csv", "p P t y L Z FL FR BL BR")
    for (p, P), row in zip(pairwise(primes()), inputs, strict=True):
        a, b, t, y, L, Z, fl, fr, bl, br = row
        check((a, b) == (p, P) and 6*(L+1) == P*P-p*p, ("interval", p))
        check(t**3 < P*P <= (t+1)**3 and y**5 <= p**4 < (y+1)**5, ("cutoffs", p))
        check(3 <= t <= y < p and 0 < Z <= L and min(fl, fr, bl, br) >= 0
              and max(fl + bl, fr + br) <= Z, ("counts", p))
        F, B = fl + fr, bl + br
        f = g = 0
        for j, record in by_start.pop(p, {}).items():
            sigma, s, q, r, v, d, e, h, credit = record
            center = p*p + 5 + 6*j
            check(0 <= j < L and sigma in (-1, 1) and s*r == center + sigma
                  and q*v == center - sigma, ("products", p, j))
            check(t < s < q <= p < P <= v < r and s <= y
                  and all(map(prime, (s, q, r, v))), ("factors", p, j))
            check(2*d == q-s and 2*e == r-v and h == e-d and s*e-d*v == sigma
                  and credit == 4 + int(q > y), ("witness", p, j))
            f += credit == 4
            g += credit == 5

        lower = Z - F - B + f + g
        check(F < Z+f and g <= B and 5*B + 4*F <= 4*(Z+f) + 5*g
              and lower > 0, ("certificate", p))
        count += 1
        middle += f
        mixed += g
        minimum = lower if minimum is None else min(minimum, lower)
        total += lower

    check(not by_start, "unused witnesses")
    check((count, middle, mixed, minimum, total) == (78496, 2, 89, 1, 977605660),
          "summary")
    print(f"PASS {count:,} windows, {middle + mixed} witnesses, "
          f"minimum {minimum}, total lower bound {total:,}")


if __name__ == "__main__":
    verify()
