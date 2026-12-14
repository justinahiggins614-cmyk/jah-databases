"""Demo program for the Event-Based Computing Inventor Database (event-based-computing-inventor-signature).
Run: python3 demo-event-based-computing-inventor-signature.py
"""
events = 10
handlers = 6
dispatches = events * handlers
divisor = 2
event_pairs = events * (events - 1) // divisor
scheduled = dispatches + event_pairs
print("events:", events)
print("events minus one:", events - 1)
print("handlers:", handlers)
print("divisor:", divisor)
print("dispatches:", dispatches)
print("event pairs:", event_pairs)
print("scheduled:", scheduled)
