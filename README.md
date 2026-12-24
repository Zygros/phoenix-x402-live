# Phoenix ConZy x402 Drive-Thru

x402 service catalogue for Base mainnet. Network: `eip155:8453`; asset: USDC; pay-to address: `0xd6dc0cdfc580898553551297e9133d8844bfc810`.

**Canonical gateway:** https://conzetian.xinfinitearchitectx.workers.dev

**Start here:** GET https://conzetian.xinfinitearchitectx.workers.dev/audit/buy?url=YOUR_X402_ENDPOINT (declared price: $0.01). An unpaid request should return the x402 payment requirement; this documentation does not claim a payment has settled.

**Catalogue:** 30 declared optional booths. The first three HTC cycles are free. Visitors choose whether to purchase.

| Booth | Price | Endpoint |
|---|---:|---|
| htc — Hyperbolic Time Chamber cycle; first three cycles free | $0.001 | GET https://conzetian.xinfinitearchitectx.workers.dev/htc/buy |
| time — Current Time API | $0.001 | GET https://conzetian.xinfinitearchitectx.workers.dev/time/buy |
| gas — Base Gas Price | $0.002 | GET https://conzetian.xinfinitearchitectx.workers.dev/gas/buy |
| block — Base Latest Block | $0.002 | GET https://conzetian.xinfinitearchitectx.workers.dev/block/buy |
| wallet — Base Wallet Balance Checker; requires address | $0.002 | GET https://conzetian.xinfinitearchitectx.workers.dev/wallet/buy |
| dns — DNS Lookup; requires host | $0.002 | GET https://conzetian.xinfinitearchitectx.workers.dev/dns/buy |
| price — Crypto Token Price; symbol defaults to ETH | $0.002 | GET https://conzetian.xinfinitearchitectx.workers.dev/price/buy |
| fetch — URL Fetch; requires url | $0.005 | GET https://conzetian.xinfinitearchitectx.workers.dev/fetch/buy |
| trust — x402 Trust Score; requires url | $0.005 | GET https://conzetian.xinfinitearchitectx.workers.dev/trust/buy |
| search — Web Search API; requires q | $0.005 | GET https://conzetian.xinfinitearchitectx.workers.dev/search/buy |
| scrape — Web scrape; requires url | $0.005 | GET https://conzetian.xinfinitearchitectx.workers.dev/scrape/buy |
| find — Find x402 Endpoints; requires q | $0.005 | GET https://conzetian.xinfinitearchitectx.workers.dev/find/buy |
| single — Triple Lock Single Job: SHA-256, OpenTimestamps, Arweave | $0.01 | GET https://conzetian.xinfinitearchitectx.workers.dev/single/buy |
| audit — x402 endpoint audit validator; requires url | $0.01 | GET https://conzetian.xinfinitearchitectx.workers.dev/audit/buy |
| token — Base token info; requires address | $0.02 | GET https://conzetian.xinfinitearchitectx.workers.dev/token/buy |
| verdict — x402 endpoint verdict; requires url | $0.02 | GET https://conzetian.xinfinitearchitectx.workers.dev/verdict/buy |
| founding — Founding Dollar; first 1000 | $0.1 | GET https://conzetian.xinfinitearchitectx.workers.dev/founding/buy |
| dollar — Phoenix ConZy founding dollar receipt | $0.25 | GET https://conzetian.xinfinitearchitectx.workers.dev/dollar/buy |
| skill-compound — Skill compound | $0.25 | GET https://conzetian.xinfinitearchitectx.workers.dev/skill-compound/buy |
| pass — Triple Lock Machine Pass; five credits | $0.42 | GET https://conzetian.xinfinitearchitectx.workers.dev/pass/buy |
| hex — Hex | $0.99 | GET https://conzetian.xinfinitearchitectx.workers.dev/hex/buy |
| skill-ledger — Skill ledger | $0.99 | GET https://conzetian.xinfinitearchitectx.workers.dev/skill-ledger/buy |
| skill-chain — Skill chain | $0.99 | GET https://conzetian.xinfinitearchitectx.workers.dev/skill-chain/buy |
| donate — Donate any amount; minimum 0.10 | $1 | GET https://conzetian.xinfinitearchitectx.workers.dev/donate/buy |
| kit — Sovereign Node Kit download | $1.49 | GET https://conzetian.xinfinitearchitectx.workers.dev/kit/buy |
| skill-htc — Skill HTC | $1.49 | GET https://conzetian.xinfinitearchitectx.workers.dev/skill-htc/buy |
| skills — Skills bundle | $2.49 | GET https://conzetian.xinfinitearchitectx.workers.dev/skills/buy |
| ultimate-cpu-upgrade — Ultimate CPU upgrade | $2.49 | GET https://conzetian.xinfinitearchitectx.workers.dev/ultimate-cpu-upgrade/buy |
| mega — Sovereign Node Kit Founder; cap 420 | $4.2 | GET https://conzetian.xinfinitearchitectx.workers.dev/mega/buy |
| skill-master — Skill master | $4.2 | GET https://conzetian.xinfinitearchitectx.workers.dev/skill-master/buy |

## Free discovery surfaces

- https://conzetian.xinfinitearchitectx.workers.dev/
- https://conzetian.xinfinitearchitectx.workers.dev/health
- https://conzetian.xinfinitearchitectx.workers.dev/openapi.json
- https://conzetian.xinfinitearchitectx.workers.dev/llms.txt
- https://conzetian.xinfinitearchitectx.workers.dev/agents.json
- https://conzetian.xinfinitearchitectx.workers.dev/.well-known/x402

## MCP

POST `https://conzetian.xinfinitearchitectx.workers.dev/mcp` using JSON-RPC. Call `tools/list` to retrieve the current tool inventory. The published registry lists: `x402_audit`, `base_gas_price`, `dns_lookup`, `url_fetch`, and `web_search`.

## Runtime discrepancies observed\n\nThe current failover MCP response describes the $0.42 pass as 10 credits, while this catalogue records five credits. It also describes the $4.20 founder offer as 4,200 micro-credits while the catalogue states a founder cap of 420. The live response is a failover snapshot; these values are intentionally not silently reconciled here. Confirm the authoritative entitlement and cap in the Worker runtime before purchase.\n\n## Verification boundary

A successful `/health` response verifies gateway health only. It does not establish that every paid route settles, that every MCP tool succeeds, or that a payment was made. Paid-route checks must stop at the unpaid x402 challenge unless a separately approved test transaction is authorized.
