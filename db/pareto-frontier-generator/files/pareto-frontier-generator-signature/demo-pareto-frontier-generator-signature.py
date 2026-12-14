p=(2,3); q=(1,2)
d=q[0]<=p[0] and q[1]<=p[1] and (q[0]<p[0] or q[1]<p[1])
print(f'point ({p[0]}, {p[1]}) is dominated = {str(d).lower()}')
