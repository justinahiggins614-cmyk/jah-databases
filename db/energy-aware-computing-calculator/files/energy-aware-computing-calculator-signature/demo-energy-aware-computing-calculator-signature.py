"""Demo program for the Energy Aware Computing Calculator Database (energy-aware-computing-calculator-signature).
Run: python3 demo-energy-aware-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# energy-aware-computing-calculator-signature record 1: What An Energy Aware Computing Calculator Is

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
    servers = inp.get("servers")
    if not _is_whole(servers) or servers < 1 or servers > 10000:
        return {"error": "The servers must be a whole number from one to ten thousand."}
    servers = int(servers)
    watts_per_server = inp.get("watts_per_server")
    if not _is_num(watts_per_server) or watts_per_server < 1 or watts_per_server > 10000:
        return {"error": "The watts per server must be a number from one to ten thousand."}
    hours = inp.get("hours")
    if not _is_num(hours) or hours < 1 or hours > 8760:
        return {"error": "The hours must be a number from one to eight thousand seven hundred sixty."}
    total_watts = _r5(servers * watts_per_server)
    total_kwh = _r5(total_watts * hours / 1000)
    kwh_per_server = _r5(watts_per_server * hours / 1000)
    daily_kwh = _r5(total_kwh / hours * 24)
    return {"servers": servers, "watts_per_server": watts_per_server, "hours": hours, "total_watts": total_watts, "total_kwh": total_kwh, "kwh_per_server": kwh_per_server, "daily_kwh": daily_kwh}
def _inputs_phrase(inp):
    return f"a energy-aware computing calculator of {_fmt(inp.get('servers'))} servers, {_fmt(inp.get('watts_per_server'))} watts, and {_fmt(inp.get('hours'))} hours"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total watts are {_fmt(inp.get('servers'))} times {_fmt(inp.get('watts_per_server'))}, which is {_fmt(res['total_watts'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total watts are {_fmt(inp.get('servers'))} times {_fmt(inp.get('watts_per_server'))}, which is {_fmt(res['total_watts'])}." , f"The total kilowatt hours are {_fmt(res['total_watts'])} times {_fmt(inp.get('hours'))} over one thousand, which is {_fmt(res['total_kwh'])}." , f"The kilowatt hours per server are {_fmt(inp.get('watts_per_server'))} times {_fmt(inp.get('hours'))} over one thousand, which is {_fmt(res['kwh_per_server'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the kilowatt hours per server times the servers is {_fmt(_r5(res['kwh_per_server'] * res['servers']))}, which is the total kilowatt hours." 
def alt_agrees(inp, res):
    return abs(res["kwh_per_server"] * res["servers"] - res["total_kwh"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total watts {_fmt(res['total_watts'])}", f"total kilowatt hours {_fmt(res['total_kwh'])}", f"kilowatt hours per server {_fmt(res['kwh_per_server'])}", f"daily kilowatt hours {_fmt(res['daily_kwh'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        servers = rng.randrange(1, 10001)
        watts_per_server = rng.randrange(100, 1000001) / 100
        hours = rng.randrange(100, 876001) / 100
        res = calc_compute({"servers": servers, "watts_per_server": watts_per_server, "hours": hours})
        if "error" not in res and res["total_watts"] > 1000.0:
            over += 1
    return f'100 seeded energy-aware computing calculators: {over} with total watts over 1000 and {100 - over} at or under it.'

inputs = {'servers': 10, 'watts_per_server': 100, 'hours': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

