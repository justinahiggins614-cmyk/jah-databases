Z=[1, 2, 3, 4]; W=[2, -1, 0, 0]
d=sum(a*b for a,b in zip(Z,W))
if d==0:
    print("the twistor " + str(Z) + " and the dual twistor " + str(W) + " are incident: their pairing is 0")
else:
    print("the twistor " + str(Z) + " and the dual twistor " + str(W) + " are not incident: their pairing is " + str(d))
