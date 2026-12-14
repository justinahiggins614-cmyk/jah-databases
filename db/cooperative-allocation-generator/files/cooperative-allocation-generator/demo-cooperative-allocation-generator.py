import itertools
v={frozenset():0,frozenset([1]):10,frozenset([2]):20,frozenset([3]):30,frozenset([1,2]):40,frozenset([1,3]):50,frozenset([2,3]):60,frozenset([1,2,3]):90}
from fractions import Fraction
sh={1:Fraction(0),2:Fraction(0),3:Fraction(0)}
for perm in itertools.permutations([1,2,3]):
    seen=set()
    for p in perm:
        b=frozenset(seen); seen.add(p)
        sh[p]+=Fraction(v[frozenset(seen)]-v[b],6)
print(f'Shapley values for v(1)={10}, v(2)={20}, v(3)={30}, v(12)={40}, v(13)={50}, v(23)={60}, v(123)={90} are 1: {sh[1]}, 2: {sh[2]}, 3: {sh[3]}')
