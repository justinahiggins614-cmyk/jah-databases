"""Demo program for the Word Math to Code Calculator Database (word-math-to-code-calculator-signature).
Run: python3 demo-word-math-to-code-calculator-signature.py
The calculator computes from the numbers given.
"""
# word-math-to-code-calculator-signature record 1: What A Word Math to Code Calculator Is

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
    wor = inp.get("words")
    num = inp.get("numbers")
    lin = inp.get("lines")
    if not _is_whole(wor) or wor < 10 or wor > 1000:
        return {"error": "The words must be a whole number from ten to one thousand."}
    if not _is_whole(num) or num < 1 or num > 100:
        return {"error": "The numbers must be a whole number from one to one hundred."}
    if not _is_whole(lin) or lin < 10 or lin > 500:
        return {"error": "The lines must be a whole number from ten to five hundred."}
    tokens = wor + num
    per_line = _r5(tokens / lin)
    per_word = _r5(num / wor)
    chars = wor * 5 + num * 2 + lin * 10
    return {"words": wor, "numbers": num, "lines": lin,
            "tokens": tokens, "tokens_per_line": per_line,
            "numbers_per_word": per_word, "total_chars_proxy": chars}
def _inputs_phrase(inp):
    return f"a text of {_fmt(inp.get('words'))} words with {_fmt(inp.get('numbers'))} numbers over {_fmt(inp.get('lines'))} lines" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The tokens are {_fmt(inp.get('words'))} plus {_fmt(inp.get('numbers'))}, which is {_fmt(res['tokens'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The tokens are {_fmt(inp.get('words'))} plus {_fmt(inp.get('numbers'))}, which is {_fmt(res['tokens'])}." , f"The tokens per line are {_fmt(res['tokens'])} over {_fmt(inp.get('lines'))}, which is {_fmt(res['tokens_per_line'])}." , f"The total characters proxy is {_fmt(inp.get('words'))} times five plus {_fmt(inp.get('numbers'))} times two plus {_fmt(inp.get('lines'))} times ten, which is {_fmt(res['total_chars_proxy'])}." ]
def alt_line(inp, res):
    return f"Check the tokens the other way: the tokens per line times the lines are {_fmt(_r5(res['tokens_per_line'] * res['lines']))}, which is the tokens." 
def alt_agrees(inp, res):
    return abs(res["tokens"] - res["tokens_per_line"] * res["lines"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"tokens {_fmt(res['tokens'])}", f"tokens per line {_fmt(res['tokens_per_line'])}", f"numbers per word {_fmt(res['numbers_per_word'])}", f"total characters proxy {_fmt(res['total_chars_proxy'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"words": rng.randrange(10, 1001), "numbers": rng.randrange(1, 101), "lines": rng.randrange(10, 501)}
        res = calc_compute(inp)
        if res["tokens"] > 100:
            over += 1
    return f'100 seeded word math to code calculators: {over} over one hundred tokens in total and {100 - over} at or under one hundred tokens in total.'

inputs = {'words': 100, 'numbers': 20, 'lines': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

