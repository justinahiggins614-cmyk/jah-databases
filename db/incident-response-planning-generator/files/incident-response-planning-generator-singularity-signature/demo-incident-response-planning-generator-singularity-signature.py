"""Demo program for the Incident Response Planning Generator Database (incident-response-planning-generator-singularity-signature).
Run: python3 demo-incident-response-planning-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 playbooks")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 playbooks: 46 rich playbooks and 54 plain playbooks; 0 on a server")
print("The generator reads 3 playbooks")

