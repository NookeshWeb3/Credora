const { ethers } = require("hardhat");

async function main() {
    console.log("--- Starting Mantle Rewards MVP Demo ---");

    // 1. Get the contract we compiled
    const ContributorRewards = await ethers.getContractFactory("ContributorRewards");

    // 2. "Deploy" it to a virtual blockchain in memory
    console.log("Deploying contract...");
    const contract = await ContributorRewards.deploy();
    await contract.waitForDeployment();
    const address = await contract.getAddress();
    console.log("Contract deployed at:", address);

    // 3. Update a score for a contributor
    const githubUser = "hackathon-beginner";
    const newScore = 42;
    console.log(`Setting score for ${githubUser} to ${newScore}...`);
    const tx = await contract.updateScore(githubUser, newScore);
    await tx.wait(); // Wait for the transaction to be "mined"

    // 4. Read the score back
    console.log("Reading score back from blockchain...");
    const score = await contract.getScore(githubUser);
    console.log(`The score for ${githubUser} is: ${score.toString()}`);

    console.log("--- Demo Completed Successfully ---");
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
