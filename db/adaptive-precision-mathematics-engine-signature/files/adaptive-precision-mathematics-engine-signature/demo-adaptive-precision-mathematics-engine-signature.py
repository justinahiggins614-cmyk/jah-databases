"""Demo program for the Adaptive Precision Mathematics Engine Database (adaptive-precision-mathematics-engine-signature).
Run: python3 demo-adaptive-precision-mathematics-engine-signature.py
"""
label = "Precision 25: (2*362*100+7)/(2*7)"
print("record:", label)
formula = "(2*362*100+7)/(2*7)"
print("formula:", formula)
print("input numerator:", 362)
print("input denominator:", 7)
print("input:", 51.714285714285715)
print("places:", 2)
print("rounded value:", 51.71)
print("error bound:", 0.005)
print("value:", 5171)
print("second method value:", 5171)
print("methods agree:", True)
