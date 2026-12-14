from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
def wq(spec):
    k = spec[0]
    if k == "add":
        return str(spec[1]) + " + " + str(spec[2]), str(spec[1] + spec[2])
    if k == "subtract":
        return str(spec[1]) + " - " + str(spec[2]), str(spec[1] - spec[2])
    if k == "multiply":
        return str(spec[1]) + " x " + str(spec[2]), str(spec[1] * spec[2])
    if k == "divide":
        return str(spec[1]) + " / " + str(spec[2]), str(spec[1] // spec[2])
    if k == "frac-add":
        a = Fraction(spec[1], spec[2])
        b = Fraction(spec[3], spec[4])
        return fr(a) + " + " + fr(b), fr(a + b)
    if k == "linear":
        a, b, c = spec[1], spec[2], spec[3]
        t = str(a) + "x" + (" - " + str(-b) if b < 0 else " + " + str(b)) + " = " + str(c)
        return "Solve " + t + " for x", fr(Fraction(c - b, a))
    if k == "percent":
        return str(spec[1]) + "% of " + str(spec[2]), fr(Fraction(spec[1] * spec[2], 100))
    if k == "power":
        return str(spec[1]) + "^" + str(spec[2]), str(spec[1] ** spec[2])
    raise ValueError("bad worksheet question " + k)
qs = [['multiply', 6, 7], ['multiply', 8, 9], ['multiply', 5, 4], ['multiply', 3, 11], ['multiply', 9, 6]]
parts = []
for qi, spec in enumerate(qs, 1):
    q, a = wq(spec)
    parts.append("Q" + str(qi) + ": " + q + " = " + a + ".")
print("Worksheet: Multiplication practice. " + " ".join(parts))

