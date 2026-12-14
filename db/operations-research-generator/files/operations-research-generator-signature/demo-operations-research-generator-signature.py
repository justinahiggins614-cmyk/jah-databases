from fractions import Fraction
lam,mu=2,3
rho=Fraction(lam,mu); L=Fraction(lam,mu-lam); W=Fraction(1,mu-lam); Lq=Fraction(lam*lam,mu*(mu-lam))
print(f"utilization {rho}; mean number in system {L}; mean waiting time {W}; mean queue length {Lq}")
