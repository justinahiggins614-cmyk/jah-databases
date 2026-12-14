"""Demo program for the Gesture Interface Generator Database (gesture-interface-generator-singularity-signature).
Run: python3 demo-gesture-interface-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 gestures")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 gestures: 46 rich gestures and 54 plain gestures; 0 on a server")
print("The generator reads 3 gestures")

