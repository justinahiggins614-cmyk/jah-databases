x=[1, 1, 1, 1]
mags=[]
for k in range(4):
    re=0; im=0
    for n,v in enumerate(x):
        a=(k*n)%4
        if a==0: re+=v
        elif a==1: im-=v
        elif a==2: re-=v
        else: im+=v
    import math; mags.append(math.isqrt(re*re+im*im))
print(f"DFT magnitudes of {x} are {mags}")
