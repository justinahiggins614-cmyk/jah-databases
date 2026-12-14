struct = ([0, 1, 2], {'Less': [(0, 1), (0, 2), (1, 2)]})
F = ('forall', 'x', ('exists', 'y', ('or', ('rel', 'Less', ['x', 'y']), ('eq', 'x', 'y'))))
def ev(e, struct, assign):
    dom, rels = struct
    k = e[0]
    if k == 'forall': return all(ev(e[2], struct, {**assign, e[1]: x}) for x in dom)
    if k == 'exists': return any(ev(e[2], struct, {**assign, e[1]: x}) for x in dom)
    if k == 'rel':
        args = tuple(assign[a] if a in assign else a for a in e[2])
        return args in rels[e[1]]
    if k == 'eq':
        a = assign[e[1]] if e[1] in assign else e[1]
        b = assign[e[2]] if e[2] in assign else e[2]
        return a == b
    if k == 'not': return not ev(e[1], struct, assign)
    if k == 'and': return ev(e[1], struct, assign) and ev(e[2], struct, assign)
    if k == 'or': return ev(e[1], struct, assign) or ev(e[2], struct, assign)
    if k == 'imp': return (not ev(e[1], struct, assign)) or ev(e[2], struct, assign)
print(f'value = {ev(F, struct, {})}')

