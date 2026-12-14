"""Demo program for the MRI Signal Calculator Database (mri-signal-calculator-signature).
Run: python3 demo-mri-signal-calculator-signature.py
The calculator computes from the numbers given.
"""
# mri-signal-calculator-signature record 1: What A MRI Signal Calculator Is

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
    pd = inp.get("proton_density")
    t1 = inp.get("t1_ms")
    t2 = inp.get("t2_ms")
    tr = inp.get("tr_ms")
    te = inp.get("te_ms")
    if not _is_num(pd) or pd < 0 or pd > 1:
        return {"error": "The proton density must be a number from zero to one."}
    if not _is_num(t1) or t1 <= 0 or t1 > 5000:
        return {"error": "The T-one must be a number greater than zero and no more than five thousand."}
    if not _is_num(t2) or t2 <= 0 or t2 > 5000:
        return {"error": "The T-two must be a number greater than zero and no more than five thousand."}
    if not _is_num(tr) or tr <= 0 or tr > 10000:
        return {"error": "The repetition time must be a number greater than zero and no more than ten thousand."}
    if not _is_num(te) or te < 0 or te > 5000:
        return {"error": "The echo time must be a number from zero to five thousand."}
    f1 = _r5(1 - math.exp(-tr / t1))
    f2 = _r5(math.exp(-te / t2))
    sig = _r5(pd * f1 * f2)
    pct = _r5(sig * 100)
    return {"proton_density": pd, "t1_ms": t1, "t2_ms": t2,
            "tr_ms": tr, "te_ms": te, "t1_factor": f1,
            "t2_factor": f2, "signal": sig, "signal_pct": pct}
def _inputs_phrase(inp):
    return f"a signal with proton density {_fmt(inp.get('proton_density'))}, T-one {_fmt(inp.get('t1_ms'))}, T-two {_fmt(inp.get('t2_ms'))}, repetition {_fmt(inp.get('tr_ms'))}, and echo {_fmt(inp.get('te_ms'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The T-one factor is one minus the exponential of {_fmt(inp.get('tr_ms'))} over {_fmt(inp.get('t1_ms'))}, which is {_fmt(res['t1_factor'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The T-one factor is one minus the exponential of {_fmt(inp.get('tr_ms'))} over {_fmt(inp.get('t1_ms'))}, which is {_fmt(res['t1_factor'])}." , f"The T-two factor is the exponential of {_fmt(inp.get('te_ms'))} over {_fmt(inp.get('t2_ms'))}, which is {_fmt(res['t2_factor'])}." , f"The signal is {_fmt(inp.get('proton_density'))} times {_fmt(res['t1_factor'])} times {_fmt(res['t2_factor'])}, which is {_fmt(res['signal'])}." ]
def alt_line(inp, res):
    return f"Check the signal the other way: the signal over the proton density is {_fmt(_r5(res['signal'] / res['proton_density']))} when the density is not zero, near the two factors multiplied." 
def alt_agrees(inp, res):
    return abs(res["signal"] - res["proton_density"] * res["t1_factor"] * res["t2_factor"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"T-one factor {_fmt(res['t1_factor'])}", f"T-two factor {_fmt(res['t2_factor'])}", f"signal {_fmt(res['signal'])}", f"signal in percent {_fmt(res['signal_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        pd = rng.randrange(0, 101) / 100
        t1 = rng.randrange(1, 500001) / 100
        tr = rng.randrange(1, 1000001) / 100
        if pd * (1 - math.exp(-tr / t1)) > 0.5:
            over += 1
    return f'100 seeded signals: {over} with a T-one part over one half and {100 - over} at or under it.'

inputs = {'proton_density': 0.4, 't1_ms': 1000, 't2_ms': 100, 'tr_ms': 2000, 'te_ms': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

