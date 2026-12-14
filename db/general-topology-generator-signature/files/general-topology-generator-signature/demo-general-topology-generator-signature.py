X = {1, 2}
F = [set(), set([1]), set([1, 2])]
ok = set() in F and X in F
ok = ok and all((a | b) in F for a in F for b in F)
ok = ok and all((a & b) in F for a in F for b in F)
print('topology:', 'yes' if ok else 'no', ', open sets:', len(F))
