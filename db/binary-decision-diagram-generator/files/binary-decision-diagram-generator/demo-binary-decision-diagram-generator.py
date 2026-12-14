class BDD:
    def __init__(self, n, minterms, order):
        self.n=n; self.mset=set(minterms); self.order=order
        self.nodes={}; self.unique={}; self.next_id=2
        self.root=self._build(0, {})
    def _val(self, partial):
        vals=set()
        for x in range(2**self.n):
            ok=True
            for v,b in partial.items():
                if ((x>>v)&1)!=b: ok=False; break
            if ok: vals.add(1 if x in self.mset else 0)
            if len(vals)==2: break
        return vals
    def _build(self, k, partial):
        vals=self._val(partial)
        if vals=={0}: return 0
        if vals=={1}: return 1
        var=self.order[k]
        p0=dict(partial); p0[var]=0
        p1=dict(partial); p1[var]=1
        low=self._build(k+1, p0); high=self._build(k+1, p1)
        if low==high: return low
        key=(k, low, high)
        if key in self.unique: return self.unique[key]
        nid=self.next_id; self.next_id+=1
        self.unique[key]=nid; self.nodes[nid]=(k, low, high)
        return nid
    def internal_count(self):
        return len(self.nodes)
    def evaluate(self, assignment):
        node=self.root
        while node>1:
            k,low,high=self.nodes[node]
            var=self.order[k]
            node=high if assignment[var] else low
        return node
    def sat_count(self):
        def count(node, pos):
            if node==0: return 0
            if node==1: return 2**(self.n-pos)
            k,low,high=self.nodes[node]
            return (2**(k-pos))*(count(low,k+1)+count(high,k+1))
        return count(self.root, 0)
n=2; mts=[1, 2]; order=[0, 1]
bdd=BDD(n,mts,order); cnt=bdd.internal_count()
print(f"the reduced ordered binary decision diagram of the function with minterms {mts} in {n} variables with order {order} has {cnt} internal nodes")
