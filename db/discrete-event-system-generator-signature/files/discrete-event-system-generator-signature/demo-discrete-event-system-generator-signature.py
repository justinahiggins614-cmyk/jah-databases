delta=[['A', 'e1', 'B', 3], ['B', 'e2', 'C', 2], ['C', 'e3', 'A', 4], ['A', 'e4', 'C', 5]]; state='A'; event='e1'; time=0
nxt=None
for d in delta:
    if d[0]==state and d[1]==event: nxt=d
print("event " + event + " from state " + state + " at time " + str(time) + " fires and moves to state " + nxt[2] + " at time " + str(time+nxt[3]))
