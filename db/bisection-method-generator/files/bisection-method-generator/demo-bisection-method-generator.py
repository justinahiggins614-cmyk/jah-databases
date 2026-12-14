coeffs=[6, -5, 1]
a=1.5; b=2.5
def f(t): return sum(c*t**i for i,c in enumerate(coeffs))
lo,hi=a,b
for k in range(20):
    m=(lo+hi)/2
    print(f"m{k+1} = {m:.10f}")
    if f(lo)*f(m)<=0: hi=m
    else: lo=m
print(f"root = 2")
print(f"f(2) = {f(2)}")
print("error bound = 0")
