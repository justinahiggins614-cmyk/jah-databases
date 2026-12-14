"""Demo program for the Probabilistic Safety Assessment Calculator Database (probabilistic-safety-assessment-calculator-signature).
Run: python3 demo-probabilistic-safety-assessment-calculator-signature.py
The calculator computes from the numbers given.
"""
# probabilistic-safety-assessment-calculator-signature record 1: What A Probabilistic Safety Assessment Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    failure_rate_per_year = inp.get("failure_rate_per_year")
    if not _is_num(failure_rate_per_year) or failure_rate_per_year < 0.001 or failure_rate_per_year > 10:
        return {"error": "The failure rate per year must be a number from one thousandth to ten."}
    exposure_years = inp.get("exposure_years")
    if not _is_num(exposure_years) or exposure_years < 0.1 or exposure_years > 100:
        return {"error": "The exposure in years must be a number from one tenth to one hundred."}
    systems = inp.get("systems")
    if not _is_whole(systems) or systems < 1 or systems > 1000:
        return {"error": "The systems must be a whole number from one to one thousand."}
    failure_probability = _r5(1 - math.exp(-failure_rate_per_year * exposure_years))
    expected_failures = _r5(failure_rate_per_year * exposure_years * systems)
    reliability = _r5(math.exp(-failure_rate_per_year * exposure_years))
    mean_time_to_failure = _r5(1 / failure_rate_per_year)
    return {"failure_rate_per_year": failure_rate_per_year, "exposure_years": exposure_years, "systems": int(systems), "failure_probability": failure_probability, "expected_failures": expected_failures, "reliability": reliability, "mean_time_to_failure": mean_time_to_failure}
def _inputs_phrase(inp):
    return f"a safety case with a failure rate of {_fmt(inp.get('failure_rate_per_year'))} per year over {_fmt(inp.get('exposure_years'))} years across {_fmt(inp.get('systems'))} systems" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The failure probability is one minus the exponential of minus {_fmt(inp.get('failure_rate_per_year'))} times {_fmt(inp.get('exposure_years'))}, which is {_fmt(res['failure_probability'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The failure probability is one minus the exponential of minus {_fmt(inp.get('failure_rate_per_year'))} times {_fmt(inp.get('exposure_years'))}, which is {_fmt(res['failure_probability'])}." , f"The expected failures are {_fmt(inp.get('failure_rate_per_year'))} times {_fmt(inp.get('exposure_years'))} times {_fmt(inp.get('systems'))}, which is {_fmt(res['expected_failures'])}." , f"The reliability is the exponential of minus {_fmt(inp.get('failure_rate_per_year'))} times {_fmt(inp.get('exposure_years'))}, which is {_fmt(res['reliability'])}." ]
def alt_line(inp, res):
    return f"Check the failure probability the other way: one minus the reliability is {_fmt(_r5(1 - res['reliability']))}, which is the failure probability." 
def alt_agrees(inp, res):
    return abs(res["failure_probability"] - _r5(1 - res["reliability"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"failure probability {_fmt(res['failure_probability'])}", f"expected failures {_fmt(res['expected_failures'])}", f"reliability {_fmt(res['reliability'])}", f"mean time to failure {_fmt(res['mean_time_to_failure'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'failure_rate_per_year': 0.01, 'exposure_years': 10, 'systems': 6}
        inp2['failure_rate_per_year'] = rng.randrange(0, 1000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['failure_probability'] > 0.09516:
            over += 1
    return f'100 seeded probabilistic safety assessment calculators: {over} above the textbook failure probability and {100 - over} at or under it.'

inputs = {'failure_rate_per_year': 0.01, 'exposure_years': 10, 'systems': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

