import json
from pathlib import Path
import unittest

from gen2z0.core import classify_level, run_campaign

ROOT = Path(__file__).resolve().parents[1]

class Gen2Z0Tests(unittest.TestCase):
    def test_deterministic_campaign(self):
        a = run_campaign("test-seed", 120)
        b = run_campaign("test-seed", 120)
        self.assertEqual(a["viable"], b["viable"])
        self.assertEqual(a["marker_levels"], b["marker_levels"])
        self.assertEqual(a["extraction_capsule"]["source_id"], b["extraction_capsule"]["source_id"])

    def test_toy_cases_classification(self):
        for path in sorted((ROOT / "examples/toy-cases").glob("*.json")):
            case = json.loads(path.read_text())
            level = classify_level(case["fertility_vector"], case["evidence"])
            self.assertEqual(level, case["expected_level"], path.name)

    def test_event_hash_chain(self):
        report = run_campaign("chain-seed", 80)
        previous = "GENESIS"
        for event in report["events"]:
            self.assertEqual(event["previous_event_hash"], previous)
            previous = event["event_hash"]

    def test_e66_comparison_structure(self):
        report = run_campaign("e66-seed", 160)
        self.assertEqual(set(report["e66_comparison"]), {"e66", "placebo", "none"})
        for mode in report["e66_comparison"].values():
            self.assertIn("niches", mode)
            self.assertIn("fertile_or_better", mode)

if __name__ == "__main__":
    unittest.main()

from gen2z0.core import run_calibration

class CalibrationTests(unittest.TestCase):
    def test_calibration_structure_and_determinism(self):
        a = run_calibration("test-cal", seeds=3, candidates=120)
        b = run_calibration("test-cal", seeds=3, candidates=120)
        self.assertEqual(a, b)
        self.assertIn("e66", a["selection_modes"])
        self.assertIn("anti_evolutive", a["selection_modes"])
        self.assertIn("hybrid_mutated", a["grammar_ablation"])
        self.assertIn("chemistry", a["primitive_ablation"])
