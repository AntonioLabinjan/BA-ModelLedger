import { network } from "hardhat";

const { ethers } = await network.create();
const reg = await ethers.deployContract("ModelRegistry");
await reg.waitForDeployment();
const address = await reg.getAddress();

for (let slot = 0; slot < 12; slot++) {
  const value = await ethers.provider.getStorage(address, slot);
  console.log(`slot ${slot}: ${value}`);
}
