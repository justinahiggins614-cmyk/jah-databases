from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
w=Fraction(2,1); x=Fraction(3,1); y=Fraction(7,1)
z=w*x; grad=-2*(y-z)*x
print(f"backpropagation through z = {fr(w)} times {fr(x)} with target {fr(y)} gives dL/dw = {fr(grad)}")
