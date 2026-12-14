"""Demo program for the AI Scaling Calculator Database (ai-scaling-calculator-signature).
Run: python3 demo-ai-scaling-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-scaling-calculator-signature record 1: What An AI Scaling Calculator Is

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
    v = inp.get("params_billions")
    if not _is_num(v) or v < 1e-06 or v > 1000000:
        return {"error": "The parameter count must be a number larger than zero."}
    params_billions = v
    v = inp.get("tokens_billions")
    if not _is_num(v) or v < 1e-06 or v > 100000000:
        return {"error": "The token count must be a number larger than zero."}
    tokens_billions = v

    n_count = params_billions * 1000000000.0
    d_count = tokens_billions * 1000000000.0
    loss = 1.69 + 406.4 / (n_count ** 0.34) + 410.7 / (d_count ** 0.28)
    optimal_tokens_billions = params_billions * 20.0
    data_ratio = tokens_billions / optimal_tokens_billions

    res = {"params_billions": params_billions, "tokens_billions": tokens_billions}
    res["loss"] = _r5(loss)
    res["optimal_tokens_billions"] = _r5(optimal_tokens_billions)
    res["data_ratio"] = _r5(data_ratio)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("parameter count " + _fmt(res["params_billions"]) + " billions of parameters")
    parts.append("token count " + _fmt(res["tokens_billions"]) + " billions of tokens")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("parameter count " + _fmt(inp.get("params_billions")) + " billions of parameters")
    parts.append("token count " + _fmt(inp.get("tokens_billions")) + " billions of tokens")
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
    return [f"estimated loss {_fmt(res['loss'])} loss units", f"optimal tokens {_fmt(res['optimal_tokens_billions'])} billions of tokens", f"data ratio {_fmt(res['data_ratio'])} ratio"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["loss"] > 2.2:
            over += 1
    return f"100 seeded scaling laws: {over} with estimated loss over 2.2 and {100 - over} at or under it."

TABLES = {'params_billions': [0.5, 1, 7, 13, 70, 175], 'tokens_billions': [10, 20, 140, 260, 1400, 3500]}

inputs = {'params_billions': 7, 'tokens_billions': 1400}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

