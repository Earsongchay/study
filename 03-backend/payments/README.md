# Payments

How online payments work end to end: card and mobile-money flows, provider integration, webhooks, plan upgrades/downgrades, and storing gateway secrets. Most diagrams come from the FUENI project (West-African mobile money + cards); ABA PayWay covers Cambodia.

## FUENI payment flows

| Diagram | Topic |
|---|---|
| [Unified payment orchestration](diagrams/fueni/unified-payment-orchestration.png) | Router choosing PayDunya / CinetPay / Flutterwave, routing priority, failover |
| [Card payment flow](diagrams/fueni/card-payment-flow-cinetpay.png) | Visa/Mastercard via CinetPay, step by step |
| [Mobile money payment flow](diagrams/fueni/mobile-money-payment-flow-paydunya.png) | Orange Money via PayDunya, step by step |
| [Upgrade plan with mobile money](diagrams/fueni/upgrade-plan-mobile-money-flow.png) | SOLO → TEAM with prorated amount |
| [Downgrade plan](diagrams/fueni/downgrade-plan-flow.png) | TEAM → SOLO at period end, no extra payment |
| [Payment gateway secrets storage](diagrams/fueni/payment-gateway-secrets-storage.png) | `.env` vs Kubernetes Secret vs Vault, Spring Boot config |

## Providers

| Diagram | Topic |
|---|---|
| [CinetPay overview](diagrams/providers/cinetpay-overview-and-integration.png) | Coverage, REST API flow, hexagonal `PaymentProvider` |
| [CinetPay webhook and polling](diagrams/providers/cinetpay-webhook-and-polling.png) | `notify_url`, `/v2/payment/check`, polling fallback |
| [Orange Money](diagrams/providers/orange-money-how-it-works.png) | How it works, direct vs aggregator |
| [MTN Mobile Money](diagrams/providers/mtn-mobile-money-how-it-works.png) | How it works, direct vs aggregator |
| [Moov Money](diagrams/providers/moov-money-how-it-works.png) | How it works, direct vs aggregator |
| [Wave](diagrams/providers/wave-money-how-it-works.png) | How it works, PIN approval in the app |
| [Free Money](diagrams/providers/free-money-grants-bonuses-explained.png) | Explains "free money" as grants/bonuses/cashback, **not** the Free Money operator in Senegal — needs redoing |

## Resources

- [ABA PayWay integration guide (Next.js)](resources/aba-payway-integration-guide-nextjs.pdf)
- [ACLEDA ToanChet Pay API integration](https://toanchetpay.acledabank.com.kh/toanchetpay/api-integration)

## Related

- [Idempotency](../../06-architecture/patterns/README.md) — retries and webhooks must not double-charge
- [FUENI architecture](../../06-architecture/case-studies/fueni/README.md)
