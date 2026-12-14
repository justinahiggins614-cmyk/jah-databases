def dpll(nvars, clauses):
    calls=[0]; props=[0]; decs=[0]
    def simplify(cls, assign):
        while True:
            new=[]
            for c in cls:
                if any(abs(l) in assign and assign[abs(l)]==(l>0) for l in c): continue
                nc=[l for l in c if abs(l) not in assign]
                if not nc: return None
                new.append(nc)
            cls=new; unit=None
            for c in cls:
                if len(c)==1: unit=c[0]; break
            if unit is None: return cls
            assign[abs(unit)]=unit>0; props[0]+=1
    def pure(cls, assign):
        pos=set(); neg=set()
        for c in cls:
            for l in c:
                if l>0: pos.add(l)
                else: neg.add(-l)
        pl=sorted([v for v in pos if v not in neg]+[-v for v in neg if v not in pos], key=lambda x:(abs(x),x))
        for v in pl: assign[abs(v)]=v>0
        cls=[c for c in cls if not any(abs(l) in assign and assign[abs(l)]==(l>0) for l in c)]
        return [[l for l in c if abs(l) not in assign] for c in cls]
    def rec(cls, assign):
        calls[0]+=1
        cls=simplify(cls, assign)
        if cls is None: return False
        cls=pure(cls, assign)
        if not cls: return True
        if any(len(c)==0 for c in cls): return False
        v=sorted({abs(l) for c in cls for l in c})[0]
        for val in (True, False):
            decs[0]+=1
            a2=dict(assign); a2[v]=val
            cls2=[c for c in cls if not any(abs(l) in a2 and a2[abs(l)]==(l>0) for l in c)]
            cls2=[[l for l in c if abs(l) not in a2] for c in cls2]
            if rec(cls2, a2):
                assign.clear(); assign.update(a2); return True
        return False
    assign={}
    sat=rec([list(c) for c in clauses], assign)
    for v in range(1, nvars+1):
        if v not in assign: assign[v]=False
    return sat, assign, decs[0], props[0], calls[0]
nvars=3; clauses=[[1, 2, 3], [-1, 2, -3], [1, -2, 3]]
sat,assign,decs,props,calls=dpll(nvars,clauses)
word='satisfiable' if sat else 'unsatisfiable'; verb='finds' if sat else 'proves'
print(f"DPLL {verb} the instance {clauses} {word} in {decs} decisions and {props} propagations")
