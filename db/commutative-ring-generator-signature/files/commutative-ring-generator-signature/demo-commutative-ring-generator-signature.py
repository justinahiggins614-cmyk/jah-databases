n,a,b=7,3,5
print(f'{a}*{b}={(a*b)%n}, {b}*{a}={(b*a)%n}, ({a}+{b})^2={((a+b)**2)%n} (mod {n})')
