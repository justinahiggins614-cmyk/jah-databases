import re
expr='2*x+3'
ops=sum(1 for ch in expr if ch in '+-*/^')
vs=sorted(set(re.findall(r'[a-z]', expr)))
vt=f'1 variable named {vs[0]}' if len(vs)==1 else f'{len(vs)} variables named {chr(32).join([]) or " and ".join(vs)}'
print(f'the formula {expr} has {ops} operations and {vt}')
