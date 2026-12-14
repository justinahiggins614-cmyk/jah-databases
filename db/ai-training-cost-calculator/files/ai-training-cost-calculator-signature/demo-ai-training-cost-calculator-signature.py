"""Demo program for the AI Training Cost Calculator Database (ai-training-cost-calculator-signature).
Run: python3 demo-ai-training-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-training-cost-calculator-signature record 1: What An AI Training Cost Calculator Is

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
    v = inp.get("flops_petaflops")
    if not _is_num(v) or v < 0 or v > 10000000:
        return {"error": "The training work must be a number zero or larger."}
    flops_petaflops = v
    v = inp.get("gpu_throughput_tflops")
    if not _is_num(v) or v < 1e-06 or v > 10000:
        return {"error": "The throughput must be a number larger than zero."}
    gpu_throughput_tflops = v
    v = inp.get("gpu_count")
    if not _is_whole(v) or v < 1 or v > 100000:
        return {"error": "The processor count must be a whole number from one to one hundred thousand."}
    gpu_count = int(v)
    v = inp.get("gpu_price_per_hour")
    if not _is_num(v) or v < 0 or v > 10000:
        return {"error": "The price per hour must be a number zero or larger."}
    gpu_price_per_hour = v

    training_hours = flops_petaflops / (gpu_throughput_tflops * gpu_count * 3.6)
    total_gpu_hours = training_hours * gpu_count
    total_cost_usd = total_gpu_hours * gpu_price_per_hour

    res = {"flops_petaflops": flops_petaflops, "gpu_throughput_tflops": gpu_throughput_tflops, "gpu_count": gpu_count, "gpu_price_per_hour": gpu_price_per_hour}
    res["training_hours"] = _r5(training_hours)
    res["total_gpu_hours"] = _r5(total_gpu_hours)
    res["total_cost_usd"] = _r5(total_cost_usd)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("training work " + _fmt(res["flops_petaflops"]) + " petaflops")
    parts.append("throughput " + _fmt(res["gpu_throughput_tflops"]) + " teraflops")
    parts.append("processor count " + _fmt(res["gpu_count"]) + " processors")
    parts.append("price per hour " + _fmt(res["gpu_price_per_hour"]) + " dollars")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("training work " + _fmt(inp.get("flops_petaflops")) + " petaflops")
    parts.append("throughput " + _fmt(inp.get("gpu_throughput_tflops")) + " teraflops")
    parts.append("processor count " + _fmt(inp.get("gpu_count")) + " processors")
    parts.append("price per hour " + _fmt(inp.get("gpu_price_per_hour")) + " dollars")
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
    return [f"training time {_fmt(res['training_hours'])} hours", f"total processor hours {_fmt(res['total_gpu_hours'])} processor-hours", f"total cost {_fmt(res['total_cost_usd'])} dollars"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["training_hours"] > 5:
            over += 1
    return f"100 seeded training costs: {over} with training time over 5 and {100 - over} at or under it."

TABLES = {'flops_petaflops': [0, 3600, 7200, 36000, 360000], 'gpu_throughput_tflops': [50, 100, 200], 'gpu_count': [1, 10, 100], 'gpu_price_per_hour': [0, 1, 2, 3, 5]}

inputs = {'flops_petaflops': 36000, 'gpu_throughput_tflops': 100, 'gpu_count': 10, 'gpu_price_per_hour': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

