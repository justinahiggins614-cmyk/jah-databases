"""Demo program for the Prompt Token Calculator Database (prompt-token-calculator-signature).
Run: python3 demo-prompt-token-calculator-signature.py
The calculator computes from the numbers given.
"""
# prompt-token-calculator-signature record 1: What A Prompt Token Calculator Is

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
        raise ValueError("a value is not finite")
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
def calc_compute(inp):
    text_chars = inp.get("text_chars")
    word_count = inp.get("word_count")
    chars_per_token = inp.get("chars_per_token")
    price_per_1000 = inp.get("price_per_1000")
    if not _is_num(text_chars) or text_chars < 0 or text_chars > 100000000:
        return {"error": 'The text length must be a number zero or larger.'}
    if not _is_num(word_count) or word_count < 0 or word_count > 10000000:
        return {"error": 'The word count must be a number zero or larger.'}
    if not _is_num(chars_per_token) or chars_per_token < 0.5 or chars_per_token > 20:
        return {"error": 'The characters per token must be a number from one half to twenty.'}
    if not _is_num(price_per_1000) or price_per_1000 < 0 or price_per_1000 > 1000:
        return {"error": 'The price per thousand tokens must be a number zero or larger.'}
    tokens_from_chars = text_chars / chars_per_token
    tokens_from_words = word_count * 4.0 / 3.0
    estimated_tokens = (tokens_from_chars + tokens_from_words) / 2.0
    estimated_cost_usd = estimated_tokens / 1000.0 * price_per_1000
    return {"text_chars": text_chars, "word_count": word_count, "chars_per_token": chars_per_token, "price_per_1000": price_per_1000, "tokens_from_chars": _r5(tokens_from_chars), "tokens_from_words": _r5(tokens_from_words), "estimated_tokens": _r5(estimated_tokens), "estimated_cost_usd": _r5(estimated_cost_usd)}

def _inputs_phrase(inp):
    _parts = []
    _parts.append(f"text length {_fmt(inp.get('text_chars'))} characters")
    _parts.append(f"word count {_fmt(inp.get('word_count'))} words")
    _parts.append(f"characters per token {_fmt(inp.get('chars_per_token'))}")
    _parts.append(f"price per thousand tokens {_fmt(inp.get('price_per_1000'))} dollars")
    return ", ".join(_parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"For {_inputs_phrase(inp)}, the estimated tokens is "
            f"{_fmt(res['estimated_tokens'])} tokens.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The inputs are {_inputs_phrase(inp)}.",
            f"The character-based tokens is {_fmt(res['tokens_from_chars'])} tokens.",
            f"The word-based tokens is {_fmt(res['tokens_from_words'])} tokens.",
            f"The estimated tokens is {_fmt(res['estimated_tokens'])} tokens.",
            f"The estimated cost is {_fmt(res['estimated_cost_usd'])} dollars.",
            "All the answers above come from the same inputs."]

def alt_line(inp, res):
    _v = _r5((inp["text_chars"] / inp["chars_per_token"] + inp["word_count"] * 4.0 / 3.0) / 2.0)
    return (f"Work it a second way: the estimate from the two counts is "
            f"{_fmt(_v)} tokens, the same estimated tokens.")

def alt_agrees(inp, res):
    _v = _r5((inp["text_chars"] / inp["chars_per_token"] + inp["word_count"] * 4.0 / 3.0) / 2.0)
    return abs(_v - res['estimated_tokens']) <= 2e-05

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [
        f"character-based tokens {_fmt(res['tokens_from_chars'])} tokens",
        f"word-based tokens {_fmt(res['tokens_from_words'])} tokens",
        f"estimated tokens {_fmt(res['estimated_tokens'])} tokens",
        f"estimated cost {_fmt(res['estimated_cost_usd'])} dollars",
    ]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
            'text_chars': rng.choice([0, 100, 1000, 4000, 10000, 50000]),
            'word_count': rng.choice([0, 100, 500, 2000, 10000]),
            'chars_per_token': rng.choice([1, 2, 4, 5]),
            'price_per_1000': rng.choice([0, 0.001, 0.002, 0.01, 0.1]),
        }
        res = calc_compute(inp)
        if res.get('estimated_tokens') is not None and res['estimated_tokens'] > 1000:
            over += 1
    return f"100 seeded prompt token calculators: {over} with an estimate over one thousand tokens and {100 - over} at or under it."

inputs = {'text_chars': 10000, 'word_count': 2000, 'chars_per_token': 4, 'price_per_1000': 0.002}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

