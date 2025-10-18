// routes/proposals.js
import express from 'express';
import { createProposalAI, voteProposal } from '../ai/swahiliLLM.js';

const router = express.Router();

router.post('/create', async (req, res) => {
  const { description } = req.body;
  const summary = await createProposalAI(description);
  res.json({ message: 'Proposal created', summary });
});

router.post('/vote', async (req, res) => {
  const { proposalId, userAddress } = req.body;
  const tx = await voteProposal(proposalId, userAddress);
  res.json({ message: 'Vote submitted', tx });
});

export default router;

