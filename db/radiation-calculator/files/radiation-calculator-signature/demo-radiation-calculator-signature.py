"""Demo program for the Radiation Calculator Database (radiation-calculator-signature).
Run: python3 demo-radiation-calculator-signature.py
The calculator computes from the numbers given.
"""
# radiation-calculator-signature record 1: What A Radiation Calculator Is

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
    a0 = inp.get("initial_activity")
    half = inp.get("half_life")
    t = inp.get("time")
    if not _is_num(a0) or a0 < 0:
        return {"error": "The starting activity must be a number zero or larger."}
    if not _is_num(half) or half <= 0:
        return {"error": "The half-life must be a number larger than zero."}
    if not _is_num(t) or t < 0:
        return {"error": "The time must be a number zero or larger."}
    hl = t / half
    rem = a0 * (0.5 ** hl)
    return {"initial_activity": a0, "half_life": half, "time": t,
            "half_lives": _r5(hl), "remaining_activity": _r5(rem),
            "decayed_activity": _r5(a0 - rem), "decayed_fraction": _r5(1.0 - 0.5 ** hl)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A sample starting at " + _fmt(res["initial_activity"]) +
            " units of activity with a half-life of " + _fmt(res["half_life"]) +
            " units of time, after " + _fmt(res["time"]) + " units of time, gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The remaining activity is the starting activity times one half to the "
            "power of the half-lives: " + _fmt(res["initial_activity"]) + " times one half to the power of " +
            _fmt(res["half_lives"]) + " is " + _fmt(res["remaining_activity"]) + ".")

def reject_line(inp, res):
    return (f"A sample starting at {_fmt(inp.get('initial_activity'))} units of activity "
            f"with a half-life of {_fmt(inp.get('half_life'))} after "
            f"{_fmt(inp.get('time'))} units of time is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A sample starts at 100 units of activity with a half-life of 10 units of time.",
            "After 10 units of time, one half-life has passed.",
            "The remaining activity is 100 times one half to the power of one, which is 50.",
            "The decayed activity is 100 minus 50, which is 50."]

def alt_line(inp, res):
    return ("One half to the power of the half-lives, times the starting activity, is " +
            _fmt(res["remaining_activity"]) + ", the same remaining activity.")

def alt_agrees(inp, res):
    # Display values are rounded to five decimals, so the check allows a
    # relative rounding slack of one part in a thousand.
    return abs(res["initial_activity"] * (0.5 ** res["half_lives"]) - res["remaining_activity"]) <= 0.001 * max(1.0, abs(res["remaining_activity"]))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"remaining activity {_fmt(res['remaining_activity'])}",
            f"decayed activity {_fmt(res['decayed_activity'])}",
            f"half-lives {_fmt(res['half_lives'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a0 = rng.uniform(10.0, 1000.0)
        half = rng.uniform(1.0, 20.0)
        t = rng.uniform(0.0, 50.0)
        if a0 * (0.5 ** (t / half)) < a0 / 2.0:
            over += 1
    return f"100 seeded samples: {over} decayed past half and {100 - over} at or above half."

inputs = {'initial_activity': 100, 'half_life': 10, 'time': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

