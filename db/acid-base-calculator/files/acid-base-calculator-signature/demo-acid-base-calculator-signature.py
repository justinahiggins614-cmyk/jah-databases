"""Demo program for the Acid-Base Calculator Database (acid-base-calculator-signature).
Run: python3 demo-acid-base-calculator-signature.py
The calculator computes from the numbers given.
"""
# acid-base-calculator-signature record 1: What An Acid-Base Calculator Is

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
    ph = inp.get("ph")
    if not _is_num(ph) or ph < 0 or ph > 14:
        return {"error": "The pH must be a number from zero to fourteen."}
    poh = 14.0 - ph
    kind = "acidic" if ph < 7 else ("neutral" if ph == 7 else "basic")
    return {"ph": ph, "poh": _r5(poh),
            "hydrogen_concentration": _sci(10.0 ** (-ph)),
            "hydroxide_concentration": _sci(10.0 ** (-poh)),
            "kind": kind}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A solution with pH " + _fmt(res["ph"]) + " gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The pOH is fourteen minus the pH: fourteen minus " + _fmt(res["ph"]) +
            " is " + _fmt(res["poh"]) + ", so the solution is " + res["kind"] + ".")

def reject_line(inp, res):
    return (f"A solution with pH {_fmt(inp.get('ph'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A solution has a pH of 7.",
            "The pOH is 14 minus the pH: 14 minus 7, which is 7.",
            "The hydrogen concentration is ten to the power of minus 7, which is 1.000e-07 moles per litre.",
            "The hydroxide matches it, so the solution is neutral."]

def alt_line(inp, res):
    return ("The pH plus the pOH is " +
            _fmt(res["ph"] + res["poh"]) + ", the same water constant.")

def alt_agrees(inp, res):
    return abs(res["ph"] + res["poh"] - 14.0) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"pH {_fmt(res['ph'])}", f"pOH {_fmt(res['poh'])}",
            f"hydrogen {res['hydrogen_concentration']} moles per litre",
            f"hydroxide {res['hydroxide_concentration']} moles per litre",
            res["kind"]]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ph = rng.uniform(0.0, 14.0)
        if ph < 7.0:
            over += 1
    return f"100 seeded solutions: {over} acidic and {100 - over} neutral or basic."

inputs = {'ph': 7}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

