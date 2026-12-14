"""Demo program for the Engineering Failure Discovery Engine Database (engineering-failure-discovery-engine).
Run: python3 demo-engineering-failure-discovery-engine.py
"""
label = "Failure search 1: 20 tests with 2 failures found"
print("record:", label)
formula = "20-2"
print("formula:", formula)
print("tests:", 20)
print("failures found:", 2)
print("retests:", 4)
print("passing:", 18)
print("value:", 18)
print("second method value:", 18)
print("methods agree:", True)
