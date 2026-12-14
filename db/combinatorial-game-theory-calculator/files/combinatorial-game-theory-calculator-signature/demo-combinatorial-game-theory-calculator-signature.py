"""Demo program for the Combinatorial Game Theory Calculator Database (combinatorial-game-theory-calculator-signature).
Run: python3 demo-combinatorial-game-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# combinatorial-game-theory-calculator-signature record 1: What A Combinatorial Game Theory Calculator Is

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
    heap = inp.get('heap')
    if not _is_whole(heap) or heap < 1 or heap > 1000:
        return {"error": 'The heap must be a whole number from one to one thousand.'}
    piles = inp.get('piles')
    if not _is_whole(piles) or piles < 1 or piles > 100:
        return {"error": 'The piles must be a whole number from one to one hundred.'}
    moves = inp.get('moves')
    if not _is_whole(moves) or moves < 2 or moves > 100:
        return {"error": 'The moves must be a whole number from two to one hundred.'}
    nim = heap ^ piles ^ moves
    grundy = heap % (moves + 1)
    total = heap * piles
    winning = 1 if nim != 0 else 0
    return {"heap": int(heap), "piles": int(piles),
            "moves": int(moves), "nim_sum": nim,
            "grundy_number": grundy, "total_stones": total,
            "winning_position": winning}
def _inputs_phrase(inp):
    return f"a combinatorial game of heap {_fmt(inp.get('heap'))}, {_fmt(inp.get('piles'))} piles, and {_fmt(inp.get('moves'))} moves" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The nim sum is the xor of the heap, the piles, and the moves, which is {_fmt(res['nim_sum'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The nim sum is the xor of {_fmt(inp.get('heap'))}, {_fmt(inp.get('piles'))}, and {_fmt(inp.get('moves'))}, which is {_fmt(res['nim_sum'])}." , f"The grundy number is {_fmt(inp.get('heap'))} modulo {_fmt(inp.get('moves') + 1)}, which is {_fmt(res['grundy_number'])}." , f"The total stones are {_fmt(inp.get('heap'))} times {_fmt(inp.get('piles'))}, which is {_fmt(res['total_stones'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the total stones over the piles is {_fmt(_r5(res['total_stones'] / res['piles']))}, which is the heap." 
def alt_agrees(inp, res):
    return abs(res["total_stones"] / res["piles"] - res["heap"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"nim sum {_fmt(res['nim_sum'])}", f"grundy number {_fmt(res['grundy_number'])}", f"total stones {_fmt(res['total_stones'])}", f"winning position {_fmt(res['winning_position'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        heap = rng.randrange(1, 1001)
        piles = rng.randrange(1, 101)
        moves = rng.randrange(2, 101)
        r = calc_compute(dict(heap=heap, piles=piles, moves=moves))
        if r.get('nim_sum', 0) > 12:
            over += 1
    return f'100 seeded combinatorial Game Theory Calculators: {over} with a nim sum over {_fmt(12)} and {100 - over} at or under it.'

inputs = {'heap': 12, 'piles': 4, 'moves': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

