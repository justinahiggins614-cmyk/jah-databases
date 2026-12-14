"""Demo program for the Complex System Outcome Explorer Database (complex-system-outcome-explorer-signature).
Run: python3 demo-complex-system-outcome-explorer-signature.py
The calculator computes from the numbers given.
"""
# complex-system-outcome-explorer-signature record 1: What A Complex System Outcome Explorer Is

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
    systems = inp.get("systems")
    agents = inp.get("agents")
    rules = inp.get("rules")
    outcomes = inp.get("outcomes")
    if not _is_whole(systems) or systems < 2 or systems > 1000:
        return {"error": "The system count must be a whole number from two to one thousand."}
    if not _is_whole(agents) or agents < 2 or agents > 100000:
        return {"error": "The agent count must be a whole number from two to one hundred thousand."}
    if not _is_whole(rules) or rules < 2 or rules > 10000:
        return {"error": "The rule count must be a whole number from two to ten thousand."}
    if not _is_whole(outcomes) or outcomes < 2 or outcomes > 10000:
        return {"error": "The outcome count must be a whole number from two to ten thousand."}
    agents_per_system = _r5(inp.get("agents") / inp.get("systems") if inp.get("systems") > 0 else 0)
    rules_per_system = _r5(inp.get("rules") / inp.get("systems") if inp.get("systems") > 0 else 0)
    outcomes_per_rule = _r5(inp.get("outcomes") / inp.get("rules") if inp.get("rules") > 0 else 0)
    total_parts = _r5(inp.get("agents") + inp.get("rules"))
    return {"systems": systems, "agents": agents, "rules": rules, "outcomes": outcomes, "agents_per_system": agents_per_system, "rules_per_system": rules_per_system, "outcomes_per_rule": outcomes_per_rule, "total_parts": total_parts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('systems'))}, {_fmt(inp.get('agents'))}, {_fmt(inp.get('rules'))}, and {_fmt(inp.get('outcomes'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The agents per system is {_fmt(res['agents_per_system'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The agents per system are the agents over the systems, which is {_fmt(res['agents_per_system'])}." , f"The rules per system are the rules over the systems, which is {_fmt(res['rules_per_system'])}." , f"The outcomes per rule are the outcomes over the rules, which is {_fmt(res['outcomes_per_rule'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the agents per system times the systems gives {_fmt(_r5(res['agents_per_system'] * (inp.get('systems'))))} which is the agent count." 
def alt_agrees(inp, res):
    return abs(_r5(res['agents_per_system'] * (inp.get('systems'))) - (inp.get('agents'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"agents per system {_fmt(res['agents_per_system'])}", f"rules per system {_fmt(res['rules_per_system'])}", f"outcomes per rule {_fmt(res['outcomes_per_rule'])}", f"total parts {_fmt(res['total_parts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'systems': rng.randrange(2, 1001), 'agents': rng.randrange(2, 100001), 'rules': rng.randrange(2, 10001), 'outcomes': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["agents_per_system"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a agents per system above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'systems': 10, 'agents': 1000, 'rules': 200, 'outcomes': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

