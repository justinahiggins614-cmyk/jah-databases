import itertools
dom = [0, 1]
F = ('forallP', 'P', ('imp', ('pred', 'P', 0), ('pred', 'P', 1)))
def subsets(d):
    out = []
    for r in range(len(d) + 1):
        for c in itertools.combinations(d, r): out.append(set(c))
    return out
def ev(e, penv):
    k = e[0]
    if k == 'forallP': return all(ev(e[2], {**penv, e[1]: S}) for S in subsets(dom))
    if k == 'existsP': return any(ev(e[2], {**penv, e[1]: S}) for S in subsets(dom))
    if k == 'pred': return e[2] in penv[e[1]]
    if k == 'not': return not ev(e[1], penv)
    if k == 'and': return ev(e[1], penv) and ev(e[2], penv)
    if k == 'or': return ev(e[1], penv) or ev(e[2], penv)
    if k == 'imp': return (not ev(e[1], penv)) or ev(e[2], penv)
print(f'value = {ev(F, {})}; subsets checked = {2 ** len(dom)}')

