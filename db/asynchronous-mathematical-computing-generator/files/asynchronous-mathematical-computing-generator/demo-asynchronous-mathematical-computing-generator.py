"""Demo program for the Asynchronous Mathematical Computing Generator Database (asynchronous-mathematical-computing-generator).
Run: python3 demo-asynchronous-mathematical-computing-generator.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
tasks = 6
stages = 2
total_operations = tasks * stages
failed = 0
successful = total_operations - failed
success_rate = successful / total_operations
print("tasks:", tasks)
print("stages:", stages)
print("total operations:", total_operations)
print("failed:", failed)
print("successful:", successful)
print("success rate:", _fmt(success_rate))
