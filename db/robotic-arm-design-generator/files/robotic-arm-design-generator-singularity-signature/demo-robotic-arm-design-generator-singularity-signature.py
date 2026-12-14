"""Demo program for the Robotic Arm Design Generator Database (robotic-arm-design-generator-singularity-signature).
Run: python3 demo-robotic-arm-design-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 arms")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 arms: 46 rich arms and 54 plain arms; 0 on a server")
print("The generator reads 3 arms")

