x0, x1 = 0, 1
for _ in range(5 - 1):
    x0, x1 = x1, 5*x1 + -6*x0
print(f'x(5) = {x1}')
