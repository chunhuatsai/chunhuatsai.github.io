---
layout: post
title: "How My NAIRR AI Education Fellowship Changed the Way I Teach Business Intelligence"
date: 2026-12-22 00:00:00 -0600
categories: [teaching, reflection]
tags: [nairr, ai-education, business-intelligence, reproducibility]
description: "How the NAIRR AI Education Fellowship reshaped my approach to teaching business intelligence, from small datasets to checking AI-assisted analyses."
excerpt: "A reflection on three moments from my Fall 2026 Business Intelligence class that changed what I want students to learn about data, computing, and handing an analysis to someone else."
---

**Chun-Hua Tsai · University of Nebraska at Omaha**

When I received the NAIRR AI Education Fellowship, I started planning what my students could do with access to more computing power. By the time I finished reading the final projects from my Fall 2026 Business Intelligence (BI) class, I was thinking about how much I could teach with three rows of data.

That surprised me. I’d spent much of the semester asking students to think bigger.

The [National Artificial Intelligence Research Resource (NAIRR)](https://www.nsf.gov/focus-areas/si/nairr) is an initiative led by the U.S. National Science Foundation that gives educators and researchers access to computing power, data, AI tools and expertise. Through NAIRR, my class received approval to use Vocareum, an online workspace where students can keep their calculations, charts and explanations together in a document called a notebook.

I wanted the fellowship to influence the questions students asked about their own work. In my BI class, students start with a business decision, work with public data and make a recommendation. For the final report, I added a question that asked them to look beyond the business they’d spent the semester studying.

**If an organization wanted to use your analysis across the country, what would have to change before you’d recommend it?**

I asked students to explore what NAIRR offered and explain which resources would help them make that leap. The national projects were hypothetical. The difficulties students drew on were familiar from months of working with the data. As I read across five projects, I kept coming back to three moments that made me reconsider what I want students to learn.

## The rental with no reviews

In the short-term rental work, different ways of counting reviews and drawing neighborhood boundaries had produced conflicting results within a single city. I found myself wondering how a property manager reading a national report would ever spot those differences.

That’s where the three rows of data come in. Imagine three rental properties. One has six reviews, one has three and one has none. Across all three properties, the average is three reviews. Leave out the property with no reviews and the average rises to four and a half.

A regional manager could open Monday’s report and see a 50% increase. Nobody had to write a single new review.

What interests me is how easy it would be for two people to defend their calculations. A manager trying to understand the experience of properties that have received feedback might reasonably focus on those properties. A manager worried about new listings struggling to attract their first review would want to know exactly which ones disappeared from the report.

I’d like to put those three rentals into a Vocareum notebook and give every team a copy before they compare cities. I’d ask them to show which properties their calculation includes and write one sentence explaining whose decision it serves. A manager could read that sentence, check the arithmetic and decide whether the comparison was fair before adopting another office’s strategy.

I went into the fellowship thinking about the size of the datasets students could work with. I came away with a new appreciation for a dataset small enough that everyone in the room can question it.

## Ten minutes before the concert ends

One detail in the transportation work gave me pause. The analysis covered nearly 49 million taxi trips in a single year, yet the students reported that their existing tools answered most questions in seconds. If I were going to ask them to justify a request for more computing power, I owed them a good reason to consider it.

So I started imagining a dispatcher on a rainy evening. A concert is about to end. Should the dispatcher move drivers from the train station to the venue?

We could spend quite a bit of computing time exploring that question. Through [NAIRR’s classroom program](https://nsf-gov-resources.nsf.gov/files/NAIRR-2-Year-Progress-Update.pdf?VersionId=rPBRmrQGywlcbucdkNLSHgOWcYlUV1ZT#page=22), I could request access to [Jetstream2](https://docs.jetstream-cloud.org/overview/architecture/), which would let us run many tests on remote computers. I’d like to replay past concert nights, giving students only the information a dispatcher could have known ten minutes before each show ended.

Would a forecast using weather and event schedules have helped them place drivers more effectively than looking at demand at the same hour a week earlier? How often would the two approaches have led them to make different decisions?

That second question is the one I’d take into a meeting with a company selling forecasting software. I’d ask the company to walk me through a night when its forecast would have changed where I sent drivers. Then I’d want to see what happened to wait times at both locations. It’s easy to look successful at the concert if nobody checks the line at the train station.

## The mistake everyone could repeat

The taxi work also gave me a reason to rethink something I value about shared notebooks. They make it easy for someone else to run an analysis and get the same answer. What if everyone gets the same wrong answer?

An AI assistant had helped write a database query in SQL, a language used to ask questions of data. A filter in the query referred to a taxi zone by a name that didn’t exist in the database. The query ran, the filter had no effect and the numbers looked plausible. Someone caught the mistake by calculating a key figure a second way.

I keep thinking about how easily that query could have become part of a weekly report. After a few weeks, would anyone still be asking which trips the filter removed?

In a future class, I’d ask students to build a check into the Vocareum notebook before it draws the chart. The notebook could look for the requested name in [New York City’s official taxi zone list](https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page) and stop with a warning if it couldn’t find it. A colleague could then use the zone’s official number to count the trips independently.

Even a manager who has never written SQL could take part in that review. I’d deliberately misspell a location and ask the analyst to show me what happens. I’d learn a lot from seeing whether the report warns us or quietly produces another chart.

## What I’ll ask students to hand over

Next time I teach BI, I’d like to have teams exchange notebooks before their final presentations. Each team would get the data, the calculations and one recommendation. The original authors would have to resist the urge to explain.

I’m curious about the first question the receiving team would want to ask. *Where’s the file? Why did you leave out those properties? How do you know the filter worked?* Each question tells me something different about what I need to teach, and I might miss all three during a polished presentation.

That’s the change I trace most directly to the fellowship. Asking students to imagine their work traveling across the country got me thinking about the much shorter trip across the classroom. I want to see what happens when a recommendation reaches someone who wasn’t there when the team made all those small decisions along the way.

---

*I’ve paraphrased the project findings and omitted student identities. The three rental properties and the concert scenario are illustrations. The notebook exercises and forecasting tests are ideas for a future class.*
