"""Demo program for the Boundless Kayos Swarm Calculator Database (boundless-kayos-swarm-calculator-signature).
Run: python3 demo-boundless-kayos-swarm-calculator-signature.py
The calculator computes from the numbers given.
"""
# boundless-kayos-swarm-calculator-signature record 1: What A Boundless Kayos Swarm Calculator Is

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
    agt = inp.get("agents")
    lnk = inp.get("links")
    stp = inp.get("steps")
    if not _is_whole(agt) or agt < 10 or agt > 1000:
        return {"error": "The agents must be a whole number from ten to one thousand."}
    if not _is_whole(lnk) or lnk < 10 or lnk > 5000:
        return {"error": "The links must be a whole number from ten to five thousand."}
    if not _is_whole(stp) or stp < 10 or stp > 1000:
        return {"error": "The steps must be a whole number from ten to one thousand."}
    pairs = agt * (agt - 1) // 2
    updates = agt * stp
    per_agent = _r5(lnk / agt)
    index = _r5(pairs / stp)
    return {"agents": agt, "links": lnk, "steps": stp,
            "pairs": pairs, "updates": updates,
            "links_per_agent": per_agent, "swarm_index": index}
def _inputs_phrase(inp):
    return f"a swarm of {_fmt(inp.get('agents'))} agents with {_fmt(inp.get('links'))} links over {_fmt(inp.get('steps'))} steps" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The pairs are {_fmt(inp.get('agents'))} times one less than the agents, over two, which is {_fmt(res['pairs'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The pairs are {_fmt(inp.get('agents'))} times {_fmt(inp.get('agents') - 1)} over two, which is {_fmt(res['pairs'])}." , f"The updates are {_fmt(inp.get('agents'))} times {_fmt(inp.get('steps'))}, which is {_fmt(res['updates'])}." , f"The swarm index is {_fmt(res['pairs'])} over {_fmt(inp.get('steps'))}, which is {_fmt(res['swarm_index'])}." ]
def alt_line(inp, res):
    return f"Check the steps the other way: the updates over the agents are {_fmt(_r5(res['updates'] / res['agents']))}, which is the steps." 
def alt_agrees(inp, res):
    return abs(res["steps"] - res["updates"] / res["agents"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"pairs {_fmt(res['pairs'])}", f"updates {_fmt(res['updates'])}", f"links per agent {_fmt(res['links_per_agent'])}", f"swarm index {_fmt(res['swarm_index'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"agents": rng.randrange(10, 1001), "links": rng.randrange(10, 5001), "steps": rng.randrange(10, 1001)}
        res = calc_compute(inp)
        if res["updates"] > 10000:
            over += 1
    return f'100 seeded boundless kayos swarm calculators: {over} over ten thousand updates in total and {100 - over} at or under ten thousand updates in total.'

inputs = {'agents': 100, 'links': 500, 'steps': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

