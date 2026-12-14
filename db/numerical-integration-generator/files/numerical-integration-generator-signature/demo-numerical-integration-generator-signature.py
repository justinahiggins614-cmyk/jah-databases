coeffs=[1, 0, 0, 0, 1]; a,b,n=0,1,4
def f(x): return sum(c*x**i for i,c in enumerate(coeffs))
h=(b-a)/n; s=f(a)+f(b)
for i in range(1,n): s+=(4 if i%2==1 else 2)*f(a+i*h)
approx=s*h/3
anti=[0]+[c/(i+1) for i,c in enumerate(coeffs)]
exact=sum(c*b**i for i,c in enumerate(anti))-sum(c*a**i for i,c in enumerate(anti))
err=abs(approx-exact); max4=abs(24*coeffs[4]); bound=((b-a)**5)/(180*n**4)*max4
print(f"Simpson n={n}: {approx:.6f}; exact {exact:.6f}; error {err:.6f}; bound {bound:.6f}")
print(f"error bound = {bound:.6f}")
