from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
w1=3; w2=1; kc=Fraction(abs(w1-w2),2)
print(f"two oscillators with frequencies {w1} and {w2} synchronize when the coupling exceeds {fr(kc)}")
