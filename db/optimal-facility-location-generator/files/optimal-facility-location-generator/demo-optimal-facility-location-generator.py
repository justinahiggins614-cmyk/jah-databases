points=[1, 2, 9]; weights=[1, 1, 1]
pairs=sorted(zip(points,weights)); total=sum(weights); cum=0; med=None
for x,w in pairs:
    cum+=w
    if cum*2>=total: med=x; break
cost=sum(w*abs(x-med) for x,w in pairs)
print(f"1-median of {points} with weights {weights} is {med} with total cost {cost}")
