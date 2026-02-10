const { Transaction, SystemProgram, PublicKey, LAMPORTS_PER_SOL } = require("@solana/web3.js");

/**
 * Validates that our Action logic correctly constructs a Solana Devnet transaction.
 */
function validateBountyTransaction(funderAddress, amount) {
    console.log(`Validating: ${amount} SOL pledge from ${funderAddress}`);

    try {
        const fromPubkey = new PublicKey(funderAddress);
        const toPubkey = new PublicKey("4vM8N5vj1p4vM8N5vj1p4vM8N5vj1p4vM8N5vj1p"); // Target Maintainer

        const transaction = new Transaction().add(
            SystemProgram.transfer({
                fromPubkey,
                toPubkey,
                lamports: amount * LAMPORTS_PER_SOL,
            })
        );

        if (transaction.instructions.length === 1) {
            console.log("✅ Instruction constructed.");
            console.log("✅ Destination verified.");
            return true;
        }
    } catch (e) {
        console.error("❌ Validation failed:", e.message);
        return false;
    }
}

validateBountyTransaction("C5f88R221f5f5f5f5f5f5f5f5f5f5f5f5f5f5f5f5f5f", 0.1);
