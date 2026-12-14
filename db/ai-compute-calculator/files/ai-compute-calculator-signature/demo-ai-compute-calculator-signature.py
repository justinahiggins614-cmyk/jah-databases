"""Demo program for the AI Compute Calculator Database (ai-compute-calculator-signature).
Run: python3 demo-ai-compute-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-compute-calculator-signature record 1: What An AI Compute Calculator Is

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

def _snap(v):
    # Snap a value within 1e-9 relative of a whole number to that whole
    # number (one-ulp log divergence between Python and Node, e.g. an
    # entropy of exactly one bit, must not straddle a rounding boundary).
    r = round(float(v))
    if abs(float(v) - r) <= 1e-9 * max(1.0, abs(r)):
        return float(r)
    return float(v)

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

def segments(res):
    out = []
    for label, key, unit in SEGMENTS:
        s = label + " " + _fmt(res[key])
        if unit:
            s += " " + unit
        out.append(s)
    return out

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return _describe(inp) + ", gives " + ", ".join(segments(res)) + "."

def reject_line(inp, res):
    return _describe(inp) + ", is rejected: " + res["error"]

def focus_value(res, key):
    return _fmt(res.get(key))

def _seeded100(make_inputs, check, label, over_phrase, under_phrase):
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = make_inputs(rng)
        res = calc_compute(inp)
        if "error" not in res and check(inp, res):
            over += 1
    return f"100 seeded {label}: {over} {over_phrase} and {100 - over} {under_phrase}."


SEGMENTS = [("total", "total_petaflops", "petaflops"),
            ("flops per token", "flops_per_token_billions", "billion"),
            ("training time", "training_time_hours", "hours")]

def _describe(inp):
    return ("A model of " + _fmt(inp.get("parameters_billions")) +
            " billion parameters trained on " + _fmt(inp.get("tokens_millions")) +
            " million tokens, on " + _fmt(inp.get("num_gpus")) +
            " processors at " + _fmt(inp.get("gpu_tflops")) + " teraflops each")

def calc_compute(inp):
    params = inp.get("parameters_billions")
    tokens = inp.get("tokens_millions")
    tflops = inp.get("gpu_tflops")
    gpus = inp.get("num_gpus")
    if not _is_num(params) or params < 0:
        return {"error": "The parameters must be a number zero or larger."}
    if not _is_num(tokens) or tokens < 0:
        return {"error": "The tokens must be a number zero or larger."}
    if not _is_num(tflops) or tflops <= 0:
        return {"error": "The teraflops per processor must be a number larger than zero."}
    if not _is_whole(gpus) or gpus < 1:
        return {"error": "The processor count must be a whole number of one or more."}
    total_pf = 6.0 * params * tokens
    per_token = 6.0 * params
    time_h = total_pf * 1000.0 / (gpus * tflops * 3600.0)
    return {"parameters_billions": params, "tokens_millions": tokens,
            "gpu_tflops": tflops, "num_gpus": gpus,
            "total_petaflops": _r5(total_pf),
            "flops_per_token_billions": _r5(per_token),
            "training_time_hours": _r5(time_h)}

def record_equation(inp, res):
    return ("The total petaflops are six times the parameters in billions times the tokens in millions: six times " +
            _fmt(res["parameters_billions"]) + " times " + _fmt(res["tokens_millions"]) +
            ", is " + _fmt(res["total_petaflops"]) + " petaflops.")

def step_lines(inp, res):
    return ["A model of 7 billion parameters trained on 1000 million tokens needs six times 7 times 1000 petaflops, which is 42000.",
            "The flops per token are six times 7, which is 42 billion.",
            "The processors give 8 times 100 teraflops, which is 800 teraflops, or 800000 billions of flops per second.",
            "The training time is 42000 times 1000, over 8 times 100 times 3600, which is 14.58333 hours."]

def alt_line(inp, res):
    return ("The training time times the processors times the teraflops times three thousand and six hundred, over one thousand, is " +
            _fmt(res["training_time_hours"] * res["num_gpus"] * res["gpu_tflops"] * 3600.0 / 1000.0) +
            " petaflops, the same total.")

def alt_agrees(inp, res):
    return abs(res["training_time_hours"] * res["num_gpus"] * res["gpu_tflops"] * 3600.0 / 1000.0 - res["total_petaflops"]) <= 1.0

def seeded_hundred():
    return _seeded100(
        lambda rng: {"parameters_billions": rng.choice([1, 7, 13, 70, 175]),
                     "tokens_millions": rng.choice([100, 1000, 10000, 50000]),
                     "gpu_tflops": rng.choice([100, 300, 500, 1000]),
                     "num_gpus": rng.choice([1, 8, 16, 32, 64])},
        lambda inp, res: res["total_petaflops"] > 1000,
        "models", "with a total over one thousand petaflops", "at or under it")

inputs = {'parameters_billions': 7, 'tokens_millions': 1000, 'gpu_tflops': 100, 'num_gpus': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

