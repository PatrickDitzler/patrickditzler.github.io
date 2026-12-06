---
title: Data Science Playbook
summary: Have a question and a table of data? This is how I'd go about answering it.
kinds: [Software, Data science]
repo: https://github.com/PatrickDitzler/data-science-playbook
---

Most data science tutorials end when the code runs. You get a number, maybe a chart, and
no word on whether to believe either one.

I wanted examples that keep going. Every one here starts with a question somebody might
actually ask, uses real data, and finishes by saying what the answer means. Sometimes it
means less than you'd hope. The blood pressure example finds that income is clearly linked
to a diagnosis, then shows that income barely helps predict one once you know a person's
age. I think the second half is the useful part.

## What's inside

There are 27 worked examples over ten topics. They open with cleaning up messy data (a
candy survey, a city payroll, the LEGO catalogue) and finish with fine-tuning a language
model.

If you have your own data, there are 25 templates to copy. They're sorted by the question
you're asking, since that's usually the part you know.

There's a small app that runs on your computer. It has six pages, and each one lets you
poke at a technique like forecasting or sentiment analysis and watch what changes.

A lot of analysis gets done with an AI assistant now, so the playbook includes instructions
for one. Four of those are reviewers. Their whole job is to read an analysis and hunt for
the usual mistakes, like a model that got a peek at the answer while it was training.

## Where to start

Read the
[blood pressure survey](https://github.com/PatrickDitzler/data-science-playbook/blob/HEAD/examples/02-statistics/blood-pressure-survey/notebook.ipynb)
first. It opens right on GitHub, charts and all, so there's nothing to install.

Already have a question? The
[problem index](https://github.com/PatrickDitzler/data-science-playbook/blob/HEAD/docs/index.md)
points you to the template and example that fit it.

Running the whole thing takes one command and about ten minutes of waiting. The code is
MIT licensed, so take whatever's useful.
