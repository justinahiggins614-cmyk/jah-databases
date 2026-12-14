AST = ('and', ('atom', 'p'), ('not', ('atom', 'p')))
env = {'p': 1}
NAMES = {0: 'false', 1: 'both true and false', 2: 'true'}
def ev(e):
    k = e[0]
    if k == 'atom': return env[e[1]]
    if k == 'not': return 2 - ev(e[1])
    if k == 'and': return min(ev(e[1]), ev(e[2]))
    if k == 'or': return max(ev(e[1]), ev(e[2]))
    if k == 'imp': return max(2 - ev(e[1]), ev(e[2]))
    if k == 'iff': return min(max(2 - ev(e[1]), ev(e[2])), max(2 - ev(e[2]), ev(e[1])))
v = ev(AST)
print(f'value = {v} ({NAMES[v]}); designated = {v >= 1}')

