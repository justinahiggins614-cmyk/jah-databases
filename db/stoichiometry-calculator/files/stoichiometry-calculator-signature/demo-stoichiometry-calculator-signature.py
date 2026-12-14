"""Demo program for the Stoichiometry Calculator Database (stoichiometry-calculator-signature).
Run: python3 demo-stoichiometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# stoichiometry-calculator-signature record 1: What A Stoichiometry Calculator Is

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


def _is_pos_int(v):
    return isinstance(v, int) and not isinstance(v, bool) and v >= 1

def calc_compute(inp):
    mass = inp.get("mass_reactant_g")
    mm_r = inp.get("molar_mass_reactant")
    cr = inp.get("coeff_reactant")
    cp = inp.get("coeff_product")
    mm_p = inp.get("molar_mass_product")
    if not _is_num(mass) or mass < 0:
        return {"error": "The reactant mass must be a number zero or larger."}
    if not _is_num(mm_r) or mm_r <= 0:
        return {"error": "The reactant molar mass must be a number larger than zero."}
    if not _is_pos_int(cr):
        return {"error": "The reactant coefficient must be a whole number of one or more."}
    if not _is_pos_int(cp):
        return {"error": "The product coefficient must be a whole number of one or more."}
    if not _is_num(mm_p) or mm_p <= 0:
        return {"error": "The product molar mass must be a number larger than zero."}
    moles_r = mass / mm_r
    moles_p = moles_r * cp / cr
    return {"mass_reactant_g": mass, "molar_mass_reactant": mm_r,
            "coeff_reactant": cr, "coeff_product": cp,
            "molar_mass_product": mm_p,
            "moles_reactant": _r5(moles_r), "moles_product": _r5(moles_p),
            "mass_product_g": _r5(moles_p * mm_p)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A reactant weighing " + _fmt(res["mass_reactant_g"]) +
            " grams with a molar mass of " + _fmt(res["molar_mass_reactant"]) +
            " grams per mole, reacting " + _fmt(res["coeff_reactant"]) + " to " +
            _fmt(res["coeff_product"]) + ", gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The product mass is the product moles times the product molar mass: " +
            _fmt(res["moles_product"]) + " times " + _fmt(res["molar_mass_product"]) +
            " is " + _fmt(res["mass_product_g"]) + " grams.")

def reject_line(inp, res):
    return (f"A reactant weighing {_fmt(inp.get('mass_reactant_g'))} grams with a molar mass of "
            f"{_fmt(inp.get('molar_mass_reactant'))} grams per mole, reacting "
            f"{_fmt(inp.get('coeff_reactant'))} to {_fmt(inp.get('coeff_product'))}, "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Hydrogen weighs 4.032 grams, with a molar mass of 2.016 grams per mole.",
            "The moles of hydrogen are 4.032 over 2.016, which is 2.",
            "The reaction makes one mole of water for every two moles of hydrogen, so 2 moles make 1 mole of water.",
            "One mole of water at 18.015 grams per mole weighs 18.015 grams."]

def alt_line(inp, res):
    return ("The product moles times the product molar mass is " +
            _fmt(res["moles_product"] * res["molar_mass_product"]) +
            " grams, the same product mass.")

def alt_agrees(inp, res):
    return abs(res["moles_product"] * res["molar_mass_product"] - res["mass_product_g"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"moles of reactant {_fmt(res['moles_reactant'])}",
            f"moles of product {_fmt(res['moles_product'])}",
            f"mass of product {_fmt(res['mass_product_g'])} g"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        mass = rng.uniform(0.0, 100.0)
        mm_r = rng.uniform(1.0, 50.0)
        cr = rng.randrange(1, 5)
        cp = rng.randrange(1, 5)
        mm_p = rng.uniform(10.0, 100.0)
        if (mass / mm_r) * (cp / cr) * mm_p > 10.0:
            over += 1
    return f"100 seeded reactions: {over} making over 10 grams and {100 - over} at or under it."

inputs = {'mass_reactant_g': 4.032, 'molar_mass_reactant': 2.016, 'coeff_reactant': 2, 'coeff_product': 1, 'molar_mass_product': 18.015}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

