votes={'A': 1000, 'B': 700, 'C': 300}
seats=5
al={k:0 for k in votes}
for _ in range(seats):
    b=max(votes, key=lambda k: votes[k]/(al[k]+1))
    al[b]+=1
print(f"D'Hondt allocation of {seats} seats for A {votes['A']} votes, B {votes['B']} votes, C {votes['C']} votes is A {al['A']} seat{'s' if al['A']!=1 else ''}, B {al['B']} seat{'s' if al['B']!=1 else ''}, C {al['C']} seat{'s' if al['C']!=1 else ''}")
