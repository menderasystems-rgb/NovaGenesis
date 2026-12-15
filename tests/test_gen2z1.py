import unittest, math
from gen2z1 import Body, step_orbits, reaction, Agent, evolve_agents
class Gen2Z1Tests(unittest.TestCase):
    def test_orbit_moves_and_conserves_radius_roughly(self):
        earth=Body('earth',5.97e24,[1.496e11,0,0],[0,29780,0]); sun=Body('sun',1.989e30,[0,0,0],[0,0,0])
        bodies=[sun,earth]
        for _ in range(24): bodies=step_orbits(bodies,3600)
        r=math.sqrt(sum(v*v for v in bodies[1].pos)); self.assertGreater(r,1.35e11); self.assertLess(r,1.65e11)
    def test_reactions(self):
        self.assertEqual(reaction('H','O')['product'],'H2O'); self.assertTrue(reaction('Na','Cl')['exothermic']); self.assertIsNone(reaction('Fe','H')['product'])
    def test_evolution_keeps_population_and_bounds(self):
        agents=[Agent(genome={'speed':i/20,'sense':.5,'metabolism':.5,'curiosity':.5}) for i in range(20)]
        children=evolve_agents(agents,food=10,danger=2,seed='x'); self.assertEqual(len(children),20)
        self.assertTrue(all(0<=v<=1 for a in children for v in a.genome.values()))
if __name__=='__main__': unittest.main()
