hi=10
def isp(n):
    if n<2: return False
    i=2
    while i*i<=n:
        if n%i==0: return False
        i+=1 if i==2 else 2
    return True
assert all(isp(n*n+n+41) for n in range(0,hi+1))
print(f"n squared plus n plus 41 is prime for n = 0 to {hi}, with {hi+1} primes found; this is a finite check, not a proof")
