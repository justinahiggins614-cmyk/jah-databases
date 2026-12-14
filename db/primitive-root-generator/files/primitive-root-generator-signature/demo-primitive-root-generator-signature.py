p=7
def order(g,p):
    o=1; v=g%p
    while v!=1:
        v=v*g%p; o+=1
    return o
g=next(g for g in range(2,p) if order(g,p)==p-1)
print(f'primitive root of {p} is {g}')
