const OliveTraceability = artifacts.require("OliveTraceability");

module.exports = async function (deployer, network, accounts) {
  // accounts[1] will be the authorized lab (Moulinier/Labo)
  // In production, replace with the real lab address
  const authorizedLab = accounts[1];

  await deployer.deploy(OliveTraceability, authorizedLab);

  const instance = await OliveTraceability.deployed();
  console.log("OliveTraceability deployed at:", instance.address);
  console.log("Authorized lab (Moulinier):", authorizedLab);
};
