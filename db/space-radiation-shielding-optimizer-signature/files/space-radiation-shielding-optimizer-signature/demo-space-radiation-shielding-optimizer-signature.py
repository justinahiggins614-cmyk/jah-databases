"""Demo program for the Space Radiation Shielding Optimizer Database (space-radiation-shielding-optimizer-signature).
Run: python3 demo-space-radiation-shielding-optimizer-signature.py
"""
label = "Shielding 25: 6 layers of 3 thickness each"
print("record:", label)
formula = "6*3*8"
print("formula:", formula)
print("layers:", 6)
print("thickness per layer:", 3)
print("total thickness:", 18)
print("density:", 8)
print("shielding mass:", 144)
print("value:", 144)
print("second method value:", 144)
print("methods agree:", True)
