"""Demo program for the Quantum Entanglement Calculator Database (quantum-entanglement-calculator-signature).
Run: python3 demo-quantum-entanglement-calculator-signature.py
The calculator computes from the numbers given.
"""
# quantum-entanglement-calculator-signature record 1: What A Quantum Entanglement Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)

def _binent(p1):
    # Binary entropy in bits of a chance p1 (and its complement).
    t = 0.0
    for p in (p1, 1.0 - p1):
        if p > 0:
            t -= p * math.log2(p)
    return t

def _entropy_list(ps, base):
    tot = 0.0
    lb = math.log(base)
    for p in ps:
        if p > 0:
            tot -= p * math.log(p) / lb
    return tot

def _runs_of(text):
    # Count maximal runs of identical characters, by code point.
    chars = list(text)
    if not chars:
        return 0
    runs = 1
    for i in range(1, len(chars)):
        if chars[i] != chars[i - 1]:
            runs += 1
    return runs

def _qubit_check(a, b):
    if not _is_num(a) or a < 0 or a > 1:
        return "Alpha must be a number from zero to one."
    if not _is_num(b) or b < 0 or b > 1:
        return "Beta must be a number from zero to one."
    if abs(a * a + b * b - 1.0) > 1e-6:
        return "The squared amplitudes must add to one within one millionth."
    return None

def calc_compute(inp):
    a = inp.get("alpha")
    b = inp.get("beta")
    err = _qubit_check(a, b)
    if err:
        return {"error": err}
    p0 = _r5(a * a)
    p1 = _r5(b * b)
    conc = _r5(2 * a * b)
    ent = _r5(_binent(p1))
    return {"alpha": a, "beta": b, "p0": p0, "p1": p1,
            "concurrence": conc, "entanglement_entropy": ent, "max_entropy": 1}

def _inputs_phrase(inp):
    return f"alpha {_fmt(inp.get('alpha'))} and beta {_fmt(inp.get('beta'))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"Twice {_fmt(inp.get('alpha'))} times {_fmt(inp.get('beta'))} "
            f"is {_fmt(res['concurrence'])} concurrence.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    a = inp.get("alpha")
    b = inp.get("beta")
    return [f"The concurrence is two times {_fmt(a)} times {_fmt(b)}, which is {_fmt(res['concurrence'])}.",
            f"The one chance is {_fmt(b)} times {_fmt(b)}, which is {_fmt(res['p1'])}.",
            f"The entanglement entropy of the two chances is {_fmt(res['entanglement_entropy'])} bits."]

def alt_line(inp, res):
    return (f"Work it back: the concurrence squared over four is "
            f"{_fmt(_r5(res['concurrence'] * res['concurrence'] / 4))}, the product of the two chances.")

def alt_agrees(inp, res):
    return abs(_r5(res["concurrence"] * res["concurrence"] / 4) - _r5(res["p0"] * res["p1"])) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"zero chance {_fmt(res['p0'])}",
            f"one chance {_fmt(res['p1'])}",
            f"concurrence {_fmt(res['concurrence'])}",
            f"entanglement entropy {_fmt(res['entanglement_entropy'])}"]

def seeded_hundred():
    rng = random.Random(7)
    pairs = [(0.6, 0.8), (0.8, 0.6), (0.28, 0.96), (0.96, 0.28),
             (1, 0), (0, 1), (0.5, 0.8660254)]
    over = 0
    for _ in range(100):
        a, b = pairs[rng.randrange(len(pairs))]
        res = calc_compute({"alpha": a, "beta": b})
        if "error" not in res and res["concurrence"] > 0.9:
            over += 1
    return f"100 seeded pairs: {over} hold a concurrence over 0.9 and {100 - over} hold 0.9 or less."

inputs = {'alpha': 0.6, 'beta': 0.8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

