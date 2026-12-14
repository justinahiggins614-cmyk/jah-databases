n=1; kind='all'
parts=[]
def rec(rem,mx,cur):
    if rem==0:
        if kind=='all': parts.append(list(cur))
        elif kind=='distinct' and len(set(cur))==len(cur): parts.append(list(cur))
        elif kind=='odd' and all(x%2==1 for x in cur): parts.append(list(cur))
        return
    for x in range(min(mx,rem),0,-1):
        cur.append(x); rec(rem-x,x,cur); cur.pop()
rec(n,n,[])
s='; '.join('+'.join(str(x) for x in p) for p in parts)
print(f'p(1) = 1, partitions: ' + s)
