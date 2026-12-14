"""Demo program for the Autonomous Space Mission Architect Database (autonomous-space-mission-architect).
Run: python3 demo-autonomous-space-mission-architect.py
"""
legs = 2
days_per_leg = 10
total_days = legs * days_per_leg
change_per_leg = 2
total_change = legs * change_per_leg
crew = 3
crew_days = total_days * crew
print("legs:", legs)
print("legs minus one:", legs - 1)
print("days per leg:", days_per_leg)
print("total days:", total_days)
print("change in velocity per leg:", change_per_leg)
print("total change in velocity:", total_change)
print("crew:", crew)
print("crew-days:", crew_days)
