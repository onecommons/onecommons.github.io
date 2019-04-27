---
comment: in git
---

# Giterop

## AWS SAAS Product Overview

By subscribing to our SAAS service you can run your Giterop scripts in an environment running hundreds of other services -- all created using freely available Giterop so you can quickly and easily test the integration of your services with the assurance that you can easily recreate those services in your own environment.

## What is GitErOp?

At its most ambitious, GitErOp aims to be a package manager for the cloud,
enabling you to easily deploy and integrate live services.

More simply, it is tool that helps you use Git to record and deploy changes to your devops infrastructure.

By using Git and GitErOp to deploy cloud infrastructure as reproducible building blocks we can use open source development techniques to manage and run live services.

## Old Intro

Giterop is a tool for building and maintaining an Kubernetes or Openshift cluster in a fully reproducible and self-describing manner.

* A single manifest file describes the desired state of a cluster.

* All changes can be tracked in git.

* Giterop saves current state both in the cluster and in git.

* Giterop is agnostic as to how changes are applied, relying on plugins (components) to do that. Gitterop relies on commit / content hashes and tags in the git and images repos to represent state.

* If tags follow semantic versioning conventions gitterop can do dependency management.

* Gitterop can be run client-side or in the cluster.

* Gitterop can be used to build clusters from scratch.

* Each cluster is described by a manifest file.
* The manifest contains connection info, cluster specific config variables and list of components, each of which includes a repo path and commit hash
* Each repo path points to a play: e.g. ansible playbooks, helmfiles, OneCommons AppInstances, or just a collection of kube manifests
* Giterop looks for commits that change the manifest
	* When the commit hash for a component changes, provision that version of the component
	* If a component is added, apply that play
	* How to remove? Follow service bundle spec?provision, deprovision
	* And what if a config variable has changed? Re-apply every component that references it?
* After changes are applied the manifest to saved to a configmap. Giterop can then reconcile new versions of the manifest with the current state of the cluster as represented by the manifest ConfigMap.
* Components are not necessily reproducible and idempotent but we should support that. To make this possible we provide a ansible module for saving generated secrets into the KMS so they only need to be created once per cluster.
* it assumed components have control over the namespace they are deployed into unless otherwise specified.

## Component format

MVP: giterop just entrypoint for openshift-ansible container

	[https://github.com/ansibleplaybookbundle/ansible-playbook-bundle/blob/master/docs/developers.md#apb-spec-file]() (roughly based on [https://github.com/openservicebrokerapi/servicebroker/blob/v2.13/profile.md#service-metadata]())

Service Bundle Container contract:
https://github.com/openshift/ansible-service-broker/blob/master/docs/service-bundle.md

bindable: false

https://github.com/ansibleplaybookbundle/apb-base

https://github.com/ansibleplaybookbundle/apb-base/blob/master/files/opt/apb/.kube/config

additions: `type`

alternatives to image: either files in current component path or remote git repo

### Use case

running a openshift-ansible playbook with custom vars, don't want to have to build a image for that

## Manifest format

well-known parameters:
```
cluster_id
kube.config, kubectl_binary
AWS_SECRET_ACCESS_KEY, AWS_ACCESS_KEY_ID, AWS_REGION
```

Parameters can also be passed into each component

Manifest should have an installed and uninstalled section to preserve parameters for re-installation. (Particularly useful for dependency management).

Some components can be installed multiple times with different parameters. Therefore component instances need a unique id.

## Example Usage

* Reconcile a manifest with cluster:

`giterop --config=kube.config ./manifest.yaml`

XXX Connection can be either via ssh or local kubectl/oc depending on component...

* add a component to cluster named in manifest (commits local component changes and updates manifest):

`giterop provision path/to/component ./manifests/clustername.yaml`

If cluster is different from manifest, create new manifest?

## Cluster up

Build cloud infrastucture
Build control-pane

## Future component types

* kops for building clusters

* helm charts

* service bundles / generic container
