from fractions import Fraction
pts=[(0, 0), (4, 0), (0, 3)]
n=len(pts)
s=sum(Fraction(pts[i][0])*Fraction(pts[(i+1)%n][1])-Fraction(pts[i][1])*Fraction(pts[(i+1)%n][0]) for i in range(n))
area=abs(s)/2
print(f'area = {area}')
