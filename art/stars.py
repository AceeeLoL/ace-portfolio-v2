from random import Random
r=Random(26)
with open("public/stars.svg","w") as f:
 print('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1500 900" fill="#efe6d5">',file=f)
 for i in range(1500):
    print(f'<circle cx="{r.randrange(1500)}" cy="{r.randrange(800)}" r="{r.choice([.45,.65,.9,1])}" opacity="{r.randrange(2,9)/10}"/>',file=f)
 for x,y,s in [(940,189,1),(1430,427,.75),(894,455,.5),(1300,126,.5),(189,491,.7),(78,137,.6)]:
    print(f'<path transform="translate({x} {y}) scale({s})" d="M0 -18L2 -2 14 0 2 2 0 18 -2 2 -14 0 -2 -2Z"/>',file=f)
 print('</svg>',file=f)
