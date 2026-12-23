# Sound Nerds

**Free job board for audio professionals** · Web and Discord · [Clint Wagoner](https://clintwagoner.com/)

[Browse live jobs](https://soundnerds.io/#jobs) · [Join Discord](https://discord.gg/M5EHK7Mwwz) · [Friday email](https://soundnerds.io/#email) · [Engineering notes](docs/engineering.md) · [Build and test](#build-and-test) · [Support](SUPPORT.md)

![Sound Nerds search with specialty, job type, remote and pay filters above four example audio jobs](assets/audio-job-search.png)

*The offline demo uses 24 fictional listings. [SoundNerds.io](https://soundnerds.io/#jobs) has current openings and application links.*

## Features

- **Search by specialty.** Find game audio, live sound, broadcast, recording, dialogue, music and sound design work.
- **Check the location and pay together.** A remote opening only passes the pay filter if that same opening lists a rate.
- **Choose a schedule.** Compare gigs, part-time roles and full-time positions. Sort by date, company or whether pay is listed.
- **Get job alerts on Discord.** Pick your specialties and regions, save jobs and discuss openings in their threads.
- **Read the Friday shortlist.** Get up to 12 jobs by email when there are at least three new picks.

## Try the search

Open the [live board](https://soundnerds.io/#jobs) to find work. To try the code here, download the repository, extract it and open [index.html](index.html) in a browser.

Search for **Maple Reel** and open the mixer job. Seattle is remote. Boulder lists $45 an hour. Check **Remote only** and **Only jobs that list pay** together. The job disappears because neither location offers both.

[Quick start and controls](docs/user-guide.md) · [How I tested 256 combinations](docs/engineering.md)

## Build and test

The demo runs directly in a browser, including offline. There is no build step or package install. Run the tests from the project folder with Node.js 24.

```sh
node --test tests/search.test.js
```

### Where to start

- [search.js](search.js) filters and sorts job cards and moves keyboard focus when more results appear.
- [sample.js](sample.js) supplies the fictional openings and their location details.
- [Search tests](tests/search.test.js) cover combined filters, sort order and keyboard navigation at the 20-result boundary.

This repository shares the browser search from Sound Nerds. The listing service, Discord bot and email delivery run separately and stay private.

## Documentation and feedback

- [Clint Wagoner](https://clintwagoner.com/)
- [Quick start and controls](docs/user-guide.md)
- [Inside Sound Nerds](docs/engineering.md)
- [Support and bug reports](SUPPORT.md)
- [Report a search bug](https://github.com/cwagoner78/SoundNerds-Search/issues/new?template=bug_report.yml)
- [Suggest a search feature](https://github.com/cwagoner78/SoundNerds-Search/issues/new?template=feature_request.yml)

Copyright 2026 Clint Wagoner. All rights reserved.
