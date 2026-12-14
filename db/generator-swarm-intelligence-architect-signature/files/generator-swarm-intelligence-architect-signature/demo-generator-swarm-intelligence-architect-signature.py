"""Demo program for the Generator Swarm Intelligence Architect Database (generator-swarm-intelligence-architect-signature).
Run: python3 demo-generator-swarm-intelligence-architect-signature.py
"""
swarms = 3
agents_per_swarm = 7
total_agents = swarms * agents_per_swarm
signals_per_agent = 6
total_signals = total_agents * signals_per_agent
swarm_pairs = swarms * (swarms - 1) // 2
divisor = 2
links_per_pair = 2
total_links = swarm_pairs * links_per_pair
print("swarms:", swarms)
print("swarms minus one:", swarms - 1)
print("agents per swarm:", agents_per_swarm)
print("total agents:", total_agents)
print("signals per agent:", signals_per_agent)
print("total signals:", total_signals)
print("divisor:", divisor)
print("swarm pairs:", swarm_pairs)
print("links per pair:", links_per_pair)
print("total links:", total_links)
