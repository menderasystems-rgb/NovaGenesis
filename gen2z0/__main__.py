import argparse
import json
from .core import run_campaign, write_report

def main() -> None:
    parser = argparse.ArgumentParser(prog="gen2z0")
    sub = parser.add_subparsers(dest="command", required=True)
    run = sub.add_parser("run")
    run.add_argument("--seed", default="gen2z0-demo")
    run.add_argument("--candidates", type=int, default=500)
    run.add_argument("--output", default="gen2z0-report.json")
    args = parser.parse_args()
    if args.command == "run":
        report = run_campaign(args.seed, args.candidates)
        write_report(report, args.output)
        summary = {k: report[k] for k in ["campaign", "master_seed", "candidates", "viable", "failures", "pareto_front", "solar_systems", "markers", "marker_levels", "e66_comparison"]}
        print(json.dumps(summary, ensure_ascii=False, indent=2))
        print(f"report written to {args.output}")

if __name__ == "__main__":
    main()
