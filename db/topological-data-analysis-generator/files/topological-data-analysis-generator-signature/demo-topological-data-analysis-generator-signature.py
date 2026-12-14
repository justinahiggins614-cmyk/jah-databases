pts=[0, 1, 2, 3]; t=1
e=sum(1 for i in range(len(pts)) for j in range(i+1,len(pts)) if abs(pts[i]-pts[j])<=t)
print(f'edges = {e}')
