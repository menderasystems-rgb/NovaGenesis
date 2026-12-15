from __future__ import annotations

import hashlib
import json
import math
import random
from dataclasses import dataclass, field
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

GRAMMARS = [
    "graph_rewrite",
    "field_equation",
    "automaton_network",
    "particle_interaction",
    "hybrid_mutated",
]

def derive_seed(master: str, *parts: str) -> int:
    h = hashlib.blake2b(digest_size=16)
    h.update(master.encode())
    for part in parts:
        h.update(b"/")
        h.update(part.encode())
    return int.from_bytes(h.digest()[:8], "big")

def rng_for(master: str, *parts: str) -> random.Random:
    return random.Random(derive_seed(master, *parts))

def clamp01(x: float) -> float:
    return max(0.0, min(1.0, x))

def fertility_vector(rng: random.Random, grammar: str) -> dict[str, float]:
    bias = {
        "graph_rewrite": {"information": 0.15, "chemistry": 0.05},
        "field_equation": {"stability": 0.15, "energy": 0.05},
        "automaton_network": {"information": 0.1, "stability": -0.05},
        "particle_interaction": {"matter": 0.15, "chemistry": 0.1},
        "hybrid_mutated": {"chemistry": 0.08, "information": 0.08, "uncertainty": 0.1},
    }.get(grammar, {})
    vec = {}
    for key in ["energy", "matter", "stability", "chemistry", "information", "time"]:
        vec[key] = clamp01(rng.betavariate(2.2, 2.2) + bias.get(key, 0.0))
    vec["uncertainty"] = clamp01(0.15 + rng.random() * 0.45 + bias.get("uncertainty", 0.0))
    return vec

def classify_level(vec: dict[str, float], evidence: list[str] | None = None) -> int:
    evidence = evidence or []
    ev = set(evidence)
    if {"replication", "variation", "selection"}.issubset(ev) and vec["information"] >= 0.45:
        return 5
    if {"compartments", "catalysis"}.issubset(ev) and vec["chemistry"] >= 0.55 and vec["information"] >= 0.25:
        return 4
    if vec["chemistry"] >= 0.75 and vec["energy"] >= 0.45 and vec["matter"] >= 0.45:
        return 3
    fertile = (
        vec["energy"] >= 0.45
        and vec["matter"] >= 0.45
        and vec["stability"] >= 0.45
        and vec["time"] >= 0.35
        and vec["chemistry"] >= 0.3
        and vec["information"] >= 0.12
    )
    return 2 if fertile else 1

def pareto_front(candidates: list[dict[str, Any]]) -> list[dict[str, Any]]:
    keys = ["energy", "matter", "stability", "chemistry", "information", "time"]
    front = []
    for cand in candidates:
        dominated = False
        for other in candidates:
            if other is cand:
                continue
            if all(other["fertility_vector"][k] >= cand["fertility_vector"][k] for k in keys) and any(
                other["fertility_vector"][k] > cand["fertility_vector"][k] for k in keys
            ):
                dominated = True
                break
        if not dominated:
            front.append(cand)
    return front

@dataclass
class EventLog:
    events: list[dict[str, Any]] = field(default_factory=list)
    previous_hash: str = "GENESIS"

    def add(self, event_type: str, actor: str, entity_id: str, payload: dict[str, Any]) -> dict[str, Any]:
        event = {
            "schema_version": "0.1.0",
            "id": f"event_{len(self.events)+1:06d}",
            "event_type": event_type,
            "actor": actor,
            "entity_id": entity_id,
            "occurred_at": datetime.now(timezone.utc).isoformat(),
            "payload": payload,
            "previous_event_hash": self.previous_hash,
        }
        raw = json.dumps(event, sort_keys=True, ensure_ascii=False).encode()
        event["event_hash"] = hashlib.blake2b(raw, digest_size=16).hexdigest()
        self.previous_hash = event["event_hash"]
        self.events.append(event)
        return event

def generate_substrates(master_seed: str, candidates: int, log: EventLog) -> list[dict[str, Any]]:
    out = []
    for i in range(candidates):
        grammar = GRAMMARS[i % len(GRAMMARS)]
        rng = rng_for(master_seed, "grammar", grammar, "substrate", str(i))
        vec = fertility_vector(rng, grammar)
        description_length = rng.randint(40, 400)
        complexity = clamp01((vec["chemistry"] + vec["information"] + vec["stability"]) / 3)
        failure = None
        if vec["stability"] < 0.18:
            failure = "collapse"
        elif vec["energy"] < 0.2 or vec["matter"] < 0.2:
            failure = "sterile"
        elif complexity < 0.28 or description_length < 55:
            failure = "trivial"
        cand = {
            "schema_version": "0.1.0",
            "id": f"sub_{i:06d}",
            "grammar_id": f"gram_{grammar}",
            "grammar": grammar,
            "seed_stream": f"{master_seed}/{grammar}/substrate/{i}",
            "fertility_vector": vec,
            "description_length": description_length,
            "complexity": complexity,
            "failure": failure,
            "level": classify_level(vec),
        }
        out.append(cand)
    log.add("substrates_generated", "novagenesis", "campaign", {"count": candidates})
    return out

def novaterra_toy(master_seed: str, substrates: list[dict[str, Any]], log: EventLog) -> list[dict[str, Any]]:
    systems = []
    for idx, sub in enumerate(substrates[:12]):
        rng = rng_for(master_seed, "novaterra", sub["id"])
        bodies = []
        for b in range(rng.randint(3, 7)):
            vec = fertility_vector(rng, sub["grammar"])
            # Couple planet fertility to substrate fertility.
            for k in ["energy", "matter", "stability", "chemistry", "information", "time"]:
                vec[k] = clamp01(0.55 * vec[k] + 0.45 * sub["fertility_vector"][k])
            evidence = []
            if vec["chemistry"] > 0.72:
                evidence.append("complex_chemistry")
            if vec["chemistry"] > 0.8 and vec["information"] > 0.55:
                evidence += ["compartments", "catalysis"]
            level = classify_level(vec, evidence)
            bodies.append({
                "id": f"body_{idx:03d}_{b:02d}",
                "fertility_vector": vec,
                "evidence": evidence,
                "level": level,
            })
        systems.append({"id": f"solar_{idx:03d}", "substrate_ref": sub["id"], "bodies": bodies})
    log.add("novaterra_systems_generated", "novaterra", "campaign", {"count": len(systems)})
    return systems

def atlas_markers(systems: list[dict[str, Any]], log: EventLog) -> list[dict[str, Any]]:
    markers = []
    for system in systems:
        for body in system["bodies"]:
            markers.append({
                "schema_version": "0.1.0",
                "id": f"marker_{body['id']}",
                "target_id": body["id"],
                "level": body["level"],
                "evidence": body["evidence"] or ["fertility_vector"],
                "uncertainty": {"level": body["fertility_vector"]["uncertainty"]},
                "method": "gen2z0_toy_classifier_v0",
                "refutation_test": "Recompute with new seed and independent evidence; downgrade if level not reproduced.",
                "criteria_version": "0.1.0",
                "fertility_vector": body["fertility_vector"],
                "evidence_level": "simulated",
                "seed_stream": f"atlas/{system['id']}/{body['id']}",
                "genealogy": [system["substrate_ref"], system["id"]],
            })
    log.add("atlas_markers_created", "atlas", "campaign", {"count": len(markers)})
    return markers

def extract_best(markers: list[dict[str, Any]], log: EventLog) -> dict[str, Any]:
    best = max(markers, key=lambda m: (m["level"], sum(m["fertility_vector"][k] for k in ["energy","matter","stability","chemistry","information","time"])))
    capsule = {
        "schema_version": "0.1.0",
        "id": f"capsule_{best['target_id']}",
        "source_id": best["target_id"],
        "destination": "laboratorio_somatico",
        "state_ref": f"state://{best['target_id']}",
        "laws_ref": "substrate://toy",
        "history": best["genealogy"],
        "dependencies": ["star_flux", "orbital_stability", "chemical_reservoir"],
        "seed_stream": best["seed_stream"],
        "scale": {"kind": "planet", "level": best["level"]},
        "translation_losses": ["toy_scale_abstraction"],
        "contamination_level": "controlled_experiment",
        "evidence_level": "simulated",
        "genealogy": best["genealogy"],
        "uncertainty": best["uncertainty"],
    }
    log.add("extraction_capsule_created", "atlas", capsule["id"], {"source_id": best["target_id"], "level": best["level"]})
    return capsule

def somatic_experiment(master_seed: str, capsule: dict[str, Any], log: EventLog) -> dict[str, Any]:
    results = []
    for rep in range(5):
        rng = rng_for(master_seed, "somatic", capsule["id"], str(rep))
        delta = rng.uniform(-0.05, 0.12)
        results.append({"repetition": rep, "delta_chemistry": round(delta, 6), "deterministic": True})
    exp = {
        "schema_version": "0.1.0",
        "id": f"exp_{capsule['source_id']}",
        "capsule_id": capsule["id"],
        "hypothesis": "Controlled energy gradient increases chemical complexity without destroying stability.",
        "method": "toy_gradient_pulse",
        "controls": ["no_pulse", "placebo_pulse"],
        "repetitions": 5,
        "seed_stream": f"{master_seed}/somatic/{capsule['id']}",
        "status": "completed",
        "results": results,
        "evidence_level": "simulated",
        "genealogy": capsule["genealogy"],
        "uncertainty": capsule["uncertainty"],
    }
    log.add("somatic_experiment_completed", "laboratorio_somatico", exp["id"], {"repetitions": 5})
    return exp

def e66_comparison(master_seed: str, candidates: list[dict[str, Any]], log: EventLog) -> dict[str, Any]:
    viable = [c for c in candidates if not c["failure"]]
    modes = {}
    for mode in ["e66", "placebo", "none"]:
        rng = rng_for(master_seed, "e66", mode)
        if mode == "e66":
            ranked = sorted(viable, key=lambda c: (c["level"], c["complexity"] + 0.15 * c["fertility_vector"]["information"] - 0.05 * c["fertility_vector"]["uncertainty"]), reverse=True)
        elif mode == "placebo":
            ranked = viable[:]
            rng.shuffle(ranked)
        else:
            ranked = sorted(viable, key=lambda c: c["complexity"], reverse=True)
        selected = ranked[:60]
        niches = {(c["grammar"], c["level"]) for c in selected}
        modes[mode] = {
            "selected": len(selected),
            "niches": len(niches),
            "mean_complexity": round(sum(c["complexity"] for c in selected) / max(1, len(selected)), 6),
            "fertile_or_better": sum(1 for c in selected if c["level"] >= 2),
        }
    log.add("e66_comparison_completed", "e66", "campaign", modes)
    return modes

def run_campaign(master_seed: str = "gen2z0-demo", candidates: int = 500) -> dict[str, Any]:
    log = EventLog()
    log.add("campaign_started", "gen2z", "campaign", {"seed": master_seed, "candidates": candidates})
    substrates = generate_substrates(master_seed, candidates, log)
    viable = [s for s in substrates if not s["failure"]]
    front = pareto_front(viable)
    systems = novaterra_toy(master_seed, front or viable, log)
    markers = atlas_markers(systems, log)
    capsule = extract_best(markers, log)
    experiment = somatic_experiment(master_seed, capsule, log)
    e66 = e66_comparison(master_seed, substrates, log)
    failures: dict[str, int] = {}
    for s in substrates:
        if s["failure"]:
            failures[s["failure"]] = failures.get(s["failure"], 0) + 1
    report = {
        "schema_version": "0.1.0",
        "campaign": "Gen2Z-0 Semilla",
        "master_seed": master_seed,
        "candidates": candidates,
        "viable": len(viable),
        "failures": failures,
        "pareto_front": len(front),
        "solar_systems": len(systems),
        "markers": len(markers),
        "marker_levels": {str(level): sum(1 for m in markers if m["level"] == level) for level in range(10)},
        "extraction_capsule": capsule,
        "experiment": experiment,
        "e66_comparison": e66,
        "events": log.events,
    }
    return report

def write_report(report: dict[str, Any], path: str | Path) -> None:
    Path(path).write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

def _selection_metrics(selected: list[dict[str, Any]]) -> dict[str, Any]:
    niches = {(c["grammar"], c["level"]) for c in selected}
    fertile = sum(1 for c in selected if c["level"] >= 2)
    return {
        "selected": len(selected),
        "niches": len(niches),
        "mean_complexity": round(sum(c["complexity"] for c in selected) / max(1, len(selected)), 6),
        "fertile_or_better": fertile,
        "cost_per_fertile": round(len(selected) / fertile, 6) if fertile else None,
    }

def _rank_candidates(master_seed: str, viable: list[dict[str, Any]], mode: str) -> list[dict[str, Any]]:
    rng = rng_for(master_seed, "selection", mode)
    if mode == "placebo":
        ranked = viable[:]
        rng.shuffle(ranked)
        return ranked
    if mode == "none":
        return sorted(viable, key=lambda c: c["complexity"], reverse=True)
    if mode == "e66_lesioned":
        return sorted(
            viable,
            key=lambda c: c["complexity"] + rng.uniform(-0.45, 0.45),
            reverse=True,
        )
    if mode.startswith("anti_"):
        dose = {"anti_off": 0.0, "anti_low": 0.08, "anti_high": 0.3, "anti_intermittent": 0.18, "anti_evolutive": 0.22}[mode]
        seen: dict[tuple[str, int], int] = {}
        ranked = []
        pool = sorted(viable, key=lambda c: (c["level"], c["complexity"]), reverse=True)
        while pool:
            def score(c: dict[str, Any]) -> float:
                niche = (c["grammar"], c["level"])
                novelty = 1.0 / (1.0 + seen.get(niche, 0))
                pulse = dose
                if mode == "anti_intermittent" and len(ranked) % 5 != 0:
                    pulse = 0.0
                if mode == "anti_evolutive":
                    pulse = dose * (0.5 + novelty)
                return c["level"] + c["complexity"] + pulse * novelty
            best = max(pool, key=score)
            ranked.append(best)
            pool.remove(best)
            niche = (best["grammar"], best["level"])
            seen[niche] = seen.get(niche, 0) + 1
            if len(ranked) >= 80:
                break
        return ranked + pool
    # Default E66: predict from raw vector, not from already-classified level.
    def e66_score(c: dict[str, Any]) -> float:
        v = c["fertility_vector"]
        return (
            0.22 * v["energy"] + 0.22 * v["matter"] + 0.18 * v["stability"]
            + 0.2 * v["chemistry"] + 0.12 * v["information"] + 0.06 * v["time"]
            - 0.08 * v["uncertainty"] + 0.1 * c["complexity"]
        )
    return sorted(viable, key=e66_score, reverse=True)

def run_calibration(seed_prefix: str = "calibration", seeds: int = 20, candidates: int = 300) -> dict[str, Any]:
    modes = ["e66", "placebo", "none", "e66_lesioned", "anti_off", "anti_low", "anti_high", "anti_intermittent", "anti_evolutive"]
    totals: dict[str, dict[str, float]] = {m: {"niches": 0.0, "mean_complexity": 0.0, "fertile_or_better": 0.0, "cost_per_fertile": 0.0} for m in modes}
    grammar_totals: dict[str, dict[str, float]] = {}
    primitive_keys = ["energy", "matter", "stability", "chemistry", "information", "time"]
    primitive_impact: dict[str, dict[str, float]] = {k: {"level_drops": 0.0, "fertile_lost": 0.0} for k in primitive_keys}
    viable_total = 0
    fertile_total = 0

    for s in range(seeds):
        master_seed = f"{seed_prefix}-{s:03d}"
        log = EventLog()
        substrates = generate_substrates(master_seed, candidates, log)
        viable = [c for c in substrates if not c["failure"]]
        viable_total += len(viable)
        fertile_total += sum(1 for c in viable if c["level"] >= 2)
        for mode in modes:
            metrics = _selection_metrics(_rank_candidates(master_seed, viable, mode)[:60])
            for key in totals[mode]:
                totals[mode][key] += metrics[key] or 0.0
        for grammar in GRAMMARS:
            subset = [c for c in viable if c["grammar"] != grammar]
            entry = grammar_totals.setdefault(grammar, {"viable_without": 0.0, "fertile_without": 0.0, "niches_without": 0.0})
            entry["viable_without"] += len(subset)
            entry["fertile_without"] += sum(1 for c in subset if c["level"] >= 2)
            entry["niches_without"] += len({(c["grammar"], c["level"]) for c in subset})
        for key in primitive_keys:
            for cand in viable:
                vec = dict(cand["fertility_vector"])
                vec[key] = 0.0
                new_level = classify_level(vec)
                if new_level < cand["level"]:
                    primitive_impact[key]["level_drops"] += 1
                if cand["level"] >= 2 and new_level < 2:
                    primitive_impact[key]["fertile_lost"] += 1

    def averages(data: dict[str, dict[str, float]]) -> dict[str, dict[str, float]]:
        return {name: {k: round(v / seeds, 6) for k, v in vals.items()} for name, vals in data.items()}

    return {
        "schema_version": "0.1.0",
        "phase": "Fase 5 calibración y ablación",
        "seed_prefix": seed_prefix,
        "seeds": seeds,
        "candidates_per_seed": candidates,
        "mean_viable": round(viable_total / seeds, 6),
        "mean_fertile_or_better": round(fertile_total / seeds, 6),
        "selection_modes": averages(totals),
        "grammar_ablation": averages(grammar_totals),
        "primitive_ablation": averages(primitive_impact),
    }
