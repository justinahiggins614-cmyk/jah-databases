"""Demo program for the Character Counter Database (character-counter-signature).
Run: python3 demo-character-counter-signature.py
The calculator computes from the numbers given.
"""
# character-counter-signature record 1: What A Character Counter Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _cchh(i):
    letters, spaces, digits, punctuation = i["letters"], i["spaces"], i["digits"], i["punctuation"]
    total = letters + spaces + digits + punctuation
    words = spaces + 1 if total > 0 else 0
    return {"total_characters": total, "words": words,
            "non_space_characters": total - spaces}, None
letters = 40
spaces = 9
digits = 2
punctuation = 1
res, err = _cchh({'letters': letters, 'spaces': spaces, 'digits': digits, 'punctuation': punctuation})
total_characters = res['total_characters']
words = res['words']
non_space_characters = res['non_space_characters']
print(f"Worked example: letters {letters}, spaces {spaces}, digits {digits} and punctuation marks {punctuation} — total characters {fmt(total_characters)}, words {fmt(words)}, characters that are not spaces {fmt(non_space_characters)}.")
print(f"Equation: total characters = {letters} + {spaces} + {digits} + {punctuation} = {fmt(total_characters)}.")
