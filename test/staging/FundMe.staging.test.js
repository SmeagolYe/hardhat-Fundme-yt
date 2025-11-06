const { getNamedAccounts, ethers, network } = require("hardhat");
const { developmentsChains } = require("../../helper-hardhat-config");
const { assert } = require("chai");

developmentsChains.includes(network.name)
    ? describe.skip
    : describe("FundMe", async function () {
          let fundme, deployer;
          const sendValue = ethers.utils.parseEther("0.05");

          beforeEach(async function () {
              deployer = (await getNamedAccounts()).deployer;
              fundme = await ethers.getContract("FundMe", deployer);
          });

          it("Allows people to fund and withdraw", async function () {
              await fundme.fund({ value: sendValue });
              await fundme.withdraw();
              const endingBalance = await fundme.provider.getBalance(
                  fundme.address
              );
              assert.equal(endingBalance.toString(), "0");
          });
      });
