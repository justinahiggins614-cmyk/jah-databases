import itertools
n=4; e1=[[0, 1], [1, 2], [2, 3], [3, 0]]; e2=[[0, 1], [1, 3], [3, 2], [2, 0]]
s2={tuple(sorted(e)) for e in e2}
iso=False
for perm in itertools.permutations(range(n)):
    if {tuple(sorted((perm[a],perm[b]))) for a,b in e1}==s2:
        iso=True; break
print(f"the graphs with edges {e1} and {e2} {'are' if iso else 'are not'} structurally equivalent")
