"""Demo program for the Personal Financial Future Simulator Database (personal-financial-future-simulator-singularity-signature).
Run: python3 demo-personal-financial-future-simulator-singularity-signature.py
"""
units = [('Retirement fund', 1200), ('House deposit', 1450), ('Holiday fund', 1700)]
total = sum(value for name, value in units)
print("The personal financial future simulator reads 3 goals.")
print("Total saved: 4350 dollars.")
_all = sum(value for name, value in units)
_growth = round(_all * (1.05 ** 10), 2)
print("In ten years at five percent the total grows to " + format(_growth, ".2f") + " dollars.")

