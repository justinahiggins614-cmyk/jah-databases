"""Demo program for the Generator Integration Engine Database (generator-integration-engine-signature).
Run: python3 demo-generator-integration-engine-signature.py
"""
print("first generator:", "gen-parse")
print("second generator:", "gen-search")
print("capabilities per generator:", 5)
print("first capabilities:", "parse, solve, verify, plot, export")
print("second capabilities:", "plot, export, search, simulate, prove")
print("shared capabilities:", "export, plot")
print("shared count:", 2)
print("union capabilities:", "export, parse, plot, prove, search, simulate, solve, verify")
print("union count:", 8)
print("merged capabilities:", 8)
print("output format:", "json")
print("input format:", "json")
print("compatible:", True)
