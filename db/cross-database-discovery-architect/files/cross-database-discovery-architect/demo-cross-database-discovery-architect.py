"""Demo program for the Cross-Database Discovery Architect Database (cross-database-discovery-architect).
Run: python3 demo-cross-database-discovery-architect.py
"""
databases = 3
records_per_database = 10
total_records = databases * records_per_database
database_pairs = databases * (databases - 1) // 2
divisor = 2
shared_per_pair = 2
total_links = database_pairs * shared_per_pair
print("databases:", databases)
print("databases minus one:", databases - 1)
print("records per database:", records_per_database)
print("divisor:", divisor)
print("total records:", total_records)
print("database pairs:", database_pairs)
print("shared per pair:", shared_per_pair)
print("total links:", total_links)
