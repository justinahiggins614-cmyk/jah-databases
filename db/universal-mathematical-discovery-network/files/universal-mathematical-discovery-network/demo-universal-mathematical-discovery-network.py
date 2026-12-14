"""Demo program for the Universal Mathematical Discovery Network Database (universal-mathematical-discovery-network).
Run: python3 demo-universal-mathematical-discovery-network.py
"""
nodes = 6
experiments_per_node = 2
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
