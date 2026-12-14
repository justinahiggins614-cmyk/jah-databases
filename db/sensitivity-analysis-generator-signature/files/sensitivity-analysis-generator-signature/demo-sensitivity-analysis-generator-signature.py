from fractions import Fraction
coeffs=[5, 3, 2]; x0=2; dxn,dxd=1,10
f=sum(c*x0**i for i,c in enumerate(coeffs))
fp=sum(i*c*x0**(i-1) for i,c in enumerate(coeffs) if i>=1)
el=Fraction(x0*fp,f); lin=Fraction(fp*dxn,dxd); dx=Fraction(dxn,dxd)
print(f"f({x0}) = {f}, f'({x0}) = {fp}, elasticity {el}, linear change for dx {dx} is {lin}")
