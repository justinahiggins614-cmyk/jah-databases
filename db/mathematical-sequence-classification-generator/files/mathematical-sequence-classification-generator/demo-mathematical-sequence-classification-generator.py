from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def classify(seq):
    diffs=[Fraction(seq[i+1]-seq[i]) for i in range(len(seq)-1)]
    if len(set(diffs))==1:
        return f"The sequence {seq} is arithmetic with difference {fr(diffs[0])}"
    if seq[0]!=0 and all(x!=0 for x in seq):
        ratios=[Fraction(seq[i+1],seq[i]) for i in range(len(seq)-1)]
        if len(set(ratios))==1:
            return f"The sequence {seq} is geometric with ratio {fr(ratios[0])}"
    if all(seq[i]==seq[i-1]+seq[i-2] for i in range(2,len(seq))):
        return f"The sequence {seq} is Fibonacci-like, each term the sum of the two before it"
    sd=[diffs[i+1]-diffs[i] for i in range(len(diffs)-1)]
    if len(set(sd))==1:
        return f"The sequence {seq} is quadratic with second difference {fr(sd[0])}"
    return None
print(classify([2, 5, 8, 11, 14]))
