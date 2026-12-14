from fractions import Fraction as F
items=[(8, 4), (5, 4), (8, 3), (3, 6), (2, 12)]; C=19
order=sorted(range(len(items)),key=lambda i:(-F(items[i][1],items[i][0]),i))
cap=C; gv=0; chosen=[]
for i in order:
    if items[i][0]<=cap: cap-=items[i][0]; gv+=items[i][1]; chosen.append(i)
cap=C; fb=F(0)
for i in order:
    if items[i][0]<=cap: cap-=items[i][0]; fb+=items[i][1]
    else: fb+=F(items[i][1]*cap,items[i][0]); break
gap=fb-gv
print(f'greedy value = {gv}, fractional bound = {float(fb):.4f}, gap = {float(gap):.4f}, chosen items = {chosen}')
