from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
w1=3; w2=1; K=2; dw=w1-w2
if abs(dw)<2*K:
    print(f"two oscillators with frequencies {w1} and {w2} and coupling {K} synchronize with sin of the phase difference {fr(Fraction(dw,2*K))}")
elif abs(dw)==2*K:
    print(f"two oscillators with frequencies {w1} and {w2} and coupling {K} are at the synchronization threshold with sin of the phase difference 1")
else:
    print(f"two oscillators with frequencies {w1} and {w2} and coupling {K} do not synchronize since the frequency difference {dw} exceeds twice the coupling {2*K}")
