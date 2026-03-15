import { generatePrivateKey, privateKeyToAccount } from 'viem/accounts';

/**
 * Generate a new Celo wallet for Jara Agent
 * Run: npx tsx scripts/generate-wallet.ts
 */

const privateKey = generatePrivateKey();
const account = privateKeyToAccount(privateKey);

console.log('');
console.log('=== Jara Agent Wallet Generated ===');
console.log('');
console.log('Address:     ', account.address);
console.log('Private Key: ', privateKey);
console.log('');
console.log('Add these to your .env file:');
console.log('');
console.log(`CELO_PRIVATE_KEY=${privateKey}`);
console.log(`AGENT_WALLET_ADDRESS=${account.address}`);
console.log('');
console.log('Next steps:');
console.log('1. Get testnet CELO + cUSD from https://faucet.celo.org (Alfajores)');
console.log('2. For mainnet, send a small amount of CELO for gas fees');
console.log('');
console.log('WARNING: Keep the private key secret! Never commit it to git.');
console.log('');
