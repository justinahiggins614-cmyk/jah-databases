T = ('app', ('lam', 'x', 'Nat', ('plus', ('var', 'x'), ('lit', 1))), ('lit', 5))
class TypeErr(Exception): pass
def type_of(term, ctx):
    k = term[0]
    if k == 'var':
        if term[1] not in ctx: raise TypeErr('unbound variable ' + term[1])
        return ctx[term[1]]
    if k == 'lam': return ('->', term[2], type_of(term[3], {**ctx, term[1]: term[2]}))
    if k == 'app':
        ft, at = type_of(term[1], ctx), type_of(term[2], ctx)
        if not (isinstance(ft, tuple) and ft[0] == '->'): raise TypeErr('applied a non-function')
        if ft[1] != at: raise TypeErr('type mismatch')
        return ft[2]
    if k == 'lit': return 'Nat'
    if k == 'bool': return 'Bool'
    if k == 'if':
        if type_of(term[1], ctx) != 'Bool': raise TypeErr('if condition must be Bool')
        t1, t2 = type_of(term[2], ctx), type_of(term[3], ctx)
        if t1 != t2: raise TypeErr('if branches must have the same type')
        return t1
    if k == 'plus':
        if type_of(term[1], ctx) != 'Nat' or type_of(term[2], ctx) != 'Nat': raise TypeErr('plus needs Nat arguments')
        return 'Nat'
    if k == 'succ':
        if type_of(term[1], ctx) != 'Nat': raise TypeErr('succ needs a Nat argument')
        return 'Nat'
    if k == 'iszero':
        if type_of(term[1], ctx) != 'Nat': raise TypeErr('iszero needs a Nat argument')
        return 'Bool'
def fmt_type(t):
    return '(' + fmt_type(t[1]) + ' -> ' + fmt_type(t[2]) + ')' if isinstance(t, tuple) else t
def ev(term, env):
    k = term[0]
    if k == 'var': return env[term[1]]
    if k == 'lam': return ('closure', term[1], term[3], dict(env))
    if k == 'app':
        f, a = ev(term[1], env), ev(term[2], env)
        return ev(f[2], {**f[3], f[1]: a})
    if k == 'lit': return term[1]
    if k == 'bool': return term[1]
    if k == 'if': return ev(term[2], env) if ev(term[1], env) else ev(term[3], env)
    if k == 'plus': return ev(term[1], env) + ev(term[2], env)
    if k == 'succ': return ev(term[1], env) + 1
    if k == 'iszero': return ev(term[1], env) == 0
t = type_of(T, {})
v = ev(T, {})
vs = 'function' if isinstance(v, tuple) else v
print(f'type = {fmt_type(t)}; value = {vs}')

