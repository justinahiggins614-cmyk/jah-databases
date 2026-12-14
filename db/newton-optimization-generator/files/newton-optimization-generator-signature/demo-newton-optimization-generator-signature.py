x=0.0
for _ in range(3): x=x-(4*x**3-6*x+2)/(12*x*x-6)
print(f'x after 3 steps ≈ {x:.10f}')
