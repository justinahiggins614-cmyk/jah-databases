"""Demo program for the Universal Mathematical Intelligence Architect Database (universal-mathematical-intelligence-architect-signature).
Run: python3 demo-universal-mathematical-intelligence-architect-signature.py
"""
layers = 6
nodes_per_layer = 6
total_nodes = layers * nodes_per_layer
links = (layers - 1) * nodes_per_layer * nodes_per_layer
parameters = links + total_nodes
print("layers:", layers)
print("layers minus one:", layers - 1)
print("nodes per layer:", nodes_per_layer)
print("nodes per layer squared:", nodes_per_layer * nodes_per_layer)
print("total nodes:", total_nodes)
print("links:", links)
print("parameters:", parameters)
