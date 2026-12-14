"""Demo program for the Riemann Zeta Zero Explorer Database (riemann-zeta-zero-explorer-signature).
Run: python3 demo-riemann-zeta-zero-explorer-signature.py
"""
label = "Riemann zeta zeros up to height 31.8"
print("record:", label)
formula = "riemann_von_mangoldt(31.8)"
print("formula:", formula)
import math
T = 31.8
zeros = [14.134725141734695, 21.022039638771556, 25.01085758014569, 30.424876125859512, 32.93506158773919, 37.586178158825675, 40.9187190121475, 43.327073280915, 48.00515088116716, 49.7738324776723]
known = sum(1 for z in zeros if z <= T)
pred = (T/(2*math.pi))*math.log(T/(2*math.pi*math.e)) + 7/8
pred2 = (T/(2*math.pi))*(math.log(T) - math.log(2*math.pi) - 1) + 7/8
diff = known - pred
print("height:", T)
print("known zeros:", known)
print("predicted count:", pred)
print("predicted count second method:", pred2)
print("difference:", diff)
print("published zeros listed:", len(zeros))
print("value:", pred)
print("second method value:", pred2)
print("methods agree:", abs(pred - pred2) < 0.000000001)
