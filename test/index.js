const { PublicKey } = require("@solana/web3.js");
const {
  ASSOCIATED_TOKEN_PROGRAM_ID,
  TOKEN_PROGRAM_ID,
} = require("@solana/spl-token");

const userAddress = new PublicKey(
  "AYBGJ8gEBHJ2NkiMhB7jVtkXtdgQtKucnr8y1rRvCquQ"
);
const tokenMintAddress = new PublicKey(
  "CrKnuh18Tw5BvCoB5mwMhvpu9jDu8LuXyevs2ncd3LSY"
);

const getAssociatedTokenAddress = (mintAddress, ownerAddress) => {
  return PublicKey.findProgramAddressSync(
    [
      ownerAddress.toBuffer(),
      TOKEN_PROGRAM_ID.toBuffer(),
      mintAddress.toBuffer(),
    ],
    ASSOCIATED_TOKEN_PROGRAM_ID
  );
};

const [associatedTokenAddress, bump] = getAssociatedTokenAddress(
  tokenMintAddress,
  userAddress
);
console.log(
  `Associated Token Address: ${associatedTokenAddress.toBase58()}, bump: ${bump}`
);
