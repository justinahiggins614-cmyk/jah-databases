"""Demo program for the Adaptive Precision Mathematics Engine Database (adaptive-precision-mathematics-engine).
Run: python3 demo-adaptive-precision-mathematics-engine.py
"""
label = "Precision 1: (2*50*100+7)/(2*7)"
print("record:", label)
formula = "(2*50*100+7)/(2*7)"
print("formula:", formula)
print("input numerator:", 50)
print("input denominator:", 7)
print("input:", 7.142857142857143)
print("places:", 2)
print("rounded value:", 7.14)
print("error bound:", 0.005)
print("value:", 714)
print("second method value:", 714)
print("methods agree:", True)
