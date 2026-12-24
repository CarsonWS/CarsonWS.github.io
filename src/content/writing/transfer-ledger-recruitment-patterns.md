---
title: 'Using Transfermarkt to Explore Recruitment Patterns Across the Top 5 European
  Leagues '
slug: transfer-ledger-recruitment-patterns
description: Exploring the European Big Five transfer market with Transfer Ledger
subtitle: Exploring the European Big Five transfer market with Transfer Ledger
category: writing
date: '2026-12-24'
draft: false
approved: true
featured: false
tags:
- transfer market
- recruitment
- analytics
toc: false
inlineMedia: true
exactByline: Carson Sberna | 12/24/2026
graphics:
- file: figure-01.png
  alt: Figure 1. Historical transfer records, all move types.
- file: figure-02.png
  alt: Figure 2. Recorded permanent transfers, free transfers and loans.
- file: figure-03.png
  alt: Figure 3. Moves involving the Big Five, either side.
- file: figure-04.png
  alt: Figure 4. Moves into the Big Five, buying side only.
- file: figure-05.png
  alt: Figure 5. Big Five transfer pathways, including moves within the group.
- file: figure-06.png
  alt: Figure 6. League memberships associated with Big Five acquisitions.
- file: figure-07.png
  alt: Figure 7. Big Five pathways with all intra-group moves excluded.
- file: figure-08.png
  alt: Figure 8. Bundesliga transfer volume by partner.
- file: figure-09.png
  alt: Figure 9. La Liga transfer volume by partner.
- file: figure-10.png
  alt: Figure 10. Ligue 1 transfer volume by partner.
- file: figure-11.png
  alt: Figure 11. Premier League transfer volume by partner.
- file: figure-12.png
  alt: Figure 12. Serie A transfer volume by partner.
- file: figure-13.png
  alt: Figure 13. Most expensive league-to-league routes by median paid fee.
- file: figure-14.png
  alt: Figure 14. Most expensive median-fee routes by season.
- file: figure-15.png
  alt: Figure 15. Bundesliga pathways ranked by median paid fee.
- file: figure-16.png
  alt: Figure 16. La Liga pathways ranked by median paid fee.
- file: figure-17.png
  alt: Figure 17. Ligue 1 pathways ranked by median paid fee.
- file: figure-18.png
  alt: Figure 18. Premier League pathways ranked by median paid fee.
- file: figure-19.png
  alt: Figure 19. Serie A pathways ranked by median paid fee.
- file: figure-20.png
  alt: Figure 20. Premier League acquisitions ranked by median fee/prior value.
- file: premium-header.png
  alt: Transfer premium by buying league; 2023/24 - 2025/26, strict paid acquisitions,
    at least 10 matched prior valuations
- file: premium-bundesliga.png
  alt: 'Bundesliga: matched median fee/prior valuation by origin'
- file: premium-laliga.png
  alt: 'La Liga: matched median fee/prior valuation by origin'
- file: premium-ligue1.png
  alt: 'Ligue 1: matched median fee/prior valuation by origin'
- file: premium-epl.png
  alt: 'Premier League: matched median fee/prior valuation by origin'
- file: premium-seriea.png
  alt: 'Serie A: matched median fee/prior valuation by origin'
- file: premium-note.png
  alt: 'Source: Transfermarkt-derived data, Transfer Ledger, July 1, 2023 - June 30,
    2026; 1.00× parity; rightmost number matched n'
- file: figure-22.png
  alt: Figure 22. Fee/prior valuation within the Big Five.
- file: figure-23.png
  alt: Figure 23. External recruitment markets compared across Big Five buyers.
---

I’ve often had the question “Why did (insert club name) buy (insert player name)?!?!” come to me. And unlike a lot of other questions I’ve had about football, where time and experience have changed the way I think about the game, that one has hardly changed at all. While we can’t exactly get inside the heads of the actual decision-makers at these clubs, we can certainly try to answer the “Why?” using the information we have.

The first place I check for transfer information is Transfermarkt. I love the level of detail, especially with reported fees, transfer movements, and at the youth level, but the problem is that I find it tough to compare or visualize the transfers themselves, whether at the individual player level or between leagues. So, I had the idea to use publicly available Transfermarkt data on GitHub to create a database that is as open-ended as possible. The user decides which transfers are included, which players or markets to look at, and which graphics to generate. I didn’t want Transfer Ledger to just spit out data and tables; I wanted it to give users the freedom to create interesting and unique visuals that actually answer their questions.

### What is Transfer Ledger?

Transfer Ledger runs locally in Python, uses DuckDB to store and query the data, and uses JavaScript and SVG for the graphics in the browser. The calculations change as I select dates, seasons, types of moves or markets. I can compare leagues, clubs and countries, customize maps or trace the career path of a player. The big constraint is the data. Some leagues and seasons are better covered than others, and an unknown league, fee or valuation is just that: unknown.

I’m sticking to the past three full seasons for this article: 2023/24, 2024/25 and 2025/26 (July 1, 2023, to June 30, 2026). The database has some more recent moves, but I’ve left them out. Keep in mind that we’re looking at the transfers we have on record, not every transfer made around the world.

## The transfer market, in numbers

Here’s what the database looks like over those three seasons before I start applying any filters. There are 49,713 moves of all types (free-agent moves, loans, retirements, etc.) and €32.662 billion in reported acquisition fees. We don’t have a fee for every one of those moves.

[[figure:transfer-ledger-recruitment-patterns:figure-01.png]]

Figure 1. Historical transfer records, all move types.

Now let’s get rid of the types of moves that aren’t particularly relevant to the article and leave in permanent transfers, free transfers and loans. We’re down to 26,778 moves and €32.661 billion in reported acquisition fees. 

[[figure:transfer-ledger-recruitment-patterns:figure-02.png]]

Figure 2. Recorded permanent transfers, free transfers and loans.

The loan-fee counts in these overview graphics show disclosed numeric loan-fee records, not the total number of loan moves. Fees are shown in original EUR throughout.

## And if we narrow it down to the Big Five?

Now let’s narrow it down to moves involving the German Bundesliga, the Spanish La Liga, the French Ligue 1, the English Premier League and the Italian Serie A (the European Big Five, or EB5). That leaves 5,204 moves involving at least one of those leagues. And if the buyers are the EB5? 3,071.

[[figure:transfer-ledger-recruitment-patterns:figure-03.png]]

Figure 3. Moves involving the Big Five, either side.

[[figure:transfer-ledger-recruitment-patterns:figure-04.png]]

Figure 4. Moves into the Big Five, buying side only.

For the league routes, I need to know both leagues involved in the deal. Where we know both, 2,796 moves come into the EB5 and 3,370 go out, with 1,701 taking place within the EB5 itself. A player moving from Bayern Munich to Manchester City, for example, would count on the buying side (EPL) and the selling side (Bundesliga). That’s why we can’t just add the two totals.

### Where do the EB5 buy and sell?

[[figure:transfer-ledger-recruitment-patterns:figure-05.png]]

Figure 5. Big Five transfer pathways, including moves within the group.

The EB5, to the surprise of none, frequently buy from each other and sell to each other. Makes sense. They’re some of the richest and most competitive leagues in the world.

### Which leagues appear in EB5 purchases?

[[figure:transfer-ledger-recruitment-patterns:figure-06.png]]

Figure 6. League memberships associated with Big Five acquisitions.

The EB5 lead the way here as well (remember, we’re counting leagues involved, not unique transfers). Where do the EB5 recruit from outside their own group of leagues?

### What if we take out all moves within the EB5?

[[figure:transfer-ledger-recruitment-patterns:figure-07.png]]

Figure 7. Big Five pathways with all intra-group moves excluded.

The reputations of Belgium, the Netherlands and Portugal as developmental leagues assert themselves. Outside the EB5, the Championship is the most popular recorded seller to the EB5 (114 moves), followed by the Belgian Pro League (84), the Eredivisie (80) and the Primeira Liga (75). There are 1,095 known moves into the EB5 from outside it and 1,669 in the other direction. The Championship makes a pretty good case for being an important recruitment market, although the number of transfers alone doesn’t tell us how good it is as a league.

## A breakdown of each league

Here’s the breakdown by volume for each individual league. First, all five leagues’ biggest buying and selling markets are themselves. Being proven in a league is valuable, in addition to making all the things off the pitch (language, culture, family, proximity, etc.) a little easier. Secondly, the role of the second division varies quite a bit, both as a seller and a buyer. Perhaps that has something to do with the quality or financial strength of each second division; it’s hard to tell from transfer volume alone.

[[figure:transfer-ledger-recruitment-patterns:figure-08.png]]

Figure 8. Bundesliga transfer volume by partner.

[[figure:transfer-ledger-recruitment-patterns:figure-09.png]]

Figure 9. La Liga transfer volume by partner.

[[figure:transfer-ledger-recruitment-patterns:figure-10.png]]

Figure 10. Ligue 1 transfer volume by partner.

[[figure:transfer-ledger-recruitment-patterns:figure-11.png]]

Figure 11. Premier League transfer volume by partner.

[[figure:transfer-ledger-recruitment-patterns:figure-12.png]]

Figure 12. Serie A transfer volume by partner.

Serie A leads the way in our sample (765 incoming, 866 outgoing). The EPL is next (531 and 802). La Liga has 525 and 553, Ligue 1 has 515 and 615, and the Bundesliga has 460 and 534. All five are over 300 moves in either direction (albeit the biggest market for all five is... itself). That includes moves within the same league.

## What if we rank by median fee?

If we rank the routes by median transfer fee paid instead of the number of transfers, the results change quite a bit. I’m keeping the same group of moves for the volume, but the median only includes positive reported acquisition fees (not loan charges). Additionally, every route must have at least 10 paid deals, rather than just 10 moves. I don’t want a route to jump up the rankings on the back of one or two expensive deals.

[[figure:transfer-ledger-recruitment-patterns:figure-13.png]]

Figure 13. Most expensive league-to-league routes by median paid fee.

The Premier League dominates. Of the 10 highest-median routes, the EPL is the buyer in eight of them. Transfers from the Bundesliga to the EPL lead the way at €27m (helloooo, Bundesliga Tax!), followed by transfers within the EPL (€25.6m), then from La Liga (€23.75m), Ligue 1 (€21.5m) and Serie A (€20.55m). With the amount of TV money in the EPL, this isn’t particularly surprising. However, it’s unclear whether clubs charge a premium just because the buyer is in the EPL, or if the EPL clubs are simply buying more expensive players due to their participation in arguably the strongest and deepest league in the world.

### Does the picture change by season?

[[figure:transfer-ledger-recruitment-patterns:figure-14.png]]

Figure 14. Most expensive median-fee routes by season.

In 2023/24, Bundesliga to Premier League topped the list (€40m median over 11 priced deals). In 2024/25 and 2025/26, the most expensive route was EPL to EPL (€23.65m over 32 deals and €28.9m over 37, respectively). The EPL features heavily in all three seasons, but the players involved and the number of priced deals matter.

### Where does each league pay and receive the most?

[[figure:transfer-ledger-recruitment-patterns:figure-15.png]]

Figure 15. Bundesliga pathways ranked by median paid fee.

[[figure:transfer-ledger-recruitment-patterns:figure-16.png]]

Figure 16. La Liga pathways ranked by median paid fee.

[[figure:transfer-ledger-recruitment-patterns:figure-17.png]]

Figure 17. Ligue 1 pathways ranked by median paid fee.

[[figure:transfer-ledger-recruitment-patterns:figure-18.png]]

Figure 18. Premier League pathways ranked by median paid fee.

[[figure:transfer-ledger-recruitment-patterns:figure-19.png]]

Figure 19. Serie A pathways ranked by median paid fee.

Once again, the Premier League often comes out on top in terms of the median fee paid. But what if the EPL, as one of the most competitive leagues in the world, is simply paying for the best talent from each league? Can we instead look at what the EPL paid compared to Transfermarkt’s public valuation of the players as of the time of the move?

## Does the EPL pay a premium?

To look at that, I’ve switched to strict paid acquisitions. For every move, I divide the reported transfer fee by the player’s most recent usable Transfermarkt valuation prior to the transfer, then rank the selling leagues by the median of those ratios. I’ve eliminated markets with fewer than 10 moves with a matched valuation. A figure of 1.00× means the fee matches that valuation; 1.50× means the fee is 50% higher. Remember: we’re comparing fees to Transfermarkt’s estimates, not necessarily what the players are actually worth.

[[figure:transfer-ledger-recruitment-patterns:figure-20.png]]

Figure 20. Premier League acquisitions ranked by median fee/prior value.

Not a lot of bargains for the EPL, at least if we go by the medians- of the 366 strict paid EPL acquisitions with known leagues and prior valuations, 326 are in the 10 markets that meet our minimum. All 10 have medians above 1.00×. Ligue 1 tops the list at 1.50× (33 moves), followed by the Belgian Pro League at 1.44× over 13, and the Championship at 1.39× over 47. Yikes- maybe we should call it the Ligue 1 tax. What about the other four leagues?

### What if we compare it to the other leagues?

[[premium:transfer-ledger-recruitment-patterns]]

Figure 21a. Median fee/prior value by buying league (part 1).

Figure 21b. Median fee/prior value by buying league (part 2).

Figure 21c. Median fee/prior value by buying league (part 3).

Between the five buying leagues, there are 1,464 strict paid moves with both leagues known, and we have valuations for 1,462. The EPL, Serie A and Ligue 1 each have 10 qualifying markets; the Bundesliga has seven and La Liga has five. The EPL pays a higher premium in many of its markets, but we aren’t always looking at the same sellers in the different panels. Let’s look at it from the sellers’ side.

### How much of a premium in the same market?

[[figure:transfer-ledger-recruitment-patterns:figure-22.png]]

Figure 22. Fee/prior valuation within the Big Five.

Here, I’ve selected the EB5 as both buyers and sellers. Of the 777 matched moves within the EB5, 758 fall into the 22 cells with at least 10 observations. The EPL pays the highest median premium of the qualifying buyers in every one of the five selling leagues (including itself). It certainly looks like the EPL pays more relative to Transfermarkt’s valuations. But are the same selling clubs intentionally charging them more?

What if EPL clubs are simply looking for players of different ages, positions, contract situations or quality? And how comparable are Transfermarkt’s valuations between these markets?

### And outside the Big Five?

[[figure:transfer-ledger-recruitment-patterns:figure-23.png]]

Figure 23. External recruitment markets compared across Big Five buyers.

What if we take out moves within the EB5 altogether and look at the leagues with the most traffic into it? We have 404 matched strict paid moves from the 10 most popular outside selling leagues. Of the 50 possible buyer/seller pairs, we have data for 45, but only 17 have at least 10 observations (310 moves). This is where things get murkier. Where multiple buyers meet our minimum, Ligue 1 pays a higher premium than the EPL on players from Belgium (1.50× vs. 1.44×) and Portugal (1.73× vs. 1.06×), while the EPL leads Serie A on Eredivisie purchases (1.07× vs. 1.00×). I’ve kept the cells with fewer than 10 observations on the graphic, but I’d take them with a degree of caution.

## So, what have we learned?

Despite all the writing and research that’s gone into this article, it’s still tough to explain why clubs have made the transfers that they’ve made. We’ve explained part of the “how” and some of the “where.” Yes, the EPL features heavily among the most expensive routes and often pays more than Transfermarkt’s valuation, but how much does that tell us about why the club chose to buy that player in particular?

I wanted to explore the possibilities of the new tool I built using Transfermarkt’s data from GitHub by writing this article, and in doing so, found oversights, bugs, errors and potential improvements quicker and more efficiently than I would have by simply looking at the database itself. I’ve answered a few questions, but I’ve probably come away with even more that I want to ask. I’m even more interested in researching transfer questions and cannot wait to continue to improve Transfer Ledger!

### Data and limitations

All graphics cover the same three seasons. The league routes exclude moves where either league is unknown. Fee medians only include positive reported fees; a missing fee isn’t zero. For fee/value, strict paid acquisitions are probable paid permanent transfers with known dates and positive fees, after excluding flagged administrative or youth/reserve moves and other ineligible records. That classification isn’t proof of a player’s contractual status. I use the last positive valuation on record strictly before the transfer date, without setting a maximum age for that valuation. Coverage varies, and I haven’t controlled for player profiles, contracts or buyer/seller characteristics. The comparisons describe the fees and premiums in our data, rather than establish why a club paid a premium.

[Transfermarkt](https://www.transfermarkt.com/)

[Transfermarkt-derived public data archive (dcaribou)](https://github.com/dcaribou/transfermarkt-datasets)

The supplemental Cumetti window-only data are excluded from this article’s exact-date cohort.
