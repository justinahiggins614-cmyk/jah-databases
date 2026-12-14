"""Demo program for the Emergent Systems Calculator Database (emergent-systems-calculator-signature).
Run: python3 demo-emergent-systems-calculator-signature.py
The calculator computes from the numbers given.
"""
# emergent-systems-calculator-signature record 1: What An Emergent Systems Calculator Is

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
    # values pass through unchanged so the caller's finite check can
    # refuse them honestly instead of math.floor(inf) raising.
    fv = float(v)
    if not math.isfinite(fv):
        return fv
    r = math.floor(fv * 100000 + 0.5) / 100000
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

def calc_compute(inp):
    agents = inp.get("agents")
    states = inp.get("states_per_agent")
    strength = inp.get("interaction_strength")
    if not _is_whole(agents) or agents < 1 or agents > 12:
        return {"error": "The agents must be a whole number from one to twelve."}
    if not _is_whole(states) or states < 2 or states > 10:
        return {"error": "The states must be a whole number from two to ten."}
    if not _is_num(strength) or strength < 0 or strength > 1:
        return {"error": "The strength must be a number from zero to one."}
    configs = states ** int(agents)
    pairs = int(agents) * (int(agents) - 1) // 2
    emergence = pairs * strength
    entropy = agents * math.log2(states)
    if not (math.isfinite(configs) and math.isfinite(emergence) and math.isfinite(entropy)):
        return {"error": "The calculation grew too large to give a finite answer."}
    return {"agents": agents, "states_per_agent": states,
            "interaction_strength": strength,
            "total_configurations": _r5(configs), "pairwise_interactions": pairs,
            "emergence_index": _r5(emergence), "entropy_bits": _r5(entropy)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('agents'))} agents with {_fmt(inp.get('states_per_agent'))} states each "
            f"and an interaction strength of {_fmt(inp.get('interaction_strength'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The configurations are {_fmt(inp.get('states_per_agent'))} to the power of "
            f"{_fmt(inp.get('agents'))}, which is {_fmt(res['total_configurations'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    a = inp.get("agents")
    s = inp.get("states_per_agent")
    t = inp.get("interaction_strength")
    return [f"There are {_fmt(a)} agents, and each one takes {_fmt(s)} states.",
            f"The configurations are {_fmt(s)} to the power of {_fmt(a)}, which is {_fmt(res['total_configurations'])}.",
            f"The pairs are {_fmt(a)} times {_fmt(a)} less one, over two, which is {_fmt(res['pairwise_interactions'])}.",
            f"The emergence is the pairs times {_fmt(t)}, which is {_fmt(res['emergence_index'])}.",
            f"The entropy is {_fmt(a)} times the logarithm of {_fmt(s)} to base two, which is {_fmt(res['entropy_bits'])} bits."]

def alt_line(inp, res):
    entropy_alt = math.log2(res["total_configurations"])
    return (f"Work it from the configurations: the logarithm to base two of "
            f"{_fmt(res['total_configurations'])} is {_fmt(_r5(entropy_alt))} bits, the same entropy.")

def alt_agrees(inp, res):
    return abs(_r5(math.log2(res["total_configurations"])) - res["entropy_bits"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"configurations {_fmt(res['total_configurations'])}",
            f"pairs {_fmt(res['pairwise_interactions'])}",
            f"emergence {_fmt(res['emergence_index'])}",
            f"entropy {_fmt(res['entropy_bits'])} bits"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = 2 + rng.randrange(0, 9)
        s = 2 + rng.randrange(0, 9)
        t = rng.randrange(0, 101) / 100.0
        if a * (a - 1) // 2 * t > 10:
            over += 1
    return f"100 seeded systems: {over} with an emergence over 10 and {100 - over} at or under it."

inputs = {'agents': 4, 'states_per_agent': 4, 'interaction_strength': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

