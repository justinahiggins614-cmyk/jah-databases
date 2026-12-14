"""Demo program for the Universal Technology Exchange Architect Database (universal-technology-exchange-architect).
Run: python3 demo-universal-technology-exchange-architect.py
"""
technologies = 5
partners = 2
divisor = 2
exchange_pairs = technologies * (technologies - 1) // divisor
total_exchanges = exchange_pairs * partners
print("technologies:", technologies)
print("technologies minus one:", technologies - 1)
print("divisor:", divisor)
print("exchange pairs:", exchange_pairs)
print("partners:", partners)
print("total exchanges:", total_exchanges)
