"""Demo program for the Order Management Generator Database (order-management-generator-singularity-signature).
Run: python3 demo-order-management-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 orders")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 orders: 46 rich orders and 54 plain orders; 0 on a server")
print("The generator reads 3 orders")

