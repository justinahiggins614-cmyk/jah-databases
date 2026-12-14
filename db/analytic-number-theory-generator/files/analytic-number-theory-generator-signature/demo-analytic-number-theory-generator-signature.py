x=10
sieve=[True]*(x+1); sieve[0]=sieve[1]=False
for i in range(2,int(x**0.5)+1):
    if sieve[i]:
        for j in range(i*i,x+1,i): sieve[j]=False
print(f'pi({x}) = {sum(sieve)}')
