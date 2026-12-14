"""Demo program for the Generator Replication and Portability Engine Database (generator-replication-and-portability-engine-signature).
Run: python3 demo-generator-replication-and-portability-engine-signature.py
"""
systems = 3
replicas_per_system = 6
total_replicas = systems * replicas_per_system
ports_per_replica = 2
total_ports = total_replicas * ports_per_replica
checks_per_port = 2
total_checks = total_ports * checks_per_port
print("systems:", systems)
print("replicas per system:", replicas_per_system)
print("total replicas:", total_replicas)
print("ports per replica:", ports_per_replica)
print("total ports:", total_ports)
print("checks per port:", checks_per_port)
print("total checks:", total_checks)
