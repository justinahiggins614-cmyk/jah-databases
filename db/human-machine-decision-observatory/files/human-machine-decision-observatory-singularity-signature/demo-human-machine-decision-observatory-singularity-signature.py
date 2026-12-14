"""Demo program for the Human-Machine Decision Observatory Database (human-machine-decision-observatory-singularity-signature).
Run: python3 demo-human-machine-decision-observatory-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 decisions")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 decisions: 46 rich decisions and 54 plain decisions; 0 on a server")
print("The generator reads 3 decisions")

