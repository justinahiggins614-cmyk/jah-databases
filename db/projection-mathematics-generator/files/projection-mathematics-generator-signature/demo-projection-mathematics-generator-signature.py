from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def pt(p):
    return "(" + ", ".join(fr(v) for v in p) + ")"
def mat(m):
    return "[" + ", ".join("[" + ", ".join(fr(v) for v in row) + "]" for row in m) + "]"
p=(1, 2, 3); plane='xy'
if plane=='xy': q=(p[0],p[1],0)
elif plane=='xz': q=(p[0],0,p[2])
else: q=(0,p[1],p[2])
print(f"orthographic projection of {pt(p)} onto the {plane}-plane is {pt(q)}")
