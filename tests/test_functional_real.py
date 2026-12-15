import unittest, subprocess, json, sys, os
from gen2z1.chemistry import ELEMENTS, react
from gen2z1.life import simulate_life
class RealFunctionalTests(unittest.TestCase):
    def test_periodic_table_complete(self):self.assertEqual(len(ELEMENTS),118);self.assertEqual(ELEMENTS['Og']['z'],118)
    def test_chemistry_known_and_predicted(self):self.assertEqual(react('H','O')['product'],'H2O');self.assertIn('type',react('Na','F'))
    def test_emergent_life_population(self):
        result=simulate_life(seed='test',steps=160,food=3.2,radiation=.2)
        self.assertGreater(result['population'],0);self.assertIn('means',result)
    def test_rebound_adapter_if_venv_present(self):
        py='/home/hatch/workspace/novagenesis-repo/.venv-rebound/bin/python'
        if not os.path.exists(py):self.skipTest('venv REBOUND no presente')
        payload={'years':1,'bodies':[{'name':'sol','mass_msun':1,'x':0,'y':0,'vx':0,'vy':0},{'name':'tierra','mass_msun':3e-6,'a':1,'e':.0167}]}
        out=subprocess.check_output([py,'adapters/rebound/run_rebound.py'],input=json.dumps(payload).encode(),cwd='/home/hatch/workspace/novagenesis-repo')
        data=json.loads(out);self.assertEqual(data['engine'],'REBOUND');self.assertAlmostEqual(data['bodies'][1]['a'],1,places=3)
if __name__=='__main__':unittest.main()
