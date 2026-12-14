machine,state,inp='turnstile','locked','coin'
table={('locked','coin'):'unlocked',('locked','push'):'locked',('unlocked','coin'):'unlocked',('unlocked','push'):'locked'} if machine=='turnstile' else {('red','tick'):'green',('green','tick'):'yellow',('yellow','tick'):'red'}
print(f'δ({state}, {inp}) = {table[(state,inp)]}')
