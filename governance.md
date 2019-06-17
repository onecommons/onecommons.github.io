{::options parse_block_html="true" /}

## Decentralization and Trust

OneCommons takes different approach to decentralization;
at a technical level, we enable the platform to be decentralized not through a protocol but rather from the combination of:

  `open source code + reproducible deployment + shared persistent state`

Note that the "shared persistent state" (the [DataCommons](./datacommons)) is powered by a block chain, so in a sense we are expanding the reach of its decentralization properties (you could think of it as an extremely elaborate off-chain transaction).

Currently this approach places trust on the cloud providers that control the servers that run the code but one can imagine a future where the browser verifies the provenance of the code of the website it visits using hardware-based remote attestation, reducing trust to the hardware (which is practically unavoidable in any case).

![Trust base](images/trust-base.svg)

But more generally our approach treats trust and decentralization as multi-level and subject to inescapable trade-offs, as opposed to relying solely on protocols, which is limited and dependent on a critical path of inevitably buggy software.

This pragmatic approach is illustrated above, where our current approach is still superior to placing complete trust in whichever entity happens to be running the website you are visiting.

{::comment}
 * Realistic about the tremendous efficiencies of centralized cloud computing
 * Realistic about having to re-implement for an entirely new application architecture.
 * Realistic about trust is placed and control is exerted policies and social at many levels
{:/comment} 

## Governance

As the [ecosystem diagram](./ecosystem) illustrates, onecommons.org, the entity responsible for governance, is a not-for-profit organization devoted fulfilling the OneCommons' mission and vision and is run by an independent board that is elected by OneCommons' users.

It is limited in its mandate and authority and is independent of the entities that receive material gain from building and running the platform. This design stems from the need for governance mechanisms that foster the core principles and defining characteristics of the platform (for example, and perhaps most notably, that are resistant to capture by self-interested groups) without placing unnecessary constraints that inhibit its evolution and growth.

OneCommons.org is responsible for:
* oversight and development of platform-wide agreements for entities, for example, cloud provider hosting agreements, or open data licenses for the DataCommons.
* policies that affect the OneCommons brand and consumer trust, e.g. policies for applications that run on the platform.
* management of root keys.

As a general rule, OneCommons.org avoids setting policies that involve direct conflict of interests between entities, for example, pricing or how subscription fees are allocated -- instead individual entities can choose those themselves, enabling market forces between them. For example, individual projects set the policy on how are the CommonCents tokens they are receive are allocated to its contributors -- see [Pricing](economics#pricing).

The other entities in the ecosystem are expected to pursue their own self-interests and can be for-profit -- as long as they can fulfill their contractual obligations (e.g. for privacy and security) there should be no barriers to joining the ecosystem. The goal is a platform that can span jurisdictions, cultures and ideologies as long as it is fulfilling its core mission of helping to create an Internet that guarantees privacy, transparency, and control over your data and contributions.
