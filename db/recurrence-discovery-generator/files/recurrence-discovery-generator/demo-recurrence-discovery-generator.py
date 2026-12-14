from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
seq=[1, 2, 7, 20, 61, 182]
a0,a1,a2,a3=seq[0],seq[1],seq[2],seq[3]
det=Fraction(a1*a1-a0*a2)
p=(Fraction(a2)*a1-Fraction(a0)*a3)/det
q=(Fraction(a1)*a3-Fraction(a2)*a2)/det
ok=all(seq[i]==p*seq[i-1]+q*seq[i-2] for i in range(2,len(seq)))
rec='a(n) = '+fr(p)+' a(n-1)'+(' + '+fr(q)+' a(n-2)' if q>=0 else ' - '+fr(-q)+' a(n-2)')
print(f"the sequence {seq} follows the recurrence {rec}")
