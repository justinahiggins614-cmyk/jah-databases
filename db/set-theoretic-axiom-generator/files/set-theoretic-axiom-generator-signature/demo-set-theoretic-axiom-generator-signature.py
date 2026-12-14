def show(s):
    if isinstance(s, frozenset):
        return '{' + ', '.join(sorted((show(x) for x in s), key=lambda t: (len(t), t))) + '}'
    return str(s)
s = frozenset({1, 2})
print(f'pairing = {show(s)}; elements = {len(s)}')

