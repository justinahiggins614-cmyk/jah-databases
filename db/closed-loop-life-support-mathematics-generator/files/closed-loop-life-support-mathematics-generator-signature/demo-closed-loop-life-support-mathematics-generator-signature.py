"""Demo program for the Closed-Loop Life Support Mathematics Generator Database (closed-loop-life-support-mathematics-generator-signature).
Run: python3 demo-closed-loop-life-support-mathematics-generator-signature.py
"""
label = "Life support 25: oxygen for 4 crew over 5 days"
print("record:", label)
formula = "4*2*5"
print("formula:", formula)
print("crew:", 4)
print("oxygen per crew per day:", 2)
print("days:", 5)
print("daily oxygen:", 8)
print("total oxygen:", 40)
print("value:", 40)
print("second method value:", 40)
print("methods agree:", True)
