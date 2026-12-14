"""Demo program for the Multi-Agent Game Simulation Calculator Database (multi-agent-game-simulation-calculator-signature).
Run: python3 demo-multi-agent-game-simulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# multi-agent-game-simulation-calculator-signature record 1: What A Multi-Agent Game Simulation Calculator Is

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
    rounds = inp.get("rounds")
    strats = inp.get("strategies")
    if not _is_whole(agents) or agents < 2 or agents > 1000:
        return {"error": "The agents must be a whole number from two to one thousand."}
    if not _is_whole(rounds) or rounds < 1 or rounds > 10000:
        return {"error": "The rounds must be a whole number from one to ten thousand."}
    if not _is_whole(strats) or strats < 2 or strats > 100:
        return {"error": "The strategies must be a whole number from two to one hundred."}
    inter = _r5(agents * (agents - 1) / 2 * rounds)
    profiles = _r5(strats * agents)
    payoffs = _r5(inter * strats)
    avg = _r5(payoffs / agents)
    return {"agents": agents, "rounds": rounds, "strategies": strats,
            "interactions": inter, "strategy_profiles": profiles,
            "payoffs": payoffs, "avg_payoff": avg}
def _inputs_phrase(inp):
    return f"a game with {_fmt(inp.get('agents'))} agents, {_fmt(inp.get('rounds'))} rounds, and {_fmt(inp.get('strategies'))} strategies" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The interactions are {_fmt(inp.get('agents'))} times {_fmt(inp.get('agents'))} minus one over two times {_fmt(inp.get('rounds'))}, which is {_fmt(res['interactions'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The interactions are {_fmt(inp.get('agents'))} times {_fmt(inp.get('agents'))} minus one over two times {_fmt(inp.get('rounds'))}, which is {_fmt(res['interactions'])}." , f"The strategy profiles are {_fmt(inp.get('strategies'))} times {_fmt(inp.get('agents'))}, which is {_fmt(res['strategy_profiles'])}." , f"The payoffs are {_fmt(res['interactions'])} times {_fmt(inp.get('strategies'))}, which is {_fmt(res['payoffs'])}." ]
def alt_line(inp, res):
    return f"Check the interactions the other way: the payoffs over the strategies is {_fmt(_r5(res['payoffs'] / res['strategies']))}, which is the interactions." 
def alt_agrees(inp, res):
    return abs(res["interactions"] - res["payoffs"] / res["strategies"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"interactions {_fmt(res['interactions'])}", f"strategy profiles {_fmt(res['strategy_profiles'])}", f"payoffs {_fmt(res['payoffs'])}", f"average payoff {_fmt(res['avg_payoff'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"agents": rng.randrange(2, 1001), "rounds": rng.randrange(1, 10001), "strategies": rng.randrange(2, 101)}
        res = calc_compute(inp)
        if res["interactions"] > 1000000:
            over += 1
    return f'100 seeded multi-agent game simulation calculators: {over} over one million interactions and {100 - over} at or under one million interactions.'

inputs = {'agents': 10, 'rounds': 100, 'strategies': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

