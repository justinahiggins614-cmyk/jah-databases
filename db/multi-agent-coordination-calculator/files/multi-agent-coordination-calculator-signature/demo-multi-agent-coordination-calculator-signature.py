"""Demo program for the Multi-Agent Coordination Calculator Database (multi-agent-coordination-calculator-signature).
Run: python3 demo-multi-agent-coordination-calculator-signature.py
The calculator computes from the numbers given.
"""
# multi-agent-coordination-calculator-signature record 1: What A Multi-Agent Coordination Calculator Is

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
        raise ValueError("a value is not finite")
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
def calc_compute(inp):
    agents = inp.get("agents")
    messages_per_pair = inp.get("messages_per_pair")
    rounds = inp.get("rounds")
    seconds_per_message = inp.get("seconds_per_message")
    if not _is_whole(agents) or agents < 2 or agents > 1000:
        return {"error": 'The agents must be a whole number of two or more.'}
    if not _is_whole(messages_per_pair) or messages_per_pair < 0 or messages_per_pair > 1000:
        return {"error": 'The messages for each pair must be a whole number zero or larger.'}
    if not _is_whole(rounds) or rounds < 0 or rounds > 1000:
        return {"error": 'The rounds must be a whole number zero or larger.'}
    if not _is_num(seconds_per_message) or seconds_per_message < 0 or seconds_per_message > 3600:
        return {"error": 'The seconds for each message must be a number zero or larger.'}
    coordination_pairs = agents * (agents - 1) // 2
    total_messages = coordination_pairs * messages_per_pair * rounds
    messages_per_round = coordination_pairs * messages_per_pair
    coordination_seconds = total_messages * seconds_per_message
    return {"agents": agents, "messages_per_pair": messages_per_pair, "rounds": rounds, "seconds_per_message": seconds_per_message, "coordination_pairs": _r5(coordination_pairs), "total_messages": _r5(total_messages), "messages_per_round": _r5(messages_per_round), "coordination_seconds": _r5(coordination_seconds)}

def _inputs_phrase(inp):
    _parts = []
    _parts.append(f"agents {_fmt(inp.get('agents'))}")
    _parts.append(f"messages for each pair {_fmt(inp.get('messages_per_pair'))}")
    _parts.append(f"rounds {_fmt(inp.get('rounds'))}")
    _parts.append(f"seconds for each message {_fmt(inp.get('seconds_per_message'))}")
    return ", ".join(_parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"For {_inputs_phrase(inp)}, the messages in all is "
            f"{_fmt(res['total_messages'])} messages.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The inputs are {_inputs_phrase(inp)}.",
            f"The pairs is {_fmt(res['coordination_pairs'])}.",
            f"The messages in all is {_fmt(res['total_messages'])} messages.",
            f"The messages in each round is {_fmt(res['messages_per_round'])} messages.",
            f"The talk time is {_fmt(res['coordination_seconds'])} seconds.",
            "All the answers above come from the same inputs."]

def alt_line(inp, res):
    _v = _r5(res["messages_per_round"] * inp["rounds"])
    return (f"Work it a second way: the messages from each round is "
            f"{_fmt(_v)} messages, the same messages in all.")

def alt_agrees(inp, res):
    _v = _r5(res["messages_per_round"] * inp["rounds"])
    return abs(_v - res['total_messages']) <= 2e-05

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [
        f"pairs {_fmt(res['coordination_pairs'])}",
        f"messages in all {_fmt(res['total_messages'])} messages",
        f"messages in each round {_fmt(res['messages_per_round'])} messages",
        f"talk time {_fmt(res['coordination_seconds'])} seconds",
    ]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
            'agents': rng.choice([2, 3, 5, 10]),
            'messages_per_pair': rng.choice([0, 1, 4, 10]),
            'rounds': rng.choice([1, 5, 10, 20]),
            'seconds_per_message': rng.choice([0.1, 0.5, 1, 2]),
        }
        res = calc_compute(inp)
        if res.get('total_messages') is not None and res['total_messages'] > 100:
            over += 1
    return f"100 seeded multi-agent coordination calculators: {over} with over one hundred messages and {100 - over} at or under it."

inputs = {'agents': 6, 'messages_per_pair': 4, 'rounds': 10, 'seconds_per_message': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

