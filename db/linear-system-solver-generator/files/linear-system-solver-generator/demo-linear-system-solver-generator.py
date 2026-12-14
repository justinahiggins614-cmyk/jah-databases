from fractions import Fraction
a,b,c,d,e,f = 1,1,1,-1,5,1
det = a*d-b*c
x = Fraction(e*d-b*f, det); y = Fraction(a*f-e*c, det)
print(f"The system [[{a}, {b}], [{c}, {d}]] with right-hand side ({e}, {f}) has the solution x = {x} and y = {y}.")
print(f"Checking: {a} times {x} plus {b} times {y} is {a*x+b*y}, and {c} times {x} plus {d} times {y} is {c*x+d*y}.")
