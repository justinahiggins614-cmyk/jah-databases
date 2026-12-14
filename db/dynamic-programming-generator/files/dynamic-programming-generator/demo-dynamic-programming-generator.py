n=0
fib=[0,1]
for _ in range(2,n+1): fib.append(fib[-1]+fib[-2])
print(f'F({n}) = {fib[n] if n>=1 else 0}')
