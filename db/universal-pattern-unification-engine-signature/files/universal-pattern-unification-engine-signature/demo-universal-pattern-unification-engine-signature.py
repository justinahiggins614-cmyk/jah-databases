"""Demo program for the Universal Pattern Unification Engine Database (universal-pattern-unification-engine-signature).
Run: python3 demo-universal-pattern-unification-engine-signature.py
"""
period_one = 8
period_two = 9
import math
common_divisor = math.gcd(period_one, period_two)
product = period_one * period_two
unified_period = product // common_divisor
print("period one:", period_one)
print("period two:", period_two)
print("common divisor:", common_divisor)
print("product:", product)
print("unified period:", unified_period)
