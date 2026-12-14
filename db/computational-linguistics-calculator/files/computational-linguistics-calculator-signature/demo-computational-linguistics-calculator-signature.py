"""Demo program for the Computational Linguistics Calculator Database (computational-linguistics-calculator-signature).
Run: python3 demo-computational-linguistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# computational-linguistics-calculator-signature record 1: What A Computational Linguistics Calculator Is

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
    sentences = inp.get("sentences")
    if not _is_whole(sentences) or sentences < 1 or sentences > 10000:
        return {"error": "The sentences must be a whole number from one to ten thousand."}
    tokens = inp.get("tokens")
    if not _is_whole(tokens) or tokens < 1 or tokens > 1000000:
        return {"error": "The tokens must be a whole number from one to one million."}
    types = inp.get("types")
    if not _is_whole(types) or types < 1 or types > 100000:
        return {"error": "The types must be a whole number from one to one hundred thousand."}
    if types > tokens:
        return {"error": "The types must not exceed the tokens."}
    tps = _r5(tokens / sentences)
    ttr = _r5(types / tokens)
    repeated = _r5(tokens - types)
    types_ps = _r5(types / sentences)
    return {"sentences": int(sentences), "tokens": int(tokens), "types": int(types), "tokens_per_sentence": tps, "type_token_ratio": ttr, "repeated_tokens": repeated, "types_per_sentence": types_ps}
def _inputs_phrase(inp):
    return f"a text of {_fmt(inp.get('sentences'))} sentences with {_fmt(inp.get('tokens'))} tokens and {_fmt(inp.get('types'))} types" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The type token ratio is {_fmt(inp.get('types'))} over {_fmt(inp.get('tokens'))}, which is {_fmt(res['type_token_ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The tokens per sentence are {_fmt(inp.get('tokens'))} over {_fmt(inp.get('sentences'))}, which is {_fmt(res['tokens_per_sentence'])}." , f"The type token ratio is {_fmt(inp.get('types'))} over {_fmt(inp.get('tokens'))}, which is {_fmt(res['type_token_ratio'])}." , f"The repeated tokens are {_fmt(inp.get('tokens'))} minus {_fmt(inp.get('types'))}, which is {_fmt(res['repeated_tokens'])}." ]
def alt_line(inp, res):
    return f"Check the tokens the other way: the repeated tokens plus the types are {_fmt(_r5(res['repeated_tokens'] + res['types']))}, which is the tokens." 
def alt_agrees(inp, res):
    return abs((res["repeated_tokens"] + res["types"]) - res["tokens"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"tokens per sentence {_fmt(res['tokens_per_sentence'])}", f"type token ratio {_fmt(res['type_token_ratio'])}", f"repeated tokens {_fmt(res['repeated_tokens'])}", f"types per sentence {_fmt(res['types_per_sentence'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(1, 1000001)
        y = rng.randrange(1, min(t, 100000) + 1)
        if y / t < 0.2:
            over += 1
    return f'100 seeded texts: {over} with a type token ratio under one fifth and {100 - over} at or over it.'

inputs = {'sentences': 200, 'tokens': 4000, 'types': 800}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

