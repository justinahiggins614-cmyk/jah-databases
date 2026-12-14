pieces=[[0, 1, True, True]]
ps=sorted(pieces,key=lambda p:(p[0],p[1]))
conn=True
for i in range(1,len(ps)):
    prev,cur=ps[i-1],ps[i]
    if cur[0]<prev[1]: continue
    if cur[0]==prev[1] and (prev[3] or cur[2]): continue
    conn=False
print('connected' if conn else 'disconnected')
