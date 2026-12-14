"""Demo program for the Radiation Therapy Planning Calculator Database (radiation-therapy-planning-calculator-signature).
Run: python3 demo-radiation-therapy-planning-calculator-signature.py
The calculator computes from the numbers given.
"""
# radiation-therapy-planning-calculator-signature record 1: What A Radiation Therapy Planning Calculator Is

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
    dose = inp.get("total_dose")
    n = inp.get("fractions")
    ab = inp.get("alpha_beta")
    vol = inp.get("volume")
    for k, val, lo, hi in (("total dose", dose, 1, 100), ("fractions", n, 1, 50), ("alpha beta ratio", ab, 0.5, 20), ("volume", vol, 0.1, 1000)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    d = _r5(dose / n)
    bed = _r5(dose * (1 + d / ab))
    eqd2 = _r5(bed / (1 + 2 / ab))
    percc = _r5(dose / vol)
    return {"total_dose": dose, "fractions": n, "alpha_beta": ab, "volume": vol,
            "dose_per_fraction": d, "bed": bed, "eqd2": eqd2, "dose_per_cc": percc}
def _inputs_phrase(inp):
    return f"total dose {_fmt(inp.get('total_dose'))}, fractions {_fmt(inp.get('fractions'))}, alpha beta {_fmt(inp.get('alpha_beta'))}, and volume {_fmt(inp.get('volume'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The dose per sitting is the total dose over the sittings, which is {_fmt(res['dose_per_fraction'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The dose per sitting is the total dose over the sittings, which is {_fmt(res['dose_per_fraction'])}." , f"The biological effect is the total dose times one plus the sitting dose over the alpha beta ratio, which is {_fmt(res['bed'])}." , f"The equal dose is the biological effect over one plus two over the alpha beta ratio, which is {_fmt(res['eqd2'])}." ]
def alt_line(inp, res):
    return f"Check the sitting dose the other way: the total dose over the sittings is {_fmt(res['dose_per_fraction'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["total_dose"] / res["fractions"]) - res["dose_per_fraction"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"dose per sitting {_fmt(res['dose_per_fraction'])}", f"biological effect {_fmt(res['bed'])}", f"equal dose {_fmt(res['eqd2'])}", f"dose per measure {_fmt(res['dose_per_cc'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        dose = rng.randrange(100, 10001) / 100
        n = rng.randrange(1, 51)
        ab = rng.randrange(50, 2001) / 100
        d = dose / n
        if dose * (1 + d / ab) > 80:
            over += 1
    return f'100 seeded plans: {over} carry a biological effect above eighty and {100 - over} carry eighty or less.'

inputs = {'total_dose': 50, 'fractions': 24, 'alpha_beta': 3, 'volume': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

