counts=[3, 0, 2, 0, 1, 0]
g=sum(1 for c in counts if c==0)
print('the literature map has ' + str(g) + ' gaps among ' + str(len(counts)) + ' topics: ' + str(g) + ' topics have no papers')
