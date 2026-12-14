"""Demo program for the Energy Return on Investment Calculator Database (energy-return-on-investment-calculator-signature).
Run: python3 demo-energy-return-on-investment-calculator-signature.py
The calculator computes from the numbers given.
"""
# energy-return-on-investment-calculator-signature record 1: What An Energy Return on Investment Calculator Is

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
    o = inp.get("energy_out")
    i = inp.get("energy_in")
    yrs = inp.get("lifetime_years")
    if not _is_num(o) or o < 1 or o > 1000000000:
        return {"error": "The energy out must be a number from one to one billion."}
    if not _is_num(i) or i < 1 or i > 1000000000:
        return {"error": "The energy in must be a number from one to one billion."}
    if not _is_num(yrs) or yrs < 1 or yrs > 100:
        return {"error": "The lifetime must be a number from one to one hundred."}
    e = _r5(o / i)
    net = _r5(o - i)
    ann = _r5(net / yrs)
    pb = _r5(i * yrs / o)
    return {"energy_out": o, "energy_in": i, "lifetime_years": yrs,
            "eroi": e, "net_energy": net, "annual_net_energy": ann, "payback_years": pb}
def _inputs_phrase(inp):
    return f"a source with {_fmt(inp.get('energy_out'))} energy out and {_fmt(inp.get('energy_in'))} energy in over {_fmt(inp.get('lifetime_years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The return is the energy out over the energy in, which is {_fmt(res['eroi'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The return is the energy out {_fmt(inp.get('energy_out'))} over the energy in {_fmt(inp.get('energy_in'))}, which is {_fmt(res['eroi'])}." , f"The net energy is the energy out {_fmt(inp.get('energy_out'))} minus the energy in {_fmt(inp.get('energy_in'))}, which is {_fmt(res['net_energy'])}." , f"The annual net energy is the net energy {_fmt(res['net_energy'])} over the lifetime {_fmt(inp.get('lifetime_years'))}, which is {_fmt(res['annual_net_energy'])}. The payback years are {_fmt(res['payback_years'])}." ]
def alt_line(inp, res):
    return f"Check the energy out the other way: the net energy plus the energy in is {_fmt(_r5(res['net_energy'] + res['energy_in']))}, which is the energy out." 
def alt_agrees(inp, res):
    return abs(res["energy_out"] - _r5(res["net_energy"] + res["energy_in"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"return {_fmt(res['eroi'])}", f"net energy {_fmt(res['net_energy'])}", f"annual net energy {_fmt(res['annual_net_energy'])}", f"payback years {_fmt(res['payback_years'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        o = rng.randrange(100, 100000000001) / 100
        i = rng.randrange(100, 100000000001) / 100
        yrs = rng.randrange(100, 10001) / 100
        if _r5(o / i) > 5:
            over += 1
    return f'100 seeded sources: {over} with a return over five and {100 - over} at or under it.'

inputs = {'energy_out': 1000, 'energy_in': 100, 'lifetime_years': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

