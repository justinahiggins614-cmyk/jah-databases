"""Demo program for the Autonomous Mathematical Research Civilization Generator Database (autonomous-mathematical-research-civilization-generator-signature).
Run: python3 demo-autonomous-mathematical-research-civilization-generator-signature.py
"""
agents = 4
papers_per_agent = 4
total_papers = agents * papers_per_agent
divisor = 2
collaboration_pairs = agents * (agents - 1) // divisor
print("agents:", agents)
print("agents minus one:", agents - 1)
print("papers per agent:", papers_per_agent)
print("divisor:", divisor)
print("total papers:", total_papers)
print("collaboration pairs:", collaboration_pairs)
