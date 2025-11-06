const { network } = require("hardhat");

// const networkConfigHelper = require("./helper-hardhat-config");
// const network = networkConfigHelper.networkConfig;
const {
    networkConfig,
    developmentsChains,
} = require("../helper-hardhat-config");

const { verify } = require("../utils/verify");

module.exports = async ({ getNamedAccounts, deployments }) => {
    const { deploy, log } = deployments;
    const { deployer } = await getNamedAccounts();
    const chainId = network.config.chainId;

    // 如果chainId是X，使用地址为Y
    // 如果chainId是Z，使用地址为A
    let ethUsdPriceFeedAddress;
    if (developmentsChains.includes(network.name)) {
        // 当在hardhat network或者本地网络运行时，因为先执行了00脚本部署了虚拟的喂价合约
        // 所以能通过get拿到合约地址
        const ethUsdAggregator = await deployments.get("MockV3Aggregator");
        ethUsdPriceFeedAddress = ethUsdAggregator.address;
    } else {
        ethUsdPriceFeedAddress = networkConfig[chainId]["ethUsdPriceFeed"];
    }

    const args = [ethUsdPriceFeedAddress];
    const fundMe = await deploy("FundMe", {
        from: deployer,
        args: args, // put price feed address
        log: true,
        waitConfirmations: network.config.blockConfirmations || 1,
    });
    log("------------------------------------------");

    // 如果不是hardhat、localhost网络
    if (
        !developmentsChains.includes(network.name) &&
        process.env.ETHERSCAN_API_KEY
    ) {
        await verify(fundMe.address, args);
    }
};

module.exports.tags = ["all", "fundme"];
