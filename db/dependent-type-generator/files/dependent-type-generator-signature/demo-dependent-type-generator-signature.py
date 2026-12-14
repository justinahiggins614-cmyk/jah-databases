T = ('vec', [1, 2, 3])
import re
class DepErr(Exception): pass
def check(term):
    k = term[0]
    if k == 'nat': return ('Nat', term[1])
    if k == 'vec': return ('Vec %d Nat' % len(term[1]), list(term[1]))
    if k == 'nil': return ('Vec 0 Nat', [])
    if k == 'cons':
        ht, hv = check(term[1]); tt, tv = check(term[2])
        if ht != 'Nat': raise DepErr('cons head must be Nat')
        m = re.match(r'Vec (\d+) Nat', tt)
        if not m: raise DepErr('cons tail must be a vector')
        return ('Vec %d Nat' % (int(m.group(1)) + 1), [hv] + tv)
    if k == 'append':
        t1, v1 = check(term[1]); t2, v2 = check(term[2])
        m1 = re.match(r'Vec (\d+) Nat', t1); m2 = re.match(r'Vec (\d+) Nat', t2)
        if not m1 or not m2: raise DepErr('append needs two vectors')
        return ('Vec %d Nat' % (int(m1.group(1)) + int(m2.group(1))), v1 + v2)
    if k == 'head':
        t, v = check(term[1])
        m = re.match(r'Vec (\d+) Nat', t)
        if not m: raise DepErr('head needs a vector')
        if int(m.group(1)) == 0: raise DepErr('head of an empty vector')
        return ('Nat', v[0])
    if k == 'tail':
        t, v = check(term[1])
        m = re.match(r'Vec (\d+) Nat', t)
        if not m: raise DepErr('tail needs a vector')
        if int(m.group(1)) == 0: raise DepErr('tail of an empty vector')
        return ('Vec %d Nat' % (int(m.group(1)) - 1), v[1:])
    if k == 'fin':
        n, i = term[1], term[2]
        if n <= 0: raise DepErr('Fin %d is empty' % n)
        if i < 0 or i >= n: raise DepErr('index %d is out of range for Fin %d' % (i, n))
        return ('Fin %d' % n, i)
ty, val = check(T)
print(f'type = {ty}; value = {val}')

