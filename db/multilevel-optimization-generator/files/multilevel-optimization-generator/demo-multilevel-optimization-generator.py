from fractions import Fraction as F
b,c,zh,yh,xh=2,4,F(5,2),F(3,1),F(7,2)
d3=abs(zh-b); r2=yh-(zh+c)/2; d2=abs(r2)+d3/2; d1=abs(xh-yh)+d2
print(f'multilevel solution x = {xh} with error bound {d1} for b = {b} and c = {c} (level errors: z {d3}, y {d2})')
