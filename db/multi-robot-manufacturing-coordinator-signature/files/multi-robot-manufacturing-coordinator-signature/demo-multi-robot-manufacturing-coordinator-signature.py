"""Demo program for the Multi-Robot Manufacturing Coordinator Database (multi-robot-manufacturing-coordinator-signature).
Run: python3 demo-multi-robot-manufacturing-coordinator-signature.py
"""
robots = 3
tasks = 14
tasks_per_robot = tasks // robots
remainder_tasks = tasks % robots
robot_pairs = robots * (robots - 1) // 2
divisor = 2
messages_per_pair = 2
total_messages = robot_pairs * messages_per_pair
print("robots:", robots)
print("robots minus one:", robots - 1)
print("tasks:", tasks)
print("divisor:", divisor)
print("tasks per robot:", tasks_per_robot)
print("remainder tasks:", remainder_tasks)
print("robot pairs:", robot_pairs)
print("messages per pair:", messages_per_pair)
print("total messages:", total_messages)
