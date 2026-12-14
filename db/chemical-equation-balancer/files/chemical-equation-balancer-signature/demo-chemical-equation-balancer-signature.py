"""Demo program for the Chemical Equation Balancer Database (chemical-equation-balancer-signature).
Run: python3 demo-chemical-equation-balancer-signature.py
The calculator computes from the numbers given.
"""
# chemical-equation-balancer-signature record 25: How a Balancer Works

import math, re, random
from fractions import Fraction

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        if v == 0:
            v = 0.0
        if v == int(v):
            return str(int(v))
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v) if v else "none"
    return str(v)

def _r5(v):
    # JS Math.round semantics (round half up, toward +infinity on a tie) so
    # Python and the Node generators agree exactly; Python round() is
    # banker's rounding and diverges on exact .5 boundaries.
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    # Matches JS v.toExponential(3): strip Python's zero-padded exponent.
    s = f"{float(v):.3e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs.
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _parse_formula(f):
    # Parse a chemical formula into an ordered dict {element: count}.
    # Returns (counts, None) on success or (None, error) on failure.
    if not isinstance(f, str) or not f:
        return None, "The formula must be a text string and must not be empty."
    stack = [{}]
    i = 0
    n = len(f)
    while i < n:
        ch = f[i]
        if ch == "(":
            stack.append({})
            i += 1
        elif ch == ")":
            if len(stack) == 1:
                return None, "The formula has a closing bracket without an opening bracket."
            i += 1
            j = i
            while j < n and f[j].isdigit():
                j += 1
            mult = int(f[i:j]) if j > i else 1
            if mult == 0:
                return None, "A count of zero is not allowed in a formula."
            i = j
            top = stack.pop()
            for el, c in top.items():
                stack[-1][el] = stack[-1].get(el, 0) + c * mult
        elif ch.isupper():
            j = i + 1
            while j < n and f[j].islower():
                j += 1
            el = f[i:j]
            i = j
            k = i
            while k < n and f[k].isdigit():
                k += 1
            cnt = int(f[i:k]) if k > i else 1
            if cnt == 0:
                return None, "A count of zero is not allowed in a formula."
            i = k
            stack[-1][el] = stack[-1].get(el, 0) + cnt
        else:
            return None, "The formula contains a character that is not allowed: " + ch + "."
    if len(stack) != 1:
        return None, "The formula has an opening bracket that is never closed."
    return stack[0], None


ELEMENTS = {"H", "B", "C", "N", "O", "F", "Na", "Mg", "Al", "Si", "P", "S",
    "Cl", "K", "Ca", "Fe", "Cu", "Zn", "Br", "I"}

def _rref_null(mat, m, n):
    M = [row[:] for row in mat]
    pivots = []
    r = 0
    for c in range(n):
        piv = None
        for i in range(r, m):
            if M[i][c] != 0:
                piv = i
                break
        if piv is None:
            continue
        M[r], M[piv] = M[piv], M[r]
        pv = M[r][c]
        M[r] = [x / pv for x in M[r]]
        for i in range(m):
            if i != r and M[i][c] != 0:
                f = M[i][c]
                M[i] = [a - f * b for a, b in zip(M[i], M[r])]
        pivots.append(c)
        r += 1
        if r >= m:
            break
    return M, pivots

def _balance(react_counts, prod_counts):
    species = react_counts + prod_counts
    n = len(species)
    elements = []
    for c in species:
        for el in c:
            if el not in elements:
                elements.append(el)
    m = len(elements)
    mat = [[Fraction(0)] * n for _ in range(m)]
    for j, c in enumerate(species):
        sign = 1 if j < len(react_counts) else -1
        for i, el in enumerate(elements):
            mat[i][j] = Fraction(sign * c.get(el, 0))
    rref, pivots = _rref_null(mat, m, n)
    free = [c for c in range(n) if c not in pivots]
    if len(free) != 1:
        return None, "The equation cannot be balanced to one answer with these species."
    fcol = free[0]
    x = [Fraction(0)] * n
    x[fcol] = Fraction(1)
    for i, p in enumerate(pivots):
        x[p] = -rref[i][fcol]
    den = 1
    for v in x:
        den = den * v.denominator // math.gcd(den, v.denominator)
    ints = [int(v * den) for v in x]
    g = 0
    for v in ints:
        g = math.gcd(g, v)
    ints = [v // g for v in ints]
    if any(v <= 0 for v in ints):
        return None, "The equation cannot be balanced: a coefficient comes out zero or negative."
    return ints, None

def _fmt_side(formulas, coeffs):
    parts = []
    for f, c in zip(formulas, coeffs):
        parts.append(f if c == 1 else str(c) + " " + f)
    return " + ".join(parts)

def _check_balanced(react_counts, prod_counts, coeffs):
    nr = len(react_counts)
    left = {}
    right = {}
    for c, k in zip(react_counts, coeffs[:nr]):
        for el, n in c.items():
            left[el] = left.get(el, 0) + n * k
    for c, k in zip(prod_counts, coeffs[nr:]):
        for el, n in c.items():
            right[el] = right.get(el, 0) + n * k
    return left == right

def calc_compute(inp):
    reactants = inp.get("reactants")
    products = inp.get("products")
    if not isinstance(reactants, list) or not reactants:
        return {"error": "The reactants must be a list with at least one formula."}
    if not isinstance(products, list) or not products:
        return {"error": "The products must be a list with at least one formula."}
    react_counts = []
    for f in reactants:
        counts, err = _parse_formula(f)
        if err:
            return {"error": err}
        for el in counts:
            if el not in ELEMENTS:
                return {"error": "Unknown element in the formula: " + el + "."}
        react_counts.append(counts)
    prod_counts = []
    for f in products:
        counts, err = _parse_formula(f)
        if err:
            return {"error": err}
        for el in counts:
            if el not in ELEMENTS:
                return {"error": "Unknown element in the formula: " + el + "."}
        prod_counts.append(counts)
    coeffs, err = _balance(react_counts, prod_counts)
    if err:
        return {"error": err}
    nr = len(reactants)
    balanced = _fmt_side(reactants, coeffs[:nr]) + " -> " + _fmt_side(products, coeffs[nr:])
    return {"reactants": list(reactants), "products": list(products),
            "coefficients": coeffs, "balanced": balanced}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    plain = " + ".join(res["reactants"]) + " -> " + " + ".join(res["products"])
    return ("The equation " + plain + " balances as " + res["balanced"] + ".")

def record_equation(inp, res):
    return ("The balanced equation is " + res["balanced"] + ".")

def reject_line(inp, res):
    r = inp.get("reactants")
    p = inp.get("products")
    rs = ", ".join(r) if isinstance(r, list) else str(r)
    ps = ", ".join(p) if isinstance(p, list) else str(p)
    return (f"A reaction of {rs} -> {ps} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Hydrogen plus oxygen makes water, written H2 + O2 -> H2O.",
            "Oxygen appears once on the right and twice on the left, so two waters are needed.",
            "Two waters hold four hydrogens, so two hydrogen molecules are needed.",
            "The balanced equation is 2 H2 + O2 -> 2 H2O, with four hydrogens and two oxygens on each side."]

def alt_line(inp, res):
    return ("The atoms balance on both sides: each element counts the same "
            "on the left and on the right.")

def alt_agrees(inp, res):
    rc = []
    for f in res["reactants"]:
        counts, _e = _parse_formula(f)
        rc.append(counts)
    pc = []
    for f in res["products"]:
        counts, _e = _parse_formula(f)
        pc.append(counts)
    return _check_balanced(rc, pc, res["coefficients"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"balanced equation {res['balanced']}"]

CEQB_REACTIONS = [
  (["H2", "O2"], ["H2O"]),
  (["CH4", "O2"], ["CO2", "H2O"]),
  (["Fe", "O2"], ["Fe2O3"]),
  (["C3H8", "O2"], ["CO2", "H2O"]),
  (["N2", "H2"], ["NH3"]),
  (["Ca(OH)2", "HCl"], ["CaCl2", "H2O"]),
  (["H2", "Cl2"], ["HCl"]),
  (["C6H12O6", "O2"], ["CO2", "H2O"]),
  (["Mg", "O2"], ["MgO"]),
  (["Ca", "O2"], ["CaO"]),
  (["Al", "O2"], ["Al2O3"]),
  (["Zn", "HCl"], ["ZnCl2", "H2"]),
  (["C2H6", "O2"], ["CO2", "H2O"]),
  (["C4H10", "O2"], ["CO2", "H2O"]),
  (["H2", "F2"], ["HF"]),
  (["Na", "Cl2"], ["NaCl"]),
  (["KClO3"], ["KCl", "O2"]),
  (["NH3", "O2"], ["NO", "H2O"]),
  (["Cu", "O2"], ["CuO"]),
  (["S", "O2"], ["SO2"]),
  (["P", "O2"], ["P2O5"]),
  (["NaOH", "HCl"], ["NaCl", "H2O"]),
  (["H2SO4", "NaOH"], ["Na2SO4", "H2O"]),
  (["C2H4", "O2"], ["CO2", "H2O"]),
]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        rx = CEQB_REACTIONS[rng.randrange(len(CEQB_REACTIONS))]
        rc = []
        for f in rx[0]:
            counts, _e = _parse_formula(f)
            rc.append(counts)
        pc = []
        for f in rx[1]:
            counts, _e = _parse_formula(f)
            pc.append(counts)
        coeffs, _err = _balance(rc, pc)
        if coeffs is not None and sum(coeffs) > 6:
            over += 1
    return f"100 seeded equations: {over} with a coefficient sum over six and {100 - over} at or under it."

inputs = {'reactants': ['H2', 'O2'], 'products': ['H2O']}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

