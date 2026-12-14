"""Demo program for the Multi-Agent Civilization Simulation Engine Database (multi-agent-civilization-simulation-engine-signature).
Run: python3 demo-multi-agent-civilization-simulation-engine-signature.py
The calculator computes from the numbers given.
"""
# multi-agent-civilization-simulation-engine-signature record 1: What A Multi-Agent Civilization Simulation Engine Is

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
    agents = inp.get("agents")
    cities = inp.get("cities")
    years = inp.get("years")
    trades = inp.get("trades")
    if not _is_whole(agents) or agents < 2 or agents > 100000:
        return {"error": "The agent count must be a whole number from two to one hundred thousand."}
    if not _is_whole(cities) or cities < 2 or cities > 1000:
        return {"error": "The city count must be a whole number from two to one thousand."}
    if not _is_whole(years) or years < 2 or years > 10000:
        return {"error": "The year count must be a whole number from two to ten thousand."}
    if not _is_whole(trades) or trades < 0 or trades > 1000000:
        return {"error": "The trade count must be a whole number from zero to one million."}
    agents_per_city = _r5(inp.get("agents") / inp.get("cities") if inp.get("cities") > 0 else 0)
    trades_per_agent = _r5(inp.get("trades") / inp.get("agents") if inp.get("agents") > 0 else 0)
    trades_per_year = _r5(inp.get("trades") / inp.get("years") if inp.get("years") > 0 else 0)
    total_events = _r5(inp.get("trades") + inp.get("agents"))
    return {"agents": agents, "cities": cities, "years": years, "trades": trades, "agents_per_city": agents_per_city, "trades_per_agent": trades_per_agent, "trades_per_year": trades_per_year, "total_events": total_events}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('agents'))}, {_fmt(inp.get('cities'))}, {_fmt(inp.get('years'))}, and {_fmt(inp.get('trades'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The agents per city is {_fmt(res['agents_per_city'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The agents per city are the agents over the cities, which is {_fmt(res['agents_per_city'])}." , f"The trades per agent are the trades over the agents, which is {_fmt(res['trades_per_agent'])}." , f"The trades per year are the trades over the years, which is {_fmt(res['trades_per_year'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the agents per city times the cities gives {_fmt(_r5(res['agents_per_city'] * (inp.get('cities'))))} which is the agent count." 
def alt_agrees(inp, res):
    return abs(_r5(res['agents_per_city'] * (inp.get('cities'))) - (inp.get('agents'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"agents per city {_fmt(res['agents_per_city'])}", f"trades per agent {_fmt(res['trades_per_agent'])}", f"trades per year {_fmt(res['trades_per_year'])}", f"total events {_fmt(res['total_events'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'agents': rng.randrange(2, 100001), 'cities': rng.randrange(2, 1001), 'years': rng.randrange(2, 10001), 'trades': rng.randrange(0, 1000001)}
        res = calc_compute(vs)
        if "error" not in res and res["agents_per_city"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a agents per city above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'agents': 100, 'cities': 10, 'years': 20, 'trades': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

