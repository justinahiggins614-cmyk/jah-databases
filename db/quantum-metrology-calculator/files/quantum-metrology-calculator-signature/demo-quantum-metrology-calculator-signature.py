"""Demo program for the Quantum Metrology Calculator Database (quantum-metrology-calculator-signature).
Run: python3 demo-quantum-metrology-calculator-signature.py
The calculator computes from the numbers given.
"""
# quantum-metrology-calculator-signature record 1: What A Quantum Metrology Calculator Is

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
    return False

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    n = inp.get("particles")
    m = inp.get("repetitions")
    if not _is_whole(n) or n < 1 or n > 10000:
        return {"error": "The particles must be a whole number from one to ten thousand."}
    if not _is_whole(m) or m < 1 or m > 10:
        return {"error": "The repetitions must be a whole number from one to ten."}
    sql = _r5(1 / math.sqrt(m * n))
    hl = _r5(1 / (m * n))
    gain = _r5(math.sqrt(m * n))
    fisher = _r5(m * n * n)
    return {"particles": int(n), "repetitions": int(m),
            "standard_quantum_limit": sql, "heisenberg_limit": hl,
            "quantum_gain": gain, "fisher_information": fisher}
def _inputs_phrase(inp):
    return f"a measurement with {_fmt(inp.get('particles'))} particles and {_fmt(inp.get('repetitions'))} repetitions" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The standard quantum limit is one over the root of {_fmt(inp.get('repetitions'))} times {_fmt(inp.get('particles'))}, which is {_fmt(res['standard_quantum_limit'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The standard quantum limit is one over the root of {_fmt(inp.get('repetitions'))} times {_fmt(inp.get('particles'))}, which is {_fmt(res['standard_quantum_limit'])}." , f"The Heisenberg limit is one over {_fmt(inp.get('repetitions'))} times {_fmt(inp.get('particles'))}, which is {_fmt(res['heisenberg_limit'])}." , f"The Fisher information is {_fmt(inp.get('repetitions'))} times {_fmt(inp.get('particles'))} squared, which is {_fmt(res['fisher_information'])}." ]
def alt_line(inp, res):
    return f"Check the gain the other way: the root of {_fmt(inp.get('repetitions'))} times {_fmt(inp.get('particles'))} is {_fmt(_r5(math.sqrt(res['repetitions'] * res['particles'])))}, which is the quantum gain." 
def alt_agrees(inp, res):
    return abs(res["quantum_gain"] - math.sqrt(res["repetitions"] * res["particles"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"standard quantum limit {_fmt(res['standard_quantum_limit'])}", f"Heisenberg limit {_fmt(res['heisenberg_limit'])}", f"quantum gain {_fmt(res['quantum_gain'])}", f"Fisher information {_fmt(res['fisher_information'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 10001)
        m = rng.randrange(1, 11)
        if 1 / math.sqrt(m * n) < 0.05:
            over += 1
    return f'100 seeded measurements: {over} with a standard quantum limit under five hundredths and {100 - over} at or over it.'

inputs = {'particles': 100, 'repetitions': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

