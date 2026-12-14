seq='HPPH'; conf=[(0, 0), (1, 0), (1, 1), (0, 1)]
e=0
for i in range(len(conf)):
    for j in range(i+2,len(conf)):
        if seq[i]=='H' and seq[j]=='H' and abs(conf[i][0]-conf[j][0])+abs(conf[i][1]-conf[j][1])==1:
            e-=1
print('HP energy = ' + str(e) + ' for the sequence ' + seq + ' in the conformation ' + str(conf))
