const { ethers } = require("ethers");
const fs = require("fs");
const path = require("path");

async function main() {
    // Connect to local Hardhat node
    const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

    // Use the first default Hardhat account (Private Key)
    const privateKey = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";
    const signer = new ethers.Wallet(privateKey, provider);

    console.log("Deploying from account:", signer.address);

    // Load compiled artifact
    const artifactPath = path.join(__dirname, "../artifacts/contracts/ContributorRewards.sol/ContributorRewards.json");
    if (!fs.existsSync(artifactPath)) {
        console.error("Artifact not found! Did you compile?");
        process.exit(1);
    }
    const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));

    // Deploy
    const factory = new ethers.ContractFactory(artifact.abi, artifact.bytecode, signer);
    console.log("Sending deployment transaction...");
    const contract = await factory.deploy();

    await contract.waitForDeployment();

    const address = await contract.getAddress();
    console.log("ContributorRewards deployed to:", address);
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
