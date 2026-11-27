import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.create();
const h = (s) => ethers.sha256(ethers.toUtf8Bytes(s));

describe("Sigurnost ModelRegistry", () => {
  let reg, owner, attacker, modelId;

  beforeEach(async () => {
    [owner, attacker] = await ethers.getSigners();
    reg = await ethers.deployContract("ModelRegistry");
    await reg.registerModel("SecureModel", "1.0.0", h("artifact"), h("manifest"), "cid");
    modelId = await reg.computeModelId(owner.address, "SecureModel");
  });

  it("S1: napadac ne moze registrirati novu verziju tuđeg modela", async () => {
    await expect(
      reg.connect(attacker).registerVersion(modelId, 1, "2.0.0", h("bad"), h("bad-manifest"), "bad-cid")
    ).to.be.revertedWithCustomError(reg, "NotOwner");
  });

  it("S2: napadac ne moze evidentirati prazan hash", async () => {
    await expect(
      reg.connect(attacker).attestVerification(modelId, 1, ethers.ZeroHash)
    ).to.be.revertedWithCustomError(reg, "InvalidHash");
  });

  it("S3: vlasnik ne moze ponoviti isti label verzije", async () => {
    await expect(
      reg.registerVersion(modelId, 1, "1.0.0", h("bad"), h("bad-manifest"), "bad-cid")
    ).to.be.revertedWithCustomError(reg, "DuplicateLabel");
  });
});
