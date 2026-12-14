"""Demo program for the Model Scaling Calculator Database (model-scaling-calculator-signature).
Run: python3 demo-model-scaling-calculator-signature.py
The calculator computes from the numbers given.
"""
# model-scaling-calculator-signature record 1: What A Model Scaling Calculator Is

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
    # values pass through unchanged so the caller's finite check can
    # refuse them honestly instead of math.floor(inf) raising.
    fv = float(v)
    if not math.isfinite(fv):
        return fv
    r = math.floor(fv * 100000 + 0.5) / 100000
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
    params = inp.get("params_billions")
    tokens = inp.get("tokens_billions")
    if not _is_num(params) or params <= 0 or params > 1000000:
        return {"error": "The parameter count must be a number larger than zero."}
    if not _is_num(tokens) or tokens <= 0 or tokens > 100000000:
        return {"error": "The token count must be a number larger than zero."}
    n_count = params * 1000000000.0
    d_count = tokens * 1000000000.0
    loss = 1.69 + 406.4 / (n_count ** 0.34) + 410.7 / (d_count ** 0.28)
    optimal = params * 20.0
    ratio = tokens / optimal
    if not (math.isfinite(loss) and math.isfinite(optimal) and math.isfinite(ratio)):
        return {"error": "The calculation grew too large to give a finite answer."}
    return {"params_billions": params, "tokens_billions": tokens,
            "loss": _r5(loss), "optimal_tokens_billions": _r5(optimal),
            "data_ratio": _r5(ratio)}

def _inputs_phrase(inp):
    return (f"parameters {_fmt(inp.get('params_billions'))} billions and tokens "
            f"{_fmt(inp.get('tokens_billions'))} billions")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The estimated loss for {_fmt(inp.get('params_billions'))} billion parameters and "
            f"{_fmt(inp.get('tokens_billions'))} billion tokens is {_fmt(res['loss'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    p = inp.get("params_billions")
    t = inp.get("tokens_billions")
    return [f"The parameter count is {_fmt(p)} billions.",
            f"The token count is {_fmt(t)} billions.",
            f"The optimal token count is twenty times the parameters, which is {_fmt(res['optimal_tokens_billions'])} billions.",
            f"The data ratio is the tokens over the optimal tokens, which is {_fmt(res['data_ratio'])}.",
            f"The estimated loss follows the published scaling-law form, which is {_fmt(res['loss'])}."]

def alt_line(inp, res):
    p = inp.get("params_billions")
    t = inp.get("tokens_billions")
    d_count = res["data_ratio"] * res["optimal_tokens_billions"] * 1000000000.0
    n_count = p * 1000000000.0
    loss_alt = 1.69 + 406.4 / (n_count ** 0.34) + 410.7 / (d_count ** 0.28)
    return (f"Work it from the data ratio: the ratio times the optimal tokens gives the tokens "
            f"back, and the loss from those tokens is {_fmt(_r5(loss_alt))}, the same loss.")

def alt_agrees(inp, res):
    p = inp.get("params_billions")
    d_count = res["data_ratio"] * res["optimal_tokens_billions"] * 1000000000.0
    n_count = p * 1000000000.0
    loss_alt = 1.69 + 406.4 / (n_count ** 0.34) + 410.7 / (d_count ** 0.28)
    return abs(_r5(loss_alt) - res["loss"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"estimated loss {_fmt(res['loss'])}",
            f"optimal tokens {_fmt(res['optimal_tokens_billions'])} billions",
            f"data ratio {_fmt(res['data_ratio'])}"]

def seeded_hundred():
    rng = random.Random(7)
    under = 0
    for _ in range(100):
        p = 0.5 + rng.randrange(0, 1750) / 10.0
        t = 10 + rng.randrange(0, 3490)
        n_count = p * 1000000000.0
        d_count = t * 1000000000.0
        loss = 1.69 + 406.4 / (n_count ** 0.34) + 410.7 / (d_count ** 0.28)
        if loss < 2.5:
            under += 1
    return f"100 seeded models: {under} with an estimated loss under 2.5 and {100 - under} at or over it."

inputs = {'params_billions': 7, 'tokens_billions': 1400}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

