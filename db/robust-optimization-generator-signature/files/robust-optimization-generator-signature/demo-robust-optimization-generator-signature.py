from fractions import Fraction as F
a1=F(0,1); a2=F(2,1); h=F(1,10)
pts=[i*h for i in range(21)]
def cost(x): return max((x-a1)**2,(x-a2)**2)
xh=min(pts,key=cost); vh=cost(xh)
print(f'robust optimum approx = {xh}, worst-case cost approx = {vh}')
