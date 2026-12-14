"""Demo program for the Generator Dependency Architect Database (generator-dependency-architect-signature).
Run: python3 demo-generator-dependency-architect-signature.py
"""
print("tasks:", "nu, xi, omicron, pi")
print("task count:", 4)
print("dependencies:", "xi depends on nu; xi depends on omicron; pi depends on omicron; pi depends on nu")
print("dependency count:", 4)
print("topological order:", "nu, omicron, xi, pi")
print("first task:", "nu")
print("last task:", "pi")
print("position of nu:", 1)
print("position of xi:", 3)
print("position of omicron:", 2)
print("position of pi:", 4)
