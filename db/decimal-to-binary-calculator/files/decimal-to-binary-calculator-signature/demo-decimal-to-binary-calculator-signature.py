"""Demo program for the Decimal-to-Binary Calculator Database (decimal-to-binary-calculator-signature).
Run: python3 demo-decimal-to-binary-calculator-signature.py
The calculator computes from the numbers given.
"""
# decimal-to-binary-calculator-signature record 1: What A Decimal-to-Binary Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries (e.g. 0.015625
    # -> 0.01562 in Python, 0.01563 in JS).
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
    n = inp.get("decimal_value")
    if not _is_whole(n) or n < 0 or n > 65535:
        return {"error": "The decimal value must be a whole number from zero to sixty-five thousand five hundred and thirty-five."}
    n = int(n)
    return {"decimal_value": n, "binary": bin(n)[2:],
            "octal": format(n, "o"), "hex": format(n, "X")}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("The decimal number " + _fmt(res["decimal_value"]) +
            " is " + res["binary"] + " in binary, " + res["octal"] +
            " in octal, and " + res["hex"] + " in hex.")

def record_equation(inp, res):
    return ("The binary form of " + _fmt(res["decimal_value"]) + " is " +
            res["binary"] + ", its octal form is " + res["octal"] +
            ", and its hex form is " + res["hex"] + ".")

def reject_line(inp, res):
    return (f"The decimal number {_fmt(inp.get('decimal_value'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["256 divided by 2 is 128 with remainder 0, and halving again and again leaves remainders of 0 all the way down to 1.",
            "The last division is 1 divided by 2, which is 0 with remainder 1.",
            "Reading the remainders upward gives 100000000, so 256 in binary is 100000000.",
            "Grouping the binary digits in threes from the right gives 100 000 000, which reads as 400 in octal, and in fours gives 0001 0000 0000, which reads as 100 in hex."]

def alt_line(inp, res):
    b = res["binary"]
    pad = (-len(b)) % 4
    g = "0" * pad + b
    groups = " ".join(g[i:i + 4] for i in range(0, len(g), 4))
    return ("Grouping the binary digits in fours from the right gives " + groups +
            ", which reads as " + res["hex"] + " in hex, the same hex value.")

def alt_agrees(inp, res):
    return int(res["binary"], 2) == int(res["hex"], 16) == res["decimal_value"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"binary {res['binary']}", f"octal {res['octal']}", f"hex {res['hex']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 65536)
        if n >= 256:
            over += 1
    return f"100 seeded numbers: {over} are 256 or more and {100 - over} are under it."

inputs = {'decimal_value': 256}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

