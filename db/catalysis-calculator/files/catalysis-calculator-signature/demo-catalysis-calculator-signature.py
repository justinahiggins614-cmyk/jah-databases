"""Demo program for the Catalysis Calculator Database (catalysis-calculator-signature).
Run: python3 demo-catalysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# catalysis-calculator-signature record 1: What A Catalysis Calculator Is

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
    rate = inp.get("rate_mol_per_min")
    sites = inp.get("active_sites_mol")
    t = inp.get("time_min")
    if not _is_num(rate) or rate < 0.001 or rate > 100:
        return {"error": "The rate must be a number from one thousandth to one hundred."}
    if not _is_num(sites) or sites < 0.001 or sites > 10:
        return {"error": "The active sites must be a number from one thousandth to ten."}
    if not _is_num(t) or t < 1 or t > 10000:
        return {"error": "The time must be a number from one to ten thousand."}
    tof = _r5(rate / sites)
    ton = _r5(tof * t)
    total = _r5(rate * t)
    hourly = _r5(tof * 60)
    return {"rate_mol_per_min": rate, "active_sites_mol": sites, "time_min": t,
            "turnover_frequency": tof, "turnover_number": ton,
            "total_moles": total, "turnovers_per_hour": hourly}
def _inputs_phrase(inp):
    return f"a rate of {_fmt(inp.get('rate_mol_per_min'))} moles per minute, {_fmt(inp.get('active_sites_mol'))} moles of active sites, and {_fmt(inp.get('time_min'))} minutes" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The turnover frequency is {_fmt(res['turnover_frequency'])} per minute." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The turnover frequency is the rate over the active sites, which is {_fmt(res['turnover_frequency'])} per minute." , f"The turnover number is the frequency times the time, which is {_fmt(res['turnover_number'])}." , f"The total moles are {_fmt(res['total_moles'])}, and the turnovers per hour are {_fmt(res['turnovers_per_hour'])}." ]
def alt_line(inp, res):
    return f"Check the total moles the other way: the rate times the time is {_fmt(_r5(inp.get('rate_mol_per_min') * inp.get('time_min')))}, which is the total moles." 
def alt_agrees(inp, res):
    return abs(res["total_moles"] - inp.get("rate_mol_per_min") * inp.get("time_min")) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"turnover frequency {_fmt(res['turnover_frequency'])}", f"turnover number {_fmt(res['turnover_number'])}", f"total moles {_fmt(res['total_moles'])}", f"turnovers per hour {_fmt(res['turnovers_per_hour'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        rate = rng.randrange(1, 100001) / 1000
        sites = rng.randrange(1, 10001) / 1000
        tof = rate / sites
        if tof > 10:
            over += 1
    return f'100 seeded catalysts: {over} turn over more than ten times a minute and {100 - over} turn over less.'

inputs = {'rate_mol_per_min': 0.5, 'active_sites_mol': 0.1, 'time_min': 60}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

