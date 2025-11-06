const networkConfig = {
    11155111: {
        name: "sepolia",
        ethUsdPriceFeed: "0x694AA1769357215DE4FAC081bf1f309aDC325306",
    },
    // 31337(即Hardhat network该如何配置)
};

const developmentsChains = ["hardhat", "localhost"];
const DECIMAL = 8;
const INITIAL_ANSWER = 200000000000;

module.exports = { networkConfig, developmentsChains, DECIMAL, INITIAL_ANSWER };
