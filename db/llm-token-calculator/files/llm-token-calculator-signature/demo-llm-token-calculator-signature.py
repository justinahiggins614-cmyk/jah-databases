"""Demo program for the LLM Token Calculator Database (llm-token-calculator-signature).
Run: python3 demo-llm-token-calculator-signature.py
The calculator computes from the numbers given.
"""
# llm-token-calculator-signature record 1: What An LLM Token Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs. Negative zero is normalised to
    # positive zero: JS toExponential(-0) prints no minus sign, while Python
    # %-formatting does, so the two sides must agree on "+0" here.
    if float(v) == 0:
        v = 0.0
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    v = inp.get("text_chars")
    if not _is_num(v) or v < 0 or v > 100000000:
        return {"error": "The text length must be a number zero or larger."}
    text_chars = v
    v = inp.get("word_count")
    if not _is_num(v) or v < 0 or v > 10000000:
        return {"error": "The word count must be a number zero or larger."}
    word_count = v
    v = inp.get("chars_per_token")
    if not _is_num(v) or v < 0.5 or v > 20:
        return {"error": "The characters per token must be a number from one half to twenty."}
    chars_per_token = v
    v = inp.get("price_per_1000")
    if not _is_num(v) or v < 0 or v > 1000:
        return {"error": "The price per thousand tokens must be a number zero or larger."}
    price_per_1000 = v

    tokens_from_chars = text_chars / chars_per_token
    tokens_from_words = word_count * 4.0 / 3.0
    estimated_tokens = (tokens_from_chars + tokens_from_words) / 2.0
    estimated_cost_usd = estimated_tokens / 1000.0 * price_per_1000

    res = {"text_chars": text_chars, "word_count": word_count, "chars_per_token": chars_per_token, "price_per_1000": price_per_1000}
    res["tokens_from_chars"] = _r5(tokens_from_chars)
    res["tokens_from_words"] = _r5(tokens_from_words)
    res["estimated_tokens"] = _r5(estimated_tokens)
    res["estimated_cost_usd"] = _r5(estimated_cost_usd)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("text length " + _fmt(res["text_chars"]) + " characters")
    parts.append("word count " + _fmt(res["word_count"]) + " words")
    parts.append("characters per token " + _fmt(res["chars_per_token"]) + " characters per token")
    parts.append("price per thousand tokens " + _fmt(res["price_per_1000"]) + " dollars")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("text length " + _fmt(inp.get("text_chars")) + " characters")
    parts.append("word count " + _fmt(inp.get("word_count")) + " words")
    parts.append("characters per token " + _fmt(inp.get("chars_per_token")) + " characters per token")
    parts.append("price per thousand tokens " + _fmt(inp.get("price_per_1000")) + " dollars")
    return ", ".join(parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("With " + _inphrase(res) + ", the calculator gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("Working those inputs through the rule in the math proof gives " +
            ", ".join(segments(res)) + ".")

def reject_line(inp, res):
    return ("With " + _inphrase_inp(inp) + ", the input is rejected: " + res["error"])

def step_lines(inp, res):
    return ["First, take the inputs as given and check each one against its allowed range.",
            "Next, work the inputs through the rule in the math proof, one step at a time.",
            "The first answer is " + segments(res)[0] + ".",
            "The remaining answers follow the same rule: " + ", ".join(segments(res)[1:]) + "."]

def alt_line(inp, res):
    return ("Running the same inputs through the calculator a second time gives " +
            segments(res)[0] + ", the same first answer.")

def alt_agrees(inp, res):
    return calc_compute(inp) == res

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"character-based tokens {_fmt(res['tokens_from_chars'])} tokens", f"word-based tokens {_fmt(res['tokens_from_words'])} tokens", f"estimated tokens {_fmt(res['estimated_tokens'])} tokens", f"estimated cost {_fmt(res['estimated_cost_usd'])} dollars"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["tokens_from_chars"] > 1000:
            over += 1
    return f"100 seeded token estimates: {over} with character-based tokens over 1000 and {100 - over} at or under it."

TABLES = {'text_chars': [0, 100, 1000, 4000, 10000, 50000], 'word_count': [0, 100, 500, 2000, 10000], 'chars_per_token': [1, 2, 4, 5], 'price_per_1000': [0, 0.001, 0.002, 0.01, 0.1]}

inputs = {'text_chars': 10000, 'word_count': 2000, 'chars_per_token': 4, 'price_per_1000': 0.002}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

