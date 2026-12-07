---
title: Data Science Playbook
summary: Worked examples and templates for answering a question when all you have is a table of data.
kinds: [Software, Data science]
repo: https://github.com/PatrickDitzler/data-science-playbook
---

Every example in this playbook ends by saying what the answer means. Most tutorials stop at
the number and the chart, and leave you guessing whether to trust it.

Sometimes the answer means less than you'd hope. In the blood pressure example, income has
a clear link to a high blood pressure diagnosis. But once you know a person's age, income
adds almost nothing to the prediction. The example shows both.

## What's inside

There are 27 worked examples across ten topics. They start with messy data (a candy survey,
a city payroll, the LEGO catalog) and end with fine-tuning a language model.

You also get 25 templates to copy and point at your own data. They're sorted by the
question you're asking, since that's usually the part you already know.

A small app has six pages where you can try a technique, like forecasting or sentiment
analysis, and watch what changes. It runs on your computer. I haven't hosted it anywhere,
so you need to install the playbook to use it.

A lot of analysis gets done with an AI assistant now, so the repo has instructions for
those too. They include four reviewers. Each one reads an analysis and checks for a common
mistake, like a model that saw the answer during training.

## Where to start

Read the
[blood pressure survey](https://github.com/PatrickDitzler/data-science-playbook/blob/HEAD/examples/02-statistics/blood-pressure-survey/notebook.ipynb).
It opens on GitHub with the charts already in it, so you don't need to install anything.

Already have a question? The
[problem index](https://github.com/PatrickDitzler/data-science-playbook/blob/HEAD/docs/index.md)
points you to the template and example that fit it.

To run it yourself, setup is one command. The first run takes 5 to 10 minutes and under 1 GB
of disk. The code is MIT licensed, so take whatever's useful.
