import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let proposals = []; // dummy storage
let idCounter = 1;

app.get("/api/proposals", (req, res) => {
  res.json({ proposals });
});

app.post("/api/proposals", (req, res) => {
  const { description } = req.body;
  const proposal = { id: idCounter++, description };
  proposals.push(proposal);
  res.json({ proposal });
});

app.post("/api/vote", (req, res) => {
  const { proposalId, userAddress } = req.body;
  res.json({ message: `Vote validated for ${userAddress} on proposal ${proposalId}` });
});

app.listen(5000, () => console.log("Server running on port 5000"));



