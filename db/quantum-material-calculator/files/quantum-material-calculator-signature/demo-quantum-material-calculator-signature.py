"""Demo program for the Quantum Material Calculator Database (quantum-material-calculator-signature).
Run: python3 demo-quantum-material-calculator-signature.py
The calculator computes from the numbers given.
"""
# quantum-material-calculator-signature record 1: What A Quantum Material Calculator Is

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
    gap_mev = inp.get("gap_mev")
    if not _is_whole(gap_mev) or gap_mev < 1 or gap_mev > 10000:
        return {"error": "The gap must be a whole number from one to ten thousand."}
    temp_k = inp.get("temp_k")
    if not _is_whole(temp_k) or temp_k < 1 or temp_k > 1000:
        return {"error": "The temperature must be a whole number from one to one thousand."}
    field = inp.get("field")
    if not _is_num(field) or field < 0.1 or field > 100:
        return {"error": "The field must be a number from one tenth to one hundred."}
    coherence_ns = inp.get("coherence_ns")
    if not _is_whole(coherence_ns) or coherence_ns < 1 or coherence_ns > 10000:
        return {"error": "The coherence time must be a whole number from one to ten thousand."}
    thermal = _r5(0.08617 * temp_k)
    ratio = _r5(gap_mev / thermal)
    zeeman = _r5(0.11576 * field)
    coherence_rate = _r5(1 / coherence_ns)
    return {"gap_mev": int(gap_mev), "temp_k": int(temp_k), "field": field, "coherence_ns": int(coherence_ns), "thermal": thermal, "ratio": ratio, "zeeman": zeeman, "coherence_rate": coherence_rate}
def _inputs_phrase(inp):
    return f"a quantum material calculator with gap {_fmt(inp.get('gap_mev'))} millielectronvolts, temperature {_fmt(inp.get('temp_k'))} kelvin, field {_fmt(inp.get('field'))} T and coherence time {_fmt(inp.get('coherence_ns'))} nanoseconds"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The thermal energy is zero point zero eight six one seven times the temperature, which is {_fmt(res['thermal'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The thermal energy is zero point zero eight six one seven times the temperature, which is {_fmt(res['thermal'])}.", f"The gap ratio is the gap over the thermal energy, which is {_fmt(res['ratio'])}.", f"The Zeeman energy is zero point one one five seven six times the field, which is {_fmt(res['zeeman'])}."]
def alt_line(inp, res):
    return f"Check the gap ratio the other way: the gap over the thermal energy, which is {_fmt(_r5(res['gap_mev'] / res['thermal']))}."
def alt_agrees(inp, res):
    return abs(res['ratio'] - (_r5(res['gap_mev'] / res['thermal']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"thermal energy {_fmt(res['thermal'])}", f"gap ratio {_fmt(res['ratio'])}", f"Zeeman energy {_fmt(res['zeeman'])}", f"coherence rate {_fmt(res['coherence_rate'])}"]
def seeded_hundred():
    rng = random.Random(1385)
    over = 0
    for _ in range(100):
        gap_mev = rng.randrange(1, 10001)
        temp_k = rng.randrange(1, 1001)
        field = rng.randrange(10, 10001) / 100
        coherence_ns = rng.randrange(1, 10001)
        s = calc_compute({'gap_mev': gap_mev, 'temp_k': temp_k, 'field': field, 'coherence_ns': coherence_ns})
        if s['thermal'] > 2:
            over += 1
    return f'100 seeded quantum material calculators: {over} with thermal energy over two and {100 - over} at or under it.'

inputs = {'gap_mev': 100, 'temp_k': 300, 'field': 5, 'coherence_ns': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

