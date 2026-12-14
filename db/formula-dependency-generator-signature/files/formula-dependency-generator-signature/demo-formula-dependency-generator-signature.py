from fractions import Fraction
def fr(x):
    x = Fraction(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"

import re
def vars_in(expr, defined):
    out = []
    for w in re.findall(r"[A-Za-z_][A-Za-z0-9_]*", expr):
        if w in defined and w not in out:
            out.append(w)
    return out
def dep_map(formulas):
    names = [f[0] for f in formulas]
    return {n: vars_in(e, names) for n, e in formulas}
def topo(formulas):
    dm = dep_map(formulas)
    done = {}
    order = []
    def visit(n):
        if n in done:
            return
        done[n] = 1
        for d in dm[n]:
            visit(d)
        order.append(n)
    for n, _ in formulas:
        visit(n)
    return order
def find_cycle(formulas):
    dm = dep_map(formulas)
    state = {}
    stack = []
    def visit(n):
        state[n] = 1
        stack.append(n)
        for d in dm[n]:
            if state.get(d, 0) == 1:
                i = stack.index(d)
                return stack[i:] + [d]
            if state.get(d, 0) == 0:
                c = visit(d)
                if c:
                    return c
        stack.pop()
        state[n] = 2
        return None
    for n, _ in formulas:
        if state.get(n, 0) == 0:
            c = visit(n)
            if c:
                return c
    return None
def depth_of(formulas, target):
    dm = dep_map(formulas)
    memo = {}
    def dep(n):
        if n in memo:
            return memo[n]
        ds = dm.get(n, [])
        memo[n] = 0 if not ds else 1 + max(dep(d) for d in ds)
        return memo[n]
    return dep(target)
def dependents(formulas, target):
    dm = dep_map(formulas)
    def reach(n, seen):
        for m, ds in dm.items():
            if n in ds and m not in seen:
                seen.add(m)
                reach(m, seen)
        return seen
    got = reach(target, set())
    return [n for n, _ in formulas if n in got]
def unused(formulas):
    dm = dep_map(formulas)
    used = set()
    for ds in dm.values():
        used.update(ds)
    return [n for n, _ in formulas if n not in used]
def undefined(formulas):
    names = [f[0] for f in formulas]
    out = []
    for n, e in formulas:
        for w in re.findall(r"[A-Za-z_][A-Za-z0-9_]*", e):
            if w not in names and w not in out:
                out.append((w, n))
    return out
def eval_formula(formulas, target, values):
    d = dict(formulas)
    def ev(n):
        if n in values:
            return values[n]
        expr = d[n]
        env = {}
        for w in re.findall(r"[A-Za-z_][A-Za-z0-9_]*", expr):
            if w in d:
                env[w] = ev(w)
        return eval(expr.replace("^", "**"), {"__builtins__": {}}, env)
    return Fraction(ev(target))
formulas = [("a", "2"), ("b", "a + 3"), ("c", "a * b + 1"), ("d", "c + 2")]
print("deps of c: " + (", ".join(dep_map(formulas)["c"]) or "none"))

