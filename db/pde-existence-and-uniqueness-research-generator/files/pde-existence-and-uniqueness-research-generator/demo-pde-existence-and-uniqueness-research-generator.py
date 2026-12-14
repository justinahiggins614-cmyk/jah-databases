a,b,fa,fb,L=1,3,2,6,2
print(f'Lipschitz check: |f({b}) - f({a})| = {abs(fb-fa)} <= {L*abs(b-a)} for L = {L}')
