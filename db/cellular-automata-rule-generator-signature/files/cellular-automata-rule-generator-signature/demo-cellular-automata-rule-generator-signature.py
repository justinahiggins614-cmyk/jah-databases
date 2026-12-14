rule=0
bits=''.join(str((rule>>n)&1) for n in range(7,-1,-1))
print(f"rule {rule} has output table {bits} for neighborhoods 111, 110, 101, 100, 011, 010, 001, 000")
