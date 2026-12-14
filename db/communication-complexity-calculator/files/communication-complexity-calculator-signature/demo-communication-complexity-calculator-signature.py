"""Demo program for the Communication Complexity Calculator Database (communication-complexity-calculator-signature).
Run: python3 demo-communication-complexity-calculator-signature.py
The calculator computes from the numbers given.
"""
# communication-complexity-calculator-signature record 1: What A Communication Complexity Calculator Is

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
    parties = inp.get("parties")
    bits = inp.get("bits")
    rounds = inp.get("rounds")
    messages = inp.get("messages")
    if not _is_whole(parties) or parties < 2 or parties > 100:
        return {"error": "The party count must be a whole number from two to one hundred."}
    if not _is_whole(bits) or bits < 1 or bits > 100000:
        return {"error": "The bit count must be a whole number from one to one hundred thousand."}
    if not _is_whole(rounds) or rounds < 1 or rounds > 1000:
        return {"error": "The round count must be a whole number from one to one thousand."}
    if not _is_whole(messages) or messages < 1 or messages > 100000:
        return {"error": "The message count must be a whole number from one to one hundred thousand."}
    bits_per_round = _r5(inp.get("bits") / inp.get("rounds") if inp.get("rounds") > 0 else 0)
    bits_per_message = _r5(inp.get("bits") / inp.get("messages") if inp.get("messages") > 0 else 0)
    bits_per_party = _r5(inp.get("bits") / inp.get("parties") if inp.get("parties") > 0 else 0)
    messages_per_round = _r5(inp.get("messages") / inp.get("rounds") if inp.get("rounds") > 0 else 0)
    return {"parties": parties, "bits": bits, "rounds": rounds, "messages": messages, "bits_per_round": bits_per_round, "bits_per_message": bits_per_message, "bits_per_party": bits_per_party, "messages_per_round": messages_per_round}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('parties'))}, {_fmt(inp.get('bits'))}, {_fmt(inp.get('rounds'))}, and {_fmt(inp.get('messages'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The bits per round is {_fmt(res['bits_per_round'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The bits per round are the bits over the rounds, which is {_fmt(res['bits_per_round'])}." , f"The bits per message are the bits over the messages, which is {_fmt(res['bits_per_message'])}." , f"The bits per party are the bits over the parties, which is {_fmt(res['bits_per_party'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the bits per round times the rounds gives {_fmt(_r5(res['bits_per_round'] * (inp.get('rounds'))))} which is the bit count." 
def alt_agrees(inp, res):
    return abs(_r5(res['bits_per_round'] * (inp.get('rounds'))) - (inp.get('bits'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"bits per round {_fmt(res['bits_per_round'])}", f"bits per message {_fmt(res['bits_per_message'])}", f"bits per party {_fmt(res['bits_per_party'])}", f"messages per round {_fmt(res['messages_per_round'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'parties': rng.randrange(2, 101), 'bits': rng.randrange(1, 100001), 'rounds': rng.randrange(1, 1001), 'messages': rng.randrange(1, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["bits_per_round"] > 800.0:
            over += 1
    return f'100 seeded sets: {over} have a bits per round above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'parties': 4, 'bits': 8000, 'rounds': 10, 'messages': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

