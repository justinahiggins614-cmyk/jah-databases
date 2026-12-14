jobs=[(3, 5), (1, 4), (2, 6)]
order=sorted(range(len(jobs)), key=lambda i:(jobs[i][0],jobs[i][1],i))
c=0; comp=[]
for i in order:
    c+=jobs[i][0]; comp.append(c)
total=sum(comp); lmax=max(comp[k]-jobs[order[k]][1] for k in range(len(jobs)))
print(f"order: {', '.join(str(i+1) for i in order)}; total completion {total}; maximum lateness {lmax}")
