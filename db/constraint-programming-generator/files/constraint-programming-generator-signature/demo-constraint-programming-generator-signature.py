vars_=['x', 'y', 'z']; domains={'x': [1, 2, 3], 'y': [1, 2, 3], 'z': [1, 2, 3]}
cons=[]
for i in range(len(vars_)):
    for j in range(i+1,len(vars_)):
        cons.append(['!=',vars_[i],vars_[j]])
assign={}; first=[None]
def rec(i):
    if first[0] is not None: return
    if i==len(vars_):
        first[0]=dict(assign); return
    v=vars_[i]
    for val in domains[v]:
        assign[v]=val
        if all(assign[a]!=assign[b] for _,a,b in cons if a in assign and b in assign):
            rec(i+1)
        del assign[v]
rec(0)
sol=', '.join(f"{v} = {first[0][v]}" for v in vars_)
domstr=', '.join(f"{v} in {domains[v]}" for v in vars_)
print(f"the all-different problem with domains {domstr} has first solution {sol}")
