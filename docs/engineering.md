# Inside Sound Nerds

## Keeping pay and location together

I wanted to answer a specific question when I checked two boxes. Can I do this job remotely **and** see what that opening pays?

A single job can have several openings. Take the fictional Maple Reel mixer job in the [demo](../index.html).

| Opening | Remote | Listed pay |
| --- | --- | --- |
| Seattle | Yes | Undisclosed |
| Boulder | No | $45 an hour |

A job card with separate “has remote work” and “has listed pay” flags would pass both filters. Someone looking at the result could reasonably think the remote gig paid $45 an hour.

I kept one card per job and put the search terms, remote flag and pay flag on each opening. In [search.js](../search.js), the card passes when **one opening matches every active condition**. This also keeps a search for `Seattle Boulder` from stitching two city names together. The cost is checking more than one opening on some cards. I parse those records once when the page loads.

### How I checked it

The [test](../tests/search.test.js) gives each city four possible combinations of remote work and listed pay. For each pair of cities it tries four searches and four checkbox settings.

| Search | Locations eligible before applying checkboxes |
| --- | --- |
| `mixer` | Both |
| `seattle` | Seattle |
| `boulder` | Boulder |
| `seattle boulder` | Neither |

I used that table as an independent check on the text search. All **256 cases** matched the expected result. Run `node --test tests/search.test.js` from the project folder to repeat the check.

## Where the keyboard goes after Show all

The board shows 20 matches at first. If 50 jobs are in the list and half are hidden by a filter, row 21 in the original list is rarely the next job someone wants to read.

After **Show all**, I take the visible rows in the current sort order and focus the first newly revealed link. One test starts with 60 rows, keeps every other match and checks that focus lands on the 21st match. Another checks exactly 20 and 21 matches, then reverses the expected order by sorting by date. Clearing a search with no results takes focus back to the search box.

[Back to Sound Nerds](../README.md) · [Quick start and controls](user-guide.md)
