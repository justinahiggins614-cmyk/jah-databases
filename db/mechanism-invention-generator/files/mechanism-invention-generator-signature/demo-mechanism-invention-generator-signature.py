"""Demo program for the Mechanism Invention Generator Database (mechanism-invention-generator-signature).
Run: python3 demo-mechanism-invention-generator-signature.py
"""
record_number = 1
print("record number:", record_number)
stage_one_driver = 6
stage_one_multiplier = 2
stage_one_driven = stage_one_driver * stage_one_multiplier
stage_two_driver = 3
stage_two_multiplier = 4
stage_two_driven = stage_two_driver * stage_two_multiplier
total_ratio = stage_one_multiplier * stage_two_multiplier
input_turns = 60 * total_ratio
output_turns = 60
print("stage one driver:", stage_one_driver)
print("stage one multiplier:", stage_one_multiplier)
print("stage one driven:", stage_one_driven)
print("stage two driver:", stage_two_driver)
print("stage two multiplier:", stage_two_multiplier)
print("stage two driven:", stage_two_driven)
print("total ratio:", total_ratio)
print("input turns:", input_turns)
print("output turns:", output_turns)
