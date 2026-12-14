p=[1, 2]; q=[3, 1]
s=[0]*max(len(p),len(q))
for i,v in enumerate(p): s[i]+=v
for i,v in enumerate(q): s[i]+=v
m=[0]*(len(p)+len(q)-1)
for i,a in enumerate(p):
    for j,b in enumerate(q): m[i+j]+=a*b
print('sum =', s)
print('product =', m)
