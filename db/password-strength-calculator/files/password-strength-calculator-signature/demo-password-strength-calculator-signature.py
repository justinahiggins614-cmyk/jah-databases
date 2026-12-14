"""Demo program for the Password Strength Calculator Database (password-strength-calculator-signature).
Run: python3 demo-password-strength-calculator-signature.py
The calculator computes from the numbers given.
"""
# password-strength-calculator-signature record 1: What A Password Strength Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _gcd(a, b):
    a, b = abs(int(a)), abs(int(b))
    while b:
        a, b = b, a % b
    return a
length = 12
charset = 94
entropy = length * math.log2(charset)
guesses = 2.0 ** entropy
crack_years = guesses / 1000000000 / 31557600
print(f"Worked example: password length {length} characters from a set of {charset} characters — entropy {fmt(entropy)} bits, guesses to crack {fmt(guesses)}, years to crack {fmt(crack_years)}.")
print(f"Equation: entropy = {length} x log2({charset}) = {fmt(entropy)} bits.")
