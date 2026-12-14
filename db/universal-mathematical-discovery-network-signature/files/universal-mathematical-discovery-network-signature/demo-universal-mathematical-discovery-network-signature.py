"""Demo program for the Universal Mathematical Discovery Network Database (universal-mathematical-discovery-network-signature).
Run: python3 demo-universal-mathematical-discovery-network-signature.py
"""
nodes = 10
experiments_per_node = 4
total_experiments = nodes * experiments_per_node
discovery_every = 3
discoveries = total_experiments // discovery_every
remainder = total_experiments % discovery_every
print("nodes:", nodes)
print("experiments per node:", experiments_per_node)
print("total experiments:", total_experiments)
print("discovery every:", discovery_every)
print("discoveries:", discoveries)
print("remainder:", remainder)
