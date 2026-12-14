"""Demo program for the Network Subnet Calculator Database (network-subnet-calculator-signature).
Run: python3 demo-network-subnet-calculator-signature.py
The calculator computes from the numbers given.
"""
# network-subnet-calculator-signature record 1: What A Network Subnet Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
ip = 167772161
prefix = 16
hosts = 2 ** (32 - int(prefix))
network = (int(ip) // hosts) * hosts
broadcast = network + hosts - 1
mask = 4294967296 - hosts if int(prefix) > 0 else 0
usable = hosts - 2 if hosts >= 2 else 0
print(f"Worked example: address {ip} with prefix length {prefix} — network address {fmt(network)}, broadcast address {fmt(broadcast)}, subnet mask {fmt(mask)}, host count {fmt(hosts)}, usable hosts {fmt(usable)}.")
print(f"Equation: network address = floor({ip} / hosts) x hosts = {fmt(network)}.")
