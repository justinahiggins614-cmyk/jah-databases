r=0.5; K=1000; P0=10; T=10
def euler(h):
    P=float(P0); steps=int(round(T/h))
    for _ in range(steps): P=P+h*r*P*(1-P/K)
    return P
P1=euler(0.5); P2=euler(0.25); b=abs(P1-P2)
print(f"logistic growth with r = {r:g}, K = {K} and P0 = {P0} reaches {P1:.4f} after {T} days, with a step-refinement bound of {b:.4f}")
