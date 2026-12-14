# Solved equations — Finite Element Analysis

Formula: 1D bar element: k = E x A / L; displacement u = F / k

## Case 1

Input: {'e': 200000000000.0, 'area': 0.001, 'length': 2, 'force': 10000}

Worked: 1D bar element: k = E x A / L; displacement u = F / k

Result: {'stiffness_n_per_m': 100000000.0, 'displacement_m': 0.0001}

## Case 2

Input: {'e': 70000000000.0, 'area': 0.002, 'length': 1, 'force': 5000}

Worked: 1D bar element: k = E x A / L; displacement u = F / k

Result: {'stiffness_n_per_m': 140000000.0, 'displacement_m': 3.571428571428572e-05}

## Case 3

Input: {'e': 110000000000.0, 'area': 0.0005, 'length': 0.5, 'force': 2000}

Worked: 1D bar element: k = E x A / L; displacement u = F / k

Result: {'stiffness_n_per_m': 110000000.0, 'displacement_m': 1.8181818181818182e-05}

