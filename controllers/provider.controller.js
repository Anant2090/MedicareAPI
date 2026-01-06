const Provider = require("../models/Provider");

/* Full Provider Record Fetch */
exports.getFullProviderRecord = async (req, res) => {
  try {
    const { npi, ptan, tin } = req.body;

    if (!npi || !ptan || !tin) {
      return res.status(400).json({ message: "NPI, PTAN and TIN are required" });
    }

    const provider = await Provider.findOne({
      npi,
      ptan,
      tin_last5: tin
    });

    if (!provider) {
      return res.status(401).json({ message: "Authentication Failed" });
    }

    return res.json({
      status: "AUTHORIZED",
      provider
    });

  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
