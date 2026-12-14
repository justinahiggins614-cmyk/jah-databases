"""Demo program for the DNA Computing Model Generator Database (dna-computing-model-generator-signature).
Run: python3 demo-dna-computing-model-generator-signature.py
The calculator computes from the numbers given.
"""
# dna-computing-model-generator-signature record 1: What An DNA Computing Model Generator Is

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
    strands = inp.get("strands")
    bases = inp.get("bases")
    reactions = inp.get("reactions")
    outputs = inp.get("outputs")
    if not _is_whole(strands) or strands < 2 or strands > 10000:
        return {"error": "The strand count must be a whole number from two to ten thousand."}
    if not _is_whole(bases) or bases < 2 or bases > 1000000:
        return {"error": "The base count must be a whole number from two to one million."}
    if not _is_whole(reactions) or reactions < 2 or reactions > 100000:
        return {"error": "The reaction count must be a whole number from two to one hundred thousand."}
    if not _is_whole(outputs) or outputs < 2 or outputs > 1000:
        return {"error": "The output count must be a whole number from two to one thousand."}
    bases_per_strand = _r5(inp.get("bases") / inp.get("strands") if inp.get("strands") > 0 else 0)
    reactions_per_strand = _r5(inp.get("reactions") / inp.get("strands") if inp.get("strands") > 0 else 0)
    outputs_per_reaction = _r5(inp.get("outputs") / inp.get("reactions") if inp.get("reactions") > 0 else 0)
    total_molecules = _r5(inp.get("strands") + inp.get("bases"))
    return {"strands": strands, "bases": bases, "reactions": reactions, "outputs": outputs, "bases_per_strand": bases_per_strand, "reactions_per_strand": reactions_per_strand, "outputs_per_reaction": outputs_per_reaction, "total_molecules": total_molecules}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('strands'))}, {_fmt(inp.get('bases'))}, {_fmt(inp.get('reactions'))}, and {_fmt(inp.get('outputs'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The bases per strand is {_fmt(res['bases_per_strand'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The bases per strand are the bases over the strands, which is {_fmt(res['bases_per_strand'])}." , f"The reactions per strand are the reactions over the strands, which is {_fmt(res['reactions_per_strand'])}." , f"The outputs per reaction are the outputs over the reactions, which is {_fmt(res['outputs_per_reaction'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the bases per strand times the strands gives {_fmt(_r5(res['bases_per_strand'] * (inp.get('strands'))))} which is the base count." 
def alt_agrees(inp, res):
    return abs(_r5(res['bases_per_strand'] * (inp.get('strands'))) - (inp.get('bases'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"bases per strand {_fmt(res['bases_per_strand'])}", f"reactions per strand {_fmt(res['reactions_per_strand'])}", f"outputs per reaction {_fmt(res['outputs_per_reaction'])}", f"total molecules {_fmt(res['total_molecules'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'strands': rng.randrange(2, 10001), 'bases': rng.randrange(2, 1000001), 'reactions': rng.randrange(2, 100001), 'outputs': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["bases_per_strand"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a bases per strand above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'strands': 100, 'bases': 10000, 'reactions': 500, 'outputs': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

