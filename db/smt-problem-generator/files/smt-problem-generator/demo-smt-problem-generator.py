vars_=['x', 'y']; lo=0; hi=6; constraints=[{'coeffs': {'x': 1, 'y': 1}, 'op': '<=', 'rhs': 5}, {'coeffs': {'x': 1}, 'op': '>=', 'rhs': 1}, {'coeffs': {'y': 1}, 'op': '>=', 'rhs': 2}]
import itertools
def fmt(c):
    terms=[v if cf==1 else f'{cf}{v}' for v,cf in c['coeffs'].items()]
    return ' + '.join(terms)+' '+c['op']+' '+str(c['rhs'])
wit=None
for vals in itertools.product(range(lo,hi+1), repeat=len(vars_)):
    assign=dict(zip(vars_,vals)); ok=True
    for c in constraints:
        s=sum(cf*assign[v] for v,cf in c['coeffs'].items())
        if c['op']=='<=' and not (s<=c['rhs']): ok=False
        if c['op']=='>=' and not (s>=c['rhs']): ok=False
        if c['op']=='==' and not (s==c['rhs']): ok=False
    if ok:
        wit=assign; break
cs=', '.join(fmt(c) for c in constraints)
print(f"the constraints {cs} are satisfiable with {' and '.join(f'{v} = {wit[v]}' for v in vars_)}" if wit is not None else f"the constraints {cs} are unsatisfiable over the domain {lo} to {hi}")
