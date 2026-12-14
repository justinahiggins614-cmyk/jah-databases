from fractions import Fraction
pts=[(0, 1), (1, 3), (2, 5)]
n=len(pts); Sx=sum(p[0] for p in pts); Sy=sum(p[1] for p in pts)
Sxy=sum(p[0]*p[1] for p in pts); Sx2=sum(p[0]**2 for p in pts)
print(f'm = {Fraction(n*Sxy-Sx*Sy, n*Sx2-Sx*Sx)}')
