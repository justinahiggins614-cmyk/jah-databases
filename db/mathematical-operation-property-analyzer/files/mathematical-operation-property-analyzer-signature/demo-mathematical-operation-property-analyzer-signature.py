op='add'; n=5
def f(a,b):
    return (a+b)%n if op=='add' else (a*b)%n if op=='mul' else (a-b)%n
k=sum(1 for a in range(n) for b in range(n) if f(a,b)==f(b,a))
print('addition modulo ' + str(n) + ' is commutative: ' + ('yes, all ' if k==n*n else 'no, only ') + str(k) + ' of ' + str(n*n) + ' pairs commute')
