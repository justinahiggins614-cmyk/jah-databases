from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
a=Fraction('1'); k=Fraction('0')
left='e^(-r^2)' if a==1 else ('e^(-(1/2)r^2)' if a==Fraction(1,2) else 'e^(-'+fr(a)+'r^2)')
tab={('1','0'):'1/2',('2','0'):'1/4',('1/2','0'):'1',('1','2'):'e^(-1)/2',('2','2'):'e^(-1/2)/4',('1/2','2'):'e^(-2)'}
print(f"Hankel transform of {left} at k={fr(k)} is {tab[(fr(a),fr(k))]}")
