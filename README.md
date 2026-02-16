# EthSweepstake Ξ

A decentralized Ethereum sweepstake dApp where users enter a pool by staking ETH and a random winner takes all.

Built with **Solidity**, **React**, and **Ethers.js**, and deployed on the **Sepolia testnet**.

## Overview

EthSweepstake is a non-custodial, on-chain sweepstake application:

- Users connect their wallet and enter the pool with **0.01 ETH**
- All funds are locked securely in a smart contract
- Participants are tracked on-chain
- Each round runs for a fixed duration
- A random winner mechanism is implemented and under refinement

The frontend provides a clean, dark-themed UI with real-time pool data.

## Features

- Wallet connection via MetaMask
- ETH pool balance displayed live
- Participant tracking
- Countdown timer for each round
- Fully on-chain logic (no backend server)
- Dark UI with red-accent Web3 styling

## Tech Stack

### Smart Contracts

- **Solidity**
- **Ethereum Sepolia Testnet**
- **Chainlink VRF (integrated, refinement ongoing)**

### Frontend

- **React**
- **Ethers.js**
- **Vite**
- **CSS (custom dark theme)**

## Smart Contract

- Deployed on **Sepolia**
- Accepts ETH entries (0.01 ETH minimum)
- Tracks participants and pool balance
- Handles round timing and resets
- Winner selection logic implemented (in progress)

> All contract interactions are verifiable on Etherscan.
