from fractions import Fraction
a, b = Fraction(7, 10), Fraction(4, 5)
op = 'godel-tnorm'
if op == 'godel-tnorm': v = min(a, b)
elif op == 'product-tnorm': v = a * b
elif op == 'lukasiewicz-tnorm': v = max(Fraction(0), a + b - 1)
elif op == 'godel-tconorm': v = max(a, b)
elif op == 'probabilistic-sum': v = a + b - a * b
elif op == 'lukasiewicz-tconorm': v = min(Fraction(1), a + b)
elif op == 'godel-implication': v = Fraction(1) if a <= b else b
elif op == 'lukasiewicz-implication': v = min(Fraction(1), 1 - a + b)
elif op == 'goguen-implication': v = Fraction(1) if a <= b else b / a
print(f'{op}({a}, {b}) = {v} = {float(v):.6f}')

