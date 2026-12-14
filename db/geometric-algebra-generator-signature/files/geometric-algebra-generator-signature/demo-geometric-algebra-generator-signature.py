a1,a2=1,2; b1,b2=3,4
dot=a1*b1+a2*b2; w=a1*b2-a2*b1
rhs=str(dot) if w==0 else (f'{dot} + {w} e12' if w>0 else f'{dot} - {-w} e12')
print(f'({a1}, {a2})({b1}, {b2}) = {rhs}')
