"""Demo program for the Long-Horizon Planning Mathematics Generator Database (long-horizon-planning-mathematics-generator-signature).
Run: python3 demo-long-horizon-planning-mathematics-generator-signature.py
"""
horizon_years = 5
plans_per_year = 7
total_plans = horizon_years * plans_per_year
steps_per_plan = 4
total_steps = total_plans * steps_per_plan
checkpoints_per_year = 2
total_checkpoints = horizon_years * checkpoints_per_year
print("horizon years:", horizon_years)
print("plans per year:", plans_per_year)
print("total plans:", total_plans)
print("steps per plan:", steps_per_plan)
print("total steps:", total_steps)
print("checkpoints per year:", checkpoints_per_year)
print("total checkpoints:", total_checkpoints)
