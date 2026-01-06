const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://Anant123:Anant123@cluster0.iteypa6.mongodb.net/Medicare?appName=Cluster0";
const client = new MongoClient(uri);

async function getFullProviderRecord(npi, ptan, tin) {
  await client.connect();

  const db = client.db("Medicare");
  const providers = db.collection("providers");

  const provider = await providers.findOne({
    npi,
    ptan,
    tin_last5: tin
  });

  return provider;
}

module.exports = getFullProviderRecord;
