
import { network } from "hardhat";

async function main() {

  // Connect to Hoodi
  const connection = await network.create({
    network: "hoodi",
  });

  const { ethers } = connection;

  // Verify blockchain network
  const networkInfo = await ethers.provider.getNetwork();

  if (networkInfo.chainId !== 560048n) {
    throw new Error("Wrong network! Expected Hoodi.");
  }

  console.log("Connected to:", networkInfo.name);
  console.log("Chain ID:", networkInfo.chainId.toString());

  // Get deployment wallet
  const [admin] = await ethers.getSigners();

  console.log("Admin wallet:", admin.address);

  // Treasury wallet
  const treasury =
    "0x8dEd8ba21DFE5363dE136a4C043d8036a5e2738C";

  console.log("Treasury wallet:", treasury);

  // Load contract factory
  const BDT = await ethers.getContractFactory(
    "BharatDigitalToken",
    admin
  );

  // Deploy contract
  console.log("Deploying Bharat Digital Token...");

  const bdt = await BDT.deploy(treasury);

  // Wait for deployment confirmation
  await bdt.waitForDeployment();

  // Get deployment information
  const contractAddress = await bdt.getAddress();

  const deploymentTx = bdt.deploymentTransaction();

  if (!deploymentTx) {
    throw new Error("Deployment transaction not found");
  }

  const receipt = await deploymentTx.wait();

  console.log("\n===== BDT DEPLOYMENT SUCCESS =====");

  console.log("Contract Address:", contractAddress);
  console.log("Transaction Hash:", deploymentTx.hash);
  console.log("Block Number:", receipt?.blockNumber);

  // Verify token information
  console.log("\n===== TOKEN DETAILS =====");

  console.log("Name:", await bdt.name());
  console.log("Symbol:", await bdt.symbol());

  console.log(
    "Total Supply:",
    ethers.formatUnits(await bdt.totalSupply(), 18)
  );

  console.log(
    "Admin Balance:",
    ethers.formatUnits(
      await bdt.balanceOf(admin.address), 18
    )
  );

  console.log(
    "Treasury Balance:",
    ethers.formatUnits(
      await bdt.balanceOf(treasury), 18
    )
  );

  console.log(
    "Circulating Supply:",
    ethers.formatUnits(
      await bdt.circulatingSupply(), 18
    )
  );

  await connection.close();
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
