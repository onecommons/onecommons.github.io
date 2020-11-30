---
layout: content
---
# Cloudfunding

To flourish, Open Cloud Services need the right financial incentives. Key requirements for a successful revenue model are:

**Rewards openness** Incentives should reward sharing and re-use, not maximizing control. Supports open source in general.

**Competitive** Financial returns should have the potential to be competitive with proprietary alternatives to participants throughout the value chain. Leverage the advantages of the open source model. Capable of attracting sufficient investment.

**Sustainable** Scale, resistant to fragmentation, financial takeover, and system gaming

**Decentralized** Minimize central points of control both technically and in governance. Decentralization is key to scalability and avoiding market distortions and control. 

Luckily cloud services are inherently metered and usage based so we have a natural point to insert a funding mechanism that meets these requirements. The sections below describe an initial version that we are building as part of the OneCommons platform and a future version enhanced as a decentralized service.

## Today<sup>[*](./join)</sup>

<div class="howitworks container" >
  <div class="columns is-centered">
    <div class="column">
    &#9312; Developers register ensembles and other open source projects and optionally set fundraising goals.
    </div>
    <div class="column">
    &#9313; Users deploy ensembles on their cloud infrastructure with a "gratuity" added.
    </div>
    <div class="column">
    &#9314; Any project that receives a minimum of revenue needs to pledge 50% to one or more of the projects it depends on that have fundraising goals.
    </div>
  </div>
</div>

##### &nbsp;

The OneCommons platform (itself an Open Cloud Service of course!) lets developers share open cloud services and users discover and deploy them on different cloud providers.

Both ensembles and packages

A "gratuity" is added but user can choose which projects to split this.
Similarly, projects that make a minimal revenue have a requirement to share a portion their revenue with the projects that they dependent on but they too can just which of those projects to commit to. 

By letting all participants choose which projects to fund these fees serve more like investments than payments.

## Tomorrow's decentralized future

<div class="howitworks container" >
  <div class="columns is-centered">
    <div class="column">
    &#9312; Developers dual license packages and register them with a payment service.
    </div>
    <div class="column">
    &#9313; Payment services provide instrumented builds through cloud providers or directly to customers and collects usage data and payments.
    </div>
    <div class="column">
    &#9314; Payment services settle with each other via a blockchain ledger and contributors are paid via smart contracts.
    </div>
  </div>
</div>

##### &nbsp;

In order to scale we need to generalize the above system. The first challenge is creating a system that generates sufficient revenue without undermining the fundamental principle of open source software being freely available.
For developers that want to maximize revenue we propose a dual license model that pairs a restrictive open source license (like AGPL)  with a permissive one (like MIT) that is only available if the user enters in a contractual relationship with a payment service. An entity that doesn't want to abide by the restrictive one can choose to agree to the usage terms of the payment service.

Of course one payment service isn't enough -- developers might want to be paid directly and as the  system grows, we imagine cloud providers like AWS and developer platforms like GitHub might want to run their own services. Other reasons for multiple payment services, beside not wanting central controls, are jurisdictions, currencies, payment terms and methods. We also competitive services that differentiate with different service enhancements, for example, reputational validation, manage system gaming and fraud.

Because one developer's application can depend on software associated with payment services that the end-customer isn't party to there will also have to be standard agreements between payment services to prevent fragmentation of the ecosystem. It could implement the cloudfunding mechanism described above as a common denominator allocation strategy. 

Distributing these transactions between payment services appears to be an ideal application for a blockchain-based decentralized ledger and that opens the door to using smart contracts to implement other allocation strategies if there is consensus between the participants.

## Design Notes

The focus has been on a system that works for two very different kind of "users" (in order of priority):

1. Enable individuals to be compensated for their time so they have the freedom to devote themselves to the open source projects they are passionate about.

2. Provide an incentive for commercial entities to create open cloud services instead of proprietary ones or to release more of their development work as open source. Any business will have many considerations when deciding to release development work as open source: Whether that enhances or detracts from their core business, whether it will reduce or increase development costs, etc. Adding a direct revenue stream will hopefully shift the calculus in favor of open source often enough.

The goals for a successful "cloud-funding" mechanism listed earlier led to the following criteria for choosing this approach:

* Intuitive and simple to understand
* Efficient: we want to direct resources to the projects that will make the biggest impact. 
* Fair: hard to define but the perception of unfairness will surely undermine any motivation to freely contribute. 
* Resistant to gaming and perverse incentives (shouldn't impact technical decisions)

A key design decision is to avoid any pricing mechanism. Besides the initial "gratuity" end-customers must pay, how it is allocated is made by voluntary decisions from all participants. There are a few reasons for that:

First is that the very act of assigning a dollar value to code undermines open source's unique advantages. Intuitively we can feel the "magic" of creating software is diminished when we start thinking about it as a means to a ruminative end; more concretely it can distorts incentives. Open source shines when passionate individuals are openly collaborating to craft the technically best software without agendas. Putting a price on it gets in the way -- for example, if using someone's else software library reduces how much money I make maybe I'll won't choose it even though it's the best choice.

Second, proper pricing is difficult to do well and even if done well from a market perspective it can easily lead to the perception of unfairness -- which would surely undermine the motivation to freely contribute.

Third, the risk of fragmentation -- any mechanism that assigned a price to individual services or contributions would beg comparison with alternative mechanisms that could lead to competing pricing regimes. Such fragmentation would undermine one of the major benefits of openness and open source: universal availability and the network effects realized by that ubiquity.

{::comment}
Efficiency: reduce costs and open up markets and redistribute revenue throughout value chain.

## Allocation straw-man

## SaaS Royalty license structure

## tithe? tax? surcharge? gratuity? license fee?

## Interoperability / Decentralization

At the front-end, customer payment goes to the licensor for each app used assuming each app consumes the taxes resource. Sub-licensing seems cumbersome, so the end-customer is licensing all the components. Licenses need to understand when it is a component in a dependent position.

Interoperability simply requires allocated payment to be transferred from one licensor to another and seems ideal for a decentralized ledger. This opens the door to using smart contracts to find consensus allocation strategies among dependencies.

ISSUE: default strategy makes it hard to have other allocation strategies -- 50% for the front-end project is a high bar to overcome.


# old DELETE ME soon
# How it works

Imagine an open SAAS service that wants to split the income it earns with the 
contributors to all the open source projects the service depends on. 

Is there a formula that could achieve broad consensus on?

How much?

* Total payment: Reimbursement for effort, plus upside bonus
  - How to determine that?
* Rate of payment: how to allocate... how to measure contributions?

# possible metrics
* resource consumption
* code coverage
* dependency hierarchy? revenue provider chooses first tier?
50%/50% then percentage of amount due?

To who?

## For starters...

OneCommons hosting puts aside a percentage in a pool.

## Decentralized

"This document is a straw-man proposal.  It does not contain enough
   details to implement the protocol, and is currently intended to spark
   discussions on the approach it is taking."

{:/comment}
