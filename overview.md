{::options parse_block_html="true" /}
# Overview

OneCommons is a not-for-profit project designing a cloud platform for hosting your website or web service
much like [Amazon Web Services](https://aws.amazon.com) or [Google Cloud Platform](https://cloud.google.com/) but with these crucial differences:

* The platform itself is open source and provides free hosting for applications but they must also be open source.
* The platform &mdash; not individual websites &mdash; manages user data; this both gives users strict control and enables it to be easily re-used.
* Users can pays a single, fixed subscription fee for premium service which gets distributed all participants.
* The platform is not single entity, rather it is a decentralized ecosystem designed to support Internet-scale resilience and growth.

# Architecture

<div class='has-text-centered'>

![architecture](images/overview.svg)

</div>

* [Cloud Services](./cloud) Free hosting and cloud services that can run most open source web applications with relatively minor modifications.
* [Funding](#compensation) Opportunities for compensation and funding for all participants by pooling and distributing subscription fees.
* [DataCommons](./datacommons) At the heart of OneCommons is a decentralized datastore enables data and user identities to be shared throughout the platform while guaranteeing users visibility and control over their data.

## The OneCommons [ecosystem](./ecosystem) and funding

The OneCommons [ecosystem](./ecosystem) consists of a variety of individuals and entities: For example, the developers who write the code that runs on the platform; site operators who run the website the user visits, and cloud providers who provide the hardware upon which the platform runs. Each of these receive payments that ultimately come from end-user subscription fees: An end-user can pay a single, fixed subscription fee for using the service on a monthly basis. Based on the user's usage, the subscription fee is divided among participating organizations as follows:

* [Site and Service Operators](ecosystem#site-and-service-operators): for the websites that were visited and for the services those sites utilized.
* [Cloud Providers](ecosystem#cloud-providers): for the servers, bandwidth, etc that were used. 
* [Developer projects](ecosystem#developers): for the code that was run by these sites and services.
* [Users](ecosystem#users): for consumed data and content that were authored by users.
* [Platform roles](ecosystem#platform-roles): for the overhead of running the platform.

The owners of the each of these organizations can choose to further divide their share amongst the individual participants in their organization. A cloud provider or site operators that is a commercial entity may choose keep their compensation and pay their employees as they see fit but collaborative projects -- such as an open-source developer project -- may choose to set up allocation rules for its contributors. This is easy because this subscription fee share is allocated using CommonCents tokens.

### [CommonCents](./economics) tokens

Subscription fees are paid for in dollars or equivalent but internally they are converted to CommonCents tokens. A token is valued as a share of the platform's total subscription revenue. As the usage of resources, services, code and data are tracked by the platform, recipients receive their share in tokens. They can choose to redeem them in immediately for dollars but if they choose to hold them their value will grow as the platform grows.

# Why all this?

The above design was driven by the following requirements for success:

#### Provide compelling incentives for all participants:

* Site operators: 
* Developers: finally clear open-source developers
* Business end-users: Clear economic value for businesses paying for SAAS services, such as a lack of vendor lock-in and a consistent all-you-can-eat payment model.
* Consumers: Trust and control

#### Have an Unfair Competitive Advantage over Proprietary Platforms

* Trust and transparency [Governance](./governance)
* Reduced cost structures: 
* Reduced economic rent: fundamentally, proprietary platforms. OneCommons reduce costs

#### Potential economics of scale and network effects:
[DataCommons](./datacommons)

#### Be Realistic:

* Have [Cloud platform](cloud) that works with today's applications
* Staged [roadmap](./roadmap) that provides immediate value today 
* [Incentivize](#commonCents-tokens) early adopters
