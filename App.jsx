import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [proposals, setProposals] = useState([]);
  const [newProposal, setNewProposal] = useState("");
  const [status, setStatus] = useState("");

  const backendUrl = "http://localhost:5000";

  // Fetch proposals from backend
  const fetchProposals = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/proposals`);
      setProposals(res.data.proposals || []);
    } catch (err) {
      setStatus("Error connecting to backend");
    }
  };

  useEffect(() => {
    fetchProposals();
  }, []);

  // Create new proposal
  const handleCreateProposal = async () => {
    if (!newProposal) return;
    try {
      const res = await axios.post(`${backendUrl}/api/proposals`, { description: newProposal });
      setProposals([...proposals, res.data.proposal]);
      setNewProposal("");
      setStatus("Proposal created!");
    } catch (err) {
      setStatus("Error creating proposal");
    }
  };

  // Vote on proposal
  const handleVote = async (id) => {
    try {
      const res = await axios.post(`${backendUrl}/api/vote`, { proposalId: id, userAddress: "0xUser" });
      setStatus(res.data.message);
    } catch (err) {
      setStatus("Error voting");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center text-blue-600">SwahiliDAO</h1>
      <p className="text-center mt-2 text-gray-700">{status}</p>

      {/* Create Proposal */}
      <div className="max-w-xl mx-auto mt-6 bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-semibold mb-4">Create Proposal</h2>
        <textarea
          className="w-full border rounded p-2 mb-2"
          rows={3}
          placeholder="Enter proposal description"
          value={newProposal}
          onChange={(e) => setNewProposal(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={handleCreateProposal}
        >
          Submit Proposal
        </button>
      </div>

      {/* List Proposals */}
      <div className="max-w-xl mx-auto mt-6">
        <h2 className="text-2xl font-semibold mb-4">Proposals</h2>
        {proposals.length === 0 ? (
          <p className="text-gray-500">No proposals yet</p>
        ) : (
          proposals.map((p) => (
            <div key={p.id} className="bg-white p-4 mb-3 rounded shadow">
              <p className="font-medium">{p.description}</p>
              <button
                className="mt-2 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                onClick={() => handleVote(p.id)}
              >
                Vote
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;

