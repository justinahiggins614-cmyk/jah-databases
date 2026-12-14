S=[[-1, 1, 0], [0, -1, 1]]; v=[1, 1, 1]
r=[sum(S[i][j]*v[j] for j in range(3)) for i in range(2)]
print('S v = [' + str(r[0]) + ', ' + str(r[1]) + '] for S = ' + str(S) + ' and v = ' + str(v))
