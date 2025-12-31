// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title ContributorRewards
 * @dev This contract tracks contributions and rewards for open-source developers.
 */
contract ContributorRewards {
    // The owner is the one who can update scores (the "Oracle")
    address public owner;

    // A mapping stores data like a dictionary: key (GitHub username) => value (Score)
    mapping(string => uint256) public contributorScores;

    // Events allow us to "log" changes on the blockchain so our website can see them
    event ScoreUpdated(string githubUsername, uint256 newScore);

    // This runs once when the contract is created
    constructor() {
        owner = msg.sender; // The person who deploys the contract is the owner
    }

    // A "modifier" is a rule that we can apply to functions
    modifier onlyOwner() {
        require(msg.sender == owner, "Only the owner can do this");
        _; // This means "continue with the function"
    }

    /**
     * @dev Updates the score for a specific GitHub user.
     * @param _githubUsername The GitHub handle of the contributor.
     * @param _score The numeric score calculated by our rules/AI.
     */
    function updateScore(string memory _githubUsername, uint256 _score) public onlyOwner {
        contributorScores[_githubUsername] = _score;
        emit ScoreUpdated(_githubUsername, _score);
    }

    /**
     * @dev A simple function to check a score without spending "Gas" (transaction fees).
     * @param _githubUsername The GitHub handle to look up.
     */
    function getScore(string memory _githubUsername) public view returns (uint256) {
        return contributorScores[_githubUsername];
    }
}
