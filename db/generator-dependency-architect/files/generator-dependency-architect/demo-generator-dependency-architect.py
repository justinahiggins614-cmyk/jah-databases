"""Demo program for the Generator Dependency Architect Database (generator-dependency-architect).
Run: python3 demo-generator-dependency-architect.py
"""
print("tasks:", "alpha, beta, gamma, delta")
print("task count:", 4)
print("dependencies:", "beta depends on alpha; beta depends on gamma; delta depends on gamma; delta depends on alpha")
print("dependency count:", 4)
print("topological order:", "alpha, gamma, beta, delta")
print("first task:", "alpha")
print("last task:", "delta")
print("position of alpha:", 1)
print("position of beta:", 3)
print("position of gamma:", 2)
print("position of delta:", 4)
