n=2; mts=[1, 2]
table=''.join('1' if x in mts else '0' for x in range(2**n))
print(f"the truth table of the function with minterms {mts} in {n} variables is {table}")
