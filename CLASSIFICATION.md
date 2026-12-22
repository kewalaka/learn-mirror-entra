# How to read the change reports

Each entry links to the article at the reported revision. For a removal, the link opens the earlier copy. Use **Compare revisions** to see the full domain diff.

## What to review first

| Impact | What triggers it |
|---|---|
| Critical | An explicit breaking change, a dated retirement, a migration deadline or a security default that switches state. |
| High | A retirement notice without a date, a required action, a lower limit, a security default or a change in regional availability. |
| Medium | A higher limit, guidance on identity or architecture, a new capability, a release status change or a removed warning. |
| Low | A new, removed or redirected article, a reference table, a code sample or another edit without a stronger signal. |

The report shows one finding per changed file. It checks the highest priority rules first. If a quota changes from 500 to 200 requests, the report shows both values. It only assigns a direction when the surrounding wording and units match and one number changed.

## Confidence

Confidence describes how clearly the text supports the classification. A removed preview notice is direct evidence of a wording change. To report general availability the classifier looks for an explicit statement in the new text.

* High: a direct statement, a matched pair of values or a recorded redirect.
* Medium: the wording identifies a possible operational change but leaves scope or context unclear.
* Low: only the collection topic or a general edit could be identified.

## What stays out of the review

The digest ignores front matter, link migrations and edits that only change Markdown presentation, link destinations, spacing or terminal punctuation. It compares code samples separately so sample comments do not trigger retirement alerts. A deleted article counts as a redirect only when the tracking record points to a replacement. The Git history retains all edits.
