import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "./contract";
import "./index.css";
import "./App.css";

function App() {
  /* ================= STATE ================= */
  const [account, setAccount] = useState(null);
  const [contract, setContract] = useState(null);

  const [balance, setBalance] = useState("0");
  const [participants, setParticipants] = useState([]);
  const [hasJoined, setHasJoined] = useState(false);

  const [roundStart, setRoundStart] = useState(null);
  const [roundDuration, setRoundDuration] = useState(null);
  const [timeLeft, setTimeLeft] = useState(null);

  const [winner, setWinner] = useState(null);
  const [isOwner, setIsOwner] = useState(false);

  const [loading, setLoading] = useState(false);

  /* ================= WALLET ================= */
  async function connectWallet() {
    if (!window.ethereum) {
      alert("MetaMask not detected");
      return;
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    const network = await provider.getNetwork();

    if (network.chainId !== 11155111n) {
      alert("Please switch MetaMask to Sepolia");
      return;
    }

    const signer = await provider.getSigner();
    const address = await signer.getAddress();

    const poolContract = new ethers.Contract(
      CONTRACT_ADDRESS,
      CONTRACT_ABI,
      signer,
    );

    setAccount(address);
    setContract(poolContract);
  }

  /* ================= LOAD DATA ================= */
  async function loadData() {
    if (!contract || !account) return;

    try {
      const [bal, users, joined] = await Promise.all([
        contract.getPoolBalance(),
        contract.getParticipants(),
        contract.hasJoined(account),
      ]);

      setBalance(ethers.formatEther(bal));
      setParticipants(users);
      setHasJoined(joined);
    } catch (err) {
      console.error("Error loading data:", err);
    }
  }

  async function loadOwner() {
    if (!contract || !account) return;
    try {
      const owner = await contract.owner();
      setIsOwner(owner.toLowerCase() === account.toLowerCase());
    } catch {
      setIsOwner(false);
    }
  }

  async function loadRoundInfo() {
    if (!contract) return;
    try {
      const [start, duration] = await Promise.all([
        contract.roundStart(),
        contract.ROUND_DURATION(),
      ]);

      setRoundStart(Number(start));
      setRoundDuration(Number(duration));
    } catch (err) {
      console.error("Error loading round info:", err);
    }
  }

  async function loadWinner() {
    if (!contract) return;
    try {
      const round = await contract.roundId();
      const w = await contract.getRewardRecipient(round);
      setWinner(w !== ethers.ZeroAddress ? w : null);
    } catch {
      setWinner(null);
    }
  }

  /* ================= EFFECTS ================= */
  useEffect(() => {
    document.title = "RedStakeETH"; // page title

    if (!contract || !account) return;

    loadData();
    loadOwner();
    loadRoundInfo();
    loadWinner();

    const interval = setInterval(() => {
      loadData();
      loadRoundInfo();
      loadWinner();
    }, 10000);

    return () => clearInterval(interval);
  }, [contract, account]);

  // Countdown timer
  useEffect(() => {
    if (!roundStart || !roundDuration) return;

    const interval = setInterval(() => {
      const now = Math.floor(Date.now() / 1000);
      const end = roundStart + roundDuration;
      const remaining = end - now;
      setTimeLeft(remaining > 0 ? remaining : 0);
    }, 1000);

    return () => clearInterval(interval);
  }, [roundStart, roundDuration]);

  /* ================= ACTIONS ================= */
  const roundClosed = timeLeft === 0;

  async function joinPool() {
    if (!contract) return;
    if (hasJoined) return alert("You already joined this round!");
    if (roundClosed) return alert("Round closed!");

    try {
      setLoading(true);
      const tx = await contract.joinPool({ value: ethers.parseEther("0.01") });
      await tx.wait();
      await loadData();
    } catch (err) {
      console.error(err);
      alert("Join failed: " + (err?.reason || err?.message));
    } finally {
      setLoading(false);
    }
  }

  async function pickWinner() {
    if (!contract) return;
    if (!isOwner) return alert("Only the owner can pick a winner");
    if (!roundClosed) return alert("Round is still active");
    if (participants.length === 0) return alert("No participants to pick from");

    try {
      const tx = await contract.requestRandomWinner();
      await tx.wait();
      alert("Random winner requested!");
    } catch (err) {
      console.error(err);
      alert("Pick winner failed: " + (err?.reason || err?.message));
    }
  }

  async function restartRound() {
    if (!contract) return;
    if (!isOwner) return alert("Only the owner can restart the round");

    try {
      const tx = await contract.startNewRound();
      await tx.wait();
      setWinner(null);
      await loadRoundInfo();
    } catch (err) {
      console.error(err);
      alert("Restart round failed: " + (err?.reason || err?.message));
    }
  }

  /* ================= HELPERS ================= */
  const formatTime = (seconds) => {
    if (seconds === null) return "--:--";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  /* ================= UI ================= */
  return (
    <div className="app">
      <div className="container">
        {/* LOGO */}
        <div className="logo">
          <img src="/eth-red.png" alt="Ethereum Logo" className="eth-spin" />
          <h1>RedStakeETH</h1>
        </div>

        {/* DESCRIPTION */}
        <p className="subtitle">
          Decentralized ETH sweepstake on Sepolia.
          <br />
          Minimum entry <strong>0.01 ETH</strong>. One random winner takes all.
        </p>

        {!account ? (
          <button className="btn" onClick={connectWallet}>
            Connect Wallet
          </button>
        ) : (
          <>
            {/* STATS */}
            <div className="stats">
              <div className="stat-card">
                <div className="stat-label">Pool Balance</div>
                <div className="stat-value">{balance} ETH</div>
              </div>

              <div className="stat-card">
                <div className="stat-label">Participants</div>
                <div className="stat-value">{participants.length}</div>
              </div>

              <div className="stat-card">
                <div className="stat-label">Entry Fee</div>
                <div className="stat-value">0.01 ETH</div>
              </div>
            </div>

            {/* TIMER */}
            <div className="timer-ring">
              <svg>
                <circle />
                <circle className="progress" />
              </svg>
              <div className="time-text">{formatTime(timeLeft)}</div>
            </div>

            {/* ACTIONS */}
            <div className="card">
              <button
                className="btn"
                disabled={hasJoined || loading || roundClosed}
                onClick={joinPool}
              >
                {roundClosed
                  ? "Round Closed"
                  : hasJoined
                  ? "Already Joined"
                  : loading
                  ? "Processing..."
                  : "Enter Pool (0.01 ETH)"}
              </button>

              {isOwner && roundClosed && (
                <>
                  <button className="btn secondary" onClick={pickWinner}>
                    Pick Winner
                  </button>
                  <button className="btn secondary" onClick={restartRound}>
                    Start New Round
                  </button>
                </>
              )}
            </div>

            {/* PARTICIPANTS */}
            <div className="card participants">
              <h3>Participants</h3>
              {participants.length === 0 ? (
                <p className="muted">No participants yet</p>
              ) : (
                participants.map((p, i) => (
                  <div key={i} className="participant">
                    {p}
                  </div>
                ))
              )}
            </div>

            {/* WINNER */}
            {winner && (
              <div className="winner-box">
                Winner: {winner.slice(0, 6)}...{winner.slice(-4)}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
