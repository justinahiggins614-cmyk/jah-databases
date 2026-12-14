"""Demo program for the Space Radiation Environment Calculator Database (space-radiation-environment-calculator-signature).
Run: python3 demo-space-radiation-environment-calculator-signature.py
The calculator computes from the numbers given.
"""
# space-radiation-environment-calculator-signature record 1: What A Space Radiation Environment Calculator Is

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
    days = inp.get("mission_days")
    sh = inp.get("shielding")
    spf = inp.get("spf_factor")
    rate = inp.get("gcr_rate")
    for k, val, lo, hi in (("mission days", days, 1, 1000), ("shielding", sh, 0.1, 100), ("SPF factor", spf, 1, 100), ("GCR rate", rate, 0.01, 10)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    gcr = _r5(days * rate / sh)
    spe = _r5(days * 0.05 * spf / sh)
    tot = _r5(gcr + spe)
    per = _r5(tot / days)
    return {"mission_days": days, "shielding": sh, "spf_factor": spf, "gcr_rate": rate,
            "gcr_dose": gcr, "spe_dose": spe, "total_dose": tot, "dose_per_day": per}
def _inputs_phrase(inp):
    return f"days {_fmt(inp.get('mission_days'))}, shielding {_fmt(inp.get('shielding'))}, sun factor {_fmt(inp.get('spf_factor'))}, and rain rate {_fmt(inp.get('gcr_rate'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The steady dose is the days times the rain rate over the shielding, which is {_fmt(res['gcr_dose'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The steady dose is the days times the rain rate over the shielding, which is {_fmt(res['gcr_dose'])}." , f"The burst dose is the days times nought point nought five times the sun factor over the shielding, which is {_fmt(res['spe_dose'])}." , f"The whole dose is the steady dose plus the burst dose, which is {_fmt(res['total_dose'])}." ]
def alt_line(inp, res):
    return f"Check the whole dose the other way: the steady dose plus the burst dose is {_fmt(res['total_dose'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["gcr_dose"] + res["spe_dose"]) - res["total_dose"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"steady dose {_fmt(res['gcr_dose'])}", f"burst dose {_fmt(res['spe_dose'])}", f"whole dose {_fmt(res['total_dose'])}", f"dose per day {_fmt(res['dose_per_day'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        days = rng.randrange(1, 1001)
        sh = rng.randrange(10, 10001) / 100
        spf = rng.randrange(100, 10001) / 100
        rate = rng.randrange(1, 1001) / 100
        if days * rate / sh + days * 0.05 * spf / sh > 10:
            over += 1
    return f'100 seeded missions: {over} take more than ten of dose and {100 - over} take ten or less.'

inputs = {'mission_days': 180, 'shielding': 10, 'spf_factor': 5, 'gcr_rate': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

