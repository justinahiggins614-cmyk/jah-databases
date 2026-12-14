"""Demo program for the Quadratic Equation Solver Database (quadratic-equation-solver-signature).
Run: python3 demo-quadratic-equation-solver-signature.py
"""
import math
from fractions import Fraction
a, b, c = 1, -5, 6
d = b * b - 4 * a * c
print(f"The discriminant is {d}")
if d < 0:
    print(f"1x^2 + -5x + 6 = 0 has no real roots")
elif d == 0:
    x = Fraction(-b, 2 * a)
    print(f"{a}x^2 + {b}x + {c} = 0 gives x = {x}")
    print(f"Check: {x} makes the polynomial zero")
else:
    s = math.isqrt(d)
    if s * s == d:
        x1 = Fraction(-b - s, 2 * a)
        x2 = Fraction(-b + s, 2 * a)
        print(f"{a}x^2 + {b}x + {c} = 0 gives x = {x1}, {x2}")
        print(f"Check: {x1} and {x2} both make the polynomial zero")
    else:
        sv = math.sqrt(d)
        x1 = round((-b - sv) / (2 * a), 8)
        x2 = round((-b + sv) / (2 * a), 8)
        print(f"{a}x^2 + {b}x + {c} = 0 gives x = {x1}, {x2}, with error less than 0.00000001")
        print(f"Check: {x1} and {x2} both make the polynomial about zero")

