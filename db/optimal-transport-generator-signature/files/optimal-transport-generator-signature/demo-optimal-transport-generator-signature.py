xs=[1, 4, 6]; ys=[2, 3, 8]
cost=sum(abs(a-b) for a,b in zip(sorted(xs),sorted(ys)))
print(f"optimal transport cost from {xs} to {ys} is {cost}")
