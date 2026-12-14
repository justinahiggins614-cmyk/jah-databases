"""Demo program for the Coagulation Calculator Database (coagulation-calculator-signature).
Run: python3 demo-coagulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# coagulation-calculator-signature record 1: What A Coagulation Calculator Is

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
    pt = inp.get("pt")
    pc = inp.get("pt_control")
    isi = inp.get("isi")
    ap = inp.get("aptt")
    ac = inp.get("aptt_control")
    for k, val, lo, hi in (("PT seconds", pt, 5, 120), ("PT control seconds", pc, 5, 60), ("ISI", isi, 0.5, 3), ("APTT seconds", ap, 10, 200), ("APTT control seconds", ac, 10, 100)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    ratio = _r5(pt / pc)
    inr = _r5(math.pow(ratio, isi))
    aratio = _r5(ap / ac)
    act = _r5(pc / pt * 100)
    return {"pt": pt, "pt_control": pc, "isi": isi, "aptt": ap, "aptt_control": ac,
            "inr": inr, "pt_ratio": ratio, "aptt_ratio": aratio, "pt_activity": act}
def _inputs_phrase(inp):
    return f"patient time {_fmt(inp.get('pt'))}, control time {_fmt(inp.get('pt_control'))}, sensitivity {_fmt(inp.get('isi'))}, clotting time {_fmt(inp.get('aptt'))}, and clotting control {_fmt(inp.get('aptt_control'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The ratio is the patient time over the control time, which is {_fmt(res['pt_ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The ratio is the patient time over the control time, which is {_fmt(res['pt_ratio'])}." , f"The INR is the ratio raised to the sensitivity, which is {_fmt(res['inr'])}." , f"The activity is the control time over the patient time times one hundred, which is {_fmt(res['pt_activity'])}." ]
def alt_line(inp, res):
    return f"Check the clotting ratio the other way: the clotting time over the clotting control is {_fmt(res['aptt_ratio'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["aptt"] / res["aptt_control"]) - res["aptt_ratio"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"INR {_fmt(res['inr'])}", f"PT ratio {_fmt(res['pt_ratio'])}", f"APTT ratio {_fmt(res['aptt_ratio'])}", f"PT activity {_fmt(res['pt_activity'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        pt = rng.randrange(500, 12001) / 100
        pc = rng.randrange(500, 6001) / 100
        if pt / pc > 1.5:
            over += 1
    return f'100 seeded clottings: {over} run more than one and a half times the control and {100 - over} run one and a half or less.'

inputs = {'pt': 14, 'pt_control': 12, 'isi': 1, 'aptt': 30, 'aptt_control': 28}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

