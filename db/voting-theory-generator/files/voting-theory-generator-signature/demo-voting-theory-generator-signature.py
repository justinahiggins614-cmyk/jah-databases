votes={'A':12,'B':9,'C':5}
w=max(votes, key=votes.get)
print(f'plurality winner with A {votes["A"]} votes, B {votes["B"]} votes and C {votes["C"]} votes is {w} with {votes[w]} votes')
