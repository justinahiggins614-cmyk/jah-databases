"""Demo program for the New Scientific Discipline Inventor Database (new-scientific-discipline-inventor-signature).
Run: python3 demo-new-scientific-discipline-inventor-signature.py
"""
fields = 7
divisor = 2
field_pairs = fields * (fields - 1) // divisor
core_questions = field_pairs + fields
verified = 0
open_questions = core_questions - verified
print("fields:", fields)
print("fields minus one:", fields - 1)
print("divisor:", divisor)
print("field pairs:", field_pairs)
print("core questions:", core_questions)
print("verified:", verified)
print("open questions:", open_questions)
