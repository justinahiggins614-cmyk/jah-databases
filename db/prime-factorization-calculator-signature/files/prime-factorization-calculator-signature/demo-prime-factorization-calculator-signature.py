"""Demo program for the Prime Factorization Calculator Database (prime-factorization-calculator-signature).
Run: python3 demo-prime-factorization-calculator-signature.py
"""
n = 60
def _factorize(m):
    out = []
    d = 2
    while d * d <= m:
        if m % d == 0:
            e = 0
            while m % d == 0:
                m //= d
                e += 1
            out.append((d, e))
        d += 1 if d == 2 else 2
    if m > 1:
        out.append((m, 1))
    return out
def _factor_str(fs):
    return " * ".join(str(pp) if e == 1 else str(pp) + "^" + str(e) for pp, e in fs)
def _div_line(m, fs):
    return "Divide " + str(m) + " by primes in order: " + ", ".join(str(pp) + " divides it " + str(e) + " time" + ("s" if e > 1 else "") for pp, e in fs) + "."
m = 60
fs = _factorize(m)
print(_div_line(m, fs))
print("The prime factors multiply back to " + str(m) + ".")
print("Answer: 60 = " + _factor_str(fs))

