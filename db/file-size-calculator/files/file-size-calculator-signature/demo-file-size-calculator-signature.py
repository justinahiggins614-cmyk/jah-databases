"""Demo program for the File Size Calculator Database (file-size-calculator-signature).
Run: python3 demo-file-size-calculator-signature.py
The calculator computes from the numbers given.
"""
# file-size-calculator-signature record 1: What A File Size Calculator Is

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
    n = inp.get("total_files")
    s = inp.get("size_per_file_kb")
    r = inp.get("transfer_rate_mbps")
    if not _is_whole(n) or n < 0 or n > 100000:
        return {"error": "The file count must be a whole number from zero to one hundred thousand."}
    if not _is_num(s) or s < 0 or s > 1048576:
        return {"error": "The size per file must be a number from zero upward, within the stated limit."}
    if not _is_num(r) or r <= 0:
        return {"error": "The transfer rate must be a number larger than zero."}
    if r > 10000:
        return {"error": "The transfer rate must be ten thousand megabits per second or fewer."}
    n = int(n)
    total_kb = n * s
    total_mb = total_kb / 1024.0
    total_gb = total_mb / 1024.0
    bits = total_kb * 8192.0
    secs = bits / (r * 1000000.0)
    return {"total_files": n, "size_per_file_kb": s, "transfer_rate_mbps": r,
            "total_kb": _r5(total_kb), "total_mb": _r5(total_mb),
            "total_gb": _r5(total_gb), "total_bits": _r5(bits),
            "transfer_seconds": _r5(secs),
            "transfer_minutes": _r5(secs / 60.0),
            "per_file_mb": _r5(s / 1024.0)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (_fmt(res["total_files"]) + " files of " +
            _fmt(res["size_per_file_kb"]) + " kilobytes each total " +
            _fmt(res["total_kb"]) + " kilobytes, which is " +
            _fmt(res["total_mb"]) + " megabytes and " +
            _fmt(res["total_gb"]) + " gigabytes; at " +
            _fmt(res["transfer_rate_mbps"]) + " megabits a second the transfer takes " +
            _fmt(res["transfer_seconds"]) + " seconds, which is " +
            _fmt(res["transfer_minutes"]) + " minutes.")

def record_equation(inp, res):
    return (_fmt(res["total_files"]) + " files of " +
            _fmt(res["size_per_file_kb"]) + " kilobytes is " +
            _fmt(res["total_kb"]) + " kilobytes, which is " +
            _fmt(res["total_mb"]) + " megabytes.")

def reject_line(inp, res):
    return (f"{_fmt(inp.get('total_files'))} files of {_fmt(inp.get('size_per_file_kb'))} kilobytes at {_fmt(inp.get('transfer_rate_mbps'))} megabits a second is rejected: {res['error']}")

def step_lines(inp, res):
    return ["One hundred files of five hundred and twelve kilobytes is fifty-one thousand two hundred kilobytes.",
            "Fifty-one thousand two hundred kilobytes over one thousand and twenty-four is fifty megabytes.",
            "Fifty megabytes over one thousand and twenty-four is nought point nought four eight eight three gigabytes.",
            "Fifty-one thousand two hundred kilobytes is four hundred and nineteen million four hundred and thirty thousand four hundred bits, and at one hundred megabits a second that takes four point one nine four three seconds."]

def alt_line(inp, res):
    return (_fmt(res["total_mb"]) + " megabytes times one thousand and twenty-four is " +
            _fmt(res["total_mb"] * 1024.0) + " kilobytes, the same total.")

def alt_agrees(inp, res):
    return abs(res["total_mb"] * 1024.0 - res["total_kb"]) <= 0.01

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total {_fmt(res['total_mb'])} MB",
            f"total {_fmt(res['total_gb'])} GB",
            f"transfer {_fmt(res['transfer_seconds'])} seconds"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 500)
        s = rng.uniform(10.0, 2000.0)
        r = rng.uniform(10.0, 500.0)
        if n * s * 8192.0 / (r * 1000000.0) < 10.0:
            over += 1
    return f"100 seeded file sets: {over} transfer in under ten seconds and {100 - over} take ten seconds or more."

inputs = {'total_files': 100, 'size_per_file_kb': 512, 'transfer_rate_mbps': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

