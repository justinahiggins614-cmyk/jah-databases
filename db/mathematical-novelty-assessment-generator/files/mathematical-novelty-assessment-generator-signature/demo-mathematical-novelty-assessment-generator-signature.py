from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
M=2; S=1; R=3; o=Fraction('1/4'); raw=3*M+2*S+4*R; score=Fraction(raw,34)-o
print(f"Novelty assessment candidate: methods {M}, symbols {S}, results {R}, overlap 1/4 gives assessment score {fr(score)}")

