"""Demo program for the Number Needed to Treat Calculator Database (number-needed-to-treat-calculator-signature).
Run: python3 demo-number-needed-to-treat-calculator-signature.py
The calculator computes from the numbers given.
"""
# number-needed-to-treat-calculator-signature record 1: What A Number Needed to Treat Calculator Is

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
    cer = inp.get("control_rate_pct")
    ter = inp.get("treatment_rate_pct")
    if not _is_num(cer) or cer < 0 or cer > 100:
        return {"error": "The control rate must be a number from zero to one hundred."}
    if not _is_num(ter) or ter < 0 or ter > 100:
        return {"error": "The treatment rate must be a number from zero to one hundred."}
    if ter >= cer:
        return {"error": "The treatment rate must be below the control rate."}
    arr = _r5(cer - ter)
    nnt = _r5(100 / arr)
    rrr = _r5(arr / cer * 100) if cer > 0 else 0
    return {"control_rate_pct": cer, "treatment_rate_pct": ter,
            "absolute_risk_reduction_pct": arr, "number_needed_to_treat": nnt,
            "relative_risk_reduction_pct": rrr, "events_prevented_per_100": arr}
def _inputs_phrase(inp):
    return f"a control rate of {_fmt(inp.get('control_rate_pct'))} percent and a treatment rate of {_fmt(inp.get('treatment_rate_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The absolute risk reduction is {_fmt(inp.get('control_rate_pct'))} minus {_fmt(inp.get('treatment_rate_pct'))}, which is {_fmt(res['absolute_risk_reduction_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The absolute risk reduction is {_fmt(inp.get('control_rate_pct'))} minus {_fmt(inp.get('treatment_rate_pct'))}, which is {_fmt(res['absolute_risk_reduction_pct'])}." , f"The number needed to treat is one hundred over {_fmt(res['absolute_risk_reduction_pct'])}, which is {_fmt(res['number_needed_to_treat'])}." , f"The relative risk reduction is {_fmt(res['absolute_risk_reduction_pct'])} over {_fmt(inp.get('control_rate_pct'))} times one hundred, which is {_fmt(res['relative_risk_reduction_pct'])}." ]
def alt_line(inp, res):
    return f"Check the number the other way: the number needed to treat times the absolute risk reduction is {_fmt(_r5(res['number_needed_to_treat'] * res['absolute_risk_reduction_pct']))}, near one hundred." 
def alt_agrees(inp, res):
    return abs(res["number_needed_to_treat"] * res["absolute_risk_reduction_pct"] - 100) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"absolute risk reduction {_fmt(res['absolute_risk_reduction_pct'])}", f"number needed to treat {_fmt(res['number_needed_to_treat'])}", f"relative risk reduction {_fmt(res['relative_risk_reduction_pct'])}", f"events prevented per hundred {_fmt(res['events_prevented_per_100'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        cer = rng.randrange(1, 10001) / 100
        ter = rng.randrange(0, int(cer * 100)) / 100 if cer > 0 else 0
        if 100 / (cer - ter) < 10:
            over += 1
    return f'100 seeded trials: {over} with a number needed to treat under ten and {100 - over} at or over it.'

inputs = {'control_rate_pct': 20, 'treatment_rate_pct': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

