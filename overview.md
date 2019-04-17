{::options parse_block_html="true" /}
# Overview

At its simplest, OneCommons is a platform for developing and running open source web applications and services. This schematic illustrates the core functionality it provides:

<div class='has-text-centered'>

![architecture](images/overview.svg)

</div>

* [Cloud Services](./cloud) Free hosting and cloud services that can run most open source web applications with relatively minor modifications.
* [Funding](./economics) Opportunities for compensation and funding for all participants  by pooling and distributing subscription fees.
* [DataCommons](./datacommons) At the heart of OneCommons is a decentralized datastore enables data and user identities to be shared throughout the platform while guaranteeing users visibility and control over their data.

## OneCommons Ecosystem

OneCommons is designed for Internet-scale resilence and scalability through decentralization and democratic governance. As such it is not a single entity but rather a set of participants, open to all, both commercial and non-commercial, bound together by a set of agreements and protocols. The following roles provide the functionality described above:

![Ecosystem](images/onecommons-ecosystem.svg)

**Developers**: Responsible for all code running on the platform, organized as projects

**Users**: Maintain Identity across sites, own the data they create, can pay a subscribe fee to receive premium services.

**Cloud Providers**: Entrusted to run onecommons infrastructure

**Site and Service Operators**: Run sites, product managers, domain name owner, integrate code from projects

**Infrastructure Operators**: Manage and administer the underlying infrastructure (for example the Kubenetes control pane) upon which the services and sites depend on.

**Data Custodians**: Provide api access to the DataCommons as well as enforce policy. Entrusted with data keys and access to the DataCommons block chain.

**Financial custodians**: Entrusted with financial transactions and maintaining currency reserves (e.g. in different countries or currencies)

**OneCommons.org**: not-for-profit entrusted governance, oversight of core infrastructure development, certification of participating organizations

## Governance

As the ecosystem diagram above illustrates, onecommons.org, the entity responsible for governance, is a not-for-profit organization devoted fulfilling the OneCommons' mission and vision and is run by an independent board that is elected by OneCommons' users.

It is limited in its mandate and authority and is independent of the entities that receive material gain from building and running the platform. This design stems from the need for governance mechanisms that foster the core principles and defining characteristics of the platform (for example, and perhaps most notably, that are resistant to capture by self-interested groups) without placing unneccessary constraints that inhibit its evolution and growth.

OneCommons.org is responsible for:
* oversite and development of platform-wide agreements for entities, for example, cloud provider hosting agreements, or open data licenses for the DataCommons.
* policies that affect the OneCommons brand and consumer trust, e.g. policies for applications that run on the platform.
* management of root keys.

As a general rule, OneCommons.org avoids setting policies that involve direct conflict of interests between entities, for example, pricing or how subscription fees are allocated -- instead individual entities can choose those themselves, enabling market forces between them. For example, individual projects set the policy on how are the CommonCents tokens they are receive are allocated to its contributors -- see [Pricing](economics#pricing).

The other entities in the ecosystem are expected to pursue their own self-interests and can be for-profit -- as long as they can fulfill their contractual obligations (e.g. for privacy and security) there should be no barriers to joining the ecosystem. The goal is a platform that can span jurisdictions, cultures and ideologies as long as it is fulfilling its core mission of helping to create an Internet that guarantees privacy, transparency, and control over your data and contributions.
