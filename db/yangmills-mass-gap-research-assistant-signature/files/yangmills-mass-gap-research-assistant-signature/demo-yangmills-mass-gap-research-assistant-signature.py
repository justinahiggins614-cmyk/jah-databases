"""Demo program for the Yang–Mills Mass Gap Research Assistant Database (yangmills-mass-gap-research-assistant-signature).
Run: python3 demo-yangmills-mass-gap-research-assistant-signature.py
"""
label = "Yang-Mills toy gap 25: two-state matrix with a of 7, b of 2, and coupling 1"
print("record:", label)
formula = "(7-2)^2+4*(1)^2"
print("formula:", formula)
import math
a = 7
b = 2
c = 1
gap2 = (a-b)*(a-b)+4*c*c
gap = math.sqrt(gap2)
lamhi = (a+b)/2 + gap/2
lamlo = (a+b)/2 - gap/2
print("a:", a)
print("b:", b)
print("coupling:", c)
print("squared gap:", gap2)
print("gap:", gap)
print("upper level:", lamhi)
print("lower level:", lamlo)
gap2b = (a+b)*(a+b) - 4*(a*b - c*c)
print("squared gap second method:", gap2b)
print("value:", gap2)
print("second method value:", gap2b)
print("methods agree:", gap2 == gap2b)
