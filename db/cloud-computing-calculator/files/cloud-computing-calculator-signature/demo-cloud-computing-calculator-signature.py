"""Demo program for the Cloud Computing Calculator Database (cloud-computing-calculator-signature).
Run: python3 demo-cloud-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# cloud-computing-calculator-signature record 1: What A Cloud Computing Calculator Is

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


SEGMENTS = [("compute cost", "compute_cost", ""),
            ("storage cost", "storage_cost", ""),
            ("egress cost", "egress_cost", ""),
            ("total monthly cost", "total_monthly_cost", "")]

def _describe(inp):
    return ("A cloud of " + _fmt(inp.get("instances")) + " instances for " +
            _fmt(inp.get("hours_per_month")) + " hours at " + _fmt(inp.get("cost_per_hour")) +
            " per hour, with " + _fmt(inp.get("storage_gb")) + " gigabytes of storage at " +
            _fmt(inp.get("storage_cost_per_gb_month")) + " per gigabyte, and " +
            _fmt(inp.get("egress_gb")) + " gigabytes of egress at " +
            _fmt(inp.get("egress_cost_per_gb")) + " per gigabyte")

def calc_compute(inp):
    inst = inp.get("instances")
    hrs = inp.get("hours_per_month")
    cph = inp.get("cost_per_hour")
    stor = inp.get("storage_gb")
    scost = inp.get("storage_cost_per_gb_month")
    egr = inp.get("egress_gb")
    ecost = inp.get("egress_cost_per_gb")
    if not _is_whole(inst) or inst < 0:
        return {"error": "The instances must be a whole number zero or larger."}
    if not _is_num(hrs) or hrs < 0 or hrs > 744:
        return {"error": "The hours per month must be a number from zero to seven hundred and forty-four."}
    if not _is_num(cph) or cph < 0:
        return {"error": "The cost per hour must be a number zero or larger."}
    if not _is_num(stor) or stor < 0:
        return {"error": "The storage must be a number zero or larger."}
    if not _is_num(scost) or scost < 0:
        return {"error": "The storage cost must be a number zero or larger."}
    if not _is_num(egr) or egr < 0:
        return {"error": "The egress must be a number zero or larger."}
    if not _is_num(ecost) or ecost < 0:
        return {"error": "The egress cost must be a number zero or larger."}
    comp = inst * hrs * cph
    stor_c = stor * scost
    egr_c = egr * ecost
    total = comp + stor_c + egr_c
    return {"instances": inst, "hours_per_month": hrs, "cost_per_hour": cph,
            "storage_gb": stor, "storage_cost_per_gb_month": scost,
            "egress_gb": egr, "egress_cost_per_gb": ecost,
            "compute_cost": _r5(comp), "storage_cost": _r5(stor_c),
            "egress_cost": _r5(egr_c), "total_monthly_cost": _r5(total)}

def record_equation(inp, res):
    return ("The compute cost is the instances times the hours times the cost per hour: " +
            _fmt(res["instances"]) + " times " + _fmt(res["hours_per_month"]) +
            " times " + _fmt(res["cost_per_hour"]) + ", is " +
            _fmt(res["compute_cost"]) + ".")

def step_lines(inp, res):
    return ["A cloud of 4 instances for 365 hours at 0.1 per hour costs 4 times 365 times 0.1, which is 146.",
            "The storage cost is 500 times 0.023, which is 11.5, and the egress cost is 100 times 0.09, which is 9.",
            "The total is 146 plus 11.5 plus 9, which is 166.5.",
            "Each part is priced on its own, then the three parts are added for the monthly total."]

def alt_line(inp, res):
    return ("The three parts add back to the total: " +
            _fmt(res["compute_cost"] + res["storage_cost"] + res["egress_cost"]) +
            ", the same total monthly cost.")

def alt_agrees(inp, res):
    return abs(res["compute_cost"] + res["storage_cost"] + res["egress_cost"] - res["total_monthly_cost"]) <= 0.001

def seeded_hundred():
    return _seeded100(
        lambda rng: {"instances": rng.choice([1, 2, 4, 8, 16]),
                     "hours_per_month": rng.choice([100, 365, 500, 730]),
                     "cost_per_hour": rng.choice([0.05, 0.1, 0.2, 0.5]),
                     "storage_gb": rng.choice([0, 100, 500, 1000]),
                     "storage_cost_per_gb_month": rng.choice([0.01, 0.023, 0.05]),
                     "egress_gb": rng.choice([0, 50, 100, 500]),
                     "egress_cost_per_gb": rng.choice([0.05, 0.09, 0.12])},
        lambda inp, res: res["total_monthly_cost"] > 100,
        "clouds", "with a monthly total over one hundred", "at or under it")

inputs = {'instances': 4, 'hours_per_month': 365, 'cost_per_hour': 0.1, 'storage_gb': 500, 'storage_cost_per_gb_month': 0.023, 'egress_gb': 100, 'egress_cost_per_gb': 0.09}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

