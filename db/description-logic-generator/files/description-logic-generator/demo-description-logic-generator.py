dom = ['a', 'b', 'c']
conc = {'Human': ['a', 'b'], 'Mortal': ['a', 'b', 'c']}
roles = {'Parent': [('a', 'b'), ('b', 'c')]}
C = ('and', ('atom', 'Human'), ('atom', 'Mortal'))
ind = 'a'
def ext(c):
    k = c[0]
    if k == 'top': return set(dom)
    if k == 'bot': return set()
    if k == 'atom': return set(conc[c[1]])
    if k == 'not': return set(dom) - ext(c[1])
    if k == 'and': return ext(c[1]) & ext(c[2])
    if k == 'or': return ext(c[1]) | ext(c[2])
    if k == 'exists': return {x for x in dom for (a, b) in roles[c[1]] if a == x and b in ext(c[2])}
    if k == 'forall': return {x for x in dom if all(b in ext(c[2]) for (a, b) in roles[c[1]] if a == x)}
e = ext(C)
print(f'extension of concept = {sorted(e)}; {ind} is a member = {ind in e}')

