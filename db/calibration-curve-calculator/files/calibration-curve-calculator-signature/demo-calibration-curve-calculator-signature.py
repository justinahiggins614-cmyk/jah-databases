"""Demo program for the Calibration Curve Calculator Database (calibration-curve-calculator-signature).
Run: python3 demo-calibration-curve-calculator-signature.py
The calculator computes from the numbers given.
"""
# calibration-curve-calculator-signature record 1: What A Calibration Curve Calculator Is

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
    standards = inp.get("standards")
    slope = inp.get("slope")
    inter = inp.get("intercept")
    signal = inp.get("signal")
    if not _is_whole(standards) or standards < 2 or standards > 100:
        return {"error": "The standards must be a whole number from two to one hundred."}
    if not _is_num(slope) or slope <= 0 or slope > 10000:
        return {"error": "The slope must be a number greater than zero and no more than ten thousand."}
    if not _is_num(inter) or inter < -1000000 or inter > 1000000:
        return {"error": "The intercept must be a number from negative one million to one million."}
    if not _is_num(signal) or signal < 0 or signal > 1000000:
        return {"error": "The signal must be a number from zero to one million."}
    conc = _r5((signal - inter) / slope)
    sps = _r5(slope / standards)
    sig10 = _r5(slope * 10 + inter)
    conc2 = _r5((2 * signal - inter) / slope)
    return {"standards": int(standards), "slope": slope,
            "intercept": inter, "signal": signal,
            "concentration": conc, "slope_per_standard": sps,
            "signal_at_ten": sig10, "concentration_at_double_signal": conc2}
def _inputs_phrase(inp):
    return f"a calibration curve of {_fmt(inp.get('standards'))} standards with slope {_fmt(inp.get('slope'))} and intercept {_fmt(inp.get('intercept'))} at signal {_fmt(inp.get('signal'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The concentration is {_fmt(inp.get('signal'))} minus {_fmt(inp.get('intercept'))} over {_fmt(inp.get('slope'))}, which is {_fmt(res['concentration'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The concentration is {_fmt(inp.get('signal'))} minus {_fmt(inp.get('intercept'))} over {_fmt(inp.get('slope'))}, which is {_fmt(res['concentration'])}." , f"The slope per standard is {_fmt(inp.get('slope'))} over {_fmt(inp.get('standards'))}, which is {_fmt(res['slope_per_standard'])}." , f"The signal at ten is {_fmt(inp.get('slope'))} times ten plus {_fmt(inp.get('intercept'))}, which is {_fmt(res['signal_at_ten'])}." ]
def alt_line(inp, res):
    return f"Check the concentration the other way: the slope times the concentration plus the intercept is {_fmt(_r5(res['slope'] * res['concentration'] + res['intercept']))}, which is the signal." 
def alt_agrees(inp, res):
    return abs(_r5(res["slope"] * res["concentration"] + res["intercept"]) - res["signal"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"concentration {_fmt(res['concentration'])}", f"slope per standard {_fmt(res['slope_per_standard'])}", f"signal at ten {_fmt(res['signal_at_ten'])}", f"concentration at double signal {_fmt(res['concentration_at_double_signal'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        y = rng.randrange(0, 100000001) / 100
        if y > 500000:
            over += 1
    return f'100 seeded curves: {over} with a signal over five hundred thousand and {100 - over} at or under it.'

inputs = {'standards': 4, 'slope': 2, 'intercept': 10, 'signal': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

