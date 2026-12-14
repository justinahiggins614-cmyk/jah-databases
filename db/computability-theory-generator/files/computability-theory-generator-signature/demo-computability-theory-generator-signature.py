tape='101'
t=list(tape)+['_']
head=0; steps=0
while True:
    if t[head]=='_':
        steps+=1; break
    t[head]='0'; head+=1; steps+=1
final=''.join(t).rstrip('_') or 'blank'
print(f'after {steps} steps: tape = {final}, head = {head}, state = qhalt')
