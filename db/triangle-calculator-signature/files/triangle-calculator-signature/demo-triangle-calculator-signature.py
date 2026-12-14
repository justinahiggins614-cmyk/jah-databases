"""Demo program for the Triangle Calculator Database (triangle-calculator-signature).
Run: python3 demo-triangle-calculator-signature.py
"""
import math
def fmt2(x):
    return str(int(x)) if x == int(x) else '%.2f' % x
a = 3
b = 4
c = 5
if a < 0 or b < 0 or c < 0:
    print("a side must not be below zero: the input is rejected")
    print("Answer: a triangle with sides " + str(a) + ", " + str(b) + " and " + str(c) + " is rejected")
elif a == 0 or b == 0 or c == 0:
    print("a side must be above zero: the input is rejected")
    print("Answer: a triangle with sides " + str(a) + ", " + str(b) + " and " + str(c) + " is rejected")
elif not (a + b > c and a + c > b and b + c > a):
    print("the sides do not make a triangle: the input is rejected")
    print("Answer: a triangle with sides " + str(a) + ", " + str(b) + " and " + str(c) + " is rejected")
else:
    per = a + b + c
    s = per / 2
    area = math.sqrt(s * (s - a) * (s - b) * (s - c))
    ang_a = math.degrees(math.acos(max(-1, min(1, (b*b + c*c - a*a) / (2*b*c)))))
    ang_b = math.degrees(math.acos(max(-1, min(1, (a*a + c*c - b*b) / (2*a*c)))))
    ang_c = 180 - ang_a - ang_b
    print("Add the sides: " + str(a) + " + " + str(b) + " + " + str(c) + " = " + fmt2(per) + ".")
    print("Half the perimeter is " + fmt2(s) + "; Heron gives the area " + fmt2(area) + ".")
    print("The angles are " + fmt2(ang_a) + ", " + fmt2(ang_b) + " and " + fmt2(ang_c) + " degrees.")
    print("Answer: Triangle with sides " + str(a) + ", " + str(b) + " and " + str(c) + ": perimeter " + fmt2(per) + ", area " + fmt2(area))

