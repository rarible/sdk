global.FormData = require("form-data")
global.window = {
  fetch: require("node-fetch"),
}
jest.setTimeout(1000 * 60)

global.CustomEvent = class CustomEvent extends Event {
  constructor(message, data) {
    super(message, data)
    this.detail = data.detail
  }
}

process.env.RPC_URL = "https://dev-ethereum-node.rarible.com"
process.env.SDK_ENV = "dev-ethereum"

process.env.RARIBLE_API_KEY = process.env.RARIBLE_API_KEY || "your-api-key"

process.env.POLYGON_SDK_ENV = "dev-polygon"
process.env.POLYGON_API_URL = "https://dev-polygon-api.rarible.org"
process.env.POLYGON_RPC_URL = "https://dev-polygon-node.rarible.com"

process.env.ETEHREUM_SDK_ENV = "dev-mainnet"
process.env.ETEHREUM_API_URL = "https://dev-ethereum-api.rarible.org"
process.env.ETEHREUM_RPC_URL = "https://dev-ethereum-node.rarible.com"

process.env.MANTLE_SDK_ENV = "dev-mantle"
process.env.MANTLE_API_URL = "https://dev-mantle-api.rarible.org"
process.env.MANTLE_RPC_URL = "https://dev-mantle-node.rarible.com"
