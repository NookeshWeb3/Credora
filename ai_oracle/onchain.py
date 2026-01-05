
from web3 import Web3
import json
import os
from dotenv import load_dotenv

load_dotenv()

# Connect to Mantle (or Localhost)
RPC_URL = os.getenv("RPC_URL", "http://127.0.0.1:8545")
PRIVATE_KEY = os.getenv("PRIVATE_KEY", "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80") # Hardhat User 0
CONTRACT_ADDRESS = os.getenv("CONTRACT_ADDRESS", "0x5FbDB2315678afecb367f032d93F642f64180aa3") # Localhost Deployment

def get_web3():
    return Web3(Web3.HTTPProvider(RPC_URL))

def get_contract(web3):
    # Load ABI
    # In a real deployed env, we might load from file or copied constant
    # For now, we assume ABI is available in a file or we hardcode a minimal one
    
    # Minimal ABI for updateScore and batchUpdateScore
    abi = [
        {
            "inputs": [
                {"internalType": "string", "name": "_githubUsername", "type": "string"},
                {"internalType": "uint256", "name": "_score", "type": "uint256"}
            ],
            "name": "updateScore",
            "outputs": [],
            "stateMutability": "nonpayable",
            "type": "function"
        },
        {
            "inputs": [
                {"internalType": "string[]", "name": "_githubUsernames", "type": "string[]"},
                {"internalType": "uint256[]", "name": "_scores", "type": "uint256[]"}
            ],
            "name": "batchUpdateScore",
            "outputs": [],
            "stateMutability": "nonpayable",
            "type": "function"
        }
    ]
    
    if not CONTRACT_ADDRESS:
        raise ValueError("CONTRACT_ADDRESS not set")
        
    return web3.eth.contract(address=CONTRACT_ADDRESS, abi=abi)

def update_score_onchain(username, score):
    w3 = get_web3()
    contract = get_contract(w3)
    account = w3.eth.account.from_key(PRIVATE_KEY)
    
    print(f"Updating score for {username} to {score}...")
    
    # Build transaction
    tx = contract.functions.updateScore(username, score).build_transaction({
        'from': account.address,
        'nonce': w3.eth.get_transaction_count(account.address),
        'gas': 200000,
        'gasPrice': w3.eth.gas_price
    })
    
    # Sign and send
    signed_tx = w3.eth.account.sign_transaction(tx, PRIVATE_KEY)
    tx_hash = w3.eth.send_raw_transaction(signed_tx.raw_transaction)
    
    print(f"Transaction sent: {tx_hash.hex()}")
    return w3.eth.wait_for_transaction_receipt(tx_hash)
