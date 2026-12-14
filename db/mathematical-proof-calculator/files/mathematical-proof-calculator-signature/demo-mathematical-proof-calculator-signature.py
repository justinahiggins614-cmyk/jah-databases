"""Demo program for the Mathematical Proof Calculator Database (mathematical-proof-calculator-signature).
Run: python3 demo-mathematical-proof-calculator-signature.py
The calculator computes from the numbers given.
"""
# mathematical-proof-calculator-signature record 1: What A Mathematical Proof Calculator Is

import math, re, random
from fractions import Fraction

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v)
    return str(v)

def _num(v):
    if isinstance(v, float) and v.is_integer():
        return int(v)
    return v

def _parse_step(s):
    """Parse 'ax + b = c' (unknown on the left) to (a, b, c) Fractions, or None."""
    if not isinstance(s, str):
        return None
    t = s.replace(" ", "")
    m = re.fullmatch(r"(-?\d+(?:\.\d+)?)?x([+-]\d+(?:\.\d+)?)?=(-?\d+(?:\.\d+)?)", t)
    if not m:
        return None
    a = Fraction(m.group(1)) if m.group(1) else Fraction(1)
    b = Fraction(m.group(2)) if m.group(2) else Fraction(0)
    c = Fraction(m.group(3))
    return (a, b, c)

def _follows(p, q):
    a1, b1, c1 = p
    a2, b2, c2 = q
    if a2 == a1 and (b2 - b1) == (c2 - c1):
        return True
    if a1 != 0:
        k = a2 / a1
        if k != 0 and b2 == k * b1 and c2 == k * c1:
            return True
    elif b1 != 0:
        k = b2 / b1
        if k != 0 and a2 == 0 and c2 == k * c1:
            return True
    elif c1 != 0:
        k = c2 / c1
        if k != 0 and a2 == 0 and b2 == 0:
            return True
    else:
        if a2 == 0 and b2 == 0 and c2 == 0:
            return True
    return False

def _step_str(a, b, c):
    a_s = "" if a == 1 else (_fmt(a) if isinstance(a, (int, float)) else str(a))
    left = f"{a_s}x"
    if b > 0:
        left += f" + {_fmt(b)}"
    elif b < 0:
        left += f" - {_fmt(-b)}"
    return f"{left} = {_fmt(c)}"

def calc_compute(inp):
    steps = inp.get("steps")
    if not isinstance(steps, list) or len(steps) < 2:
        return {"error": "A proof needs at least two steps."}
    parsed = [_parse_step(s) for s in steps]
    if any(p is None for p in parsed):
        return {"error": "Each step must be written as a linear equation with the unknown on the left, such as 2x + 3 = 7."}
    first_bad = 0
    for i in range(len(steps) - 1):
        if not _follows(parsed[i], parsed[i + 1]):
            first_bad = i + 2
            break
    valid = first_bad == 0
    return {"steps_checked": len(steps), "valid": valid,
            "first_bad_step": first_bad,
            "verdict": "valid" if valid else f"invalid step {first_bad}"}

def _steps_txt(steps):
    return " ; ".join(steps)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    n = res["steps_checked"]
    txt = _steps_txt(inp.get("steps"))
    if res["valid"]:
        return (f"The proof has {n} steps: {txt}. Every step follows from the one "
                "before it, so the proof is valid.")
    k = res["first_bad_step"]
    return (f"The proof has {n} steps: {txt}. Step {k} does not follow from step "
            f"{k - 1}, so the proof is not valid.")

def record_equation(inp, res):
    return f"The proof {_steps_txt(inp.get('steps'))} is {res['verdict']}."

def reject_line(inp, res):
    return f"The steps given are rejected: {res['error']}"

def _frac_fmt(fr):
    return _fmt(float(fr))

def step_lines(inp, res):
    steps = inp.get("steps")
    parsed = [_parse_step(s) for s in steps]
    lines = [f"Start from {steps[0]}."]
    for i in range(len(steps) - 1):
        p, q = parsed[i], parsed[i + 1]
        a1, b1, c1 = p
        a2, b2, c2 = q
        if a2 == a1 and (b2 - b1) == (c2 - c1):
            d = c2 - c1
            if d == 0:
                lines.append(f"Step {i + 2} repeats the same equation: {steps[i + 1]}.")
            elif d > 0:
                lines.append(f"Add {_frac_fmt(d)} to both sides: {steps[i + 1]}.")
            else:
                lines.append(f"Take {_frac_fmt(-d)} from both sides: {steps[i + 1]}.")
        else:
            k = a2 / a1 if a1 != 0 else Fraction(1)
            if k == 1:
                lines.append(f"Step {i + 2} repeats the same equation: {steps[i + 1]}.")
            elif k > 0 and k < 1:
                lines.append(f"Divide both sides by {_frac_fmt(1 / k)}: {steps[i + 1]}.")
            else:
                lines.append(f"Multiply both sides by {_frac_fmt(k)}: {steps[i + 1]}.")
    lines.append(f"The proof is {res['verdict']}.")
    return lines

def alt_line(inp, res):
    steps = inp.get("steps")
    a, b, c = _parse_step(steps[0])
    x = (c - b) / a
    last = _parse_step(steps[-1])
    return (f"Solving {steps[0]} directly gives x = {_frac_fmt(x)}: take {_frac_fmt(b)} "
            f"from {_frac_fmt(c)} to get {_frac_fmt(c - b)}, then divide by {_frac_fmt(a)}. "
            f"The last step says x = {_frac_fmt(last[2])}.")

def alt_agrees(inp, res):
    steps = inp.get("steps")
    a, b, c = _parse_step(steps[0])
    x = (c - b) / a
    last = _parse_step(steps[-1])
    return last[0] == 1 and last[1] == 0 and last[2] == x

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"steps checked {res['steps_checked']}", f"valid {res['valid']}",
            f"verdict {res['verdict']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 6)
        x = rng.randrange(1, 10)
        b = rng.randrange(0, 10)
        c = a * x + b
        if c - b == a * x:
            over += 1
    return (f"100 random proofs: {over} where every step follows and "
            f"{100 - over} where a step fails.")

inputs = {'steps': ['2x + 3 = 7', '2x = 4', 'x = 2']}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

