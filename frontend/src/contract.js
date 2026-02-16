import { ethers } from "ethers";

export const CONTRACT_ADDRESS = "0xfDDaB08150C791e149e35219cbA25780A7fE3C50"; // Proxy address ( Works with UUPS / ERC1967 proxy)

export const CONTRACT_ABI = [
  // ========== Read ui data ==========

  // Total eth in the pool
  {
    inputs: [],
    name: "getPoolBalance",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },

  // participants in current round
  {
    inputs: [],
    name: "getParticipants",
    outputs: [{ internalType: "address[]", name: "", type: "address[]" }],
    stateMutability: "view",
    type: "function",
  },

  // Check if user already joined current round
  {
    inputs: [{ internalType: "address", name: "", type: "address" }],
    name: "hasJoined",
    outputs: [{ internalType: "bool", name: "", type: "bool" }],
    stateMutability: "view",
    type: "function",
  },

  // Timestamp when current round started
  {
    inputs: [],
    name: "roundStart",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },

  // Round duration in seconds (used for countdown timer)
  {
    inputs: [],
    name: "ROUND_DURATION",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },

  // Current round number
  {
    inputs: [],
    name: "roundId",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },

  // Winner address for a specific round
  {
    inputs: [{ internalType: "uint256", name: "_roundId", type: "uint256" }],
    name: "getRewardRecipient",
    outputs: [{ internalType: "address", name: "", type: "address" }],
    stateMutability: "view",
    type: "function",
  },

  // Contract owner (admin)
  {
    inputs: [],
    name: "owner",
    outputs: [{ internalType: "address", name: "", type: "address" }],
    stateMutability: "view",
    type: "function",
  },

  /* ========== Write-user and admin sction========== */

  // Join pool (payable)
  {
    inputs: [],
    name: "joinPool",
    outputs: [],
    stateMutability: "payable",
    type: "function",
  },

  // Admin: request randomness & pick winner
  {
    inputs: [],
    name: "requestRandomWinner",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },

  // Admin: reset state and start a new round
  {
    inputs: [],
    name: "startNewRound",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },

  /* ========== EVENTS (OPTIONAL BUT SAFE) ========== */
  // Prevents "unknown fragment" errors if you ever listen to events

  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "uint256",
        name: "roundId",
        type: "uint256",
      },
      {
        indexed: true,
        internalType: "address",
        name: "winner",
        type: "address",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "amount",
        type: "uint256",
      },
    ],
    name: "RewardDistributed",
    type: "event",
  },

  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "uint256",
        name: "roundId",
        type: "uint256",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "startTime",
        type: "uint256",
      },
    ],
    name: "NewRoundStarted",
    type: "event",
  },
];

/**
 * Helper to instantiate the contract
 * ABI = implementation
 * Address = proxy
 */
export function getContract(signer) {
  return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
}
