---
layout: post
title: "How My NAIRR AI Education Fellowship Changed the Way I Teach Business Intelligence"
date: 2026-12-22 00:00:00 -0600
categories: [teaching, reflection]
tags: [nairr, ai-education, business-intelligence, reproducibility]
description: "How five student projects and a companion proposal reshaped my approach to teaching business intelligence through the NAIRR AI Education Fellowship."
excerpt: "What would it take to bring a class project to another city, another retailer or another year? My students had some surprisingly practical answers."
---

**Chun-Hua Tsai · University of Nebraska at Omaha**

*What would it take to bring a class project to another city, another retailer or another year? My students had some surprisingly practical answers.*

Toward the end of my Fall 2026 Business Intelligence (BI) class, I asked students to imagine expanding their final projects to a national scale. One team imagined a property owner with rentals in just two cities.

The team had studied Airbnb listings in Barcelona. Its analysis could help the owner understand how neighborhood, room type and property features related to guest ratings there. But the owner also had properties in Paris. What could the team tell them about those?

Very little, the students concluded. They’d have to do much of the work again.

I liked that answer. When I received the [NAIRR AI Education Fellowship](https://www.unomaha.edu/college-of-information-science-and-technology/news/2026/04/uno-faculty-named-to-inaugural-nsf-fellowship-advancing-access-to-ai-education-nationwide.php), I’d been imagining what students might do with access to more computing power. The Barcelona team gave me a much more concrete question to think about. **How much of a semester’s work could travel to a second city?**

## What I asked students to imagine

The [National Artificial Intelligence Research Resource (NAIRR)](https://www.nsf.gov/focus-areas/si/nairr) is an initiative led by the U.S. National Science Foundation that gives educators and researchers access to computing power, data, AI tools and expertise. Through NAIRR, my class received approval to use Vocareum, an online workspace where students can keep their calculations, charts and explanations together in a document called a notebook.

I made NAIRR part of the final written project. Once students had analyzed public data and made a business recommendation, I asked them to revisit the limits of their work. What would they need to study more places over a longer period? Which NAIRR resources would help? How would another team check their results?

The students drew on problems they had encountered during the semester to propose how they might use NAIRR next. Reading the five reflections, I kept looking for the point where each team thought its current approach would become difficult to sustain.

## What could travel from Barcelona to Paris?

The Barcelona team considered two ways the property owner’s needs might grow. The obvious one was adding Paris. The other was staying in Barcelona and asking for an updated analysis every month.

That second request changed the kind of work the students imagined doing. Each time Inside Airbnb released new data, the team would need to bring in the latest listings and repeat the analysis. The students proposed using a shared NAIRR workspace to keep the data and analytical tools together so teammates could update the results. Over time, they wanted to explore whether a model trained on earlier listings could predict how a property might be rated.

The Denver team started with 4,939 listings and came to a related conclusion about cost. In a single city, the students could follow an interesting lead, try another calculation and see where it took them without worrying about an additional bill. Across U.S. rental markets, they expected to make decisions about storage and processing costs much earlier. They pointed to [NAIRR Sandbox Workspaces](https://ndp.nairrpilot.org/welcome) as a place to experiment with predicting rental performance across markets.

I’d like to put those two proposals side by side in class. If the Barcelona owner had enough time and money for one next step, would a fresh report every month be more useful than a first look at Paris? I’d want students to make that case before deciding how much computing time to request.

## Would a review count mean the same thing in every city?

The Bangkok team had already encountered a problem that more computing power alone couldn’t solve. During an earlier phase of the project, differences in how the team measured reviews and calculated distance had produced inconsistent results.

One finding shows why those choices mattered. More than 15 kilometers from central Bangkok, private rooms averaged more reviews than entire homes and apartments over a 12-month period. Yet only **34% of private rooms** received a review, compared with **41% of entire homes and apartments**. A few private rooms with exceptionally high counts helped pull up the average. A host waiting for a first review might find the percentages more useful.

The students proposed comparing rental markets across several U.S. cities and years. They pictured a process that would automatically collect and prepare new files, with shared notebooks in Vocareum so teams could apply the same calculations. They also identified [Jetstream2](https://jetstream-cloud.org/programs/ai-fellows.html), a cloud computing resource, as an option for processing larger collections of records. Keeping a history of changes to the analysis would let teams track down why two results differed before publishing them.

Then the team took the idea a step further. With access to AI models, they could explore patterns in the text of guest reviews. That would give property managers a chance to learn what guests were talking about in different markets alongside how often they left feedback.

That last idea is the one I’d pursue first. I’d ask students to read a small sample of reviews themselves, compare their interpretation with the model’s and talk through the disagreements. I’d want to hear what they would feel comfortable telling a host after that exercise.

## Half a million transactions, one retailer

The retail team used Python in Kaggle to analyze 541,909 transaction records. Its existing tools handled the job. Customers came from several countries, but every transaction came from one retailer. The students wanted to know whether customers returned at similar rates across different retailers, regions and product categories.

They had a precise definition to start with. A repeat customer needed at least two distinct, valid invoices. The difficulty was carrying that rule into another company’s records. Retailers could use different product codes, customer identifiers and transaction formats. Before comparing retention rates, the analysts would have to agree on how to turn those records into a purchase history.

The team considered storing and processing the files through Amazon Web Services via CloudBank. It also identified [Purdue’s Anvil notebook service](https://www.rcac.purdue.edu/anvil/anvilnairr/Rstudi_Jupyter) as an example of how analysts could share the steps they used to clean the records and check each other’s calculations. The students pointed out that some tools would require separate computing and storage arrangements. They would also need permission from each retailer and a plan to protect customer information.

I appreciated how much of that reflection was about the work that comes before a chart. If a marketing director asked why customers appeared more loyal to one retailer, I’d want my students to be able to show how both companies counted a return visit before recommending a loyalty campaign.

## Could a taxi forecast learn from past holidays?

The New York City taxi project began with nearly 49 million yellow taxi trip records from 2025. The team reported that its classroom tools answered most questions in under two seconds. So where would access to a larger system make a difference?

The clearest opportunity came from the weeks the forecast missed. To estimate trips for a particular hour, the team averaged that same hour over the previous four weeks. Across the ten pickup zones with the most revenue, actual trips fell **20% below forecast during Thanksgiving week** and **35% below forecast during Christmas week**.

The team proposed bringing together several years of trips, weather records and event calendars, eventually expanding to other cities. With access to larger computing systems through NAIRR, analysts could prepare the records and train separate forecasting models for different pickup zones. A fleet manager could then compare staffing plans based on recent weeks with plans that also accounted for the holiday calendar.

A companion proposal went back to the first day of the project. Instead of downloading twelve monthly files, each analyst could start with the same documented copy of the data. Everyone would have an individual login, a record of the queries they ran and a notebook with the same software versions. The proposal called for a small campus support team to help with account setup and requests for computing time. It also suggested measuring how long students spent getting started and how often someone else could rerun their work.

The team had good reason to care about leaving a record of its work. An AI-generated database filter had used a location label that didn’t exist. It ran without an error. An independent calculation exposed a difference of 840 trips, which the team traced to two location codes. The final forecast table contained only valid zones. The companion proposal recommended making an independent check of key figures part of the grade.

Of all the suggestions I read, that’s the one I can act on most quickly. I can ask students to show how they checked a number long before they need a larger computer.

## What I’ll take into my next BI class

One suggestion from the taxi proposal has stayed with me. Start with one course, one notebook and a dataset the class already knows. That would give me a chance to see whether the NAIRR workspace actually gives students more time to investigate a business question. I’d also learn who still needs help getting started.

Next time, I’d like to give teams a choice. Add a city, add a year or hand the analysis to another team and see whether they can reproduce it. I’d ask each group to pick one, explain which business decision it would improve and identify the smallest NAIRR experiment that would help them find out.

I keep coming back to that property owner in Barcelona and Paris. I’d be happy if a team could explain which parts of the Barcelona analysis it would reuse, which assumptions it would test again and what it still couldn’t tell the owner. That’s the conversation I hoped the fellowship would open up in my classroom.

---

*This reflection draws on five student projects and a companion proposal from my Fall 2026 BI class. I’ve paraphrased the reports and omitted student identities. The resource choices reflect what students explored for future work. Access would depend on availability and approval.*
