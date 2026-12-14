"""Demo program for the Video Storyboard Generator Database (video-storyboard-generator-signature).
Run: python3 demo-video-storyboard-generator-signature.py
"""
units = [1761, 1174, 587]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 storyboards")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 storyboards: 46 rich storyboards and 54 plain storyboards; 0 on a server")
print("The generator reads 3 storyboards")

