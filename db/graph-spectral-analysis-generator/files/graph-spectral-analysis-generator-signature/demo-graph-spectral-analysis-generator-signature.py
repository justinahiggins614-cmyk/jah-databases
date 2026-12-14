edges=[(0, 1), (0, 2), (1, 2)]
n=3
eig=[2, -1, -1]
assert sum(eig)==0
assert sum(x*x for x in eig)==2*len(edges)
print("adjacency spectrum = " + ", ".join(str(x) for x in eig))

