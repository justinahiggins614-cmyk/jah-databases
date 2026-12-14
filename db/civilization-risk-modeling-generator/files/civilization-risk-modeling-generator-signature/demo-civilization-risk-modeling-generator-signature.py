"""Demo program for the Civilization Risk Modeling Generator Database (civilization-risk-modeling-generator-signature).
Run: python3 demo-civilization-risk-modeling-generator-signature.py
"""
risks = 28
scenarios_per_risk = 7
mitigations_per_scenario = 2
total_scenarios = risks * scenarios_per_risk
total_mitigations = total_scenarios * mitigations_per_scenario
print("risks:", risks)
print("scenarios per risk:", scenarios_per_risk)
print("total scenarios:", total_scenarios)
print("mitigations per scenario:", mitigations_per_scenario)
print("total mitigations:", total_mitigations)
