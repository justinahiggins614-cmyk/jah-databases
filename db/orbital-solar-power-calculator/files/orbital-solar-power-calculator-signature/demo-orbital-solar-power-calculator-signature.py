"""Demo program for the Orbital Solar Power Calculator Database (orbital-solar-power-calculator-signature).
Run: python3 demo-orbital-solar-power-calculator-signature.py
The calculator computes from the numbers given.
"""
# orbital-solar-power-calculator-signature record 1: What An Orbital Solar Power Calculator Is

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
    panels = inp.get("panels")
    satellites = inp.get("satellites")
    watts = inp.get("watts")
    stations = inp.get("stations")
    if not _is_whole(panels) or panels < 2 or panels > 100000:
        return {"error": "The panel count must be a whole number from two to one hundred thousand."}
    if not _is_whole(satellites) or satellites < 2 or satellites > 1000:
        return {"error": "The satellite count must be a whole number from two to one thousand."}
    if not _is_whole(watts) or watts < 2 or watts > 1000000:
        return {"error": "The watt count must be a whole number from two to one million."}
    if not _is_whole(stations) or stations < 2 or stations > 1000:
        return {"error": "The station count must be a whole number from two to one thousand."}
    panels_per_satellite = _r5(inp.get("panels") / inp.get("satellites") if inp.get("satellites") > 0 else 0)
    watts_per_panel = _r5(inp.get("watts") / inp.get("panels") if inp.get("panels") > 0 else 0)
    stations_per_satellite = _r5(inp.get("stations") / inp.get("satellites") if inp.get("satellites") > 0 else 0)
    total_power = _r5(inp.get("watts") + inp.get("panels"))
    return {"panels": panels, "satellites": satellites, "watts": watts, "stations": stations, "panels_per_satellite": panels_per_satellite, "watts_per_panel": watts_per_panel, "stations_per_satellite": stations_per_satellite, "total_power": total_power}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('panels'))}, {_fmt(inp.get('satellites'))}, {_fmt(inp.get('watts'))}, and {_fmt(inp.get('stations'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The panels per satellite is {_fmt(res['panels_per_satellite'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The panels per satellite are the panels over the satellites, which is {_fmt(res['panels_per_satellite'])}." , f"The watts per panel are the watts over the panels, which is {_fmt(res['watts_per_panel'])}." , f"The stations per satellite are the stations over the satellites, which is {_fmt(res['stations_per_satellite'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the panels per satellite times the satellites gives {_fmt(_r5(res['panels_per_satellite'] * (inp.get('satellites'))))} which is the panel count." 
def alt_agrees(inp, res):
    return abs(_r5(res['panels_per_satellite'] * (inp.get('satellites'))) - (inp.get('panels'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"panels per satellite {_fmt(res['panels_per_satellite'])}", f"watts per panel {_fmt(res['watts_per_panel'])}", f"stations per satellite {_fmt(res['stations_per_satellite'])}", f"total power {_fmt(res['total_power'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'panels': rng.randrange(2, 100001), 'satellites': rng.randrange(2, 1001), 'watts': rng.randrange(2, 1000001), 'stations': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["panels_per_satellite"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a panels per satellite above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'panels': 100, 'satellites': 10, 'watts': 10000, 'stations': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

