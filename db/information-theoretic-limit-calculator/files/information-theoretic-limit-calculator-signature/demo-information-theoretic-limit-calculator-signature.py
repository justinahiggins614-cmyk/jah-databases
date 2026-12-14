"""Demo program for the Information-Theoretic Limit Calculator Database (information-theoretic-limit-calculator-signature).
Run: python3 demo-information-theoretic-limit-calculator-signature.py
The calculator computes from the numbers given.
"""
# information-theoretic-limit-calculator-signature record 1: What An Information-Theoretic Limit Calculator Is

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
    messages = inp.get("messages")
    symbols = inp.get("symbols")
    channels = inp.get("channels")
    codes = inp.get("codes")
    if not _is_whole(messages) or messages < 2 or messages > 100000:
        return {"error": "The message count must be a whole number from two to one hundred thousand."}
    if not _is_whole(symbols) or symbols < 2 or symbols > 1000000:
        return {"error": "The symbol count must be a whole number from two to one million."}
    if not _is_whole(channels) or channels < 2 or channels > 1000:
        return {"error": "The channel count must be a whole number from two to one thousand."}
    if not _is_whole(codes) or codes < 2 or codes > 10000:
        return {"error": "The code count must be a whole number from two to ten thousand."}
    symbols_per_message = _r5(inp.get("symbols") / inp.get("messages") if inp.get("messages") > 0 else 0)
    codes_per_channel = _r5(inp.get("codes") / inp.get("channels") if inp.get("channels") > 0 else 0)
    messages_per_channel = _r5(inp.get("messages") / inp.get("channels") if inp.get("channels") > 0 else 0)
    total_units = _r5(inp.get("symbols") + inp.get("codes"))
    return {"messages": messages, "symbols": symbols, "channels": channels, "codes": codes, "symbols_per_message": symbols_per_message, "codes_per_channel": codes_per_channel, "messages_per_channel": messages_per_channel, "total_units": total_units}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('messages'))}, {_fmt(inp.get('symbols'))}, {_fmt(inp.get('channels'))}, and {_fmt(inp.get('codes'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The symbols per message is {_fmt(res['symbols_per_message'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The symbols per message are the symbols over the messages, which is {_fmt(res['symbols_per_message'])}." , f"The codes per channel are the codes over the channels, which is {_fmt(res['codes_per_channel'])}." , f"The messages per channel are the messages over the channels, which is {_fmt(res['messages_per_channel'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the symbols per message times the messages gives {_fmt(_r5(res['symbols_per_message'] * (inp.get('messages'))))} which is the symbol count." 
def alt_agrees(inp, res):
    return abs(_r5(res['symbols_per_message'] * (inp.get('messages'))) - (inp.get('symbols'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"symbols per message {_fmt(res['symbols_per_message'])}", f"codes per channel {_fmt(res['codes_per_channel'])}", f"messages per channel {_fmt(res['messages_per_channel'])}", f"total units {_fmt(res['total_units'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'messages': rng.randrange(2, 100001), 'symbols': rng.randrange(2, 1000001), 'channels': rng.randrange(2, 1001), 'codes': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["symbols_per_message"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a symbols per message above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'messages': 1000, 'symbols': 10000, 'channels': 10, 'codes': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

