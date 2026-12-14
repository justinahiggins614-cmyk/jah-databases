import itertools
def ev(p, q):
    return ((not p) or q)
count = 0
for vals in itertools.product([False, True], repeat=2):
    if ev(*vals): count += 1
total = 4
cls = 'tautology' if count == total else ('contradiction' if count == 0 else 'contingent')
print(f'rows true: {count} of {total}; classification: {cls}')

