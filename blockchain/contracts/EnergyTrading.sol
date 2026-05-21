// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title EnergyTrading
 * @dev Main contract for decentralized energy trading on GridChain
 */

contract EnergyTrading {
    // State variables
    address public owner;
    uint256 public platformFee = 2; // 2% fee
    uint256 public totalTransactions = 0;

    // Energy token balance
    mapping(address => uint256) public energyTokens;
    mapping(address => uint256) public walletBalance;

    // User structure
    struct User {
        address walletAddress;
        string username;
        uint256 totalEnergyTraded;
        uint256 totalRevenue;
        bool isActive;
    }

    // Transaction structure
    struct Transaction {
        uint256 id;
        address seller;
        address buyer;
        uint256 energyAmount;
        uint256 pricePerUnit;
        uint256 totalPrice;
        uint256 timestamp;
        bool completed;
    }

    // Auction structure
    struct Auction {
        uint256 id;
        address seller;
        uint256 energyAmount;
        uint256 startPrice;
        uint256 currentPrice;
        uint256 endTime;
        address highestBidder;
        bool ended;
    }

    // Mappings
    mapping(address => User) public users;
    mapping(uint256 => Transaction) public transactions;
    mapping(uint256 => Auction) public auctions;

    // Events
    event UserRegistered(address indexed user, string username);
    event TransactionCreated(
        uint256 indexed transactionId,
        address indexed seller,
        address indexed buyer,
        uint256 energyAmount,
        uint256 totalPrice
    );
    event TransactionCompleted(uint256 indexed transactionId);
    event AuctionCreated(
        uint256 indexed auctionId,
        address indexed seller,
        uint256 energyAmount,
        uint256 startPrice
    );
    event BidPlaced(
        uint256 indexed auctionId,
        address indexed bidder,
        uint256 bidAmount
    );
    event AuctionEnded(
        uint256 indexed auctionId,
        address indexed winner,
        uint256 finalPrice
    );
    event FeeCollected(uint256 amount);

    // Modifiers
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }

    modifier onlyRegistered() {
        require(users[msg.sender].isActive, "User not registered");
        _;
    }

    // Constructor
    constructor() {
        owner = msg.sender;
    }

    /**
     * @dev Register a new user
     */
    function registerUser(string memory _username) public {
        require(
            !users[msg.sender].isActive,
            "User already registered"
        );

        users[msg.sender] = User({
            walletAddress: msg.sender,
            username: _username,
            totalEnergyTraded: 0,
            totalRevenue: 0,
            isActive: true
        });

        emit UserRegistered(msg.sender, _username);
    }

    /**
     * @dev Create an energy transaction
     */
    function createTransaction(
        address _buyer,
        uint256 _energyAmount,
        uint256 _pricePerUnit
    ) public onlyRegistered returns (uint256) {
        require(_energyAmount > 0, "Energy amount must be greater than 0");
        require(
            energyTokens[msg.sender] >= _energyAmount,
            "Insufficient energy tokens"
        );

        uint256 totalPrice = _energyAmount * _pricePerUnit;
        uint256 fee = (totalPrice * platformFee) / 100;
        uint256 sellerAmount = totalPrice - fee;

        totalTransactions++;
        uint256 transactionId = totalTransactions;

        transactions[transactionId] = Transaction({
            id: transactionId,
            seller: msg.sender,
            buyer: _buyer,
            energyAmount: _energyAmount,
            pricePerUnit: _pricePerUnit,
            totalPrice: totalPrice,
            timestamp: block.timestamp,
            completed: false
        });

        emit TransactionCreated(
            transactionId,
            msg.sender,
            _buyer,
            _energyAmount,
            totalPrice
        );

        return transactionId;
    }

    /**
     * @dev Complete a transaction (with payment)
     */
    function completeTransaction(uint256 _transactionId) public payable {
        Transaction storage txn = transactions[_transactionId];

        require(!txn.completed, "Transaction already completed");
        require(msg.sender == txn.buyer, "Only buyer can complete transaction");
        require(
            msg.value >= txn.totalPrice,
            "Insufficient payment"
        );

        // Calculate fee
        uint256 fee = (txn.totalPrice * platformFee) / 100;
        uint256 sellerAmount = txn.totalPrice - fee;

        // Transfer energy tokens
        energyTokens[txn.seller] -= txn.energyAmount;
        energyTokens[txn.buyer] += txn.energyAmount;

        // Transfer funds
        walletBalance[txn.seller] += sellerAmount;
        users[txn.seller].totalRevenue += sellerAmount;
        users[txn.seller].totalEnergyTraded += txn.energyAmount;

        // Collect fee
        walletBalance[owner] += fee;
        emit FeeCollected(fee);

        txn.completed = true;
        emit TransactionCompleted(_transactionId);
    }

    /**
     * @dev Create an auction
     */
    function createAuction(
        uint256 _energyAmount,
        uint256 _startPrice,
        uint256 _duration
    ) public onlyRegistered returns (uint256) {
        require(_energyAmount > 0, "Energy amount must be greater than 0");
        require(_startPrice > 0, "Start price must be greater than 0");
        require(
            energyTokens[msg.sender] >= _energyAmount,
            "Insufficient energy tokens"
        );

        uint256 auctionId = totalTransactions + 1;
        totalTransactions++;

        auctions[auctionId] = Auction({
            id: auctionId,
            seller: msg.sender,
            energyAmount: _energyAmount,
            startPrice: _startPrice,
            currentPrice: _startPrice,
            endTime: block.timestamp + _duration,
            highestBidder: address(0),
            ended: false
        });

        emit AuctionCreated(auctionId, msg.sender, _energyAmount, _startPrice);

        return auctionId;
    }

    /**
     * @dev Place a bid on an auction
     */
    function placeBid(uint256 _auctionId, uint256 _bidAmount) public {
        Auction storage auction = auctions[_auctionId];

        require(!auction.ended, "Auction has ended");
        require(
            block.timestamp < auction.endTime,
            "Auction time has expired"
        );
        require(
            _bidAmount > auction.currentPrice,
            "Bid must be higher than current price"
        );

        // Update auction
        auction.highestBidder = msg.sender;
        auction.currentPrice = _bidAmount;

        emit BidPlaced(_auctionId, msg.sender, _bidAmount);
    }

    /**
     * @dev End an auction
     */
    function endAuction(uint256 _auctionId) public {
        Auction storage auction = auctions[_auctionId];

        require(!auction.ended, "Auction already ended");
        require(
            block.timestamp >= auction.endTime,
            "Auction is still ongoing"
        );

        auction.ended = true;

        if (auction.highestBidder != address(0)) {
            emit AuctionEnded(
                _auctionId,
                auction.highestBidder,
                auction.currentPrice
            );
        }
    }

    /**
     * @dev Get user information
     */
    function getUser(address _userAddress)
        public
        view
        returns (User memory)
    {
        return users[_userAddress];
    }

    /**
     * @dev Get transaction details
     */
    function getTransaction(uint256 _transactionId)
        public
        view
        returns (Transaction memory)
    {
        return transactions[_transactionId];
    }

    /**
     * @dev Get auction details
     */
    function getAuction(uint256 _auctionId)
        public
        view
        returns (Auction memory)
    {
        return auctions[_auctionId];
    }

    /**
     * @dev Deposit energy tokens (for testing)
     */
    function depositEnergyTokens(uint256 _amount) public {
        energyTokens[msg.sender] += _amount;
    }

    /**
     * @dev Withdraw funds
     */
    function withdrawFunds(uint256 _amount) public {
        require(
            walletBalance[msg.sender] >= _amount,
            "Insufficient balance"
        );

        walletBalance[msg.sender] -= _amount;
        payable(msg.sender).transfer(_amount);
    }
}
