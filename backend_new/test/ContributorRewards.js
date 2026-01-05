const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("ContributorRewards", function () {
    it("Should set and get a score", async function () {
        const ContributorRewards = await ethers.getContractFactory("ContributorRewards");
        const contract = await ContributorRewards.deploy();
        await contract.waitForDeployment();

        const githubUser = "tester";
        const score = 42;

        await contract.updateScore(githubUser, score);
        expect(await contract.getScore(githubUser)).to.equal(score);
    });
});
