"""Demo program for the Research Gap Discovery Engine Database (research-gap-discovery-engine-signature).
Run: python3 demo-research-gap-discovery-engine-signature.py
"""
fields = 5
questions_per_field = 7
total_questions = fields * questions_per_field
answered = 35
gaps = total_questions - answered
print("fields:", fields)
print("questions per field:", questions_per_field)
print("total questions:", total_questions)
print("answered:", answered)
print("gaps:", gaps)
