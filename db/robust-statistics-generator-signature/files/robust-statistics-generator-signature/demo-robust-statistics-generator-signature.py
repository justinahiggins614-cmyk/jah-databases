from fractions import Fraction
sample=[3, 1, 4, 1, 5, 9]
vals=[Fraction(v[0],v[1]) if isinstance(v,list) else Fraction(v) for v in sample]
s=sorted(vals); n=len(s)
med=s[n//2] if n%2==1 else (s[n//2-1]+s[n//2])/2
print(f'median = {med}')
