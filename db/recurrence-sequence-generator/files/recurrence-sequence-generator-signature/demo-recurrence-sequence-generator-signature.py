def rec2(p, q, seeds, n):
    a=list(seeds)
    while len(a)<=n:
        a.append(p*a[-1]+q*a[-2])
    return a[n]
def rec3(p, q, r, seeds, n):
    a=list(seeds)
    while len(a)<=n:
        a.append(p*a[-1]+q*a[-2]+r*a[-3])
    return a[n]
def affine(r, c, a0, n):
    a=a0
    for _ in range(n):
        a=r*a+c
    return a
print(f'a_10 = {rec2(1,1,[0, 1],10)}')
