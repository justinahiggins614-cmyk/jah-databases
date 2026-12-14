"""Demo program for the Disaster Response Optimization Calculator Database (disaster-response-optimization-calculator-signature).
Run: python3 demo-disaster-response-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# disaster-response-optimization-calculator-signature record 1: What A Disaster Response Optimization Calculator Is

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
    teams = inp.get("teams")
    incidents = inp.get("incidents")
    hours = inp.get("hours_per_incident")
    supplies = inp.get("supplies")
    if not _is_whole(teams) or teams < 1 or teams > 500:
        return {"error": "The teams must be a whole number from one to five hundred."}
    if not _is_whole(incidents) or incidents < 1 or incidents > 10000:
        return {"error": "The incidents must be a whole number from one to ten thousand."}
    if not _is_num(hours) or hours < 0 or hours > 72:
        return {"error": "The hours per incident must be a number from zero to seventy-two."}
    if not _is_whole(supplies) or supplies < 1 or supplies > 1000000:
        return {"error": "The supplies must be a whole number from one to one million."}
    ipt = _r5(incidents / teams)
    total = _r5(incidents * hours)
    hpt = _r5(total / teams)
    spi = _r5(supplies / incidents)
    return {"teams": int(teams), "incidents": int(incidents),
            "hours_per_incident": hours, "supplies": int(supplies),
            "incidents_per_team": ipt, "total_hours": total,
            "hours_per_team": hpt, "supplies_per_incident": spi}
def _inputs_phrase(inp):
    return f"a response of {_fmt(inp.get('teams'))} teams for {_fmt(inp.get('incidents'))} incidents, {_fmt(inp.get('hours_per_incident'))} hours each, with {_fmt(inp.get('supplies'))} supplies" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The incidents per team are {_fmt(inp.get('incidents'))} over {_fmt(inp.get('teams'))}, which is {_fmt(res['incidents_per_team'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The incidents per team are {_fmt(inp.get('incidents'))} over {_fmt(inp.get('teams'))}, which is {_fmt(res['incidents_per_team'])}." , f"The total hours are {_fmt(inp.get('incidents'))} times {_fmt(inp.get('hours_per_incident'))}, which is {_fmt(res['total_hours'])}." , f"The supplies per incident are {_fmt(inp.get('supplies'))} over {_fmt(inp.get('incidents'))}, which is {_fmt(res['supplies_per_incident'])}." ]
def alt_line(inp, res):
    return f"Check the share the other way: the incidents per team times the teams is {_fmt(_r5(res['incidents_per_team'] * res['teams']))}, which is the incidents." 
def alt_agrees(inp, res):
    return abs(_r5(res["incidents_per_team"] * res["teams"]) - res["incidents"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"incidents per team {_fmt(res['incidents_per_team'])}", f"total hours {_fmt(res['total_hours'])}", f"hours per team {_fmt(res['hours_per_team'])}", f"supplies per incident {_fmt(res['supplies_per_incident'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(1, 501)
        i = rng.randrange(1, 10001)
        if i / t > 10:
            over += 1
    return f'100 seeded responses: {over} with more than ten incidents per team and {100 - over} at or under it.'

inputs = {'teams': 10, 'incidents': 100, 'hours_per_incident': 2, 'supplies': 5000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

