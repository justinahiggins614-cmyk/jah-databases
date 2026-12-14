idxs=[1, 2]
srt=sorted(idxs)
inv=sum(1 for a in range(len(idxs)) for b in range(a+1,len(idxs)) if idxs[a]>idxs[b])
blade='e'+''.join(str(x) for x in srt)
rhs=blade if inv%2==0 else '-'+blade
lhs=' ∧ '.join('e'+str(x) for x in idxs)
print(f'{lhs} = {rhs}')
