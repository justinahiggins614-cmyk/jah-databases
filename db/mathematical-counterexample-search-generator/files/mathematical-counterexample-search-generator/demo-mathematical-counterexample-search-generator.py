from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def isp(n):
    return n>=2 and all(n%i for i in range(2,int(n**0.5)+1))
def sf(n):
    i=2
    while i*i<=n:
        if n%i==0: return i
        i+=1 if i==2 else 2
    return n
for n in range(0,40+1):
    v=n*n+n+41
    if not isp(v):
        print(f"Counterexample to n^2+n+41 always prime: n={n} gives {v} = {sf(v)} x {v//sf(v)} in a search to 40")
        break

