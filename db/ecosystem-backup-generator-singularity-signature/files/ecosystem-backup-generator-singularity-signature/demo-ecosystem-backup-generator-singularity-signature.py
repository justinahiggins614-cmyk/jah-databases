"""Demo program for the Ecosystem Backup Generator Database (ecosystem-backup-generator-singularity-signature).
Run: python3 demo-ecosystem-backup-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 backups")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 backups: 46 rich backups and 54 plain backups; 0 on a server")
print("The generator reads 3 backups")

