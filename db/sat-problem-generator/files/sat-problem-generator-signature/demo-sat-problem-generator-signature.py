nvars=3; nclauses=6; seed=7
state=seed%2147483647
def nxt():
    global state
    state=(state*48271)%2147483647
    return state
clauses=[]
for _ in range(nclauses):
    vs=[]
    while len(vs)<3:
        v=nxt()%nvars+1
        if v not in vs: vs.append(v)
    clauses.append([v if nxt()%2==0 else -v for v in vs])
print(f"the 3-SAT instance with {nvars} variables, {nclauses} clauses, and seed {seed} is {clauses}")
