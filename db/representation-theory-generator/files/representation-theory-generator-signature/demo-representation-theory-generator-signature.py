name="Cyclic group C1"
order=1
dims=[1]
s=sum(d*d for d in dims)
print(f'irreps = {len(dims)}, dimensions = {dims}, sum of squares = {s}, group order = {order}, identity holds: {s == order}')
