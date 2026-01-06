const router = require("express").Router();
const getFullProviderRecord = require("../providerApi");

router.post("/full-record", async (req, res) => {
  const { npi, ptan, tin } = req.body;

  const data = await getFullProviderRecord(npi, ptan, tin);

  if (!data) return res.status(401).json({ message: "Invalid credentials" });

  res.json({ status: "AUTHORIZED", data });
});

module.exports = router;
