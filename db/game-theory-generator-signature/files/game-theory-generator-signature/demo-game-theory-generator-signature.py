from fractions import Fraction
m=[[3, 1], [0, 2]]
a,b=m[0]; c,d=m[1]; D=a-b-c+d
p=Fraction(d-c,D); v=Fraction(a*d-b*c,D)
print(f"mixed strategy: row plays row 1 with probability {p}; value {v}")
