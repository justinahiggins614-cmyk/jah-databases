from fractions import Fraction
series=[1, 2, 3, 4, 5]; t=2
ma=Fraction(series[t-1]+series[t]+series[t+1],3)
print(f'moving average = {ma}')
