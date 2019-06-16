{::options parse_block_html="true" /}
# Overview

OneCommons is a cloud platform for running open source web applications (think a free [AWS](https://aws.amazon.com)) that:

* Provides users with strict control over their data while enabling it to be easily shared across the platform. 
* Gives users access to premium services through a single subscription fee which is distributed to developers and other participants. 
* Is organized as a decentralized ecosystem designed for Internet-scale resilience and growth.

OneCommons is not-for-profit project in an early stage of [development](roadmap).

## The OneCommons [ecosystem](./ecosystem)

The OneCommons [ecosystem](./ecosystem) consists of a variety of individuals and entities: For example, the developers who write the code that runs on the platform; site operators who run the website the user visits, and cloud providers who provide the hardware upon which the platform runs. 

OneCommons is funded by end-users paying subscription fees to access premium services beyond a free tier. In this way OneCommons is like a Netflix for web applications and SaaS services, where the user pays one monthly fee to get access to all the services running on OneCommons.

Based on the user's usage, their subscription fee is divided among participating organizations as follows:

* [Site and Service Operators](ecosystem#site-and-service-operators): for the websites that were visited and for the services those sites utilized.
* [Cloud Providers](ecosystem#cloud-providers): for the servers, bandwidth, etc that were used. 
* [Developer projects](ecosystem#developers): for the code that was run by these sites and services.
* [Users](ecosystem#users): for consumed data and content that were authored by users.
* [Platform roles](ecosystem#platform-roles): for the overhead of running the platform.

Internally, these payments are made by allocating [CommonCents](./economics) tokens to these participants via smart contracts. A CommonCents token is valued as a share of the platform's total subscription revenue. This mechanism is designed to make it easy for participants to develop and experiment with different compensation and capitalization strategies while still providing price stability and liquidity. Learn more [here](./economics).

# Architecture

<div class='has-text-centered'>

![architecture](images/overview.svg)

</div>

* [Cloud Services](./cloud) Free hosting and cloud services that can run most open source web applications with relatively minor modifications.
* [Funding](./economics) Opportunities for compensation and funding for all participants by pooling and distributing subscription fees.
* [DataCommons](./datacommons) At the heart of OneCommons is a decentralized datastore enables data and user identities to be shared throughout the platform while guaranteeing users visibility and control over their data.

# Why all this?

For users to take back control of the Internet we need a platform that has the potential to compete with the largest platforms on the Internet. It will need to:

#### Provide compelling incentives for all participants:

* Developers: open-source developers finally can get paid!
* Site operators: dramatically lowers barriers to entry for small-scale SaaS operators by providing free infrastructure, market access, and simple payment mechanisms.
{::comment} * Cloud providers: Low overhead market opportunity {:/comment}
* Business end-users: get a simple all-you-can-eat payment model for a wide variety of SAAS services and all the benefits of avoiding vendor lock-in.
* Consumers: Gain trust and control, as well as access to the diversity of customized variations that arises from having no walled gardens.

#### Have "Unfair Competitive Advantages" over Proprietary Platforms

We need advantages over proprietary alternatives that they won't be able to provide by their very nature:

* Greater trust and transparency because fundamentally the platform isn't proprietary but designed to serve the interests of all participants through not-for-profit, decentralized [Governance](./governance). 
* Reduced cost-structure: Proprietary solutions re-invent the wheel with the same baseline functionality and have constant pressure to add to marginal functionality and complexity to "lock-in" the customer. In contrast, the economic incentives on OneCommons encourage re-use.
* Reduced economic rent: Owners of proprietary platforms are in a tremendous position to extract economic rent and market control.

#### Economics of scale and network effects

We need the same economics of scale and network effects (the more people use it, the more useful it becomes) that has driven the consolidation of Internet around a few big players:

* The [DataCommons](./datacommons) enables code, data and services can be shared, reused and remixed across the platform, just as a company is free to internally leverage its proprietary data and services.
* [Economics](./economics) that enables independent entities to collaborate with aligned economic incentives, much like business units within a corporation.

#### Be Realistic:

How can we get from here to there?

* The [Cloud platform](cloud) should work with today's open source applications.
* Staged [roadmap](./roadmap) that so we can provide immediate value today.
* [Incentivize](economics#commoncents) early adopters
