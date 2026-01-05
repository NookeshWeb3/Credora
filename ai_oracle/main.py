
import argparse
import time
from scorer import calculate_score
from onchain import update_score_onchain

def main():
    parser = argparse.ArgumentParser(description="AI Oracle Service")
    parser.add_argument("--user", type=str, help="GitHub username to analyze", required=True)
    parser.add_argument("--interval", type=int, help="Polling interval (mock)", default=0)
    
    args = parser.parse_args()
    
    print(f"Starting AI Oracle for {args.user}")
    
    # 1. Calculate Score (Off-chain AI)
    score = calculate_score(args.user)
    print(f"AI Score for {args.user}: {score}")
    
    # 2. Push to Blockchain (On-chain)
    try:
        receipt = update_score_onchain(args.user, score)
        print(f"Score updated on-chain! Block: {receipt['blockNumber']}")
    except Exception as e:
        print(f"Failed to update on-chain: {e}")

if __name__ == "__main__":
    main()
