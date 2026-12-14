"""Demo program for the Scientific Knowledge Graph Civilization Generator Database (scientific-knowledge-graph-civilization-generator-signature).
Run: python3 demo-scientific-knowledge-graph-civilization-generator-signature.py
"""
graphs = 2
nodes_per_graph = 6
total_nodes = graphs * nodes_per_graph
extra_edges = 0
edges_per_graph = nodes_per_graph - 1 + extra_edges
total_edges = graphs * edges_per_graph
print("graphs:", graphs)
print("nodes per graph:", nodes_per_graph)
print("nodes per graph minus one:", nodes_per_graph - 1)
print("total nodes:", total_nodes)
print("extra edges:", extra_edges)
print("edges per graph:", edges_per_graph)
print("total edges:", total_edges)
