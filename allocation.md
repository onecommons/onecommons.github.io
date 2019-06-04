# Project Income flow and capitalization

## How Tokens are Distributed to Contributors

Each project chooses how a [token](./economics) received by the project is distributed and these rules implemented as smart contracts. These smart contracts can encode wide variety of rules, such as:

* Support assigning a contributor's allocation to another owner so there is an investment mechanism for that capital.
* Treat allocations like shares that dilutes the other allocations as more shares are created.
* Allocations that terminate when it maxes out at some total. This enables fixed sized payments if the token flow is guaranteed (e.g. through the capital account described below).
* Recursive contracts that allocate shares to another allocation contract instead of an owner. This enables functionality such as a milestone that divvies up its work into allocations and those milestone are allocated amongst themselves. An even more sophisticated contract could have each milestone's share get smaller as they age (beyond the dilution).

### Allocation models

Different type of projects need different approaches to token distribution and we would try to provide model smart contract templates to adopt. For example: 

Many projects will be like traditional open source projects in that they are simple voluntary efforts whose participants are not motivated by direct monetary gain. In that case, they could use a simple allocation model based on tiered participation. 
For example each contributor would placed in a tier based on simple metrics (# of commits, tickets handled etc.) or through voting and endorsement mechanisms.

But other projects may need to provide for more immediate and guaranteed compensation more akin to contract work. For those, we envision more complicated allocation models for qualified contributors, with multiple components, such as:
* A baseline allocation for participation that is earned immediately and is measured by effort (not results).
* An upside allocation that is based on real-world criteria measured upon completion or later after its value becomes clearer (e.g. based on success metrics, milestones and schedule, etc).

### Capitalization

There needs to be a way to securitize these allocations to enable liquidity because allocations are percentages of an on-going, uncertain token flow; and thus are risky and slow to generate returns.

Most simply this can be accomplished outside the platform by allowing participates to assign their allocation contracts to other entities. Mostly commonly, a commercial entity would have employees assign their allocation rights developed on the job to their employer. In this way they are providing their contributors liquidity in the form of a salary.

An internal mechanism for liquidity is provided by allowing projects to maintain capital accounts of tokens that are used to boost the incoming token flow so that an allocation results in a guaranteed amount of tokens. This could be applied in many ways, for example only to certain baseline allocations. 

These accounts could be capitalized with a per-project investment mechanism where investors supply the tokens in exchange for assignment of the allocation contracts. Or the accounts could be funded internally by having the project allocated a percentage of the incoming token flow to that capital account, thereby providing a mechanism for old work to fund new work. Or the investment could come from other projects, such as a site operator that needs to fund the development of a particular feature.

To reduce the volatility of the value of capital in the form of tokens, investment could instead be cash that is put in an escrow account run by the financial custodian which uses those funds to buy tokens as needed at the current price (as opposed to buying them upfront).
