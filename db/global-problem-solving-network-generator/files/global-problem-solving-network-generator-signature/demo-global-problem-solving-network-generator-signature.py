"""Demo program for the Global Problem-Solving Network Generator Database (global-problem-solving-network-generator-signature).
Run: python3 demo-global-problem-solving-network-generator-signature.py
"""
solvers = 30
problems_per_solver = 7
total_problems = solvers * problems_per_solver
divisor = 2
solver_pairs = solvers * (solvers - 1) // divisor
print("solvers:", solvers)
print("solvers minus one:", solvers - 1)
print("problems per solver:", problems_per_solver)
print("divisor:", divisor)
print("total problems:", total_problems)
print("solver pairs:", solver_pairs)
