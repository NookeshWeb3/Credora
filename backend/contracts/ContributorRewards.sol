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
    struct Contributor {
        uint256 score;
        uint256 lastUpdated;
    }

    mapping(string => Contributor) public contributors;

    event ScoreUpdated(string githubUsername, uint256 newScore, uint256 timestamp);

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Only the owner can do this");
        _;
    }

    function updateScore(string memory _githubUsername, uint256 _score) public onlyOwner {
        contributors[_githubUsername] = Contributor(_score, block.timestamp);
        emit ScoreUpdated(_githubUsername, _score, block.timestamp);
    }

    function batchUpdateScore(string[] memory _githubUsernames, uint256[] memory _scores) public onlyOwner {
        require(_githubUsernames.length == _scores.length, "Mismatched arrays");
        for (uint i = 0; i < _githubUsernames.length; i++) {
            updateScore(_githubUsernames[i], _scores[i]);
        }
    }

    function getScore(string memory _githubUsername) public view returns (uint256, uint256) {
        Contributor memory c = contributors[_githubUsername];
        return (c.score, c.lastUpdated);
    }
}
