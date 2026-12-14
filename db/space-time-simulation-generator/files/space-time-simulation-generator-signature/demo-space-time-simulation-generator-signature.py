from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def vs(v):
    return "[" + ", ".join(fr(a) for a in v) + "]"
def pt(p):
    return "(" + ", ".join(fr(a) for a in p) + ")"
def bl(b):
    return "true" if b else "false"
def bt(tr):
    return "[" + ", ".join(bl(a) for a in tr) + "]"
def vp(p):
    return "(" + ", ".join(fr(a) for a in p) + ")"
x0=Fraction('0'); v0=Fraction('0'); a=Fraction('2'); T=Fraction('1'); h=Fraction('1/4')
def euler(h):
    n=int(T/h); x=x0; v=v0
    for _ in range(n): x=x+h*v; v=v+h*a
    return x
xc=euler(h); xf=euler(h/2); b=abs(xc-xf)
print("Euler free-fall position after " + fr(T) + " with step " + fr(h) + " is " + fr(xc) + "; half-step position is " + fr(xf) + "; step-refinement bound is " + fr(b))
