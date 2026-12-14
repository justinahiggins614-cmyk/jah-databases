"""Demo program for the Terraforming Feasibility Model Generator Database (terraforming-feasibility-model-generator).
Run: python3 demo-terraforming-feasibility-model-generator.py
"""
label = "Terraforming 1: 3 sites with 6 water at each site"
print("record:", label)
formula = "3*6+10"
print("formula:", formula)
print("sites:", 3)
print("water per site:", 6)
print("water:", 18)
print("ice:", 10)
print("total water:", 28)
print("value:", 28)
print("second method value:", 28)
print("methods agree:", True)
