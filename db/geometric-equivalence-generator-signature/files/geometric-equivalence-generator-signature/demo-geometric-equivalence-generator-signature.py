a=[3, 4, 5]; b=[3, 4, 5]
sa,sb=sorted(a),sorted(b)
print(('congruent' if sa==sb else 'not congruent')+f": sides {', '.join(str(v) for v in sa)} {'match' if sa==sb else 'and'} {', '.join(str(v) for v in sb)}{' differ' if sa!=sb else ''}")
