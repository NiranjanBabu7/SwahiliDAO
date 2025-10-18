// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";

contract TokenizedAsset is ERC721 {
    uint public tokenCounter;

    constructor() ERC721("CommunityAsset", "CAsset") {
        tokenCounter = 0;
    }

    function mintAsset(address owner) external {
        _safeMint(owner, tokenCounter);
        tokenCounter++;
    }
}
