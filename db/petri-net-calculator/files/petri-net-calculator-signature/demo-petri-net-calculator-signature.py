"""Demo program for the Petri Net Calculator Database (petri-net-calculator-signature).
Run: python3 demo-petri-net-calculator-signature.py
The calculator computes from the numbers given.
"""
# petri-net-calculator-signature record 1: What A Petri Net Calculator Is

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
    places = inp.get("places")
    transitions = inp.get("transitions")
    tokens = inp.get("tokens")
    arcs = inp.get("arcs")
    if not _is_whole(places) or places < 1 or places > 1000:
        return {"error": "The place count must be a whole number from one to one thousand."}
    if not _is_whole(transitions) or transitions < 1 or transitions > 1000:
        return {"error": "The transition count must be a whole number from one to one thousand."}
    if not _is_whole(tokens) or tokens < 0 or tokens > 100000:
        return {"error": "The token count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(arcs) or arcs < 1 or arcs > 10000:
        return {"error": "The arc count must be a whole number from one to ten thousand."}
    tokens_per_place = _r5(inp.get("tokens") / inp.get("places") if inp.get("places") > 0 else 0)
    arcs_per_transition = _r5(inp.get("arcs") / inp.get("transitions") if inp.get("transitions") > 0 else 0)
    arcs_per_place = _r5(inp.get("arcs") / inp.get("places") if inp.get("places") > 0 else 0)
    transitions_per_place = _r5(inp.get("transitions") / inp.get("places") if inp.get("places") > 0 else 0)
    return {"places": places, "transitions": transitions, "tokens": tokens, "arcs": arcs, "tokens_per_place": tokens_per_place, "arcs_per_transition": arcs_per_transition, "arcs_per_place": arcs_per_place, "transitions_per_place": transitions_per_place}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('places'))}, {_fmt(inp.get('transitions'))}, {_fmt(inp.get('tokens'))}, and {_fmt(inp.get('arcs'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The tokens per place is {_fmt(res['tokens_per_place'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The tokens per place are the tokens over the places, which is {_fmt(res['tokens_per_place'])}." , f"The arcs per transition are the arcs over the transitions, which is {_fmt(res['arcs_per_transition'])}." , f"The arcs per place are the arcs over the places, which is {_fmt(res['arcs_per_place'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the tokens per place times the places gives {_fmt(_r5(res['tokens_per_place'] * (inp.get('places'))))} which is the token count." 
def alt_agrees(inp, res):
    return abs(_r5(res['tokens_per_place'] * (inp.get('places'))) - (inp.get('tokens'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"tokens per place {_fmt(res['tokens_per_place'])}", f"arcs per transition {_fmt(res['arcs_per_transition'])}", f"arcs per place {_fmt(res['arcs_per_place'])}", f"transitions per place {_fmt(res['transitions_per_place'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'places': rng.randrange(1, 1001), 'transitions': rng.randrange(1, 1001), 'tokens': rng.randrange(0, 100001), 'arcs': rng.randrange(1, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["tokens_per_place"] > 4.0:
            over += 1
    return f'100 seeded sets: {over} have a tokens per place above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'places': 10, 'transitions': 8, 'tokens': 40, 'arcs': 24}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

