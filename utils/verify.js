const { run } = require("hardhat");

async function verify(contractAddress, args) {
    console.log("Verifying contract...");
    console.log(contractAddress);
    try {
        await run("verify:verify", {
            address: contractAddress,
            constructorArguments: args,
        });
    } catch (e) {
        if (e.message.toLowerCase().includes("already verified")) {
            console.log("Contract Verified!");
        } else {
            console.log(`Error: ${e}`);
        }
    }
}

module.exports = { verify };
