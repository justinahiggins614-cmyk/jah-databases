"""Demo program for the Global Problem-Solving Network Generator Database (global-problem-solving-network-generator).
Run: python3 demo-global-problem-solving-network-generator.py
"""
solvers = 6
problems_per_solver = 3
total_problems = solvers * problems_per_solver
divisor = 2
solver_pairs = solvers * (solvers - 1) // divisor
print("solvers:", solvers)
print("solvers minus one:", solvers - 1)
print("problems per solver:", problems_per_solver)
print("divisor:", divisor)
print("total problems:", total_problems)
print("solver pairs:", solver_pairs)
