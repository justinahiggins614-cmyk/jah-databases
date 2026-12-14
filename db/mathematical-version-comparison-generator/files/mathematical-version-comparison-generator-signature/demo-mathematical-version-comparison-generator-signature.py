from fractions import Fraction
old=Fraction(11,1); new=Fraction(14,1)
d=new-old
sign='+' if d>0 else ''
print(f'change = {sign}{d} (from {old} to {new})')
