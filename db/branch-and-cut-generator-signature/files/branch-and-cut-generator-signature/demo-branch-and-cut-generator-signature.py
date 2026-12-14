from fractions import Fraction
coeffs=[[1, 2], [1, 3]]; rhs=[7, 2]
cs=[Fraction(n,d) for n,d in coeffs]; b=Fraction(rhs[0],rhs[1])
fc=[c-int(c) for c in cs]; fb=b-int(b)
terms=' + '.join(f'{f} x{i+1}' for i,f in enumerate(fc))
print(f'Gomory cut: {terms} >= {fb}')
