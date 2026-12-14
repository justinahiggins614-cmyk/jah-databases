"""Demo program for the Failure Mode Analysis Calculator Database (failure-mode-analysis-calculator-signature).
Run: python3 demo-failure-mode-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# failure-mode-analysis-calculator-signature record 1: What A Failure Mode Analysis Calculator Is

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
    severity = inp.get("severity")
    if not _is_whole(severity) or severity < 1 or severity > 10:
        return {"error": "The severity must be a whole number from one to ten."}
    occurrence = inp.get("occurrence")
    if not _is_whole(occurrence) or occurrence < 1 or occurrence > 10:
        return {"error": "The occurrence must be a whole number from one to ten."}
    detection = inp.get("detection")
    if not _is_whole(detection) or detection < 1 or detection > 10:
        return {"error": "The detection must be a whole number from one to ten."}
    rpn = _r5(severity * occurrence * detection)
    rpn_pct = _r5(rpn / 1000 * 100)
    max_rpn_ratio = _r5(rpn / 1000)
    criticality = _r5(severity * occurrence)
    return {"severity": int(severity), "occurrence": int(occurrence), "detection": int(detection), "rpn": rpn, "rpn_pct": rpn_pct, "max_rpn_ratio": max_rpn_ratio, "criticality": criticality}
def _inputs_phrase(inp):
    return f"a failure mode with severity {_fmt(inp.get('severity'))}, occurrence {_fmt(inp.get('occurrence'))} and detection {_fmt(inp.get('detection'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The risk priority number is {_fmt(inp.get('severity'))} times {_fmt(inp.get('occurrence'))} times {_fmt(inp.get('detection'))}, which is {_fmt(res['rpn'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The risk priority number is {_fmt(inp.get('severity'))} times {_fmt(inp.get('occurrence'))} times {_fmt(inp.get('detection'))}, which is {_fmt(res['rpn'])}." , f"The risk priority percent is {_fmt(res['rpn'])} over one thousand times one hundred, which is {_fmt(res['rpn_pct'])}." , f"The criticality is {_fmt(inp.get('severity'))} times {_fmt(inp.get('occurrence'))}, which is {_fmt(res['criticality'])}." ]
def alt_line(inp, res):
    return f"Check the risk priority number the other way: the criticality times the detection is {_fmt(_r5(res['criticality'] * res['detection']))}, which is the risk priority number." 
def alt_agrees(inp, res):
    return abs(res["rpn"] - _r5(res["criticality"] * res["detection"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"risk priority number {_fmt(res['rpn'])}", f"risk priority percent {_fmt(res['rpn_pct'])}", f"maximum ratio {_fmt(res['max_rpn_ratio'])}", f"criticality {_fmt(res['criticality'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'severity': 4, 'occurrence': 4, 'detection': 4}
        inp2['severity'] = rng.randrange(1, 10 + 1)
        r = calc_compute(inp2)
        if "error" not in r and r['rpn'] > 64.0:
            over += 1
    return f'100 seeded failure mode analysis calculators: {over} above the textbook risk priority number and {100 - over} at or under it.'

inputs = {'severity': 4, 'occurrence': 4, 'detection': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

