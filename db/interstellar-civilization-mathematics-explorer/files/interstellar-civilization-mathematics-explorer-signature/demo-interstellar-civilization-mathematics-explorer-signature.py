"""Demo program for the Interstellar Civilization Mathematics Explorer Database (interstellar-civilization-mathematics-explorer-signature).
Run: python3 demo-interstellar-civilization-mathematics-explorer-signature.py
"""
colonies = 4
citizens_per_colony = 250
total_citizens = colonies * citizens_per_colony
divisor = 2
colony_pairs = colonies * (colonies - 1) // divisor
tech_level = 2
tech_index = colonies * tech_level
print("colonies:", colonies)
print("colonies minus one:", colonies - 1)
print("citizens per colony:", citizens_per_colony)
print("divisor:", divisor)
print("total citizens:", total_citizens)
print("colony pairs:", colony_pairs)
print("tech level:", tech_level)
print("tech index:", tech_index)
