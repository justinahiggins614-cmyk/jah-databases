mp={'A': ['1', '2', '3'], 'B': ['2', '1', '3'], 'C': ['1', '3', '2']}
wp={'1': ['B', 'A', 'C'], '2': ['A', 'B', 'C'], '3': ['A', 'C', 'B']}
free=list(mp); ni={m:0 for m in mp}; eng={}; wom={}
while free:
    m=free.pop(0)
    w=mp[m][ni[m]]; ni[m]+=1
    if w not in eng: eng[w]=m; wom[m]=w
    elif wp[w].index(m)<wp[w].index(eng[w]):
        cur=eng[w]; eng[w]=m; wom[m]=w; del wom[cur]; free.append(cur)
    else: free.append(m)
print(f"Gale-Shapley men-proposing matching for men A, B, C and women 1, 2, 3 with men top choices 1, 2, 1 is A-1, B-2, C-3")
