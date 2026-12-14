"""Demo program for the Diophantine Equation Inventor Database (diophantine-equation-inventor-signature).
Run: python3 demo-diophantine-equation-inventor-signature.py
"""
label = "Pell equation with D of 30"
print("record:", label)
formula = "pell_minimal_x(30)"
print("formula:", formula)
import math
D = 30
y = 1
while True:
    v = 1 + D*y*y
    x = math.isqrt(v)
    if x*x == v: break
    y += 1
x1, y1 = x, y
check = x1*x1 - D*y1*y1
print("D:", D)
print("smallest x:", x1)
print("smallest y:", y1)
print("check:", check)
x = 1
while True:
    v = x*x - 1
    if v % D == 0:
        y = math.isqrt(v // D)
        if y*y == v // D: break
    x += 1
x2, y2 = x, y
print("smallest x second method:", x2)
print("smallest y second method:", y2)
print("value:", x1)
print("second method value:", x2)
print("methods agree:", x1 == x2 and y1 == y2)
