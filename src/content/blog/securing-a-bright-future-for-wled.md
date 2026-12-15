---
title: "Securing a bright future for WLED"
description: "With millions of downloads, WLED was ripe for selling. Instead the lighting project’s creator, Christian Schwinne, has donated it to us. Here he tells us why."
og_image: /assets/images/blog/securing-a-bright-future-for-wled/card.webp
card_image: /assets/images/blog/securing-a-bright-future-for-wled/card.webp
hide_header_image: true
comments: true
date: 2026-12-15
author: [paulus-schoutsen]
category: "Announcements"
---

When Christian Schwinne wanted to control his LED strips from his phone back in 2016, he couldn’t find the software to do it, so he built it himself. It’s a story that strikes a chord with me. A few years earlier, I’d started Home Assistant in much the same way: to take control of my own smart lights.

And just like Home Assistant, <a href="https://kno.wled.ge/" target="_blank" rel="noopener noreferrer">WLED</a> soon grew far beyond one person’s setup. Ten years on, it’s an open source lighting project much loved by our community and beyond, and one we’ve been proud to collaborate with. Today, it starts a new chapter.

That’s because Christian has donated WLED to the Open Home Foundation, and has joined us to work on it full time&nbsp;🎉

<img src="/assets/images/blog/securing-a-bright-future-for-wled/image3.webp" alt="The WLED logo: a row of five pixel-art LEDs in blue, red, orange, yellow, and green holding hands, with the letters W, L, E, and D on the last four and a smiling house-shaped LED at the front." style="border: 0;box-shadow: none;">

_Christian chose to update the logo to reflect that WLED is now officially a part of the Open Home Foundation._

<!--more-->

## Meet the maker of WLED

We caught up with Christian to talk about what the donation means for WLED and everyone who uses it (and that’s a lot of people!). Watch the full interview below to hear how it all began, and where he plans to take it next.

<lite-youtube videoid="VsPy3Q9IHww"></lite-youtube>
<script type="module" src="https://cdn.jsdelivr.net/npm/@justinribeiro/lite-youtube@1.5.0/lite-youtube.js"></script>

No time to watch right now? You’ll find a summary of the story, and why we’re all so excited about it, below.

## A colorful history

If you’ve ever tinkered with smart LED lighting, there’s a good chance you’ve encountered WLED (short for Wi-Fi Lighting Effects Driver). It’s been downloaded more than 3.3 million times, and its Discord community is more than 34,000 strong.

It’s easy to see why it’s so popular. Addressable LEDs – strips of lights where every single LED can show its own color – are great for effects such as chasing rainbows and sunset fades. But on their own they’re just lights: they need a small computer, called a microcontroller, running software that tells each LED what to do... enter WLED.

Back in 2016, there were code libraries for writing your own effects, but no ready-made software Christian could simply install and control from his phone. So he built his own, on the ESP8266, a low-cost microcontroller with Wi-Fi built in. The first version was 200 lines of code and a plain web page with sliders for red, green, blue, and brightness. Christian admits it was “horrible” to look at, but it was the start of something big.

<img src="/assets/images/blog/securing-a-bright-future-for-wled/image1.webp" alt="A phone showing the first version of WLED in 2016, a plain web page with four sliders, next to a 3D-printed castle lit up in pink." style="border: 0;box-shadow: none;">

_How Christian’s first version of WLED looked back in 2016…_

<img src="/assets/images/blog/securing-a-bright-future-for-wled/image2.webp" alt="The WLED web interface today, with a color wheel, color palettes, a list of effects, segments, and presets." style="border: 0;box-shadow: none;">

_…compared to the slick experience it offers users today._

Today, WLED is looked after by a passionate team of maintainers. It runs on small, inexpensive boards like the ESP32 and ESP8266, and those first few sliders have become more than 200 effects and 50 color palettes. This opens up a whole world of customization, for example splitting strips into segments with different effects, and setting schedules.

## No setup left behind

All that might sound a bit complex, but you don’t need to write any code to get started. Plug the WLED controller into your computer, open the <a href="https://install.wled.me/" target="_blank" rel="noopener noreferrer">web installer</a> in your browser, and click install. The installer is built with <a href="https://esphome.github.io/esp-web-tools/" target="_blank" rel="noopener noreferrer">ESP Web Tools</a>, and uses the open standard <a href="https://www.improv-wifi.com/" target="_blank" rel="noopener noreferrer">Improv</a> (both from the Open Home Foundation), so you can connect the board to your Wi-Fi without any extra steps.

From then on, WLED works by itself, with nothing more than a browser on your phone.

Of course, it also works great with Home Assistant (which has had a <a href="https://www.home-assistant.io/integrations/wled/" target="_blank" rel="noopener noreferrer">native WLED integration</a> since 2019), so your lights show up like any other device, ready to add to your dashboards and automations. More recently, WLED has teamed up with Music Assistant, so your lights can react to whatever tracks you’re playing. It’s the kind of collaboration between projects that Christian is excited to do more of now that WLED is part of the foundation.

If you use a different setup, WLED has you covered too: it speaks <a href="https://kno.wled.ge/interfaces/mqtt" target="_blank" rel="noopener noreferrer">MQTT</a> – a common messaging language for smart home devices – and has an open local JSON API so it can connect to almost any other platform.

This flexibility is what’s given the community the freedom to take WLED in so many cool directions: clocks, infinity cubes, lights behind the TV that match what’s on screen, stage and art installations, and illuminated cosplay outfits (yes, really) – the list goes on. Some people also give store-bought lamps a second life by swapping their default software for WLED, unlocking effects the manufacturer never even thought of.

## Guided by our principles

WLED has become so popular that Christian could easily have turned it into closed, paid software, or sold it off to the highest bidder. Instead he kept it open for everyone, because he cares deeply about our shared principles: privacy, choice, and sustainability for the smart home.

> *“I could just as well have made WLED closed source commercial software and sold it, but I wanted it to be open so everyone could use and enjoy it.”*
> – Christian Schwinne

By donating WLED, Christian has put his trust in our stewardship. For everyone who loves using WLED, that means it can never be sold or walled off, and will keep working long term. It also means that anyone who supports the foundation by subscribing to <a href="https://www.home-assistant.io/link/" target="_blank" rel="noopener noreferrer">Home Assistant Link</a>, or buying official products from our [commercial partners](/supporters/), is now helping fund WLED’s development too.

That support is also what allows Christian to work on WLED full time, so he can focus his effort on guiding the project. After years of fitting it in between his studies and then a job in research, Christian considers his new job an “absolute dream.” We do too!

## What’s next for WLED

Christian’s plans include making WLED even easier to set up and use, starting with a fresh settings page, without taking anything away from the advanced features that big installations rely on. He’s also spreading the word about WLED and the foundation more widely, for example by giving a talk at <a href="https://fosdem.org/" target="_blank" rel="noopener noreferrer">FOSDEM</a> in January.

If all this has inspired you to try WLED, head to the <a href="https://install.wled.me/" target="_blank" rel="noopener noreferrer">web installer</a> and light up your next project.

Already familiar with WLED and want to help? Christian says the most useful thing you can do right now is testing: try the latest beta and share what you find on <a href="https://discord.gg/QAh7wJHrRM" target="_blank" rel="noopener noreferrer">Discord</a>, where the whole community hangs out. You can also <a href="https://github.com/wled/WLED" target="_blank" rel="noopener noreferrer">contribute on GitHub</a>.

## Thank you

Thank you, Christian, for trusting us with your work, and thank you to every contributor who helped make it what it is today. Here’s to the next 10 years of building WLED together.
