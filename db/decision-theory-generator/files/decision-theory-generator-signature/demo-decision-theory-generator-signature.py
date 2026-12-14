payoffs=[[10, 4], [6, 8]]; probs=[0.5, 0.5]; actions=['A', 'B']
evs=[sum(probs[j]*payoffs[i][j] for j in range(len(probs))) for i in range(len(actions))]
best=max(range(len(actions)), key=lambda i:(evs[i],-i))
mmi=max(range(len(actions)), key=lambda i:(min(payoffs[i]),-i))
mxi=max(range(len(actions)), key=lambda i:(max(payoffs[i]),-i))
def fev(v):
    from fractions import Fraction
    f=Fraction(v).limit_denominator(1000); return str(f.numerator) if f.denominator==1 else f'{f.numerator}/{f.denominator}'
print(f"best by expected value: action {actions[best]} (EV {fev(evs[best])}); maximin: action {actions[mmi]} ({min(payoffs[mmi])}); maximax: action {actions[mxi]} ({max(payoffs[mxi])})")
