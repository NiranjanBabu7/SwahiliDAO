// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract SwahiliDAO {
    struct Proposal {
        uint id;
        string description;
        uint voteCount;
        bool executed;
        mapping(address => bool) voters;
    }

    mapping(uint => Proposal) public proposals;
    uint public proposalCount = 0;
    IERC20 public governanceToken;

    constructor(address _tokenAddress) {
        governanceToken = IERC20(_tokenAddress);
    }

    function createProposal(string memory _desc) external {
        proposalCount++;
        proposals[proposalCount].id = proposalCount;
        proposals[proposalCount].description = _desc;
        proposals[proposalCount].voteCount = 0;
        proposals[proposalCount].executed = false;
    }

    function vote(uint _proposalId) external {
        Proposal storage proposal = proposals[_proposalId];
        require(!proposal.voters[msg.sender], "Already voted");
        uint balance = governanceToken.balanceOf(msg.sender);
        require(balance > 0, "No voting power");
        proposal.voteCount += balance;
        proposal.voters[msg.sender] = true;
    }

    function executeProposal(uint _proposalId) external {
        Proposal storage proposal = proposals[_proposalId];
        require(!proposal.executed, "Already executed");
        require(proposal.voteCount > 0, "Not enough votes");
        proposal.executed = true;
    }
}
