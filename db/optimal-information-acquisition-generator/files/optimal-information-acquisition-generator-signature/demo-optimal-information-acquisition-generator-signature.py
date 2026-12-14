from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
probs=['1/2', '1/2']; payoffs=[[10, 4], [2, 8]]
ps=[Fraction(p) for p in probs]
evbest=max(sum(ps[s]*payoffs[s][a] for s in range(len(ps))) for a in range(len(payoffs[0])))
evperf=sum(ps[s]*max(payoffs[s]) for s in range(len(ps)))
v=evperf-evbest
print(f"expected value of perfect information for payoffs {payoffs} with probabilities [{', '.join(fr(p) for p in ps)}] is {fr(v)}")
