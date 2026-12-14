import math
designs=[(2, 9), (4, 5), (7, 3), (5, 8), (9, 2)]; w=(1, 1)
front=[]
for d in designs:
    if not any(e is not d and e[0]<=d[0] and e[1]<=d[1] and (e[0]<d[0] or e[1]<d[1]) for e in designs): front.append(d)
front.sort()
chosen=min(designs,key=lambda d:(w[0]*d[0]+w[1]*d[1],d[0],d[1]))
mgap=max(math.dist(front[i],front[i+1]) for i in range(len(front)-1))
print(f'Pareto front = {front}, chosen point = {chosen}, largest gap = {mgap:.4f}')
