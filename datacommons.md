# DataCommons

DataCommons is the persistency layer for OneCommons -- all applications and services running on the platform use it to store their persistent data and state.

By requiring app and services running on the platform to use these shared and isolated persistency services enables them to:

* meet their obligation to protect private and personal data and make any public data received or generated freely accessible.
* be easily relocatable across multiple cloud providers
* and to be forked and remixed

But most importantly, any content and data associated with a user is available outside the app, based on the user's wishes. That way everyone benefits, not a few corporations that are trying to lock you into their platforms. Over time we will create a pool of knowledge that surpasses what any one company can create. This is key to both OneCommons' "unfair" competitive advantage over proprietary alternatives and its long-term goal of creating a free knowledge commons that will help us unlock and harness our vast potential for creativity and human agency.

## Privacy and user control

The DataCommons gives users control and visibility over content they author and the data generated as a result of their activity. All such content and data ownership and provenance is tracked and annotated with sharing rights that fall into one of these three categories:

**Private** data is data is sensitive data that the should only be made available to apps and services on a need-to-know basis. For example, passwords or personally identifiable information (PII) like social security numbers.

**Public** data is data the user has agreed to license with an open source, open data, or creative commons license and is available to all. For example, if a user writes public product review app, that will be accessible both inside and outside of the OneCommons platform -- as opposed to proprietary websites that make essentially control those contributions.

**Personal** data is data that user wishes to maintains control over who and where can be accessed. For example, a post you only want to share with your friends or appear in the context of a particular app.

Personal data also includes creative works the the author doesn't wish to release under a public license -- we want to support apps likes blogs, or music sharing platform like SoundCloud where it is important for users to retain their rights to their content.

The DataCommons enables the creation of management tools that give users the ability to see and manage exactly how their data and content is being used across all apps running on the platform.

## Architecture

![DataCommons](images/datacommons.svg)

[Blockchain](#) At the lowest level is a blockchain that contains a canonical representation of the DataCommons' contents. Only data custodians can write to it but anyone inside or outside of OneCommons can read and duplicate it. This allows cheap, decentralized authentication of content and verification of transactions.

[Data Stores](#data-stores) All data in the DataCommons is stored in one of the following databases: Identity, Archive or CommitLog

[API layer](#api) Applications access the DataCommons through database and api services. operated by data custodians. ownership, usage rights and provenance.

## Data Stores

### Identity

The Identity database provides global identity services for the platform, including user metadata, keys and permissions.

* Usage and data authorship is anonymized throughout the platform, only the data custodian knows the mapping between these anonymous identifiers and user accounts.
* Applications only receive identifying information about these anonymous ids on a need-to-know basis and only if the user grants permission.
* Applications are required to write any data they convey or create on behalf of their users to the CommitLog but it can be encrypted such that only the user can read it, not the data custodian managing the CommitLog.
* Applications don't do authentication themselves or have access to sensitive credentials like passwords, they rely on the OneCommons router for that.
* In fact, authentication can happen on the client (e.g. in the browser) so the user's credentials are not required to be known or stored at all (just don't lose them!).
* Pseudonomity: Users can create as many accounts as they like and there is no system-wide requirement to collect personally identifying information about the user.
* Decentralized: thanks to the blockchain, users can use their OneCommons identity and credentials for authentication outside of the plaform without its participation or knowledge.

### CommitLog

The CommitLog is the core DataCommons datastore and contains the transaction history of the data an application publishes for use by other applications and services. Each transaction include provenance metadata including application, app build identify and identity that created it. Personal and private data is encrypted as described above and public data includes licensing metadata.

Any application writing to DataCommons has to provide a schema with:

  * privacy and ownership annotations
  * configuration annotations
  * backward and forward schema migration
  * merge strategies

Enables fork and remix. When data consumed across applications boundaries history-based merging.

### Archive

Any app or service that needs to maintain persistent state relies on the Archive service.

* Back and restore -- enables reproducible state and app migration between Cloud Providers

The archive is partitioned by application encrypted with its key

## API

### File

Provided for applications that need a file object API (AWS S3) or block device.

### PubSub

Publish and subscribe service for the DataCommons' commit log, mostly likely implemented by Apache Kafka.

### Database services

This diagram illustrates how applications built for a traditional database (e.g. Mysql or Postgres) can utilize the DataCommons.

![DataCommons](images/datacommons-legacy-db.svg)

The main requirement is for a database driver that has access to the front-end request or session id provided by the service mesh and log it alongside the transaction id.

With that, an asynchronous process can deduce provenance metadata from the session id and merge it with the transaction's update by reading the database's native transaction log used for replication.

It would then use the schema associated with the database and application buildid to transform the update into a JSON representation that can be committed into the CommitLog.
