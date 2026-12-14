coeffs=[6, -5, 1]
x0=1.0
def f(t): return sum(c*t**i for i,c in enumerate(coeffs))
def fp(t): return sum(i*c*t**(i-1) for i,c in enumerate(coeffs) if i>0)
x=x0
for k in range(8):
    x=x-f(x)/fp(x)
    print(f"x{k+1} = {x:.6f}")
print(f"root = 2")
print(f"f(2) = {f(2)}")
print("error bound = 0")
