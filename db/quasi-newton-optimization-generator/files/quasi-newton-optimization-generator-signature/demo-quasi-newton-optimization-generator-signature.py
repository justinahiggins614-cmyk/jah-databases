def fp(t): return 4*t**3-6*t+2
a,b=0.0,0.5
for _ in range(4):
    fa,fb=fp(a),fp(b)
    c=b-fb*(b-a)/(fb-fa)
    a,b=b,c
print(f'x after 4 steps ≈ {b:.10f}')
