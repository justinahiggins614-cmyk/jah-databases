"""Demo program for the Recycling Efficiency Calculator Database (recycling-efficiency-calculator-signature).
Run: python3 demo-recycling-efficiency-calculator-signature.py
The calculator computes from the numbers given.
"""
# recycling-efficiency-calculator-signature record 1: What A Recycling Efficiency Calculator Is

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
    co = inp.get("collected")
    so = inp.get("sorted")
    rc = inp.get("recovered")
    en = inp.get("energy")
    if not _is_num(co) or co < 0 or co > 100000:
        return {"error": "The collected mass must be a number from zero to one hundred thousand."}
    if not _is_num(so) or so < 0 or so > 100000:
        return {"error": "The sorted mass must be a number from zero to one hundred thousand."}
    if not _is_num(rc) or rc < 0 or rc > 100000:
        return {"error": "The recovered mass must be a number from zero to one hundred thousand."}
    if not _is_num(en) or en < 0 or en > 1000000:
        return {"error": "The energy used must be a number from zero to one million."}
    if co == 0 or so == 0:
        return {"collected": co, "sorted": so, "recovered": rc, "energy": en,
                "sorting": 0, "recovery": 0, "energy_per_kg": 0}
    sorting = _r5(so / co * 100)
    recovery = _r5(rc / so * 100)
    energy_per_kg = _r5(en / rc) if rc > 0 else 0
    return {"collected": co, "sorted": so, "recovered": rc, "energy": en,
            "sorting": sorting, "recovery": recovery, "energy_per_kg": energy_per_kg}
def _inputs_phrase(inp):
    return f"a collected mass of {_fmt(inp.get('collected'))}, a sorted mass of {_fmt(inp.get('sorted'))}, a recovered mass of {_fmt(inp.get('recovered'))}, and an energy used of {_fmt(inp.get('energy'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The sorting efficiency is the sorted mass over the collected mass times one hundred, which is {_fmt(res['sorting'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The sorting efficiency is the sorted mass over the collected mass times one hundred, which is {_fmt(res['sorting'])}." , f"The recovery efficiency is the recovered mass over the sorted mass times one hundred, which is {_fmt(res['recovery'])}." , f"The energy per kilogram is the energy used over the recovered mass, which is {_fmt(res['energy_per_kg'])}." ]
def alt_line(inp, res):
    return f"Check the recovery efficiency the other way: the recovered mass over the sorted mass times one hundred is {_fmt(_r5(inp.get('recovered') / inp.get('sorted') * 100))}, which is the recovery efficiency." 
def alt_agrees(inp, res):
    return inp["sorted"] == 0 or abs(res["recovery"] - _r5(inp["recovered"] / inp["sorted"] * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"sorting efficiency {_fmt(res['sorting'])}", f"recovery efficiency {_fmt(res['recovery'])}", f"energy per kilogram {_fmt(res['energy_per_kg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'collected': 10000, 'sorted': 9000, 'recovered': 8000, 'energy': 50000}
    ref = calc_compute(tb)['sorting']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'collected': round(rng.uniform(0, 100000), 2), 'sorted': round(rng.uniform(0, 100000), 2), 'recovered': round(rng.uniform(0, 100000), 2), 'energy': round(rng.uniform(0, 1000000), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['sorting'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a sorting efficiency above the textbook set and {100 - over} give one at or below it.'

inputs = {'collected': 10000, 'sorted': 9000, 'recovered': 8000, 'energy': 50000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

