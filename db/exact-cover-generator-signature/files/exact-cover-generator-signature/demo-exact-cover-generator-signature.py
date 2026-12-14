def algx_first(universe, subsets):
    calls=[0]
    def rec(remaining, chosen):
        calls[0]+=1
        if not remaining: return chosen
        best=None; bestsubs=None
        for e in sorted(remaining):
            subs=[i for i,s in enumerate(subsets) if e in s]
            if bestsubs is None or len(subs)<len(bestsubs):
                best=e; bestsubs=subs
        for i in bestsubs:
            s=set(subsets[i])
            if s<=remaining:
                r=rec(remaining-s, chosen+[i])
                if r is not None: return r
        return None
    return rec(set(universe), []), calls[0]
def algx_count(universe, subsets):
    count=[0]
    def rec(remaining):
        if not remaining:
            count[0]+=1; return
        best=None; bestsubs=None
        for e in sorted(remaining):
            subs=[i for i,s in enumerate(subsets) if e in s]
            if bestsubs is None or len(subs)<len(bestsubs):
                best=e; bestsubs=subs
        for i in bestsubs:
            s=set(subsets[i])
            if s<=remaining: rec(remaining-s)
    rec(set(universe))
    return count[0]
universe=[0, 1, 2, 3]; subsets=[[0, 1], [2, 3], [0, 2], [1, 3]]
sol,calls=algx_first(universe,subsets)
cover=[subsets[i] for i in sol]
print(f"the exact cover of {universe} is {cover}")
