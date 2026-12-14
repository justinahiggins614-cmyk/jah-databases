"""Demo program for the Molality Calculator Database (molality-calculator-signature).
Run: python3 demo-molality-calculator-signature.py
The calculator computes from the numbers given.
"""
# molality-calculator-signature record 1: What A Molality Calculator Is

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


def calc_compute(inp):
    mass = inp.get("mass_solute_g")
    mm = inp.get("molar_mass")
    kg = inp.get("mass_solvent_kg")
    if not _is_num(mass) or mass < 0:
        return {"error": "The solute mass must be a number zero or larger."}
    if not _is_num(mm) or mm <= 0:
        return {"error": "The molar mass must be a number larger than zero."}
    if not _is_num(kg) or kg <= 0:
        return {"error": "The solvent mass must be a number larger than zero."}
    moles = mass / mm
    return {"mass_solute_g": mass, "molar_mass": mm, "mass_solvent_kg": kg,
            "moles": _r5(moles), "molality": _r5(moles / kg)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A solute weighing " + _fmt(res["mass_solute_g"]) + " grams with a molar mass of " +
            _fmt(res["molar_mass"]) + " grams per mole in " + _fmt(res["mass_solvent_kg"]) +
            " kilograms of solvent gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The molality is the moles over the kilograms of solvent: " +
            _fmt(res["moles"]) + " over " + _fmt(res["mass_solvent_kg"]) +
            " is " + _fmt(res["molality"]) + " molal.")

def reject_line(inp, res):
    return (f"A solute weighing {_fmt(inp.get('mass_solute_g'))} grams with a molar mass of "
            f"{_fmt(inp.get('molar_mass'))} grams per mole in {_fmt(inp.get('mass_solvent_kg'))} "
            f"kilograms of solvent is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Salt weighs 58.44 grams, with a molar mass of 58.44 grams per mole, in 1 kilogram of water.",
            "The moles are 58.44 over 58.44, which is 1.",
            "The molality is the moles over the kilograms: 1 over 1, which is 1.",
            "So the solution is 1 molal."]

def alt_line(inp, res):
    return ("The moles are the molality times the kilograms: " +
            _fmt(res["molality"]) + " times " + _fmt(res["mass_solvent_kg"]) +
            ", which is " + _fmt(res["moles"]) + " moles.")

def alt_agrees(inp, res):
    return abs(res["molality"] * res["mass_solvent_kg"] - res["moles"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"moles {_fmt(res['moles'])}",
            f"molality {_fmt(res['molality'])} mol/kg"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        mass = rng.uniform(0.0, 200.0)
        mm = rng.uniform(10.0, 100.0)
        kg = rng.uniform(0.1, 5.0)
        if (mass / mm) / kg > 1.0:
            over += 1
    return f"100 seeded solutions: {over} over one molal and {100 - over} at or under it."

inputs = {'mass_solute_g': 58.44, 'molar_mass': 58.44, 'mass_solvent_kg': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

