delta=[[0, '1', 0, '1', 'R'], [0, '_', 1, '1', 'S']]; state=0; tape='11'; head=0
dmap={(d[0],d[1]):(d[2],d[3],d[4]) for d in delta}
oldhead=head; oldtape=tape
read=tape[head] if 0<=head<len(tape) else '_'
ns,wr,mv=dmap[(state,read)]
tl=list(tape)
if head>=len(tl): tl.append('_')
tl[head]=wr
if mv=='R': head+=1
elif mv=='L': head-=1
if head<0:
    tl=['_']+tl; head=0
if head>=len(tl): tl.append('_')
nt=''.join(tl)
word={'R':'moves right','L':'moves left','S':'stays in place'}[mv]
print(f"one step from state {state} on tape {oldtape} with head at {oldhead} moves to state {ns}, writes {wr}, {word}, giving tape {nt} with head at {head}")
