"""Demo program for the Image-to-Interface Generator Database (image-to-interface-generator-singularity-signature).
Run: python3 demo-image-to-interface-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 interfaces")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 interfaces: 46 rich interfaces and 54 plain interfaces; 0 on a server")
print("The generator reads 3 interfaces")

