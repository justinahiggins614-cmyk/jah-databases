coeffs=[6, -5, 1]
r=2
val=sum(c*r**i for i,c in enumerate(coeffs))
print(f"polynomial = x^2 - 5x + 6")
print(f"root = {r}")
print(f"f({r}) = {val}")
print("error bound = 0")
