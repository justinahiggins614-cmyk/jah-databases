from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
pts=[(0, 0), (3, 0), (0, 4), (3, 4)]
def dist(a,b): return abs(a[0]-b[0])+abs(a[1]-b[1])
n=len(pts); tour=[0]; used={0}; L=0; cur=0
while len(tour)<n:
    d,j=min((dist(pts[cur],pts[j]),j) for j in range(n) if j not in used)
    L+=d; cur=j; used.add(cur); tour.append(cur)
L+=dist(pts[cur],pts[0])
inmst={0}; mst=0
while len(inmst)<n:
    d,i,j=min((dist(pts[i],pts[j]),i,j) for i in inmst for j in range(n) if j not in inmst)
    mst+=d; inmst.add(j)
print("the nearest-neighbour tour of " + str(pts) + " has length " + str(L) + ", and the approximation ratio bound is " + fr(Fraction(L,mst)))
