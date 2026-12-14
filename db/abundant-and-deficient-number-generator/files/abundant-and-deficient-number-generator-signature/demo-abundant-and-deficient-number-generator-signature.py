def s(n):
    return sum(d for d in range(1,n) if n%d==0)
print(f'12 is abundant: s(12) = {s(12)} > 12')
