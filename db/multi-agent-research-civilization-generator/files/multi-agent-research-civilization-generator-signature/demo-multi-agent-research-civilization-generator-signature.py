"""Demo program for the Multi-Agent Research Civilization Generator Database (multi-agent-research-civilization-generator-signature).
Run: python3 demo-multi-agent-research-civilization-generator-signature.py
"""
teams = 6
agents_per_team = 3
total_agents = teams * agents_per_team
papers_per_team = 2
total_papers = teams * papers_per_team
divisor = 2
collaboration_pairs = teams * agents_per_team * (agents_per_team - 1) // divisor
print("teams:", teams)
print("agents per team:", agents_per_team)
print("agents per team minus one:", agents_per_team - 1)
print("total agents:", total_agents)
print("papers per team:", papers_per_team)
print("total papers:", total_papers)
print("divisor:", divisor)
print("collaboration pairs:", collaboration_pairs)
