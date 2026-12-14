"""Demo program for the Loss Distribution Calculator Database (loss-distribution-calculator-signature).
Run: python3 demo-loss-distribution-calculator-signature.py
The calculator computes from the numbers given.
"""
# loss-distribution-calculator-signature record 1: What A Loss Distribution Calculator Is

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
    expected_frequency = inp.get("expected_frequency")
    if not _is_num(expected_frequency) or expected_frequency < 0.01 or expected_frequency > 10000:
        return {"error": "The expected frequency must be a number from one hundredth to ten thousand."}
    average_severity = inp.get("average_severity")
    if not _is_num(average_severity) or average_severity < 0.01 or average_severity > 100000000:
        return {"error": "The average severity must be a number from one hundredth to one hundred million."}
    variance_severity = inp.get("variance_severity")
    if not _is_num(variance_severity) or variance_severity < 0 or variance_severity > 100000000:
        return {"error": "The variance of severity must be a number from zero to one hundred million."}
    expected_loss = _r5(expected_frequency * average_severity)
    severity_std = _r5(variance_severity ** 0.5)
    aggregate_std = _r5((expected_frequency * (variance_severity + average_severity ** 2)) ** 0.5)
    coeff_variation = _r5(aggregate_std / expected_loss)
    return {"expected_frequency": expected_frequency, "average_severity": average_severity, "variance_severity": variance_severity, "expected_loss": expected_loss, "severity_std": severity_std, "aggregate_std": aggregate_std, "coeff_variation": coeff_variation}
def _inputs_phrase(inp):
    return f"a loss distribution with an expected frequency of {_fmt(inp.get('expected_frequency'))}, an average severity of {_fmt(inp.get('average_severity'))} and a severity variance of {_fmt(inp.get('variance_severity'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The expected loss is {_fmt(inp.get('expected_frequency'))} times {_fmt(inp.get('average_severity'))}, which is {_fmt(res['expected_loss'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The expected loss is {_fmt(inp.get('expected_frequency'))} times {_fmt(inp.get('average_severity'))}, which is {_fmt(res['expected_loss'])}." , f"The severity standard deviation is the square root of {_fmt(inp.get('variance_severity'))}, which is {_fmt(res['severity_std'])}." , f"The aggregate standard deviation is the square root of the frequency times the variance plus the severity squared, which is {_fmt(res['aggregate_std'])}." ]
def alt_line(inp, res):
    return f"Check the coefficient of variation the other way: the aggregate standard deviation over the expected loss is {_fmt(_r5(res['aggregate_std'] / res['expected_loss']))}, which is the coefficient of variation." 
def alt_agrees(inp, res):
    return abs(res["coeff_variation"] - _r5(res["aggregate_std"] / res["expected_loss"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"expected loss {_fmt(res['expected_loss'])}", f"severity standard deviation {_fmt(res['severity_std'])}", f"aggregate standard deviation {_fmt(res['aggregate_std'])}", f"coefficient of variation {_fmt(res['coeff_variation'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'expected_frequency': 10, 'average_severity': 5000, 'variance_severity': 1000000}
        inp2['expected_frequency'] = rng.randrange(1, 1000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['expected_loss'] > 50000.0:
            over += 1
    return f'100 seeded loss distribution calculators: {over} above the textbook expected loss and {100 - over} at or under it.'

inputs = {'expected_frequency': 10, 'average_severity': 5000, 'variance_severity': 1000000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

