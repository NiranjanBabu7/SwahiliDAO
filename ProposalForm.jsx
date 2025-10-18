import React, { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/proposals";

export default function ProposalForm() {
  const [description, setDescription] = useState("");
  const [summary, setSummary] = useState("");
  const [voteResult, setVoteResult] = useState("");

  const handleCreate = async () => {
    try {
      const res = await axios.post(`${API_URL}/create`, { description });
      setSummary(res.data.summary);
    } catch (err) {
      console.error(err);
    }
  };

  const handleVote = async () => {
    try {
      const res = await axios.post(`${API_URL}/vote`, {
        proposalId: 1,
        userAddress: "0xYourWalletAddress",
      });
      setVoteResult(res.data.tx);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <textarea
        className="border p-2 w-full mb-2"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Enter proposal description"
      />
      <button
        className="bg-blue-500 text-white px-4 py-2 mr-2"
        onClick={handleCreate}
      >
        Create Proposal
      </button>
      <button
        className="bg-green-500 text-white px-4 py-2"
        onClick={handleVote}
      >
        Vote Proposal
      </button>

      {summary && (
        <div className="mt-4 p-2 border">
          <strong>AI Summary (dummy):</strong> {summary}
        </div>
      )}

      {voteResult && (
        <div className="mt-2 p-2 border">
          <strong>Vote Result:</strong> {voteResult}
        </div>
      )}
    </div>
  );
}

