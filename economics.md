## CommonCents

![token flow](images/commoncents-funding.svg)

#### Introduction

OneCommons is funded through end-user subscriptions that provide access to premium services beyond a free tier. In this regard, OneCommons is like Netflix for web applications and SAAS services, where the user pays one monthly fee to get access to all the services running on the platform.

All the actors in the OneCommons ecosystem can earn rights to a share of the subscription revenue through the ownership of CommonCents tokens. The allocation of these tokens is determined by the end-user's consumption of services -- the dependency graph of the services and projects that end-user's usage depends on provides the allocation flow. But each of those entities has the autonomy to establish actual allocation between them. See [allocation](allocation).

Providers and contributors get paid by redeeming their tokens for cash as described below. Because the value of a share will grow as the plaform grows these CommonCents tokens can be used for investment and funding. Thus they provide a bootstrapping mechanism to incentivize everyone to get involved early. Though CommonCents tokens utilize the block chain for security, privacy, and low transaction costs it relies on a unique marketplace that guarantees liquidity and price stability.

#### Subscriptions

All user-facing applications provide levels of service at one or more of these subscription tiers:

- anonymous free tier
- free tier (but login required)
- paid (premium) tiers
- metered tiers

If a user subscribes to one of these tiers they will have access to all services on the platform available at that level (except for metered tiers where individual services may exhaust user's credits).

End-user subscriptions are priced in whatever currency the Financial Custodians accept (e.g. US$). CommonCents tokens are only used internally so their price will not affect the price of the subscriptions.

#### Allocation

At the beginning of the subscription period the subscription fee is converted to CommonCents tokens using the current market token price. At the end of the subscription period the tokens are allocated based on the user's app usage during that period, with the split between the cloud provider and the app and service operators on dependent on resource consumption and the type of service. A fixed percent is also allocated to a general fund for shared infrastucture management and development.

A portion of operator's share is allocated to the developer projects that created the source code and data upon which the operator's apps depends on -- there is a system-wide default for different types of projects but operators and projects can negotiate different terms.

How each project allocates their share to individual members and contributors is up to each project. In the case where a project is forked, an individual rights associated with their contributions are preserved.

#### Pricing

End-user subscription fees are fixed system-wide but cloud providers set a consenus price through a bidding process.
Cloud providers can compete on price internally by opting to allocate more of the fee to the service operators, thus giving operators an incentive to move their services to that cloud provider.

Site and service operators have control over pricing by choosing what service levels they want to provide at each subscription tier.

Developer projects can have control over pricing by negotiating allocation rights directly with service operators. And individual contributor exert control by choosing projects with favorable allocation policies.

#### CommonCents Tokens

{::comment}
TODO
We can encode the allocation rules between parties as DApps
{:/comment}

As subscriptions are purchased the cash reserve increases and as subscriptions are consumed the pool of available tokens diminishes. In order to ensures there is always enough tokens to process subscriptions we price the tokens in reserve of unissued tokesn at a price high enough to buy the same number of subscriptions as were purchased in the previous month. (Note that subscriptions renew every month -- in this way the number of current, paid-for subscriptions serves as our measure of the size of the platform.)

We also also maintain enough of a reserve of hard currency to redeem provider and contributor held (and registered for sale) tokens at the current token price. This ensures there is always liquidity to redeem tokens for hard currency.

These two rules determine the price of the tokens: As the number of unissued tokens diminishes and the number of subscriptions increase the price of each token goes up:

  ` price = anticipated subscriptions / available tokens`

This sets a floor on the price of a token.

But as the number of provider-held tokens registered for sale increases or as the cash reserve diminishes the price will go down, so:

  `price = cash / redeemable tokens`

This is sets a ceiling on the price of a token. If the floor is higher than this ceiling, then issue more tokens to increase the available token pool and drive down the floor price to match the ceiling. Otherwise use the floor as the price.

### Investment Capital

If the ceiling is higher the floor then the cash reserve will be exceed the necessary cash reserve. This extra cash can be invested at capital to fund the growth of the platform.

As the number of active subscriptions grows the value of each token grows. And if contributors or end-users hold onto their tokens instead of redeeming them (for cash or subscriptions, respectively) the price further goes up. Conversely, as they redeem their tokens the price goes down. Thus tokens can serve as means of raising capital for the development of the platform -- the more tokens that are held as an investment, the greater the excess cash reserve available to use as capital.

CommonCents tokens are utility tokens, not securities, and are designed as such to make participation easy. But if end-users are allowed to purchase tokens and then redeem them for cash in the future, it is likely they will be treated as securities in that case.
