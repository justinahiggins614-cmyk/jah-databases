W = ['w0', 'w1']
R = {'w0': ['w0', 'w1'], 'w1': ['w1']}
V = {'w0': [], 'w1': ['p']}
AST = ('or', ('atom', 'p'), ('not', ('atom', 'p')))
w = 'w0'
def ev(e, w):
    k = e[0]
    if k == 'atom': return e[1] in V[w]
    if k == 'not': return all(not ev(e[1], u) for u in R[w])
    if k == 'and': return ev(e[1], w) and ev(e[2], w)
    if k == 'or': return ev(e[1], w) or ev(e[2], w)
    if k == 'imp': return all((not ev(e[1], u)) or ev(e[2], u) for u in R[w])
    if k == 'iff': return ev(('imp', e[1], e[2]), w) and ev(('imp', e[2], e[1]), w)
val = ev(AST, w)
valid = all(ev(AST, u) for u in W)
print(f'value at {w} = {val}; valid at all worlds = {valid}')

