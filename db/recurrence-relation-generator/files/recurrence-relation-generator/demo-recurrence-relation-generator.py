a0,a1,n=0,1,10
seq=[a0,a1]
while len(seq)<=n: seq.append(seq[-1]+seq[-2])
print(seq[n])
