bids=[10, 8, 6]; k=1
srt=sorted(bids, reverse=True)
win=srt[:k]; price=srt[k] if len(srt)>k else 0
print(f"VCG payment for {k} identical item{'s' if k!=1 else ''} with bids {', '.join(str(b) for b in bids)} is {price} each, paid by the bidders of {', '.join(str(w) for w in win)}")
