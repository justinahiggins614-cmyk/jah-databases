a,b,c,x0=1,-4,0,0
t=1/(4*a); x=x0
for _ in range(10): x=x-t*(2*a*x+b)
fx=a*x*x+b*x+c; grad=2*a*x+b; bound=abs(grad)/(2*a)
print(f'x = {x:.6f}, f(x) = {fx:.6f}, gradient = {grad:.6f}, error bound = {bound:.6f}')
