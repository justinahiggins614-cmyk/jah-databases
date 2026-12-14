n=5
assert all(sum(2*k-1 for k in range(1,m+1))==m*m for m in range(1,n+1))
s=sum(2*k-1 for k in range(1,n+1))
print(f"the sum of the first {n} odd numbers is {s}, which equals {n} squared; this pattern is a theorem candidate, observed for all n up to {n}, not a proved theorem")
