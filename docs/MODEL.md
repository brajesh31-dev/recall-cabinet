# Deterministic review model

The catalogue consists of immutable records with identifiers, topics, prompts, three response choices, one recommended response, a case-specific explanation and a primary-source reference key. A session starts at virtual day zero. Each card has stage zero, due day zero, last day negative one, no attempts and no matches.

## Transitions

If the selected option matches the case recommendation, increment the stage up to four. Look up an interval using the new stage: one, three, seven or fourteen virtual days. Set due to the current day plus that interval. Otherwise set stage to zero and due to tomorrow. Increment attempts and increment the match count only when the selected response matches. The operation returns a new immutable record map and retains the previous record for one undo action. It does not change the clock.

The queue admits a card when due day is at most the current day and it has not been answered today. Sort by due day ascending, stage ascending and lexical identifier ascending. Every card is unique. This selection order is stable and independent of random values or timestamps. Overdue records stay in the queue until answered; they are not silently dropped.

Advancing the clock must increase the integer day within 0–90. It clears undo and visible feedback. A jump is allowed only if there is no due card in the selected topic; select the next minimum due day within the horizon. There is no attempt to predict when a real learner should return. A due day above 90 is preserved in the record to show the rule's result, but is outside the model's possible clock.

## Worked example

Begin with one fictional evidence card on day zero. Matching produces stage one and due day one. Jump to day one and match again, producing stage two and due day four. At day four, another matching response yields stage three and day eleven. At day eleven, a different response resets stage zero and due day twelve. Undo before changing day restores stage three, due day eleven and the previous counters. A further attempt requires selecting the response again; undo is not a multi-step history.

If a visitor advances from day zero to day five without answering, every original card is overdue. The timeline's day-five column counts all due cards; it does not show the original due dates as missed future appointments. On succeeding days, each future column counts records whose due equals that date. Cards are not projected as though future choices have already happened.

## Status semantics

Reviewed today takes precedence when last equals the current day. Otherwise a due date at or before the clock means Due, and a future date means Scheduled. Changing filters does not alter the stored state. It only changes the selected queue and visible index. Counters report all recorded choices across topics. They are not a test score or measure of learning; the underlying interval rule is intentionally small and illustrative.

## Validation

The deck validator rejects missing or duplicate identifiers, unsupported topics or reference keys, malformed options and non-integer or out-of-range recommended response indexes. The model rejects unavailable cards, repeated answers on the same day and illegal clock movement. App code renders data exclusively through text content. Tests enumerate all 256 binary histories of eight consecutive responses and compare two thousand forty-eight transitions against an independently specified interval table and cumulative virtual day.
