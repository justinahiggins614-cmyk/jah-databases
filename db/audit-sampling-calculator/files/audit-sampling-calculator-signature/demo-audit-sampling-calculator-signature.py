"""Demo program for the Audit Sampling Calculator Database (audit-sampling-calculator-signature).
Run: python3 demo-audit-sampling-calculator-signature.py
The calculator computes from the numbers given.
"""
# audit-sampling-calculator-signature record 1: What An Audit Sampling Calculator Is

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
    population = inp.get("population")
    if not _is_whole(population) or population < 1 or population > 1000000:
        return {"error": "The population must be a whole number from one to one million."}
    confidence_z = inp.get("confidence_z")
    if not _is_num(confidence_z) or confidence_z < 1 or confidence_z > 5:
        return {"error": "The confidence score must be a number from one to five."}
    expected_error_rate = inp.get("expected_error_rate")
    if not _is_num(expected_error_rate) or expected_error_rate < 0.01 or expected_error_rate > 0.99:
        return {"error": "The expected error rate must be a number from one hundredth to ninety-nine hundredths."}
    margin_of_error = inp.get("margin_of_error")
    if not _is_num(margin_of_error) or margin_of_error < 0.01 or margin_of_error > 0.2:
        return {"error": "The margin of error must be a number from one hundredth to two tenths."}
    initial_sample = _r5(confidence_z ** 2 * expected_error_rate * (1 - expected_error_rate) / (margin_of_error ** 2))
    finite_adjusted = _r5(initial_sample / (1 + (initial_sample - 1) / population))
    sample_pct = _r5(finite_adjusted / population * 100)
    expected_errors = _r5(finite_adjusted * expected_error_rate)
    return {"population": int(population), "confidence_z": confidence_z, "expected_error_rate": expected_error_rate, "margin_of_error": margin_of_error, "initial_sample": initial_sample, "finite_adjusted": finite_adjusted, "sample_pct": sample_pct, "expected_errors": expected_errors}
def _inputs_phrase(inp):
    return f"an audit of a population of {_fmt(inp.get('population'))} with a confidence score of {_fmt(inp.get('confidence_z'))}, an expected error rate of {_fmt(inp.get('expected_error_rate'))} and a margin of error of {_fmt(inp.get('margin_of_error'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The initial sample is the confidence score squared times the error rate times one minus the error rate, over the margin of error squared, which is {_fmt(res['initial_sample'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The initial sample is {_fmt(inp.get('confidence_z'))} squared times {_fmt(inp.get('expected_error_rate'))} times one minus {_fmt(inp.get('expected_error_rate'))}, over {_fmt(inp.get('margin_of_error'))} squared, which is {_fmt(res['initial_sample'])}." , f"The finite adjusted sample is {_fmt(res['initial_sample'])} over one plus {_fmt(res['initial_sample'])} minus one over {_fmt(inp.get('population'))}, which is {_fmt(res['finite_adjusted'])}." , f"The sample percent is {_fmt(res['finite_adjusted'])} over {_fmt(inp.get('population'))} times one hundred, which is {_fmt(res['sample_pct'])}." ]
def alt_line(inp, res):
    return f"Check the initial sample the other way: the adjusted sample times the population minus one, over the population minus the adjusted sample, is {_fmt(_r5(res['finite_adjusted'] * (res['population'] - 1) / (res['population'] - res['finite_adjusted'])))}, which is the initial sample." 
def alt_agrees(inp, res):
    return abs(res["initial_sample"] - _r5(res["finite_adjusted"] * (res["population"] - 1) / (res["population"] - res["finite_adjusted"]))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"initial sample {_fmt(res['initial_sample'])}", f"finite adjusted sample {_fmt(res['finite_adjusted'])}", f"sample percent {_fmt(res['sample_pct'])}", f"expected errors {_fmt(res['expected_errors'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'population': 10000, 'confidence_z': 2, 'expected_error_rate': 0.05, 'margin_of_error': 0.05}
        inp2['population'] = rng.randrange(1, 1000000 + 1)
        r = calc_compute(inp2)
        if "error" not in r and r['initial_sample'] > 76.0:
            over += 1
    return f'100 seeded audit sampling calculators: {over} above the textbook initial sample and {100 - over} at or under it.'

inputs = {'population': 10000, 'confidence_z': 2, 'expected_error_rate': 0.05, 'margin_of_error': 0.05}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

