"""Demo program for the Delivery Scheduling Generator Database (delivery-scheduling-generator-singularity-signature).
Run: python3 demo-delivery-scheduling-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 deliveries")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 deliveries: 46 rich deliveries and 54 plain deliveries; 0 on a server")
print("The generator reads 3 deliveries")

