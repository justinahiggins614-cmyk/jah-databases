def greedy_activity(acts):
    chosen=[]; last=None
    for s,f in sorted(acts, key=lambda a: a[1]):
        if last is None or s>=last:
            chosen.append((s,f)); last=f
    return chosen
def greedy_coins(amount):
    coins=[]
    for c in (25,10,5,1):
        while amount>=c:
            coins.append(c); amount-=c
    return coins
def frac_knapsack(items, cap):
    from fractions import Fraction
    val=Fraction(0); left=cap
    for v,w in sorted(items, key=lambda iv: Fraction(iv[0],iv[1]), reverse=True):
        if left<=0: break
        take=min(w,left)
        val+=Fraction(v*take,w); left-=take
    return val
def min_points(ivs):
    pts=[]; last=None
    for s,f in sorted(ivs, key=lambda a: a[1]):
        if last is None or s>last:
            pts.append(f); last=f
    return pts
from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def H(n):
    return sum((Fraction(1,i) for i in range(1,n+1)), Fraction(0))
print(f"activity selection on 11 activities picks {len(greedy_activity([(1, 4), (3, 5), (0, 6), (5, 7), (3, 9), (5, 9), (6, 10), (8, 11), (8, 12), (2, 14), (12, 16)]))} activities, starting with {greedy_activity([(1, 4), (3, 5), (0, 6), (5, 7), (3, 9), (5, 9), (6, 10), (8, 11), (8, 12), (2, 14), (12, 16)])[0]}")
