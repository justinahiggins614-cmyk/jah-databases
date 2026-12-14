"""Demo program for the Buffer Calculator Database (buffer-calculator-signature).
Run: python3 demo-buffer-calculator-signature.py
The calculator computes from the numbers given.
"""
# buffer-calculator-signature record 1: What A Buffer Calculator Is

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
    pka = inp.get("pka")
    acid = inp.get("acid_conc")
    base = inp.get("base_conc")
    if not _is_num(pka):
        return {"error": "The pKa must be a number."}
    if not _is_num(acid) or acid <= 0:
        return {"error": "The acid concentration must be a number larger than zero."}
    if not _is_num(base) or base <= 0:
        return {"error": "The base concentration must be a number larger than zero."}
    ratio = base / acid
    return {"pka": pka, "acid_conc": acid, "base_conc": base,
            "ratio": _r5(ratio), "ph": _r5(pka + math.log10(ratio))}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A buffer with pKa " + _fmt(res["pka"]) + ", acid at " +
            _fmt(res["acid_conc"]) + " and base at " + _fmt(res["base_conc"]) +
            " moles per litre, gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The pH is the pKa plus the log of the ratio: " +
            _fmt(res["pka"]) + " plus the log of " + _fmt(res["ratio"]) +
            " is " + _fmt(res["ph"]) + ".")

def reject_line(inp, res):
    return (f"A buffer with pKa {_fmt(inp.get('pka'))}, acid at "
            f"{_fmt(inp.get('acid_conc'))} and base at {_fmt(inp.get('base_conc'))} "
            f"moles per litre, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A buffer has a pKa of 4.76, with acid at 0.1 and base at 0.1 moles per litre.",
            "The ratio is the base over the acid: 0.1 over 0.1, which is 1.",
            "The pH is the pKa plus the log of the ratio: 4.76 plus 0, which is 4.76.",
            "So the buffer holds its pH at 4.76."]

def alt_line(inp, res):
    return ("Ten to the power of the pH minus the pKa is " +
            _fmt(10.0 ** (res["ph"] - res["pka"])) +
            ", the same ratio.")

def alt_agrees(inp, res):
    return abs(10.0 ** (res["ph"] - res["pka"]) - res["ratio"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"ratio {_fmt(res['ratio'])}", f"pH {_fmt(res['ph'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        pka = rng.uniform(3.0, 10.0)
        acid = rng.uniform(0.01, 1.0)
        base = rng.uniform(0.01, 1.0)
        if pka + math.log10(base / acid) > pka:
            over += 1
    return f"100 seeded buffers: {over} above their pKa and {100 - over} at or under it."

inputs = {'pka': 4.76, 'acid_conc': 0.1, 'base_conc': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

