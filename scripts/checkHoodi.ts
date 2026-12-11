
import { network } from "hardhat";

async function main() {
  const connection = await network.create({
    network: "hoodi",
  });

  const { ethers } = connection;

  const provider = ethers.provider;

  const networkInfo = await provider.getNetwork();

  console.log("Network:", networkInfo.name);
  console.log("Chain ID:", networkInfo.chainId.toString());

  const { HOODI_PRIVATE_KEY } = process.env;

  // Get the configured deployment account
  const signer = await ethers.getSigners();
  const wallet = signer[0];

  const balance = await provider.getBalance(wallet.address);

  console.log("Wallet:", wallet.address);
  console.log("Balance:", ethers.formatEther(balance), "ETH");

  await connection.close();
}

main().catch(console.error);
