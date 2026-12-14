"""Demo program for the Distributed Intelligence Infrastructure Architect Database (distributed-intelligence-infrastructure-architect-signature).
Run: python3 demo-distributed-intelligence-infrastructure-architect-signature.py
"""
hubs = 28
nodes_per_hub = 5
total_nodes = hubs * nodes_per_hub
divisor = 2
hub_pairs = hubs * (hubs - 1) // divisor
total_links = hub_pairs * nodes_per_hub
print("hubs:", hubs)
print("hubs minus one:", hubs - 1)
print("nodes per hub:", nodes_per_hub)
print("divisor:", divisor)
print("total nodes:", total_nodes)
print("hub pairs:", hub_pairs)
print("total links:", total_links)
