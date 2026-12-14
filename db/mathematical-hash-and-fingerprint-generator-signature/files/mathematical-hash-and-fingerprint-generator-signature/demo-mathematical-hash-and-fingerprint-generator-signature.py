s='abc'
h=0
for ch in s:
    h=(h*31+ord(ch))%997
print(f'hash = {h}')
