def C(n):
    return 0 if n<=1 else C((n+1)//2)+C(n//2)+(n-1)
print(f"on 8 items, insertion sort takes {8*(8-1)//2} worst-case comparisons and merge sort takes {C(8)}")
