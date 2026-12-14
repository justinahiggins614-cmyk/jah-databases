a=60; b=60; c=60
s=a+b+c
print(f'geometry verified: angles {a}, {b} and {c} sum to 180, so the triangle is valid (proof verified, 3 steps, 0 errors)' if s==180 else f'geometry rejected: angles {a}, {b} and {c} sum to {s}, not 180 (verification failed, 1 error)')
