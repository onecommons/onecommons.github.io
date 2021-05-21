---
permalink: "/cloud-services"
layout: oc_content
---

{::nomarkdown}
<section class="section is-bold top-cloud">
    <div class="container has-text-centered">
      <div class="button btn-dark-blue is-size-3 has-text-weight-bold">
        INTRODUCING OPEN CLOUD SERVICES
      </div>
      {% include defboxes.html %}
    </div>
</section>
<section class="content markup">
{:/}

<br>
<div class="body-medium" >
<strong>Open Cloud Services are cloud services that provide the same openness and freedom to users and developers as open source software. They give you all the benefits of the cloud without compromising freedom and control.</strong>
</div>

Open Cloud Services are to cloud services what open source is to code -- cloud services that are freely available, reusable, re-mixable and developed in the open.

Cloud services are more than just code -- they consume and generate data and they are hosted on cloud infrastructure. If we extend the principles of openness to data, users gain control over their data. If we apply those principles to hosting, service operators gain independence from cloud providers and, if fully realized, services would be location-independent and decentralized.

Just as open source software builds on each other to the point that today it basically runs the Internet, our servers and most of our phones, Open Cloud Services grow stronger as they connect and depend on each other. And most will be revenue generating services -- so with the right protocols and licenses we can create a sustainable and competitive business model for [funding](cloudfunding) open source software.
 
If we build an open cloud then not only can we create an alternative to the big tech monopolies but we can provide a foundation for a more sustainable, equitable, and meaningful economy. A bold claim for sure, but "the cloud" is everywhere: as the [IoT (Internet of things)](https://en.wikipedia.org/wiki/Internet_of_things), behind machines learning and AI, as [XaaS ("Everything as a Service")](https://ieeexplore.ieee.org/document/7214098). Broadly speaking, "the cloud" is about the virtualization and automation of services and know-how -- and as it develops hand-in-hand with technologies such as robotics, 3D printing, and lights out manufacturing, the cloud will encroach more and more on the "real-world" economy. 

We know the risks such a future holds: concentration of wealth and power, unemployment, loss of freedom and privacy -- but a cloud that rewards openness, collaboration, and individual autonomy can counteract these tendencies and realize the original promise of the Internet.

{::nomarkdown}
</section>
<section class="section light-blue py-6">
  <div class="columns">
      <div class="column">
          <div class="container">
              <div class="hero is-bold">
                <div class="hero-head has-text-weight-bold">
                  <h2 class="title-blue is-size-2 mb-6 has-text-weight-bold">
                    Three Levels of Openness
                  </h2>
                </div>
                <div class="">
                  <img src="/images/3_levels.svg"  />
                </div>
              </div>
            </div>
      </div>
  </div>
</section>

{:/}

{::nomarkdown}
<section class="section py-6">
  <div class="columns has-vcentered">
      <div class="column">
        <section class="content markup">
{:/}

# THREE LEVELS OF OPENNESS
{: .oc-title .has-text-centered .mb-6}

We can uncover what requirements a cloud service needs to be fully open by considering what these four freedoms imply for the following basic aspects of cloud services:

**‣ Code:** Having the code of a cloud service be open source is foundational not only because it is a basic right but also because it provides the transparency necessary to implement the other freedoms. We can think of these as freedoms for developers since they are the ones that exercise them.

**‣ Data:** All cloud services need data to function and for nearly all the data either is generated as users use the service or is contributed by the users of the service. In this way data freedoms are freedoms for the users.

**‣ Hosting:** Hosting refers to where and how a cloud service is run. A cloud service that is locked into a proprietary cloud provider and is dependent on proprietary services can not be considered fully free or open. These are freedoms for the operators of a cloud service because it gives them the freedom to choose how and where a service is run.

Reviewing these requirements shows how challenging it can be for an open cloud service to be fully open. So let’s define levels of as a simple way to indicate how open a cloud service is. At the very least an open cloud service needs to be open source, so we can set that as the minimum level. And open hosting isn’t possible without open source and open data, so we can set that the final level. Putting that together we get:

| Level | Code | Data | Hosting |
| :--:  | :--: | :--: |  :--:   |
| 1     |  ✔️   |      |         |
| 2     |  ✔️   |  ✔️   |         |
| 3     |  ✔️   |  ✔️   |   ✔️     |

Let’s consider some existing websites and cloud services and see where they fit in:

Level 1: Wordpress (but not wordpress.com, which is a proprietary service).

__Level 1__: [Wordpress](https://wordpress.org/) (but not [wordpress.com](https://www.wordpress.com), which is a proprietary service).

__Level 2__: [Wikipedia](https://wikipedia.org) releases both its source code and its data under open licenses so it is a Level 2 cloud service. But not Level 3 since it does not support open hosting (nor would that necessarily be a good thing). [OpenStreetMaps]

__Level 3__: [Mastodon](https://joinmastodon.org/) micro-blogging; [Matrix](https://matrix.org/) chat; [git](https://git-scm.com/) is a stand-alone service (but not [gitlab.com](https://www.gitlab.com), which is a proprietary service despite depending on git and the open source gitlab software).

See the [Open Cloud Service Definition](open-cloud-service-definition) for a more in-depth discussion of the definition and requirements.
{: .message-body}

{::nomarkdown}
        </section>
      </div>
  </div>
</section>
{:/}