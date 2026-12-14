"""Demo program for the Information Provenance Graph Architect Database (information-provenance-graph-architect).
Run: python3 demo-information-provenance-graph-architect.py
"""
sources = 3
records_per_source = 5
total_nodes = sources * records_per_source
provenance_edges = total_nodes * (total_nodes - 1) // 2
divisor = 2
print("sources:", sources)
print("records per source:", records_per_source)
print("total nodes:", total_nodes)
print("total nodes minus one:", total_nodes - 1)
print("divisor:", divisor)
print("provenance edges:", provenance_edges)
