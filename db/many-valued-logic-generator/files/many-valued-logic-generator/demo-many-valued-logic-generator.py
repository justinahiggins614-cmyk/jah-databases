from fractions import Fraction
a, b = Fraction(1, 2), Fraction(1, 1)
op = 'and'
if op == 'and': v = min(a, b)
elif op == 'or': v = max(a, b)
elif op == 'implication': v = min(Fraction(1), 1 - a + b) if True else max(1 - a, b)
elif op == 'strong-conjunction': v = max(Fraction(0), a + b - 1)
elif op == 'strong-disjunction': v = min(Fraction(1), a + b)
print(f'lukasiewicz-3 {op}({a}, {b}) = {v} = {float(v):.6f}')

