N=20
is_p=[True]*(N+1); is_p[0]=is_p[1]=False
for i in range(2,int(N**0.5)+1):
    if is_p[i]:
        for j in range(i*i,N+1,i): is_p[j]=False
for even in range(4,N+1,2):
    assert any(is_p[p] and is_p[even-p] for p in range(2,even))
print(f"every even number from 4 to {N} has a Goldbach partition; this is a finite check up to {N}, not a proof of Goldbach's conjecture, which remains an open problem")
