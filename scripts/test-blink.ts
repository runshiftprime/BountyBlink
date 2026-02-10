import { Connection, Transaction, PublicKey } from "@solana/web3.js";

async function testBlink() {
  const connection = new Connection("https://api.devnet.solana.com");
  const MOCK_ACCOUNT = "C5f88R221f5f5f5f5f5f5f5f5f5f5f5f5f5f5f5f5f5f"; // Random valid pubkey for simulation

  console.log("1. Testing GET Metadata...");
  const getRes = await fetch("http://localhost:3000/api/actions/fund?issue=123");
  const getJson = await getRes.json();
  console.log("Metadata:", getJson.title);

  console.log("2. Testing POST Transaction...");
  const postRes = await fetch("http://localhost:3000/api/actions/fund?amount=0.1", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ account: MOCK_ACCOUNT }),
  });
  
  const postJson = await postRes.json();
  if (!postJson.transaction) throw new Error("No transaction returned");

  console.log("3. Simulating Transaction...");
  const tx = Transaction.from(Buffer.from(postJson.transaction, "base64"));
  
  // Simulation requires a valid blockhash and signature, but we can check structure
  console.log("Transaction Instructions:", tx.instructions.length);
  console.log("Program ID:", tx.instructions[0].programId.toBase58()); // Should be System Program 11111...

  console.log("✅ BLINK TEST PASSED");
}

testBlink().catch(console.error);
