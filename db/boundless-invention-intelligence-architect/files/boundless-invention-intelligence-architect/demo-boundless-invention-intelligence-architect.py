"""Demo program for the Boundless Invention Intelligence Architect Database (boundless-invention-intelligence-architect).
Run: python3 demo-boundless-invention-intelligence-architect.py
"""
inventors = 5
ideas_per_inventor = 2
total_ideas = inventors * ideas_per_inventor
known = 0
novel = total_ideas - known
duplicates = 0
candidate_inventions = novel - duplicates
print("inventors:", inventors)
print("ideas per inventor:", ideas_per_inventor)
print("total ideas:", total_ideas)
print("known:", known)
print("novel:", novel)
print("duplicates:", duplicates)
print("candidate inventions:", candidate_inventions)
