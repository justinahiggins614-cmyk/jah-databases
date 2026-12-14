"""Demo program for the Simultaneous Equation Solver Database (simultaneous-equation-solver-signature).
Run: python3 demo-simultaneous-equation-solver-signature.py
"""
from fractions import Fraction
m = [[1, 1, 1], [2, -1, 1], [1, 2, -1]]
d = [6, 3, 2]
def det3(a):
    return (a[0][0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1])
            - a[0][1] * (a[1][0] * a[2][2] - a[1][2] * a[2][0])
            + a[0][2] * (a[1][0] * a[2][1] - a[1][1] * a[2][0]))
det = det3(m)
print(f"The determinant is {det}")
print(f"Equations: {m[0][0]}x + {m[0][1]}y + {m[0][2]}z = {d[0]}; {m[1][0]}x + {m[1][1]}y + {m[1][2]}z = {d[1]}; {m[2][0]}x + {m[2][1]}y + {m[2][2]}z = {d[2]}")
if det == 0:
    print("The system has no unique solution: the determinant is zero")
else:
    out = []
    for j in range(3):
        mj = [row[:] for row in m]
        for i in range(3):
            mj[i][j] = d[i]
        out.append(Fraction(det3(mj), det))
    x, y, z = out
    print(f"x = {x}, y = {y}, z = {z}")
    for i in range(3):
        print(f"Check: row {i + 1} gives {m[i][0] * x + m[i][1] * y + m[i][2] * z}")

