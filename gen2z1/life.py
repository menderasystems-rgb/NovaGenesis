import random, math
class Protocell:
    def __init__(self,genome=None,energy=20):
        self.genome=genome or {'membrane':.5,'catalysis':.5,'replication':.5,'repair':.5,'curiosity':.5}
        self.energy=energy;self.age=0;self.alive=True
    def step(self,food,radiation,rng):
        intake=food*(0.4+self.genome['membrane'])*(0.5+self.genome['catalysis'])
        cost=1.2+self.genome['replication']*1.5+radiation*(1.2-self.genome['repair'])
        self.energy+=intake-cost;self.age+=1
        if self.energy<=0:self.alive=False
        return self.alive
    def divide(self,rng):
        if self.energy<38:return None
        self.energy/=2;child_genome={}
        for k,v in self.genome.items():child_genome[k]=max(0,min(1,v+(rng.random()-.5)*.14))
        return Protocell(child_genome,self.energy)
def simulate_life(seed='vida',steps=300,food=3.0,radiation=.25,initial=40):
    rng=random.Random(seed);pop=[Protocell({k:rng.random() for k in ['membrane','catalysis','replication','repair','curiosity']}) for _ in range(initial)]
    history=[]
    for t in range(steps):
        children=[]
        for cell in pop:
            if cell.step(food*(0.8+0.4*math.sin(t/25)),radiation,rng):
                child=cell.divide(rng)
                if child:children.append(child)
        pop=[c for c in pop if c.alive]+children
        if len(pop)>1200:pop=sorted(pop,key=lambda c:c.energy,reverse=True)[:1200]
        history.append(len(pop))
        if not pop:break
    means={k:(sum(c.genome[k] for c in pop)/len(pop) if pop else 0) for k in ['membrane','catalysis','replication','repair','curiosity']}
    return {'population':len(pop),'history':history,'means':means,'level':5 if len(pop)>initial else 4 if pop else 1}
