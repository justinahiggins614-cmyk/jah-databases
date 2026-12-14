"""Demo program for the Signature Hash Verification Calculator Database (signature-hash-verification-calculator-signature).
Run: python3 demo-signature-hash-verification-calculator-signature.py
The calculator computes from the numbers given.
"""
# signature-hash-verification-calculator-signature record 1: What A Signature Hash Verification Calculator Is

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
        raise ValueError("Cannot round a value that is not finite.")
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

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _letter_sum(v):
    total = 0
    for ch in str(v):
        if "A" <= ch <= "Z":
            total += ord(ch) - 64
        elif "a" <= ch <= "z":
            total += ord(ch) - 96
    return total

def _count_letters(v):
    return sum(1 for ch in str(v) if ("A" <= ch <= "Z") or ("a" <= ch <= "z"))

def _count_vowels(v):
    return sum(1 for ch in str(v) if ch in "aeiouAEIOU")

import hashlib

CANONICAL_DIGEST = "89ef179b704e5f3f9705c97855355bad659da8d245c35015732ac0c26a381a6d"
SUPERSEDED_DIGEST = "58eb1c2a76dc15937190f0cdfef83545ab6d786282446221e8977a62b35c6baa"

def _verdict(recomputed, claimed):
    if recomputed == SUPERSEDED_DIGEST:
        return "SUPERSEDED"
    if recomputed == claimed:
        return "MATCH"
    return "NO MATCH"

def calc_compute(inp):
    serial = inp.get("serial")
    claimed = inp.get("claimed_hash")
    if not _is_str(serial):
        return {"error": "The serial must be text."}
    norm = re.sub(r"\s+", "", serial)
    if norm == "":
        return {"error": "The serial must be text that is not empty."}
    try:
        norm.encode("ascii")
    except UnicodeEncodeError:
        return {"error": "The serial must use plain text characters only."}
    recomputed = hashlib.sha256(norm.encode("ascii")).hexdigest()
    if not _is_str(claimed):
        return {"error": "The claimed hash must be text."}
    claim_norm = re.sub(r"\s+", "", claimed).lower()
    if not re.fullmatch(r"[0-9a-f]{64}", claim_norm):
        return {"error": "The claimed hash must be sixty-four hexadecimal characters."}
    verdict = _verdict(recomputed, claim_norm)
    return {"serial": serial, "claimed_hash": claim_norm,
            "normalized_serial": norm, "recomputed_hash": recomputed,
            "verdict": verdict, "canonical": recomputed == CANONICAL_DIGEST,
            "digest_match": recomputed == claim_norm}

def _inputs_phrase(inp):
    return (f"serial {_fmt(inp.get('serial'))} against claimed hash "
            f"{_fmt(inp.get('claimed_hash'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The recomputed hash of the serial is {_fmt(res['recomputed_hash'])}; "
            f"the claimed hash is {_fmt(res['claimed_hash'])}; the verdict is {_fmt(res['verdict'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The serial with spaces removed is {_fmt(res['normalized_serial'])}.",
            f"The recomputed hash of that serial is {_fmt(res['recomputed_hash'])}.",
            f"The claimed hash is {_fmt(res['claimed_hash'])}, so the verdict is {_fmt(res['verdict'])} and the canonical flag is {_fmt(res['canonical'])}."]

def alt_line(inp, res):
    return (f"Check the digest match directly: the recomputed hash equals the "
            f"claimed hash {_fmt(res['digest_match'])}.")

def alt_agrees(inp, res):
    return (res["recomputed_hash"] == res["claimed_hash"]) == res["digest_match"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"verdict {_fmt(res['verdict'])}",
            f"recomputed hash {_fmt(res['recomputed_hash'])}",
            f"canonical {_fmt(res['canonical'])}",
            f"digest match {_fmt(res['digest_match'])}"]

def seeded_hundred():
    rng = random.Random(7)
    serials = ["1.00,2.00,3.00", "9.99,8.88", "0", "1", "2", "1,2,3,4,5"]
    hashes = ["89ef179b704e5f3f9705c97855355bad659da8d245c35015732ac0c26a381a6d",
              "58eb1c2a76dc15937190f0cdfef83545ab6d786282446221e8977a62b35c6baa",
              "0" * 64, "f" * 64]
    over = 0
    for _ in range(100):
        s = rng.choice(serials)
        h = hashlib.sha256(s.encode("ascii")).hexdigest()
        claimed = rng.choice(hashes + [h])
        if h == claimed:
            over += 1
    return f"100 seeded serial checks: {over} match and {100 - over} do not match."

inputs = {'serial': '1.78,7.48,4.12,4.92,5.37,5.47,4.54,4.96,8.17,4.39,7.72,4.70,7.47,5.15,5.74,7.85,7.09,5.74,10.61,4.92,8.80,4.49,9.40,4.33', 'claimed_hash': '89ef179b704e5f3f9705c97855355bad659da8d245c35015732ac0c26a381a6d'}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

