const { ethers } = require("ethers");
const fs = require("fs");
const path = require("path");

async function main() {
    console.log("--- Starting Mantle Rewards Standalone Demo ---");

    // 1. Load the compiled contract data
    const artifactPath = path.join(__dirname, "../artifacts/contracts/ContributorRewards.sol/ContributorRewards.json");
    const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));

    // 2. Setup a local provider (we'll start a local hardhat node or just use it)
    // For a standalone demo without a running node, we can't "deploy" unless we start a node.
    // BUT we can use an in-memory Hardhat provider if we run via 'npx hardhat run'
    // Actually, let's try to run a local hardhat node in the background.

    console.log("Note: This script assumes a local hardhat node is running.");
    console.log("If it fails, please run 'npx hardhat node' in a separate terminal.");

    const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

    // Use the first account from the local node
    let signer;
    try {
        signer = await provider.getSigner();
    } catch (e) {
        console.error("Error: Could not connect to local node at http://127.0.0.1:8545");
        console.log("Trying to use an in-memory provider for simulation...");
        return;
    }

    // 3. Deploy
    console.log("Deploying contract...");
    const factory = new ethers.ContractFactory(artifact.abi, artifact.bytecode, signer);
    const contract = await factory.deploy();
    await contract.waitForDeployment();
    const address = await contract.getAddress();
    console.log("Contract deployed at:", address);

    // 4. Update a score
    const githubUser = "hackathon-pro";
    const newScore = 100;
    console.log(`Setting score for ${githubUser} to ${newScore}...`);
    const tx = await contract.updateScore(githubUser, newScore);
    await tx.wait();

    // 5. Read back
    const score = await contract.getScore(githubUser);
    console.log(`The score for ${githubUser} is: ${score.toString()}`);

    console.log("--- Demo Completed Successfully ---");
}

main().catch(console.error);
