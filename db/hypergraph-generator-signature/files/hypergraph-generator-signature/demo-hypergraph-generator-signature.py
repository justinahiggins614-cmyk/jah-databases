hedges=[(0, 1, 2), (0, 3, 4), (0, 5, 6), (1, 3, 5), (1, 4, 6), (2, 3, 6), (2, 4, 5)]
n=7
deg=[0]*n
for e in hedges:
    for v in e:
        deg[v]+=1
print("vertex degrees = " + ", ".join(str(d) for d in deg))

