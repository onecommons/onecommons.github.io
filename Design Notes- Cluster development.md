---
title: 'Design Notes: Cluster development'
permalink: /cloud
comment: in git
---

# What is an open cluster?


* reproducible, easily integrated, production-quality building blocks

Composable cluster manifest

* Now that deployment is fully reproducible we can automate and lockdown production clusters and institute "least-privileged devops".

* Safely share compute resources. With enhance assurances we can now.

* transform operational experience into sharable, stackable knowledge... Executable lab notebook

* relocatable, forkable application state

(This last point about being able clone and merge state is key do building a decentralized and open instructure.)

## see also: https://github.com/onecommons/hosted-sites/issues/13

# What is the OneCommons Cluster?

Unique, Open, transparent and cooperative run production-quality cluster, so you can so see how exactly how it set up, integrated, performed, technology in real life situations.

## Unique Value Proposition

Transparent: Our goal is operations to cooperative run in visible. You can login to any app or service running on the cluster. You can clone and reconfigure any app or service.

Production-ready: aim to follow best practices, decisions are documented and debated

Reproducible:

Inviting: anyone can participate, and developer-friendly

Independent, Unbiased: We are not part of any corporate strategy, open governance, decisions are collaborative.

## Dive-In

* Explore the repos, see how it's constructed
* Get a login and explore and contribute



## Deploy your own production-ready instance in minutes

Secure configuration with signed TLS certificates.

* just pass 3 config settings to docker image (cluster name, size of cluster, amazon cred)
* XXX: automate KMS setup
* XXX: how to provide simple but production-ready authorization? Return generated admin.kubeconfig, use that to login?

### Deployment instructions

* infrastructure: setup dns, kms, create and upload signed certs, generates and instantiate cloud formation, deploy amis with control-plane installed (but what about master config? can we use a sync container as part of a giterop component?[^sync] Or just pull down config from kms?
* fork component repo, (optionally edit manifest) run `giterop repo/basic`

# Design Notes: Cluster development

### Layers

* OS layer and control pane built by ansible and deployed by project atomic repos, uploaded to AWS as AMIs
* Ansible script builds self-describing cluster, cluster-specific configuration uploaded to KMS.
* Infrasture layer deployed by giterop (see below)
* apps deployed by AppInstances CRD

### Production Deployment

We follow [GitOps](https://www.slideshare.net/weaveworks/gitops-modern-best-practices-for-high-velocity-app-dev-using-cloud-native-tools) techniques for running our production clusters to help ensure they are transparent, reproducible, and auditable. But just as important we use these techniques to enable a collaborative, community-friendly approach to developing and running these clusters.

All external changes to an instance of cluster are driven by commits to a "release" of a git repo.
The repo contains manifests and references to secrets stored in a kms. We use a client-side tool that applies git changeset and saves the state in the cluster (ConfigMap). Follows a plugin model so the core is agnostic to how to apply a change. Relies on cluster state to decide what to apply, doesn't try to reconcile entire state. Handles secrets as references to KMS.

### Cluster development process
Cluster development follows these steps:

1. apply Ansible playbooks to staging cluster, in addition to deployment it generates a log file.
2. deployment triggers acceptance tests
3. If the tests pass, the playbooks are committed to a repo if necessary and a script is run on its log file which outputs:
	* templatized manifests
	* script for generating new secrets and adding it kms
4. This generated script and templates are committed to a repo with references to the playbook run (including variables) so that its generation is reproducible.

	This script should have the same results as the playbook run when applied to a cluster.

	The script can be run in two ways: it can either by directly applied to a cluster or it can generate cluster-specific manifests that can be commited to a repository.

5. This script is applied to the production cluster using the latter method. The generated script is run with the production cluster's parameters and builds the manifest files and uploads secrets to the production kms. These manifests (with kms secret references) are committed to the production repo which triggers the deployment process.


#### Implmentation details

#### Step 1: Generate manifests from playbook run
* playbook sets OPENSHIFT_ANSIBLE_xxx environment variables
* dynamic inventory that creates a fake host with dummy variables
* also adds fakehost=true so tasks can be conditionally executed when targetting fake host
* mock oc binary updates target repo with manifests and secrets references

#### Step 2 apply to generated manifests a cluster
* deployment script textually replaces dummy cluster values with cluster-specific variables
* dummy integers (e.g. replica count) are represented as unique floating point that rounds to actual integer value and are textually replaced with the cluster-specific value.

### "Gitops" Tools evaluated

TL;DR: These tools focus on building and deploying applications and images. But we want something that can manage the configuration of entire cluster. `Giterop` could integrate with some of these.

#### [Flux](https://github.com/weaveworks/flux/blob/master/site/how-it-works.md)

It syncs the cluster with a github repo that contains manifests but it's primary functionality is monitor a registry for updates to container images and update both the cluster and the repo with the updated images.

#### [Kube-applier](https://github.com/box/kube-applier/issues/17)

Similar to Flux in that it runs in cluster monitoring a git repo that contains manifests and applies them. Has a simple web ui and exports metrics but doesn't save the cluster's state.

#### [Forge](https://forge.sh/)

Client-side tool that builds container from a source repo and deploys them to cluster, supports service dependency management. See also https://forge.sh/docs/intro/forge-vs

#### [Skaffold](https://github.com/GoogleCloudPlatform/skaffold)

Client-side tool similar to Forge.

#### [ksonnet](https://ksonnet.io/docs/cli-reference)

Client-side tool for writing application configurations See also https://github.com/technosophos/helm-ksonnet

[^sync]: see https://github.com/openshift/openshift-ansible/blob/master/roles/openshift_sdn/files/sdn.yaml

#### [Landscaper](https://github.com/Eneco/landscaper)

Applies helm charts with environment specific values that can be checked into git, can use KMS for secrets. But only works with Helm charts and Azure KMS.

https://www.nivenly.com/kubicorn/

https://argoproj.github.io/argo-cd https://argoproj.github.io/docs/argo-cd/docs/tracking_strategies.html https://news.ycombinator.com/item?id=18422935

### Why OpenShift?

#### Pros

* Multi-tenant
* Enterprise hardened, open source including deployment, Web Console (unlike say CoreOS' Tectonic)
* Developer work-flow built-in

#### Cons

* Different: learning curve, harder to integrate 3rd party.
* Slow: Trails Kubernetes by one or two releases
* More complicated.

I'm hopeful these cons will diminsh as the delta between OpenShift and stock Kubernetes shrinks and the release lag narrows.
