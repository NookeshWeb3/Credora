const hre = require("hardhat");

async function main() {
    console.log("Starting deployment to Sepolia...");

    // 1. Get the contract to deploy
    const ContributorRewards = await hre.ethers.getContractFactory("ContributorRewards");

    // 2. Deploy the contract
    console.log("Deploying contract... please wait.");
    const contract = await ContributorRewards.deploy();

    // 3. Wait for deployment to finish
    await contract.waitForDeployment();

    const address = await contract.getAddress();
    console.log(`Success! ContributorRewards deployed to: ${address}`);
    console.log("Check it on Etherscan: https://sepolia.etherscan.io/address/" + address);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
