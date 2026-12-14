def ca_evolve(rule, row):
    nxt=[]
    for i in range(len(row)):
        l=row[i-1] if i>0 else 0
        c=row[i]
        r=row[i+1] if i<len(row)-1 else 0
        nxt.append((rule>>(4*l+2*c+r))&1)
    return nxt
def ca_row(rule, seed, width, steps):
    row=[0]*width
    off=(width-len(seed))//2
    for i,v in enumerate(seed): row[off+i]=v
    for _ in range(steps): row=ca_evolve(rule,row)
    return row
row=ca_row(30,[1],15,4)
print(f"rule 30 after 4 steps gives {''.join(str(v) for v in row)}")
