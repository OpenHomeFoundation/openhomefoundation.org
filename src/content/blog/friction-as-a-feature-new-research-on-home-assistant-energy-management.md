---
title: "Friction as a feature? New research on Home Assistant energy management"
description: "How does our community manage energy in their smart homes? That’s what our study with Human-Computer Interaction master’s students aimed to find out."
hide_header_image: true
comments: true
date: 2026-12-10
author: [annika-schulz]
category: "Research"
---

How do you manage your home’s energy using Home Assistant? That’s what a group of Human-Computer Interaction (HCI) master’s students from Bauhaus-Universität Weimar, Germany, spent a semester exploring, working with us on a [research project](/research/projects/energy-management/#overview) that ran from October 2025 to February 2026.

The result is a peer-reviewed short paper: <a href="https://dl.acm.org/doi/full/10.1145/3845796.3859300" target="_blank" rel="noopener noreferrer">Friction as a Feature? User Perceptions and Design Directions for Open-Source Home Energy Management</a>, co-authored by the students, their lecturers and professors, and staff from the Open Home Foundation. One of the students, Aditya Nooka, presented the study as a <a href="https://github.com/OpenHomeFoundation/user-research/blob/main/energymanagement/ACMISSPoster_EnergyManagement.pdf" target="_blank" rel="noopener noreferrer">poster</a> last month at the <a href="https://iss.acm.org/2026/" target="_blank" rel="noopener noreferrer">ACM Interactive Surfaces and Spaces (ACM ISS) conference</a> in Turin, Italy – carrying our ideas about open, locally controlled, and private smart home tech further into the research community.

In this post we’ll walk through the project and what it found, the two designs that came out of it, how the poster landed in Turin, and why collaboration like this matters to us.

<!--more-->

## Laying the groundwork

Sustainability is one of the Open Home Foundation’s three core principles, and the <a href="https://www.home-assistant.io/docs/energy/" target="_blank" rel="noopener noreferrer">Home Assistant Energy dashboard</a> is one of the places we put it into action – giving users a clear, easy-to-read picture of how energy flows in and out of the home so they can manage their consumption, reduce their carbon footprint, and save on utility bills.

As a foundation we’re not here to tell you how to be sustainable, but rather to give you the tools to manage your home in a way that aligns with your personal goals. That’s why we were interested in bootstrapping a research project on energy management with Bauhaus-Universität Weimar.

The project ran as a semester course, where HCI master’s students work with an industry partner (in this case, us) on a real product and a real community. We met with the students regularly and introduced them to Home Assistant, while they investigated the following research question: **How does Home Assistant’s open source community use the system to manage energy within the home, and what design requirements for the energy management tool does it constitute?**

To answer this, they designed a mixed-methods study with two parts:

- A survey of people already using Home Assistant’s energy features, which drew 84 responses from Europe, the US, Australia, and South Africa.
- Remote, 45 to 60-minute interviews with 12 participants who shared their screens and walked through their own Home Assistant Energy dashboards – demonstrating their setups and narrating how they read the graphs.

The Home Assistant community members who participated in this study skewed male, tech-savvy and active in the online community. Still, the results are helping us understand why people manage energy, what gets in their way, and what they need and look for in smart home energy features. Future research might be needed to see if our insights also apply to a more general population.

## What the study found

Here are some of the key insights.

### Common pain points

One of Home Assistant’s perceived strengths – interoperability and flexibility – was directly tied to many of its main pain points. Those included setup difficulties and cross-brand compatibility issues, which were identified as the biggest obstacles, as well as silent automation failures, confusing data visualizations, and inaccurate readings.

### Friction as a feature?

Many users reported expecting to use trial and error to set up a whole home energy system with Home Assistant – and to transform their ideas into reality. They saw friction – like the pain points and challenges mentioned above – as part of the process. Interestingly, some of these people actually described this as a positive: taking pride in finding workarounds, engaging in the process as part of their hobby, and feeling validated to work on an open source project. This insight inspired the paper’s title!

### Many motivations for energy management

People have diverse motivations for wanting to manage their home’s energy use. These include: saving money, an interest in the technology itself, environmental sustainability, and daily comfort.

### Home Assistant as an energy orchestrator

People reported using Home Assistant as an “energy orchestrator” – integrating various systems like utility plans, photovoltaic systems, whole home batteries, EV charging, and HVAC (heating, ventilation, and air conditioning) – so that everything works together as a single system. In this way, Home Assistant acted as a central hub connecting smart plugs and energy monitors, heating controls, and solar setups, and controlled these things via automations and energy dashboards. Most participants managed their energy-related tasks alone as maintainers, with the rest of the household uninvolved.

## Three main archetypes

Three broad user archetypes were identified from the study that can be used when thinking about who uses Home Assistant for energy management: Optimizers, Comfort Automators, and Tinkerers. Each describes a different attitude to energy management, and a different way of adapting Home Assistant to match user needs.

- **Optimizers** focus on cost and carbon reduction. They invest in solar, heat pumps, and utility-rate-based automations, carefully set up their systems, then monitor them passively once they’re up and running.
- **Comfort Automators** want their setup to work in the background. They want invisible, reliable routines that work for everyone in the home. Optimization is welcome, but only if it doesn’t include friction.
- **Tinkerers** consider creating the system itself the reward. They treat Home Assistant as a hobby and a platform to experiment, where energy management is secondary to building and operating a complex system.

It’s worth mentioning that these types aren’t fixed: the study found that many users start as Tinkerers, then shift toward other profiles as their household needs evolve. But no matter the archetype, all users in the study saw flexibility as more than just an appreciated feature: it was the reason they used Home Assistant.

Flexibility here is really about [choice](/papers/choice/), another one of the Open Home Foundation’s three core principles. And in the context of the study, it means the ability to shape Home Assistant around your own energy setup, rather than being locked into one company’s devices and services.

## What users need from an energy tool

The students turned the findings into six design requirements for energy management in smart home platforms, framed around what Optimizers, Comfort Automators, and Tinkerers each need from the same platform:

1. **Actionable data:** Show money, not percentages, and individual appliances, not the whole house.
2. **Different motivations:** Support setups built around cost, comfort, or curiosity.
3. **Simple setup, deep customization:** Start with something that works, and keep the complexity available for those who want it.
4. **Views for the whole household:** A full picture for the maintainer, simple controls for everyone else.
5. **Errors that surface community fixes:** Show failures alongside solutions others have found.
6. **Predictive automation users control:** Let Home Assistant do more, as long as people can see and control it.

The grounding philosophy of all six is that energy data is only useful when it leads to something a user can act on.

## Taking the research to Turin

In November, one of the master’s students – Aditya Nooka – presented the research as a poster at <a href="https://iss.acm.org/2026/" target="_blank" rel="noopener noreferrer">ACM ISS</a>, a Human-Computer Interaction conference on how people use and collaborate around interactive surfaces and spaces – including smart homes! Around 200 researchers gathered in Turin for four days of talks, posters, demos, workshops, and a doctoral symposium.

The poster’s title – “Friction as a feature?” – caught the attention of interested attendees, leading to a steady run of conversations. The people who stopped for a chat with Aditya described the research as interesting or exciting, with several saying they thought the user archetypes made sense as a way to categorize users, and a few even used Home Assistant themselves.

<img src="/assets/images/blog/friction-as-a-feature-new-research-on-home-assistant-energy-management/image1.webp" alt="Aditya Nooka smiling and pointing to the research poster titled &quot;Friction as a feature?&quot;, which shows the study’s research question, method, design requirements, and Home Assistant user archetypes, displayed on a mesh stand at the ACM ISS 2026 conference." style="border: 0;box-shadow: none;">

*Aditya Nooka presenting “Friction as a Feature?” at ACM ISS 2026, Politecnico di Torino.*

For some visitors, the poster came with an “aha” moment: they hadn’t come across the Open Home Foundation before, or realized there’s a non-profit behind Home Assistant. Conversations like this are a big part of why we attend academic conferences: to share what we’ve learned, pick up ideas from other researchers, and move the smart home forward for everyone.

Today’s studies lead to tomorrow’s smart home systems – so we’re happy to contribute to any work based on privacy, choice, and sustainability in the smart home. After all, creating and sharing knowledge for public good is part of what the foundation exists to do. Such insights have the power to improve the lives of everyone who lives in a smart home – whether they use Home Assistant or any other platform.

## Energy features as design contributions

The survey and interviews informed a third part of the project: a design output. We worked closely with the students throughout the process, prioritizing the ideas we could realistically implement in Home Assistant quickly.

The students brought six concepts to our product and user experience (UX) managers, and together we chose two to develop further for their likely benefit and feasibility, running both through two rounds of user testing.

- **Comparative graphs with a custom date picker:** Designed with Optimizers in mind, the goal of this feature is to let people compare their energy use across any two periods. Pick the stretch you care about and a baseline to measure it against, and the chart marks wherever your use ran higher. Clicking into one of those marked stretches then shows which devices drove it, in kWh, cost, or percentage.
- **Impact cards:** While comparative graphs let Optimizers dig into the detail, impact cards are for Comfort Automators, or anyone who just wants the gist. Each card takes one thing that happened in your home and puts it in plain language: what it was, why it matters, and what you could do about it.

For a more in-depth look, you can head to the Home Assistant UX Design repository on GitHub, where both the <a href="https://github.com/OpenHomeFoundation/ux-design/discussions/21" target="_blank" rel="noopener noreferrer">comparative graphs</a> and <a href="https://github.com/OpenHomeFoundation/ux-design/discussions/22" target="_blank" rel="noopener noreferrer">impact card</a> designs are published. The repository is open, so anyone can comment and help refine the concepts, and code contributors can pick them up for implementation.

## Sharing the open source love

By the end of the research project, the students were contributing novel designs to improve energy management in Home Assistant for all, and volunteering their time to co-author and present an academic publication with the Open Home Foundation. Some are even working with us on other projects.

This kind of academic collaboration is a great reminder that contributing to any of our open source projects – not just Home Assistant – includes so much more than just writing code. One cool consequence of our collaboration is that a number of the students spoke about this work introducing them to the benefits of open source, privacy, local control, and other themes we hold dear for our industry.

## Join the community

Everything from this project is public! Check out the paper – it’s Open Access on the <a href="https://dl.acm.org/doi/full/10.1145/3845796.3859300" target="_blank" rel="noopener noreferrer">ACM Digital Library</a>. And visit our [research page](/research/), the new home for everything research-related the foundation has published, datasets, and survey materials for anyone to reuse, and ways for the community to take part in future studies.

If you’re a researcher or a student, there are plenty of ways to contribute to our mission of fighting for privacy, choice, and sustainability for smart homes – all listed under “Help shape what we build” on our [research page](/research/).

One of those is our <a href="https://github.com/OpenHomeFoundation/ux-design" target="_blank" rel="noopener noreferrer">UX Design repository</a>, where you can share your insights and designs for feedback from the community, discuss how your work relates to our open source projects like Home Assistant, and use a real-world application for your studies. You can also email us at [research@openhomefoundation.org](mailto:research@openhomefoundation.org).

Whether you build on this work, general smart home research, or study other areas related to our work at the foundation – we’d love to hear from you!
