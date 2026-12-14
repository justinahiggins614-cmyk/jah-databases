def s(n):
    return sum(d for d in range(1,n) if n%d==0)
print(f'220 and 284 are amicable: s(220) = {s(220)} and s(284) = {s(284)}')
