s='11010110010110101101001011010110'
n1=s.count('1'); n0=32-n1
from fractions import Fraction
chi=Fraction((n1-n0)**2, 32)
def f(x): return str(x.numerator) if x.denominator==1 else f'{x.numerator}/{x.denominator}'
print(f'Monobit test on 32 bits: {n1} ones, chi-square {f(chi)} = {float(chi):.5f}, {'pass' if chi<Fraction(3841,1000) else 'fail'} at 3.841')
