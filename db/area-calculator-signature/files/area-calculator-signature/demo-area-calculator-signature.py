"""Demo program for the Area Calculator Database (area-calculator-signature).
Run: python3 demo-area-calculator-signature.py
"""
l, w = 12, 8
rect = l * w
tri = round(l * w / 2 * 10) / 10
per = 2 * (l + w)
print("The rectangle is " + str(l) + " by " + str(w) + ": area " + str(rect) + ".")
print("The triangle holds " + str(int(tri)) + " square units.")
print("The perimeter is " + str(per) + " units.")
print("The local demo runs 0 areas on a server: it runs in the browser.")
print("Answer: rectangle " + str(rect) + ", triangle " + str(int(tri)) + ", perimeter " + str(per))

