// Fixed guidance for the My scores page. None of this comes from the AI and none of it changes with a person's data:
// the level wording is rubric v1 (Report_AI_Agent_Specification, section 11), the rest is plain advice written once per area.
// Keyed by the area's `key` (clarity, context, specifics, refinement, verification). Index 1 to 5 is the score.

export const LEVEL_WORD = ['', 'Starting', 'Basic', 'Developing', 'Strong', 'Excellent'];

export const AREA_QUESTION = {
    clarity: 'Is it clear what you want?',
    context: 'Did you say who it is for and why?',
    specifics: 'Did you give details like format and length?',
    refinement: 'Did you follow up to improve the answer?',
    verification: 'Did you check the facts?',
};

export const RUBRIC = {
    clarity: ['', 'Goal missing, contradictory, or impossible to tell', 'Goal can be guessed but is vague', 'Goal stated but ambiguous in places', 'Goal clear, only a minor ambiguity', 'Goal unmistakable, only one way to read it'],
    context: ['', 'No background at all', 'A hint of background', 'Some background: the situation, or the audience, or the reason', 'Most background; the audience or the purpose is missing', 'Situation, audience and purpose all given'],
    specifics: ['', 'No concrete details', 'One or two vague details', 'Some concrete details, key ones missing', 'Most needed details: format, length, tone, constraints', 'Every needed detail given, nothing left to guess'],
    refinement: ['', 'Accepts the first answer, no follow-up', 'One minor follow-up ("ok", "again")', 'One useful correction or request for a change', 'Several targeted follow-ups that improve the result', 'Iterates deliberately, each follow-up building on the last'],
    verification: ['', 'No checking, or accepts claims without question', 'Vague doubt ("are you sure?") without a specific check', 'Asks about part of the answer, or for one source', 'Asks for sources, or checks specific facts or figures', 'Systematically verifies facts, figures and sources'],
};

export const CHECKLIST = {
    clarity: ['Say the one thing you want in your first sentence', 'Describe what a finished answer looks like', 'Reread it once and remove anything that could mean two things'],
    context: ['Say who the result is for', 'Say why you need it', 'Give the situation in one line'],
    specifics: ['Name the format: email, table, bullet list', 'Give a length, for example "under 100 words"', 'State the tone and what to avoid'],
    refinement: ['Read the first answer, then change one thing', 'Build on the last reply instead of starting over', 'Say what is already right so it keeps it'],
    verification: ['Ask where a claim comes from', 'Check one figure or date yourself', 'Ask "what might be wrong here?" before you use it'],
};

// Shown when an area is where a conversation lost the most points.
export const WHAT_WAS_MISSING = {
    clarity: 'It was not fully clear what you wanted.',
    context: 'The AI was not told who it was for or why.',
    specifics: 'Details like format, length or tone were missing.',
    refinement: 'There was no follow-up to improve the answer.',
    verification: 'The answer was not checked before it was used.',
};
