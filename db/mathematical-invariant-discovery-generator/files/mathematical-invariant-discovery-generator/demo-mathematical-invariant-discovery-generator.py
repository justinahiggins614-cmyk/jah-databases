L=[3, 1, 4, 1, 5]
s=sum(L)
M=list(L); M[0],M[1]=M[1],M[0]
print(f"the sum {s} of {L} is invariant under swapping any two elements")
