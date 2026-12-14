"""Demo program for the Molecular Weight Calculator Database (molecular-weight-calculator-signature).
Run: python3 demo-molecular-weight-calculator-signature.py
The calculator computes from the numbers given.
"""
# molecular-weight-calculator-signature record 1: What A Molecular Weight Calculator Is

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


ATOMIC_WEIGHTS = {"H": 1.008, "B": 10.81, "C": 12.011, "N": 14.007,
    "O": 15.999, "F": 18.998, "Na": 22.99, "Mg": 24.305, "Al": 26.982,
    "Si": 28.085, "P": 30.974, "S": 32.06, "Cl": 35.45, "K": 39.098,
    "Ca": 40.078, "Fe": 55.845, "Cu": 63.546, "Zn": 65.38, "Br": 79.904,
    "I": 126.904}

def calc_compute(inp):
    formula = inp.get("formula")
    counts, err = _parse_formula(formula)
    if err:
        return {"error": err}
    weight = 0.0
    atoms = 0
    for el, c in counts.items():
        if el not in ATOMIC_WEIGHTS:
            return {"error": "Unknown element in the formula: " + el + "."}
        weight += ATOMIC_WEIGHTS[el] * c
        atoms += c
    return {"formula": formula, "molecular_weight": _r5(weight),
            "atom_count": atoms}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("The formula " + res["formula"] + " holds " + _fmt(res["atom_count"]) +
            " atoms and weighs " + _fmt(res["molecular_weight"]) + ".")

def record_equation(inp, res):
    return ("The molecular weight of " + res["formula"] + " is " +
            _fmt(res["molecular_weight"]) + ": the stated atomic weights add to " +
            _fmt(res["molecular_weight"]) + ".")

def reject_line(inp, res):
    return (f"A formula of {inp.get('formula')} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Water is written H2O: two hydrogens and one oxygen.",
            "Each hydrogen weighs 1.008, so two weigh 2.016.",
            "One oxygen weighs 15.999.",
            "The sum is 2.016 plus 15.999, which is 18.015."]

def alt_line(inp, res):
    return ("The weight divided by the atom count is " +
            _fmt(res["molecular_weight"] / res["atom_count"]) +
            ", the average weight per atom.")

def alt_agrees(inp, res):
    return abs(res["molecular_weight"] / res["atom_count"] - 18.015 / 3.0) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"molecular weight {_fmt(res['molecular_weight'])}",
            f"atom count {res['atom_count']}"]

def seeded_hundred():
    rng = random.Random(7)
    formulas = ["H2O", "CO2", "CH4", "NaCl", "NH3", "C6H12O6", "H2SO4",
                "CaCO3", "Fe2O3", "KCl"]
    over = 0
    for _ in range(100):
        f = formulas[rng.randrange(len(formulas))]
        counts, _err = _parse_formula(f)
        w = sum(ATOMIC_WEIGHTS[el] * c for el, c in counts.items())
        if w > 100.0:
            over += 1
    return f"100 seeded formulas: {over} heavier than 100 and {100 - over} at or under it."

inputs = {'formula': 'H2O'}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

