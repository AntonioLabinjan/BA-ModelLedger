import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { artifacts, network } from "hardhat";

async function main() {
  const { ethers } = await network.create("localhost");
  const F = await ethers.getContractFactory("ModelRegistry");
  const c = await F.deploy();
  await c.waitForDeployment();
  const address = await c.getAddress();
  const { chainId } = await ethers.provider.getNetwork();
  const artifact = await artifacts.readArtifact("ModelRegistry");
  const out = { address, chainId: Number(chainId), abi: artifact.abi };
  const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "deployments");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "localhost.json"), JSON.stringify(out, null, 2));
  console.log("ModelRegistry deployed:", address, "chainId", out.chainId);
}
main().catch((e) => { console.error(e); process.exit(1); });
