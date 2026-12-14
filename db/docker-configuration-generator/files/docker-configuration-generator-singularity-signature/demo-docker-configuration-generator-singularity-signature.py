"""Demo program for the Docker Configuration Generator Database (docker-configuration-generator-singularity-signature).
Run: python3 demo-docker-configuration-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 containers")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 containers: 46 rich containers and 54 plain containers; 0 on a server")
print("The generator reads 3 containers")

