"""Demo program for the Temporal Computing Architecture Generator Database (temporal-computing-architecture-generator-signature).
Run: python3 demo-temporal-computing-architecture-generator-signature.py
"""
ticks = 34
operations_per_tick = 2
total_operations = ticks * operations_per_tick
checkpoint_every = 3
checkpoints = ticks // checkpoint_every
remainder = ticks % checkpoint_every
print("ticks:", ticks)
print("operations per tick:", operations_per_tick)
print("total operations:", total_operations)
print("checkpoint every:", checkpoint_every)
print("checkpoints:", checkpoints)
print("remainder:", remainder)
