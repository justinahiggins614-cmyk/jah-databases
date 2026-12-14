rows=[[3, 1, 2], [2, 2, 2], [0, 5, 1]]
mins=[min(r) for r in rows]
k=mins.index(max(mins))+1
print(f'the maximin action for payoffs {rows} is action {k} with worst-case payoff {max(mins)}')
