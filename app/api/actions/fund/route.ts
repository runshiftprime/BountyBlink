import {
  ActionPostResponse,
  createPostResponse,
  ActionGetResponse,
  ActionPostRequest,
  createActionHeaders,
} from "@solana/actions";
import {
  Connection,
  PublicKey,
  SystemProgram,
  Transaction,
  clusterApiUrl,
  LAMPORTS_PER_SOL,
} from "@solana/web3.js";

const headers = createActionHeaders();

export const GET = async (req: Request) => {
  try {
    const { searchParams } = new URL(req.url);
    const issueUrl = searchParams.get("issue") || "https://github.com/runshiftprime/bountyblink";
    
    // For MVP, we'd fetch issue title from GitHub here
    const issueTitle = "Fix: UI Alignment Issue #42"; 

    const payload: ActionGetResponse = {
      title: "BountyBlink - Fund GitHub Issue",
      icon: new URL("/bounty-icon.png", req.url).toString(),
      description: `Support development for: ${issueTitle}. Your funds go directly to the repo maintainer.`,
      label: "Fund Bounty",
      links: {
        actions: [
          {
            label: "Pledge 0.1 SOL",
            href: `${req.url}&amount=0.1`,
          },
          {
            label: "Pledge 0.5 SOL",
            href: `${req.url}&amount=0.5`,
          },
          {
            label: "Pledge 1.0 SOL",
            href: `${req.url}&amount=1.0`,
          },
        ],
      },
    };

    return Response.json(payload, { headers });
  } catch (err) {
    console.error(err);
    return new Response("An unknown error occurred", { status: 500 });
  }
};

// DO NOT FORGET TO INCLUDE THE OPTIONS METHOD FOR CORS
export const OPTIONS = GET;

export const POST = async (req: Request) => {
  try {
    const { searchParams } = new URL(req.url);
    const amount = parseFloat(searchParams.get("amount") || "0.1");
    
    const body: ActionPostRequest = await req.json();
    let account: PublicKey;
    try {
      account = new PublicKey(body.account);
    } catch (err) {
      return new Response('Invalid "account" provided', {
        status: 400,
        headers,
      });
    }

    const connection = new Connection(clusterApiUrl("devnet"));
    
    // For MVP: Transfer to a hardcoded Devnet wallet (representing the repo maintainer)
    const DESTINATION_WALLET = new PublicKey("4vM8N5vj1p4vM8N5vj1p4vM8N5vj1p4vM8N5vj1p"); // Replace with actual devnet address for demo

    const transaction = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey: account,
        toPubkey: DESTINATION_WALLET,
        lamports: amount * LAMPORTS_PER_SOL,
      })
    );

    transaction.feePayer = account;
    transaction.recentBlockhash = (await connection.getLatestBlockhash()).blockhash;

    const payload: ActionPostResponse = await createPostResponse({
      fields: {
        transaction,
        message: `Successfully pledged ${amount} SOL to the bounty!`,
      },
    });

    return Response.json(payload, { headers });
  } catch (err) {
    console.error(err);
    return new Response("An unknown error occurred", { status: 500 });
  }
};
