const { ethers } = require('ethers');
const dotenv = require('dotenv');

dotenv.config();

/**
 * Blockchain Configuration for GridChain
 * Initializes Ethers.js provider and signer for blockchain interactions
 */

let provider;
let signer;
let contract;

const initBlockchain = async () => {
  try {
    // Initialize provider (connection to blockchain)
    provider = new ethers.JsonRpcProvider(
      process.env.BLOCKCHAIN_RPC_URL || 'http://localhost:8545'
    );

    // Initialize signer with private key
    signer = new ethers.Wallet(
      process.env.PRIVATE_KEY || '0x0000000000000000000000000000000000000000000000000000000000000000',
      provider
    );

    // Test connection
    const blockNumber = await provider.getBlockNumber();
    console.log(`✓ Blockchain Connected: Block ${blockNumber}`);

    return { provider, signer };
  } catch (error) {
    console.error(`✗ Blockchain Connection Error: ${error.message}`);
    return null;
  }
};

const getProvider = () => provider;
const getSigner = () => signer;
const getContract = () => contract;

const setContract = (c) => {
  contract = c;
};

module.exports = {
  initBlockchain,
  getProvider,
  getSigner,
  getContract,
  setContract,
};
