{::options parse_block_html="true" /}
# Overview

At its simplest, OneCommons is a platform for developing and running open source web applications and services. This schematic illustrates the core functionality it provides:

<div class='has-text-centered'>

![architecture](images/overview.svg)

</div>

* [Cloud Services](./cloud) Free hosting and cloud services that can run most open source web applications with relatively minor modifications.
* [Funding](./economics) Opportunities for compensation and funding for all participants by pooling and distributing subscription fees.
* [DataCommons](./datacommons) At the heart of OneCommons is a decentralized datastore enables data and user identities to be shared throughout the platform while guaranteeing users visibility and control over their data.

## OneCommons Ecosystem

OneCommons is designed for Internet-scale resilience and scalability through decentralization and democratic governance. As such it is not a single entity but rather a set of participants, open to all, both commercial and non-commercial, bound together by a set of agreements and protocols. 

The following roles provide the functionality described above:

<div class='has-text-centered'>

![Ecosystem](images/onecommons-ecosystem.svg)

</div>

### Roles for groups or commercial entities

**Site and Service Operators** own and operate the websites and web services hosted by the OneCommons cloud. For the most part, end-users interact directly with the websites owned by site operators and the site operators utilize OneCommons much like they would Amazon Web Services or Google Cloud Platform. They utilize open source code managed by developers.

**Cloud Providers**: provide the physical and virtual hosting for OneCommons' infrastructure. They could be existing cloud hosting companies that own their own data centers or run on top of a hosting service. 

### Roles for Individuals

**Developers**: Responsible for all managing or developing any and all code that runs on the platform. They may also act for site operators but code development is a distinct role compensated separately. All code development is organized as projects.

**Users** maintain their OneCommons identities across sites and own the data they create. They can optionally pay a subscribe fee for premium services. Users' participation gives them a stake in OneCommons decision making and earn CommonCents tokens.

### Platform roles

The job of running the OneCommons platform itself is divided up into roles that could be fulfilled by independent entities. In the beginning onecommons.org will be responsible for these roles but a key for its long-term growth is to have independent entities to fulfill these roles. But as they need to be entrusted with privileged access to systems and data their numbers would be limited.

**Infrastructure Operators**: Manage and administer the cloud infrastructure (for example the Kubernetes control pane) upon which the services and sites running on the platform depend.

**Data Custodians**: Manage the DataCommons. Entrusted with data keys and write access to the DataCommons block chain.

**Financial Custodians** provide the financial gateways that enables users purchase subscriptions and CommonCents tokens. They are also responsible for maintaining the currency reserves that are used to guarantee liquidity and price stability. Multiple ones could exist, for example, in different jurisdictions.

**OneCommons.org**: the not-for-profit entity entrusted with [governance](./governance), oversight of core infrastructure development, certification of participating organizations.

## Compensation

The end-user pays a single, fixed subscription fee for using the service on a monthly basis. Based on the user's usage, the subscription fee is divided amongst the above roles as follows:

* Site and Service Operators: for the websites that were visited and for the services those sites utilized.
* Cloud Providers: for the servers, bandwidth, etc that were used. 
* Developer projects: for the code that was run by these sites and services.
* Users: for consumed data and content that were authored by users.
* Platform roles: for the overhead of running the platform.

The owners of the each of these roles can choose to further divide their share amongst the individual participants in their organization. A cloud provider or site operators that is a commercial entity may choose and pay their employees as they see fit but the founder of an open source developer project may choose to set up allocation rules for its contributors. This is easy because this subscription fee share is allocated using CommonCents tokens.

## CommonCents tokens

Subscription fees are paid for in dollars or equivalent but internally they are converted to CommonCents tokens. A token is valued as a share of the platform's total subscription revenue. As the usage of resources, services, code and data are tracked by the platform recipients receive their share in tokens. They can choose to redeem them in immediately for dollars but if they choose to hold them, their value will grow as the platform grows.
