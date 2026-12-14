supply=[20, 30]; demand=[15, 25, 10]; cost=[[8, 6, 10], [9, 12, 13]]
sup=list(supply); dem=list(demand); alloc=[[0]*len(demand) for _ in supply]
rows=set(range(len(supply))); cols=set(range(len(demand))); total=0
while rows and cols:
    best_pen=-1; best_is_row=True; best_idx=None
    for i in sorted(rows):
        cs_sorted=sorted((cost[i][j],j) for j in sorted(cols))
        pen=cs_sorted[1][0]-cs_sorted[0][0] if len(cs_sorted)>1 else cs_sorted[0][0]
        if pen>best_pen: best_pen=pen; best_is_row=True; best_idx=i
    for j in sorted(cols):
        rs_sorted=sorted((cost[i][j],i) for i in sorted(rows))
        pen=rs_sorted[1][0]-rs_sorted[0][0] if len(rs_sorted)>1 else rs_sorted[0][0]
        if pen>best_pen: best_pen=pen; best_is_row=False; best_idx=j
    if best_is_row:
        i=best_idx; j=min(sorted(cols), key=lambda jj:(cost[i][jj],jj))
    else:
        j=best_idx; i=min(sorted(rows), key=lambda ii:(cost[ii][j],ii))
    q=min(sup[i],dem[j]); alloc[i][j]=q; total+=q*cost[i][j]
    sup[i]-=q; dem[j]-=q
    if sup[i]==0: rows.discard(i)
    if dem[j]==0: cols.discard(j)
lb=sum(demand[j]*min(cost[i][j] for i in range(len(supply))) for j in range(len(demand)))
print(f"Vogel cost {total}, lower bound {lb}, gap {total-lb}")
print(f"error bound = {total-lb}")
