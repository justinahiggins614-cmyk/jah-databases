import itertools
def lhs(a, b): return (not (a and b))
def rhs(a, b): return ((not a) or (not b))
ok = all(lhs(*vals) == rhs(*vals) for vals in itertools.product([False, True], repeat=2))
print('De Morgan law for and holds for all 4 assignments: ' + str(ok))

