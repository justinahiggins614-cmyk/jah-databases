"""Demo program for the Randomized Trial Calculator Database (randomized-trial-calculator-signature).
Run: python3 demo-randomized-trial-calculator-signature.py
The calculator computes from the numbers given.
"""
# randomized-trial-calculator-signature record 1: What A Randomized Trial Calculator Is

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
    total = inp.get("total_participants")
    arms = inp.get("arms")
    block = inp.get("block_size")
    if not _is_whole(total) or total < 1 or total > 100000:
        return {"error": "The total participants must be a whole number from one to one hundred thousand."}
    if not _is_whole(arms) or arms < 2 or arms > 10:
        return {"error": "The arms must be a whole number from two to ten."}
    if not _is_whole(block) or block < 2 or block > 100:
        return {"error": "The block size must be a whole number from two to one hundred."}
    per_arm = _r5(total / arms)
    blocks = _r5(total / block)
    per_block = _r5(block / arms)
    rem = total % arms
    return {"total_participants": int(total), "arms": int(arms),
            "block_size": int(block), "per_arm": per_arm, "blocks": blocks,
            "per_block_per_arm": per_block, "remainder": rem}
def _inputs_phrase(inp):
    return f"a trial of {_fmt(inp.get('total_participants'))} participants in {_fmt(inp.get('arms'))} arms with blocks of {_fmt(inp.get('block_size'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The per-arm count is {_fmt(inp.get('total_participants'))} over {_fmt(inp.get('arms'))}, which is {_fmt(res['per_arm'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The per-arm count is {_fmt(inp.get('total_participants'))} over {_fmt(inp.get('arms'))}, which is {_fmt(res['per_arm'])}." , f"The blocks are {_fmt(inp.get('total_participants'))} over {_fmt(inp.get('block_size'))}, which is {_fmt(res['blocks'])}." , f"The per-block count is {_fmt(inp.get('block_size'))} over {_fmt(inp.get('arms'))}, which is {_fmt(res['per_block_per_arm'])}." ]
def alt_line(inp, res):
    return f"Check the blocks the other way: the blocks times the block size is {_fmt(_r5(res['blocks'] * res['block_size']))}, near the total participants." 
def alt_agrees(inp, res):
    return abs(res["blocks"] * res["block_size"] - res["total_participants"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"per-arm count {_fmt(res['per_arm'])}", f"blocks {_fmt(res['blocks'])}", f"per-block count {_fmt(res['per_block_per_arm'])}", f"remainder {_fmt(res['remainder'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(1, 100001)
        a = rng.randrange(2, 11)
        if t % a == 0:
            over += 1
    return f'100 seeded trials: {over} split evenly across arms and {100 - over} with a remainder.'

inputs = {'total_participants': 120, 'arms': 4, 'block_size': 12}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

