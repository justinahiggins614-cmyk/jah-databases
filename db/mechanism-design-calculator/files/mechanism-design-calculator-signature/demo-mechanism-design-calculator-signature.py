"""Demo program for the Mechanism Design Calculator Database (mechanism-design-calculator-signature).
Run: python3 demo-mechanism-design-calculator-signature.py
The calculator computes from the numbers given.
"""
# mechanism-design-calculator-signature record 1: What A Mechanism Design Calculator Is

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
    agents = inp.get('agents')
    if not _is_whole(agents) or agents < 2 or agents > 1000:
        return {"error": 'The agents must be a whole number from two to one thousand.'}
    outcomes = inp.get('outcomes')
    if not _is_whole(outcomes) or outcomes < 2 or outcomes > 1000:
        return {"error": 'The outcomes must be a whole number from two to one thousand.'}
    transfer = inp.get('transfer')
    if not _is_num(transfer) or transfer < 0 or transfer > 100000:
        return {"error": 'The transfer must be a number from zero to one hundred thousand.'}
    mechs = agents * outcomes
    pays = _r5(agents * transfer)
    welfare = _r5(outcomes * transfer)
    per = _r5(outcomes * transfer / agents)
    return {"agents": int(agents), "outcomes": int(outcomes),
            "transfer": transfer, "mechanisms": mechs,
            "payments": pays, "social_welfare": welfare,
            "per_agent_welfare": per}
def _inputs_phrase(inp):
    return f"a mechanism design of {_fmt(inp.get('agents'))} agents, {_fmt(inp.get('outcomes'))} outcomes, and transfer {_fmt(inp.get('transfer'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mechanisms are {_fmt(inp.get('agents'))} times {_fmt(inp.get('outcomes'))}, which is {_fmt(res['mechanisms'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mechanisms are {_fmt(inp.get('agents'))} times {_fmt(inp.get('outcomes'))}, which is {_fmt(res['mechanisms'])}." , f"The payments are {_fmt(inp.get('agents'))} times {_fmt(inp.get('transfer'))}, which is {_fmt(res['payments'])}." , f"The per agent welfare is the social welfare over {_fmt(inp.get('agents'))}, which is {_fmt(res['per_agent_welfare'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the per agent welfare times the agents is {_fmt(_r5(res['per_agent_welfare'] * res['agents']))}, which is the social welfare." 
def alt_agrees(inp, res):
    return abs(res["per_agent_welfare"] * res["agents"] - res["social_welfare"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mechanisms {_fmt(res['mechanisms'])}", f"payments {_fmt(res['payments'])}", f"social welfare {_fmt(res['social_welfare'])}", f"per agent welfare {_fmt(res['per_agent_welfare'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        agents = rng.randrange(2, 1001)
        outcomes = rng.randrange(2, 1001)
        transfer = rng.randrange(0, 10000001) / 100
        r = calc_compute(dict(agents=agents, outcomes=outcomes, transfer=transfer))
        if r.get('mechanisms', 0) > 60:
            over += 1
    return f'100 seeded mechanism Design Calculators: {over} with a mechanisms over {_fmt(60)} and {100 - over} at or under it.'

inputs = {'agents': 10, 'outcomes': 6, 'transfer': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

