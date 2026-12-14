"""Demo program for the Multi-Agent Research Negotiation Generator Database (multi-agent-research-negotiation-generator-signature).
Run: python3 demo-multi-agent-research-negotiation-generator-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
agents = 3
proposals_per_agent = 2
total_proposals = agents * proposals_per_agent
rounds = 2
disagreements = 4
agreements = total_proposals - disagreements
import math
print("agents:", agents)
print("proposals per agent:", proposals_per_agent)
print("total proposals:", total_proposals)
print("rounds:", rounds)
print("disagreements:", disagreements)
print("agreements:", agreements)
print("agreement numerator:", agreements // math.gcd(agreements, total_proposals))
print("agreement denominator:", total_proposals // math.gcd(agreements, total_proposals))
print("agreement decimal:", _fmt(0.3333333333333333))
