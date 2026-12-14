"""Demo program for the Mathematical Reality Reconstruction Engine Database (mathematical-reality-reconstruction-engine-signature).
Run: python3 demo-mathematical-reality-reconstruction-engine-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
observations = 5
coefficient = 1
sum_values = coefficient * observations * (observations + 1) // 2
largest_observation = coefficient * observations
print("observations:", observations)
print("coefficient:", coefficient)
print("largest observation:", largest_observation)
print("sum:", sum_values)
print("mean numerator:", 3)
print("mean denominator:", 1)
print("mean decimal:", _fmt(3.0))
print("squared deviation sum numerator:", 10)
print("squared deviation sum denominator:", 1)
print("candidate error numerator:", 2)
print("candidate error denominator:", 1)
print("candidate error decimal:", _fmt(2.0))
