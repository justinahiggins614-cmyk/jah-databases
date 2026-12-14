"""Demo program for the Generation Ship Systems Calculator Database (generation-ship-systems-calculator-signature).
Run: python3 demo-generation-ship-systems-calculator-signature.py
The calculator computes from the numbers given.
"""
# generation-ship-systems-calculator-signature record 1: What A Generation Ship Systems Calculator Is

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
    decks = inp.get("decks")
    crew = inp.get("crew")
    generations = inp.get("generations")
    supplies = inp.get("supplies")
    if not _is_whole(decks) or decks < 2 or decks > 1000:
        return {"error": "The deck count must be a whole number from two to one thousand."}
    if not _is_whole(crew) or crew < 2 or crew > 100000:
        return {"error": "The crew count must be a whole number from two to one hundred thousand."}
    if not _is_whole(generations) or generations < 2 or generations > 100:
        return {"error": "The generation count must be a whole number from two to one hundred."}
    if not _is_whole(supplies) or supplies < 2 or supplies > 1000000:
        return {"error": "The supply count must be a whole number from two to one million."}
    crew_per_deck = _r5(inp.get("crew") / inp.get("decks") if inp.get("decks") > 0 else 0)
    generations_per_deck = _r5(inp.get("generations") / inp.get("decks") if inp.get("decks") > 0 else 0)
    supplies_per_crew = _r5(inp.get("supplies") / inp.get("crew") if inp.get("crew") > 0 else 0)
    total_stock = _r5(inp.get("supplies") + inp.get("crew"))
    return {"decks": decks, "crew": crew, "generations": generations, "supplies": supplies, "crew_per_deck": crew_per_deck, "generations_per_deck": generations_per_deck, "supplies_per_crew": supplies_per_crew, "total_stock": total_stock}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('decks'))}, {_fmt(inp.get('crew'))}, {_fmt(inp.get('generations'))}, and {_fmt(inp.get('supplies'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The crew per deck is {_fmt(res['crew_per_deck'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The crew per deck are the crew over the decks, which is {_fmt(res['crew_per_deck'])}." , f"The generations per deck are the generations over the decks, which is {_fmt(res['generations_per_deck'])}." , f"The supplies per crew are the supplies over the crew, which is {_fmt(res['supplies_per_crew'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the crew per deck times the decks gives {_fmt(_r5(res['crew_per_deck'] * (inp.get('decks'))))} which is the crew count." 
def alt_agrees(inp, res):
    return abs(_r5(res['crew_per_deck'] * (inp.get('decks'))) - (inp.get('crew'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"crew per deck {_fmt(res['crew_per_deck'])}", f"generations per deck {_fmt(res['generations_per_deck'])}", f"supplies per crew {_fmt(res['supplies_per_crew'])}", f"total stock {_fmt(res['total_stock'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'decks': rng.randrange(2, 1001), 'crew': rng.randrange(2, 100001), 'generations': rng.randrange(2, 101), 'supplies': rng.randrange(2, 1000001)}
        res = calc_compute(vs)
        if "error" not in res and res["crew_per_deck"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a crew per deck above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'decks': 10, 'crew': 1000, 'generations': 20, 'supplies': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

