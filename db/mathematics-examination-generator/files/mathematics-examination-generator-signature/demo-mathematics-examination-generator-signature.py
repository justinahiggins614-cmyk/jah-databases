from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
def eqtxt(a, b, c):
    t = str(a) + "x"
    if b < 0:
        t += " - " + str(-b)
    elif b > 0:
        t += " + " + str(b)
    return t + " = " + str(c)

def qtext(spec):
    k = spec[0]
    if k == "linear":
        return "Solve " + eqtxt(spec[1], spec[2], spec[3])
    if k == "times":
        return "Solve " + str(spec[1]) + "x = " + str(spec[2])
    if k == "divide":
        return "Solve x/" + str(spec[1]) + " = " + str(spec[2])
    if k == "rect-area":
        return "Find the area of a rectangle " + str(spec[1]) + " by " + str(spec[2])
    if k == "square-perimeter":
        return "Find the perimeter of a square of side " + str(spec[1])
    if k == "circle-area":
        return "Find the area of a circle of radius " + str(spec[1])
    if k == "triangle-area":
        return "Find the area of a triangle with base " + str(spec[1]) + " and height " + str(spec[2])
    if k == "frac-add":
        return "Add " + fr(Fraction(spec[1], spec[2])) + " + " + fr(Fraction(spec[3], spec[4]))
    if k == "frac-sub":
        return "Subtract " + fr(Fraction(spec[1], spec[2])) + " - " + fr(Fraction(spec[3], spec[4]))
    if k == "frac-mul":
        return "Multiply " + fr(Fraction(spec[1], spec[2])) + " x " + fr(Fraction(spec[3], spec[4]))
    if k == "frac-simplify":
        return "Simplify " + fr(Fraction(spec[1], spec[2]))
    if k == "percent":
        return "Find " + str(spec[1]) + "% of " + str(spec[2])
    if k == "power":
        return "Evaluate " + str(spec[1]) + "^" + str(spec[2])
    if k == "bag":
        return "A bag has " + str(spec[2]) + " balls, " + str(spec[1]) + " red. Find the probability of drawing a red ball"
    if k == "die":
        return "Find the probability of rolling a 1 on a fair " + str(spec[1]) + "-sided die"
    if k == "coins":
        return "Find the probability of " + str(spec[1]) + " heads in " + str(spec[1]) + " coin tosses"
    if k == "aces":
        return "Find the probability of drawing an ace from a pack of 52 cards"
    raise ValueError("bad exam question " + k)

def qanswer(spec):
    k = spec[0]
    if k == "linear":
        return fr(Fraction(spec[3] - spec[2], spec[1]))
    if k == "times":
        return fr(Fraction(spec[2], spec[1]))
    if k == "divide":
        return str(spec[1] * spec[2])
    if k == "rect-area":
        return str(spec[1] * spec[2])
    if k == "square-perimeter":
        return str(4 * spec[1])
    if k == "circle-area":
        return str(spec[1] * spec[1]) + "\u03c0"
    if k == "triangle-area":
        return fr(Fraction(spec[1] * spec[2], 2))
    if k == "frac-add":
        return fr(Fraction(spec[1], spec[2]) + Fraction(spec[3], spec[4]))
    if k == "frac-sub":
        return fr(Fraction(spec[1], spec[2]) - Fraction(spec[3], spec[4]))
    if k == "frac-mul":
        return fr(Fraction(spec[1], spec[2]) * Fraction(spec[3], spec[4]))
    if k == "frac-simplify":
        return fr(Fraction(spec[1], spec[2]))
    if k == "percent":
        return fr(Fraction(spec[1] * spec[2], 100))
    if k == "power":
        return str(spec[1] ** spec[2])
    if k == "bag":
        return fr(Fraction(spec[1], spec[2]))
    if k == "die":
        return fr(Fraction(1, spec[1]))
    if k == "coins":
        return fr(Fraction(1, 2 ** spec[1]))
    if k == "aces":
        return "1/13"
    raise ValueError("bad exam question " + k)
qs = [['linear', 2, 3, 7, 5], ['linear', 3, -5, 10, 5], ['linear', 4, -1, 11, 5], ['linear', 5, 2, 17, 5]]
total = sum(q[-1] for q in qs)
parts = []
for qi, spec in enumerate(qs, 1):
    parts.append("Q" + str(qi) + " (" + str(spec[-1]) + " marks): " + qtext(spec) + ".")
print("Exam: Algebra. Questions: 4. Total marks: " + str(total) + ". " + " ".join(parts))

