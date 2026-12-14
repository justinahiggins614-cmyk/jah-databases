def phi(n):
    r=n; m=n; p=2
    while p*p<=m:
        if m%p==0:
            while m%p==0: m//=p
            r-=r//p
        p+=1 if p==2 else 2
    if m>1: r-=r//m
    return r
print(f'phi(60) = {phi(60)}')
