"""Demo program for the Robotic Environmental Restoration Architect Database (robotic-environmental-restoration-architect-signature).
Run: python3 demo-robotic-environmental-restoration-architect-signature.py
"""
sites = 2
plots = 6
restored_plots = sites * plots
divisor = 2
site_pairs = sites * (sites - 1) // divisor
total_restoration = restored_plots + site_pairs
print("sites:", sites)
print("sites minus one:", sites - 1)
print("plots:", plots)
print("divisor:", divisor)
print("restored plots:", restored_plots)
print("sites pairs:", site_pairs)
print("total restoration work:", total_restoration)
