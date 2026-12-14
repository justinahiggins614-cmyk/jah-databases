"""Demo program for the Prime Number Calculator Database (prime-number-calculator-signature).
Run: python3 demo-prime-number-calculator-signature.py
"""
n = 17
import math
limit = math.isqrt(17)
found = [d for d in range(2, limit + 1) if 17 % d == 0]
if found:
    print("Test divisors from 2 upward: " + str(found[0]) + " divides 17, since 17 = " + str(found[0]) + " * " + str(17 // found[0]) + ".")
    print("A divisor other than 1 and 17 is found, so 17 is not prime.")
    print("Answer: 17 is not prime (divisible by " + str(found[0]) + ")")
else:
    print("Test divisors from 2 up to " + str(limit) + ", the whole part of the square root of 17.")
    print("No divisor is found, so 17 is prime.")
    print("Answer: 17 is prime")

