import math
def fmt(x):
    m=int(x*1000000)
    return f'{m//1000000}.{m%1000000:06d}'
k0,s,dl,y=10.0,0.2,0.05,10
def run(dt):
    k=k0
    for _ in range(int(round(y/dt))): k=k+dt*(s*math.sqrt(k)-dl*k)
    return k
k1=run(1.0); k05=run(0.5); d=abs(k1-k05)
print(f'Solow capital after {y} years is {fmt(k1)} with half-step value {fmt(k05)} and step difference {fmt(d)}')
