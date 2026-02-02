// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/common/ERC2981.sol";
import "@openzeppelin/contracts/utils/cryptography/MerkleProof.sol";

contract NFTLaunchpad is ERC721, Ownable, ERC2981 {
    // ---------- SALE STATE ----------
    enum SaleState {
        Paused,
        Allowlist,
        Public
    }

    SaleState public saleState;

    // ---------- SUPPLY ----------
    uint256 public totalMinted;
    uint256 public immutable maxSupply;

    // ---------- PRICE ----------
    uint256 public price;

    // ---------- ALLOWLIST ----------
    bytes32 public merkleRoot;
    mapping(address => uint256) public mintedPerWallet;
    uint256 public constant MAX_PER_WALLET = 5;

    // ---------- CONSTRUCTOR ----------
    constructor(
        string memory name_,
        string memory symbol_,
        uint256 maxSupply_,
        uint256 price_
    ) ERC721(name_, symbol_) Ownable(msg.sender) {
        maxSupply = maxSupply_;
        price = price_;
        saleState = SaleState.Paused;

        // 5% royalty
        _setDefaultRoyalty(msg.sender, 500);
    }

    // ---------- OWNER FUNCTIONS ----------
    function setPrice(uint256 newPrice) external onlyOwner {
        price = newPrice;
    }

    function setSaleState(SaleState newState) external onlyOwner {
        saleState = newState;
    }

    function setMerkleRoot(bytes32 newRoot) external onlyOwner {
        merkleRoot = newRoot;
    }

    function pause() external onlyOwner {
        saleState = SaleState.Paused;
    }

    function unpause(SaleState targetState) external onlyOwner {
        require(
            targetState == SaleState.Allowlist || targetState == SaleState.Public,
            "Invalid state"
        );
        saleState = targetState;
    }

    function withdraw() external onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }

    // ---------- MINTING ----------
    function allowlistMint(
        bytes32[] calldata merkleProof,
        uint256 quantity
    ) external payable {
        require(saleState == SaleState.Allowlist, "Allowlist not active");
        require(msg.value == price * quantity, "Wrong ETH");
        require(totalMinted + quantity <= maxSupply, "Sold out");
        require(
            mintedPerWallet[msg.sender] + quantity <= MAX_PER_WALLET,
            "Wallet limit exceeded"
        );

        bytes32 leaf = keccak256(abi.encodePacked(msg.sender));
        require(
            MerkleProof.verify(merkleProof, merkleRoot, leaf),
            "Invalid proof"
        );

        _mintTokens(msg.sender, quantity);
    }

    function publicMint(uint256 quantity) external payable {
        require(saleState == SaleState.Public, "Public sale not active");
        require(msg.value == price * quantity, "Wrong ETH");
        require(totalMinted + quantity <= maxSupply, "Sold out");
        require(
            mintedPerWallet[msg.sender] + quantity <= MAX_PER_WALLET,
            "Wallet limit exceeded"
        );

        _mintTokens(msg.sender, quantity);
    }

    // ---------- INTERNAL ----------
    function _mintTokens(address to, uint256 quantity) internal {
        mintedPerWallet[to] += quantity;

        for (uint256 i = 0; i < quantity; i++) {
            totalMinted++;
            _safeMint(to, totalMinted);
        }
    }

    // ---------- INTERFACES ----------
    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC2981)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
