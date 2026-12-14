"""Demo program for the Self-Explaining AI Architecture Generator Database (self-explaining-ai-architecture-generator-signature).
Run: python3 demo-self-explaining-ai-architecture-generator-signature.py
"""
layers = 2
nodes_per_layer = 3
total_nodes = layers * nodes_per_layer
explanations_per_node = 2
total_explanations = total_nodes * explanations_per_node
unchecked = 4
checks = total_explanations - unchecked
print("layers:", layers)
print("nodes per layer:", nodes_per_layer)
print("total nodes:", total_nodes)
print("explanations per node:", explanations_per_node)
print("total explanations:", total_explanations)
print("unchecked:", unchecked)
print("checks:", checks)
