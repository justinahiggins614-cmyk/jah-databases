"""Demo program for the Scientific Notation Calculator Database (scientific-notation-calculator-signature).
Run: python3 demo-scientific-notation-calculator-signature.py
"""
value = 12300
import math
exp = int(math.floor(math.log10(abs(value))))
mant = abs(value) / (10 ** exp)
mant = round(mant, 3)
if mant >= 10:
    mant = mant / 10
    exp = exp + 1
mant_s = ('%.3f' % mant).rstrip('0').rstrip('.')
if value < 0:
    mant_s = '-' + mant_s
print("Move the decimal point until one digit stands before it: " + mant_s + ".")
print("Count the places moved: " + str(exp) + ".")
print("Answer: " + str(value) + " = " + mant_s + " x 10^" + str(exp))

