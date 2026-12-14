domain = [1, 2, 3]
vals = [x < 4 for x in domain]
print('forall x in [1, 2, 3]: x < 4 is ' + str(all(vals)))

