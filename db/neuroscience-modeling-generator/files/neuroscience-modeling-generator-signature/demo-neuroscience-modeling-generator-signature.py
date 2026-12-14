from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
T=Fraction('10'); ISI=Fraction('2')
n=(T/ISI).numerator//(T/ISI).denominator
print(f"A neuron with interspike interval { '2' } fires {n} spikes in time { '10' }")
