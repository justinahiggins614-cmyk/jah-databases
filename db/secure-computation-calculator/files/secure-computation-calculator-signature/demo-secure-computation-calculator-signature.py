"""Demo program for the Secure Computation Calculator Database (secure-computation-calculator-signature).
Run: python3 demo-secure-computation-calculator-signature.py
The calculator computes from the numbers given.
"""
# secure-computation-calculator-signature record 1: What A Secure Computation Calculator Is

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
    # NOTE: floor(x*100000+0.5) is NOT Math.round once x*100000 reaches
    # 2**52: the scaled value is then an exact integer, and adding 0.5
    # rounds it up by ties-to-even, so Python would overshoot JS by one
    # unit in the last place (caught by the wave-106 probe on a difficulty
    # of 2**55 hashes). Compare the fraction instead.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    m = float(v) * 100000
    fl = math.floor(m)
    r = (fl if (m - fl) < 0.5 else math.ceil(m)) / 100000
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
    p = inp.get("parties")
    r = inp.get("rounds")
    b = inp.get("message_bytes")
    if not _is_whole(p) or p < 2 or p > 100:
        return {"error": "The number of parties must be a whole number from two to one hundred."}
    if not _is_whole(r) or r < 1 or r > 1000:
        return {"error": "The number of rounds must be a whole number from one to one thousand."}
    if not _is_whole(b) or b < 1 or b > 1000000:
        return {"error": "The size of each message must be a whole number from one to one million bytes."}
    p = int(p)
    r = int(r)
    b = int(b)
    msgs = p * (p - 1) * r
    return {"parties": p, "rounds": r, "message_bytes": b,
            "total_messages": msgs, "total_bytes": msgs * b,
            "messages_per_party": (p - 1) * r}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('parties'))} parties over {_fmt(inp.get('rounds'))} rounds "
            f"with {_fmt(inp.get('message_bytes'))} bytes a message")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"In one round each of the {_fmt(inp.get('parties'))} parties sends to "
            f"{_fmt(int(inp.get('parties')) - 1)} others, which is "
            f"{_fmt(int(inp.get('parties')) * (int(inp.get('parties')) - 1))} messages.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    p = int(inp.get("parties"))
    return [f"In one round each of the {_fmt(p)} parties sends to {_fmt(p - 1)} others, which is {_fmt(p * (p - 1))} messages.",
            f"Over {_fmt(inp.get('rounds'))} rounds that is {_fmt(res['total_messages'])} messages in total.",
            f"At {_fmt(inp.get('message_bytes'))} bytes a message, the total is {_fmt(res['total_bytes'])} bytes, and each party sends {_fmt(res['messages_per_party'])} messages."]

def alt_line(inp, res):
    return ("Count the messages the other way, by adding up what each party sends, "
            "and the total messages agree.")

def alt_agrees(inp, res):
    return res["total_messages"] == int(inp.get("parties")) * res["messages_per_party"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total messages {_fmt(res['total_messages'])}",
            f"total bytes {_fmt(res['total_bytes'])}",
            f"messages per party {_fmt(res['messages_per_party'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(2, 101)
        r = rng.randrange(1, 1001)
        b = rng.randrange(1, 1000001)
        res = calc_compute({"parties": p, "rounds": r, "message_bytes": b})
        if "error" not in res and res["total_messages"] > 10000:
            over += 1
    return f"100 seeded computations: {over} with more than ten thousand messages and {100 - over} at or under it."

inputs = {'parties': 4, 'rounds': 10, 'message_bytes': 1024}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

