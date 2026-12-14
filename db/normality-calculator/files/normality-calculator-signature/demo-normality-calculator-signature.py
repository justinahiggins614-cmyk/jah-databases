"""Demo program for the Normality Calculator Database (normality-calculator-signature).
Run: python3 demo-normality-calculator-signature.py
The calculator computes from the numbers given.
"""
# normality-calculator-signature record 1: What A Normality Calculator Is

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
    mol = inp.get("molarity")
    eq = inp.get("equivalents_per_mole")
    vol = inp.get("volume_L")
    if not _is_num(mol) or mol < 0:
        return {"error": "The molarity must be a number zero or larger."}
    if not _is_num(eq) or eq <= 0:
        return {"error": "The equivalents per mole must be a number larger than zero."}
    if not _is_num(vol) or vol < 0:
        return {"error": "The volume must be a number zero or larger."}
    norm = mol * eq
    return {"molarity": mol, "equivalents_per_mole": eq, "volume_L": vol,
            "normality": _r5(norm), "equivalents": _r5(norm * vol)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A solution of " + _fmt(res["molarity"]) + " molar, with " +
            _fmt(res["equivalents_per_mole"]) + " equivalents per mole, in " +
            _fmt(res["volume_L"]) + " litres, gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The normality is the molarity times the equivalents per mole: " +
            _fmt(res["molarity"]) + " times " + _fmt(res["equivalents_per_mole"]) +
            " is " + _fmt(res["normality"]) + " normal.")

def reject_line(inp, res):
    return (f"A solution of {_fmt(inp.get('molarity'))} molar, with "
            f"{_fmt(inp.get('equivalents_per_mole'))} equivalents per mole, in "
            f"{_fmt(inp.get('volume_L'))} litres, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A solution is 1 molar, and each mole gives 2 equivalents, in 1 litre.",
            "The normality is the molarity times the equivalents: 1 times 2, which is 2.",
            "The equivalents are the normality times the litres: 2 times 1, which is 2.",
            "So the solution is 2 normal with 2 equivalents."]

def alt_line(inp, res):
    return ("The normality over the equivalents per mole is " +
            _fmt(res["normality"] / res["equivalents_per_mole"]) +
            ", the same molarity.")

def alt_agrees(inp, res):
    return abs(res["normality"] / res["equivalents_per_mole"] - res["molarity"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"normality {_fmt(res['normality'])} N",
            f"equivalents {_fmt(res['equivalents'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        mol = rng.uniform(0.0, 5.0)
        eq = rng.randrange(1, 4)
        vol = rng.uniform(0.1, 5.0)
        if mol * eq > 1.0:
            over += 1
    return f"100 seeded solutions: {over} over one normal and {100 - over} at or under it."

inputs = {'molarity': 1, 'equivalents_per_mole': 2, 'volume_L': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

