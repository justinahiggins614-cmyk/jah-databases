from fractions import Fraction
x0=Fraction(10); mu=Fraction(1, 10); sigma=Fraction(1, 5); dt=Fraction(1, 10); dW=Fraction(1, 10)
print(f'X1 = {x0 + mu*x0*dt + sigma*x0*dW}')
