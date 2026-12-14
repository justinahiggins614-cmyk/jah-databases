def C(n):
    return 0 if n<=1 else C((n+1)//2)+C(n//2)+(n-1)
print(f"merge sort on 4 items takes {C(4)} comparisons in the worst case")
