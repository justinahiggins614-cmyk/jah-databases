a, c, m = 1103515245, 12345, 2147483648
s = 1
out = []
for i in range(5):
    s = (a*s + c) % m
    out.append(s)
print('first 5 outputs: ' + ', '.join(str(v) for v in out))

