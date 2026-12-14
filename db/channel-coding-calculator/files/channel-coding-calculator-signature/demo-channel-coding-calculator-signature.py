"""Demo program for the Channel Coding Calculator Database (channel-coding-calculator-signature).
Run: python3 demo-channel-coding-calculator-signature.py
The calculator computes from the numbers given.
"""
# channel-coding-calculator-signature record 1: What A Channel Coding Calculator Is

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
    data = inp.get("data_bits")
    parity = inp.get("parity_bits")
    errors = inp.get("error_blocks")
    blocks = inp.get("total_blocks")
    if not _is_whole(data) or data < 1 or data > 1000000:
        return {"error": "The data bits must be a whole number from one to one million."}
    if not _is_whole(parity) or parity < 0 or parity > 1000000:
        return {"error": "The parity bits must be a whole number from zero to one million."}
    if not _is_whole(blocks) or blocks < 1 or blocks > 1000000:
        return {"error": "The total blocks must be a whole number from one to one million."}
    if not _is_whole(errors) or errors < 0 or errors > blocks:
        return {"error": "The errored blocks must be a whole number from zero to the total blocks."}
    total = _r5(data + parity)
    rate = _r5(data / total)
    overhead = _r5(parity / total * 100)
    ber = _r5(errors / blocks)
    return {"data_bits": int(data), "parity_bits": int(parity),
            "error_blocks": int(errors), "total_blocks": int(blocks),
            "total_bits": total, "code_rate": rate,
            "overhead_pct": overhead, "block_error_rate": ber}
def _inputs_phrase(inp):
    return f"a code of {_fmt(inp.get('data_bits'))} data bits with {_fmt(inp.get('parity_bits'))} parity bits, {_fmt(inp.get('error_blocks'))} errored blocks out of {_fmt(inp.get('total_blocks'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total bits are {_fmt(inp.get('data_bits'))} plus {_fmt(inp.get('parity_bits'))}, which is {_fmt(res['total_bits'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total bits are {_fmt(inp.get('data_bits'))} plus {_fmt(inp.get('parity_bits'))}, which is {_fmt(res['total_bits'])}." , f"The code rate is {_fmt(inp.get('data_bits'))} over {_fmt(res['total_bits'])}, which is {_fmt(res['code_rate'])}." , f"The overhead is {_fmt(inp.get('parity_bits'))} over {_fmt(res['total_bits'])} times one hundred, which is {_fmt(res['overhead_pct'])}." ]
def alt_line(inp, res):
    return f"Check the rate the other way: the code rate plus the overhead over one hundred is {_fmt(_r5(res['code_rate'] + res['overhead_pct'] / 100))}, which is one." 
def alt_agrees(inp, res):
    return abs((res["code_rate"] + res["overhead_pct"] / 100) - 1) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total bits {_fmt(res['total_bits'])}", f"code rate {_fmt(res['code_rate'])}", f"overhead {_fmt(res['overhead_pct'])}", f"block error rate {_fmt(res['block_error_rate'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(1, 1000001)
        p = rng.randrange(0, 1000001)
        if d / (d + p) < 0.8:
            over += 1
    return f'100 seeded codes: {over} with a code rate under four fifths and {100 - over} at or over it.'

inputs = {'data_bits': 1000, 'parity_bits': 250, 'error_blocks': 4, 'total_blocks': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

