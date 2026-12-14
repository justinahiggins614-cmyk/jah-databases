"""Demo program for the pOH Calculator Database (poh-calculator-signature).
Run: python3 demo-poh-calculator-signature.py
The calculator computes from the numbers given.
"""
# poh-calculator-signature record 1: What A pOH Calculator Is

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
    c = inp.get("hydroxide_concentration")
    if not _is_num(c) or c <= 0:
        return {"error": "The hydroxide concentration must be a number larger than zero."}
    poh = -math.log10(c)
    return {"hydroxide_concentration": c, "poh": _r5(poh), "ph": _r5(14.0 - poh)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A solution holding hydroxide at " + _sci(res["hydroxide_concentration"]) +
            " moles per litre gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The pOH is minus the log of the hydroxide concentration: minus the log of " +
            _sci(res["hydroxide_concentration"]) + " is " + _fmt(res["poh"]) + ".")

def reject_line(inp, res):
    return (f"A solution holding hydroxide at {_sci(inp.get('hydroxide_concentration'))} "
            f"moles per litre is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A solution holds hydroxide at 0.01 moles per litre.",
            "The pOH is minus the log of 0.01, which is 2.",
            "The pH is 14 minus the pOH: 14 minus 2, which is 12.",
            "So the solution is basic, with pOH 2 and pH 12."]

def alt_line(inp, res):
    return ("Ten to the power of minus the pOH is " +
            _sci(10.0 ** (-res["poh"])) +
            ", the same hydroxide concentration.")

def alt_agrees(inp, res):
    return abs(10.0 ** (-res["poh"]) - res["hydroxide_concentration"]) <= 0.000001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"pOH {_fmt(res['poh'])}", f"pH {_fmt(res['ph'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = 10.0 ** rng.uniform(-7.0, 0.0)
        if -math.log10(c) < 7.0:
            over += 1
    return f"100 seeded solutions: {over} basic and {100 - over} at or under neutral."

inputs = {'hydroxide_concentration': 0.01}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

