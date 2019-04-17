# Cloud Services

## Runtime Architecture

All OneCommons infrastucture is deployed on Kubernetes clusters running on (virtual) hardware supplied by cloud providers.

![Runtime Architecture](images/runtime-architecture.svg)

This illustration shows how an HTTP request from a user is handled by the platform:

Requests are proxied through a router is responsible for user authentication and session management.

The application (run by site operator) connects to any services using OpenTracing and a service mesh to track account usage and user provenance across services.

Applications and services need to use the [DataCommons](datacommons) to store and persistent data or state.

## Development Architecture

![Development Architecture](images/development-architecture.svg)

OneCommons requires an open and transparent development process of its infrastucture, so a key challenge is how to do that and still provide security and privacy guarantees.

The solution is to disallow direct access to production systems and make any changes to them reproducible and auditable. A key component of this process is a tool developed by OneCommons called GitErOp.

#### GitErop

GitErOp is tool that helps you use Git to record and deploy changes to your devops infrastucture. By using Git and GitErOp to deploy cloud infrastucture as reproducible building blocks we can use open source development techniques to manage and run live services.

All infrastructure is both developed and managed through GiterOp repos so the provenance of all first-class resources are known. GiterOp commits are signed by the committer and optional approvers, including by automated CI/CD processes.
All significant persistent state is archived via [DataCommons Archive](./datacommons#archive) service to enable full reproducibility and give developers easy access to sandboxed replicas of the live environment.

Access to each infrastructure layer is restricted to the roles that is responsible for it (e.g. service operators, Infrastructure operators and cloud providers)

### Reproducible and relocatable

The architecture of the OneCommons platform provides unprecedented transparancy -- so much so that anyone can see exactly what code generated each and every page view or http request that they encounter on a site running on OneCommons.

Benefits of reproduciblity:
* enables open development by eliminating the need to give admins direct access to the production environment and by providing transpancy to all changes to the system
* provide assurances of which code is running and that development and validation processes are followed
* makes the remixing and forking for live services practical
* enables decentralization by allowing multiple cloud providers to automatically run identical infrastructure

{::comment}
TODO
### Security

* Another key design principle to apply principle of least privilege to administration. Utilize containers, virtualization and hardened for information flow security
{:/comment}
