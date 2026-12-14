"""Demo program for the Density Functional Theory Calculator Database (density-functional-theory-calculator-signature).
Run: python3 demo-density-functional-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# density-functional-theory-calculator-signature record 1: What A Density Functional Theory Calculator Is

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
    electrons = inp.get("electrons")
    volume = inp.get("volume")
    exchange = inp.get("exchange")
    if not _is_whole(electrons) or electrons < 2 or electrons > 100:
        return {"error": "The electrons must be a whole number in its working range."}
    if not _is_num(volume) or volume < 1 or volume > 1000:
        return {"error": "The volume must be a number in its working range."}
    if not _is_num(exchange) or exchange < 0.1 or exchange > 10:
        return {"error": "The exchange factor must be a number in its working range."}
    density = _r5(electrons / volume)
    fermi_energy = _r5(3.65 * pow(density, 2 / 3))
    exchange_energy = _r5(-0.75 * pow(density, 1 / 3) * exchange)
    total_energy = _r5(fermi_energy + exchange_energy)
    return {"electrons": int(electrons), "volume": volume, "exchange": exchange, "density": density, "fermi_energy": fermi_energy, "exchange_energy": exchange_energy, "total_energy": total_energy}
def _inputs_phrase(inp):
    return f"a density functional theory of {_fmt(inp.get('electrons'))} electrons, {_fmt(inp.get('volume'))} cubic units and {_fmt(inp.get('exchange'))} units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total energy from these inputs is {_fmt(res['total_energy'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The density is {_fmt(inp.get('electrons'))} over {_fmt(inp.get('volume'))}, which is {_fmt(res['density'])}." , f"The Fermi energy is three point six five times {_fmt(res['density'])} to the two thirds, which is {_fmt(res['fermi_energy'])}." , f"The exchange energy is minus three quarters times {_fmt(res['density'])} to the one third times {_fmt(inp.get('exchange'))}, which is {_fmt(res['exchange_energy'])}." ]
def alt_line(inp, res):
    return f"Check the total energy the other way: {_fmt(_r5(res['fermi_energy'] + res['exchange_energy']))} from the rounded measures, which is the total energy." 
def alt_agrees(inp, res):
    return abs(res["total_energy"] - _r5(res['fermi_energy'] + res['exchange_energy'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"density {_fmt(res['density'])}", f"Fermi energy {_fmt(res['fermi_energy'])}", f"exchange energy {_fmt(res['exchange_energy'])}", f"total energy {_fmt(res['total_energy'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(2, 101)
        v1 = rng.randrange(100, 100001) / 100
        v2 = rng.randrange(10, 1001) / 100
        r = calc_compute({"electrons": v0, "volume": v1, "exchange": v2})
        if 'density' in r and r['density'] > 0.1:
            over += 1
    return f'100 seeded density functional theory calculators: {over} with a density over one tenth and {100 - over} at or under it.'

inputs = {'electrons': 10, 'volume': 100, 'exchange': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

