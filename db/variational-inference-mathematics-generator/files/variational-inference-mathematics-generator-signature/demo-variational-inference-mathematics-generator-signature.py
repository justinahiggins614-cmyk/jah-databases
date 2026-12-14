from fractions import Fraction as F
q=[F(1,2),F(1,4),F(1,8),F(1,8)]; p=[F(1,4),F(1,4),F(1,4),F(1,4)]
l2=lambda x: (x.numerator.bit_length()-1)-(x.denominator.bit_length()-1)
kl=sum((a*(l2(a)-l2(b)) for a,b in zip(q,p)),F(0))
qs="[1/2, 1/4, 1/8, 1/8]"
ps="[1/4, 1/4, 1/4, 1/4]"
print(f'KL divergence KL(q || p) = {kl} * log 2 for q = {qs} and p = {ps}')
