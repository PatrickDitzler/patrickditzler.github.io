---
title: Data Science Playbook
summary: How I'd go about answering a question when all you have is a table of data.
kinds: [Software, Data science]
repo: https://github.com/PatrickDitzler/data-science-playbook
---

Most tutorials stop when the code runs. You get a number and maybe a chart, and nobody
tells you whether to believe it. I think that last step is the one that matters, so every
example here keeps going until it says what the answer means.

Sometimes it means less than you'd hope. The blood pressure example finds a clear link
between income and a diagnosis. Then it shows that income barely helps predict one once
you know a person's age. The second half is the useful part.

## What's inside

There are 27 worked examples across ten topics. They start with cleaning up messy data (a
candy survey, a city payroll, the LEGO catalogue) and end with fine-tuning a language model.

There are 25 templates you can copy for your own data. They're sorted by the question
you're asking, because that's usually the part you know.

There's a small app with six pages where you can poke at a technique, like forecasting or
sentiment analysis, and watch what changes. It runs on your computer. I haven't hosted it
anywhere, so you have to install the playbook to try it.

It also has instructions for AI assistants, since a lot of analysis gets done with one now.
Four of them are reviewers that read an analysis and look for the usual mistakes, like a
model that saw the answer during training.

## Where to start

Read the
[blood pressure survey](https://github.com/PatrickDitzler/data-science-playbook/blob/HEAD/examples/02-statistics/blood-pressure-survey/notebook.ipynb).
It opens on GitHub with the charts, so there's nothing to install.

If you already have a question, the
[problem index](https://github.com/PatrickDitzler/data-science-playbook/blob/HEAD/docs/index.md)
points you to the template and example that fit it.

To run it yourself, it's one command. The first run takes 5 to 10 minutes and under 1 GB of
disk. The code is MIT licensed, so take what's useful.
