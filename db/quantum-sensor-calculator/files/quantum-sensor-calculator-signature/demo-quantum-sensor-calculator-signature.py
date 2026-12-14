"""Demo program for the Quantum Sensor Calculator Database (quantum-sensor-calculator-signature).
Run: python3 demo-quantum-sensor-calculator-signature.py
The calculator computes from the numbers given.
"""
# quantum-sensor-calculator-signature record 1: What A Quantum Sensor Calculator Is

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
    n = inp.get("spin_count")
    t2 = inp.get("coherence_time")
    g = inp.get("coupling")
    if not _is_whole(n) or n < 1 or n > 1000000:
        return {"error": "The spin count must be a whole number from one to one million."}
    if not _is_num(t2) or t2 < 0.0001 or t2 > 0.1:
        return {"error": "The coherence time must be a number from one ten-thousandth to one tenth."}
    if not _is_num(g) or g < 1 or g > 100:
        return {"error": "The coupling must be a number from one to one hundred."}
    dphi = _r5(1 / math.sqrt(n))
    df = _r5(1 / (2 * math.pi * t2 * math.sqrt(n)))
    db = _r5(df / g)
    gain = _r5(math.sqrt(n))
    return {"spin_count": int(n), "coherence_time": t2, "coupling": g,
            "phase_uncertainty": dphi, "frequency_uncertainty": df,
            "field_sensitivity": db, "quantum_gain": gain}
def _inputs_phrase(inp):
    return f"a quantum sensor with {_fmt(inp.get('spin_count'))} spins, a coherence time of {_fmt(inp.get('coherence_time'))} seconds, and a coupling of {_fmt(inp.get('coupling'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The phase uncertainty is one over the root of {_fmt(inp.get('spin_count'))}, which is {_fmt(res['phase_uncertainty'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The phase uncertainty is one over the root of {_fmt(inp.get('spin_count'))}, which is {_fmt(res['phase_uncertainty'])}." , f"The frequency uncertainty is one over two pi times {_fmt(inp.get('coherence_time'))} times the root of {_fmt(inp.get('spin_count'))}, which is {_fmt(res['frequency_uncertainty'])}." , f"The field sensitivity is {_fmt(res['frequency_uncertainty'])} over {_fmt(inp.get('coupling'))}, which is {_fmt(res['field_sensitivity'])}." ]
def alt_line(inp, res):
    return f"Check the field sensitivity the other way: the frequency uncertainty over the coupling is {_fmt(_r5(res['frequency_uncertainty'] / res['coupling']))}, which is the field sensitivity." 
def alt_agrees(inp, res):
    return abs(res["field_sensitivity"] - res["frequency_uncertainty"] / res["coupling"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"phase uncertainty {_fmt(res['phase_uncertainty'])}", f"frequency uncertainty {_fmt(res['frequency_uncertainty'])}", f"field sensitivity {_fmt(res['field_sensitivity'])}", f"quantum gain {_fmt(res['quantum_gain'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 1000001)
        if 1 / math.sqrt(n) < 0.01:
            over += 1
    return f'100 seeded sensors: {over} with a phase uncertainty under one hundredth and {100 - over} at or over it.'

inputs = {'spin_count': 10000, 'coherence_time': 0.001, 'coupling': 28}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

