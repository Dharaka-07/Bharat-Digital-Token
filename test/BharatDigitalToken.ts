
import { expect } from "chai";
import { network } from "hardhat";

describe("BharatDigitalToken", function () {


async function deployBDT() {
  const { ethers } = await network.create();

  const [owner, treasury, user1, user2] =
    await ethers.getSigners();

  const BDT = await ethers.getContractFactory(
    "BharatDigitalToken"
  );

  const bdt = await BDT.deploy(treasury.address);

  await bdt.waitForDeployment();

  return { bdt, owner, treasury, user1, user2, ethers };
}

  it("Should set correct token name and symbol", async function () {
    const { bdt } = await deployBDT();

    expect(await bdt.name()).to.equal("Bharat Digital Token");
    expect(await bdt.symbol()).to.equal("BDT");
  });

  it("Should distribute initial supply correctly", async function () {
    const { bdt, owner, treasury } = await deployBDT();

    const decimals = await bdt.decimals();

    expect(await bdt.balanceOf(owner.address))
      .to.equal(600000n * 10n ** BigInt(decimals));

    expect(await bdt.balanceOf(treasury.address))
      .to.equal(400000n * 10n ** BigInt(decimals));

    expect(await bdt.totalSupply())
      .to.equal(1000000n * 10n ** BigInt(decimals));
  });

  it("Should transfer tokens between users", async function () {
    const { bdt, owner, user1 } = await deployBDT();

    await bdt.transfer(user1.address, ethersAmount(100));

    expect(await bdt.balanceOf(user1.address))
      .to.equal(ethersAmount(100));
  });

  it("Should allow owner to mint tokens", async function () {
    const { bdt, user1 } = await deployBDT();

    await bdt.mint(user1.address, ethersAmount(100));

    expect(await bdt.balanceOf(user1.address))
      .to.equal(ethersAmount(100));
  });

it("Should reject unauthorized minting", async function () {
  const { bdt, user1, user2, ethers } = await deployBDT();

  await expect(
    bdt.connect(user1).mint(user2.address, ethersAmount(100))
  ).to.be.revert(ethers);
});

  it("Should reject minting beyond maximum supply", async function () {
    const { bdt, user1 } = await deployBDT();

    await expect(
      bdt.mint(user1.address, ethersAmount(9000001))
    ).to.be.revertedWith("Maximum supply exceeded");
  });

  it("Should allow users to burn their tokens", async function () {
    const { bdt, owner } = await deployBDT();

    await bdt.burn(ethersAmount(100));

    expect(await bdt.totalSupply())
      .to.equal(ethersAmount(999900));
  });

it("Should pause and unpause transfers", async function () {
  const { bdt, owner, user1, ethers } = await deployBDT();

  await bdt.pause();

  await expect(
    bdt.transfer(user1.address, ethersAmount(100))
  ).to.be.revert(ethers);

  await bdt.unpause();

  await bdt.transfer(user1.address, ethersAmount(100));

  expect(await bdt.balanceOf(user1.address))
    .to.equal(ethersAmount(100));
});

  it("Should calculate circulating supply correctly", async function () {
    const { bdt } = await deployBDT();

    expect(await bdt.circulatingSupply())
      .to.equal(ethersAmount(600000));
  });

});

function ethersAmount(amount: number): bigint {
  return BigInt(amount) * 10n ** 18n;
}
