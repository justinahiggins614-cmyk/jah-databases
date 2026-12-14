from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def punnett(p1, p2):
    # p1, p2: parental allele distributions as (P(A), P(a)) Fractions
    return {"AA": p1[0]*p2[0], "Aa": p1[0]*p2[1]+p1[1]*p2[0], "aa": p1[1]*p2[1]}
AA=(Fraction(1),Fraction(0)); Aa=(Fraction(1,2),Fraction(1,2)); aa=(Fraction(0),Fraction(1))
d=punnett(Aa,Aa)
print(f"Cross { 'Aa' } by { 'Aa' } gives genotype { 'aa' } with probability {fr(d['aa'])}")
