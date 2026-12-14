a, b = 2, 3
B, C = a + b, a * b
mid = f' + {B}x' if B >= 0 else f' - {-B}x'
con = f' + {C}' if C >= 0 else f' - {-C}'
print('expansion: x^2' + mid + con)
print(f'check at x = 1: {(1+a)*(1+b)} = {1+B+C}')

