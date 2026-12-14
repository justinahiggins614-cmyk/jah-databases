import itertools
def queens(n):
    count=0; cols=[False]*n; d1=[False]*(2*n); d2=[False]*(2*n)
    def place(r):
        nonlocal count
        if r==n:
            count+=1; return
        for c in range(n):
            if not cols[c] and not d1[r+c] and not d2[r-c+n]:
                cols[c]=d1[r+c]=d2[r-c+n]=True
                place(r+1)
                cols[c]=d1[r+c]=d2[r-c+n]=False
    place(0)
    return count
def derange(n):
    if n==0: return 1
    if n==1: return 0
    a,b=1,0
    for m in range(2,n+1):
        a,b=b,(m-1)*(a+b)
    return b
def subsetsum_count(nums,t):
    c=0
    for r in range(len(nums)+1):
        for combo in itertools.combinations(range(len(nums)),r):
            if sum(nums[i] for i in combo)==t: c+=1
    return c
print(f"1 queens have {queens(1)} solutions")
