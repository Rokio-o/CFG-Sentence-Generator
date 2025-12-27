// Application of CFG to create and generate dialogueb based on its type
const DIALOGUE_TYPES = {
    friends: {
        title: "Friends Chat",
        description: "A casual conversation between friends discussing everyday topics.",
        characters: ["Jeancess", "Raymond"], 
        dialogueFlow: [
            { type: 'greeting', speaker: 0 },
            { type: 'greeting_response', speaker: 1 },
            { type: 'topic_intro', speaker: 0 },
            { type: 'topic_response', speaker: 1 },
            { type: 'opinion', speaker: 0 },
            { type: 'opinion_response', speaker: 1 },
            { type: 'agreement', speaker: 0 },
            { type: 'closing', speaker: 1 }
        ],
        grammars: {
            greeting: `<GREETING> ::= Hey | Hi | What's up | Hey there | How's it going
                    <GREETING> ::= Did you do anything fun today | What have you been up to`,
                                greeting_response: `<RESPONSE> ::= Hey | Hi | Not much | Same old | Pretty good
                    <RESPONSE> ::= Yeah I'm good | Can't complain | Just chilling`,
                                topic_intro: `<TOPIC> ::= Did you see <EVENT> | I just <ACTION> | You won't believe <EVENT>
                    <EVENT> ::= the game last night | that new movie | what happened at school | the concert
                    <ACTION> ::= finished my project | watched something crazy | got a new phone`,
                                topic_response: `<RESPONSE> ::= Really | No way | That sounds cool | Oh nice | Tell me more
                    <RESPONSE> ::= That's awesome | I didn't know that | How was it`,
                                opinion: `<OPINION> ::= I thought it was <ADJ> | It was really <ADJ> | Honestly it was <ADJ>
                    <ADJ> ::= awesome | cool | amazing | funny | interesting | entertaining`,
                                opinion_response: `<RESPONSE> ::= Yeah I agree | Right | Totally | I felt the same way | Same here
                    <RESPONSE> ::= I know what you mean | That's what I thought too`,
                                agreement: `<AGREEMENT> ::= We should do something like that | We should hang out more | Let's catch up soon
                    <AGREEMENT> ::= Definitely | For sure | Sounds good to me`,
                                closing: `<CLOSING> ::= Anyway I gotta go | Well I'll talk to you later | See you soon
                    <CLOSING> ::= Take care | Talk soon | Have a good one`
        }
    },
    family: {
        title: "Family Talk",
        description: "A warm conversation between family members about daily life and plans.",
        characters: ["Josiah", "Augustine"], 

        // Flow of dialogues based on its speaker
        dialogueFlow: [
            { type: 'greeting', speaker: 0 },
            { type: 'greeting_response', speaker: 1 },
            { type: 'question', speaker: 0 },
            { type: 'question_response', speaker: 1 },
            { type: 'follow_up', speaker: 0 },
            { type: 'follow_up_response', speaker: 1 },
            { type: 'plan', speaker: 0 },
            { type: 'plan_response', speaker: 1 },
            { type: 'closing', speaker: 0 }
        ],
        grammars: {
            greeting: `<GREETING> ::= Hi honey | Hi sweetie | Good morning | How are you today
                    <GREETING> ::= Did you sleep well | How did you wake up feeling`,
                                greeting_response: `<RESPONSE> ::= Hi mom | Good morning | I'm good | Pretty good
                    <RESPONSE> ::= I slept well | I'm feeling great | Not bad`,
                                question: `<QUESTION> ::= How was <ACTIVITY> today | Did you have fun at <PLACE> | What did you do at <PLACE>
                    <ACTIVITY> ::= school | your day | practice | your class
                    <PLACE> ::= school | practice | your friend's house | the park`,
                                question_response: `<RESPONSE> ::= It was <ADJ> | Really <ADJ> | Pretty <ADJ>
                    <ADJ> ::= good | fun | amazing | interesting | tiring | great`,
                                follow_up: `<FOLLOW_UP> ::= That's wonderful | That's great | I'm so glad | I'm happy to hear that
                    <FOLLOW_UP> ::= Did you learn anything new | Did you make any new friends`,
                                follow_up_response: `<RESPONSE> ::= Yes I did | Yeah I learned a lot | I made a new friend
                    <RESPONSE> ::= It was really educational | Everyone was really nice`,
                                plan: `<PLAN> ::= Let's <ACTION> this weekend | Would you like to <ACTION> | How about we <ACTION>
                    <ACTION> ::= go to the park | watch a movie | cook something together | play a game | go for a walk`,
                                plan_response: `<RESPONSE> ::= That sounds fun | I'd love that | Yes please | That's a great idea
                    <RESPONSE> ::= Can we really | I'm excited for that`,
                                closing: `<CLOSING> ::= I love you | Have a great day | Be good at school | See you later
                    <CLOSING> ::= I'm proud of you | You're doing great`
        }
    },
    story: {
        title: "Kids Story with Lesson",
        description: "An engaging short story with characters learning an important lesson.",
        characters: ["Narrator Mark"],
        // Character pool for story generation
        characterPool: [
            { name: "Luna", type: "rabbit" },
            { name: "Oliver", type: "fox" },
            { name: "Max", type: "bear" },
            { name: "Bella", type: "deer" },
            { name: "Leo", type: "lion" },
            { name: "Ruby", type: "squirrel" }
        ],

        // Flow of dialogues based on its speaker
        dialogueFlow: [
            { type: 'opening', speaker: 0 },
            { type: 'character_intro', speaker: 0 },
            { type: 'problem_intro', speaker: 0 },
            { type: 'character_reaction', speaker: 0 },
            { type: 'character_attempt', speaker: 0 },
            { type: 'character_response', speaker: 0 },
            { type: 'lesson_moment', speaker: 0 },
            { type: 'resolution', speaker: 0 },
            { type: 'moral', speaker: 0 }
        ],
        grammars: {
            opening: `<OPENING> ::= Once upon a time | Long ago | In a magical land | One sunny day
                    <SETTING> ::= in a deep forest | in a quiet village | near a sparkling river | in the mountains`,
                                character_intro: `<INTRO> ::= there lived a <ADJ> <CREATURE> named <NAME>
                    <ADJ> ::= little | curious | brave | kind | lonely | young
                    <CREATURE> ::= rabbit | fox | bear | bird | squirrel | deer
                    <NAME> ::= Luna | Max | Bella | Oliver | Ruby | Leo`,
                                problem_intro: `<PROBLEM> ::= One day <EVENT> happened | <NAME> faced a <CHALLENGE> | A <CHALLENGE> came to <NAME>
                    <EVENT> ::= something unexpected happened | a storm came | a friend was lost | trouble arrived
                    <CHALLENGE> ::= big problem | difficult choice | scary situation | tough decision
                    <NAME> ::= Luna | Max | Bella | Oliver | Ruby | Leo`,
                                character_reaction: `<REACTION> ::= <NAME> felt <EMOTION> | <NAME> was <EMOTION> | <NAME> didn't know what to do
                    <EMOTION> ::= scared | worried | sad | confused | helpless
                    <NAME> ::= Luna | Max | Bella | Oliver | Ruby | Leo`,
                                character_attempt: `<ATTEMPT> ::= But a <FRIEND> came to help | A kind <FRIEND> appeared | Another <FRIEND> had an idea
                    <FRIEND> ::= friend | wise owl | kind deer | clever squirrel | brave lion`,
                                character_response: `<RESPONSE> ::= Together they <ACTION> | With help they <ACTION> | They worked together and <ACTION>
                    <ACTION> ::= found a solution | solved the problem | saved the day | learned something important`,
                                lesson_moment: `<LESSON> ::= And so <NAME> learned that <MORAL> | From this <NAME> realized <MORAL>
                    <MORAL> ::= kindness matters | helping others is important | being brave is good | friendship is precious | honesty is best
                    <NAME> ::= Luna | Max | Bella | Oliver | Ruby | Leo`,
                                resolution: `<RESOLUTION> ::= From that day on <NAME> <ACTION> | <NAME> became <ADJ> | Everyone <ACTION>
                    <ACTION> ::= lived happily | helped others | was kind to everyone | never forgot the lesson
                    <ADJ> ::= a better friend | braver | kinder
                    <NAME> ::= Luna | Max | Bella | Oliver | Ruby | Leo`,
                                moral: `<MORAL> ::= And they all lived happily ever after | The end | And that's the moral of the story
                    <MORAL> ::= Remember to always be kind | Always help your friends | That's why friendship matters`
        }
    },
    business: {
        title: "Business Meeting",
        description: "A professional conversation between colleagues discussing work matters.",
        characters: ["Mr. Johnson", "Ms. Chen"], // Updated names
        dialogueFlow: [
            { type: 'greeting', speaker: 0 },
            { type: 'greeting_response', speaker: 1 },
            { type: 'meeting_purpose', speaker: 0 },
            { type: 'acknowledgment', speaker: 1 },
            { type: 'discussion', speaker: 0 },
            { type: 'feedback', speaker: 1 },
            { type: 'agreement', speaker: 0 },
            { type: 'action_items', speaker: 1 },
            { type: 'closing', speaker: 0 }
        ],
        grammars: {
            greeting: `<GREETING> ::= Good morning | Hello | Thanks for coming | Welcome
                    <GREETING> ::= I'm glad you could make it | Let's get started`,
                                greeting_response: `<RESPONSE> ::= Good morning | Thanks for having me | Happy to be here
                    <RESPONSE> ::= Glad to be here | Ready to discuss`,
                                meeting_purpose: `<PURPOSE> ::= I wanted to discuss <TOPIC> | Let's talk about <TOPIC> | I called this meeting to discuss <TOPIC>
                    <TOPIC> ::= the new project | the deadline | the budget | the strategy | our progress`,
                                acknowledgment: `<ACKNOWLEDGE> ::= Sounds good | I understand | That makes sense | I'm ready to discuss
                    <ACKNOWLEDGE> ::= I've been thinking about that too`,
                                discussion: `<DISCUSSION> ::= We need to <ACTION> | I think we should <ACTION> | My suggestion is <ACTION>
                    <ACTION> ::= focus on quality | meet the deadline | increase efficiency | improve communication | prioritize this task`,
                                feedback: `<FEEDBACK> ::= I agree | That makes sense | Good point | I see what you mean
                    <FEEDBACK> ::= I think that's a solid approach | I'm on board with that`,
                                agreement: `<AGREEMENT> ::= Great | Perfect | Excellent | Let's move forward with that
                    <AGREEMENT> ::= I'm confident this will work`,
                                action_items: `<ACTION> ::= So I'll <TASK> by <TIME> | Let me <TASK> by <TIME> | I'll make sure to <TASK> by <TIME>
                    <TASK> ::= finalize the report | send the proposal | schedule the next meeting | prepare the presentation
                    <TIME> ::= Friday | next week | end of month | tomorrow`,
                                closing: `<CLOSING> ::= Thanks for your time | Great discussion | Let's touch base soon
                    <CLOSING> ::= Looking forward to the results | See you next week`
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const dialogueBtns = document.querySelectorAll('.dialogue-btn');
    const dialogueTitle = document.getElementById('dialogue-title');
    const dialogueDescription = document.getElementById('dialogue-description');
    const exchangesSlider = document.getElementById('exchanges-slider');
    const numExchangesInput = document.getElementById('num-exchanges');
    const generateBtn = document.getElementById('generate-btn');
    const dialogueOutput = document.getElementById('dialogue-output');
    const copyBtn = document.getElementById('copy-btn');

    let currentDialogueType = 'friends';

    // Initialize
    updateDialogueInfo('friends');

    // Dialogue type button handlers
    dialogueBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            dialogueBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentDialogueType = btn.dataset.type;
            updateDialogueInfo(currentDialogueType);
        });
    });

    // Slider and input synchronization
    exchangesSlider.addEventListener('input', (e) => {
        numExchangesInput.value = e.target.value;
    });

    numExchangesInput.addEventListener('input', (e) => {
        exchangesSlider.value = e.target.value;
    });

    // Generate button handler
    generateBtn.addEventListener('click', generateDialogue);

    // Copy button handler
    copyBtn.addEventListener('click', () => {
        const text = dialogueOutput.innerText;
        navigator.clipboard.writeText(text).then(() => {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = '✓ Copied!';
            setTimeout(() => {
                copyBtn.textContent = 'Copy Dialogue';
            }, 2000);
        });
    });

    /**
     * Update dialogue info display
     */
    function updateDialogueInfo(type) {
        const info = DIALOGUE_TYPES[type];
        dialogueTitle.textContent = info.title;
        dialogueDescription.textContent = info.description;
    }

    /**
     * Parse grammar from text format to structured object
     */
    function parseGrammar(rawGrammar) {
        const grammar = {};
        const lines = rawGrammar.split('\n')
            .map(line => line.trim())
            .filter(line => line.length > 0);

        for (const line of lines) {
            const parts = line.split('::=').map(part => part.trim());

            if (parts.length !== 2) {
                throw new Error(`Invalid rule: "${line}"`);
            }

            const nonTerminal = parts[0];
            const productionString = parts[1];

            // Validate non-terminal format
            if (!nonTerminal.match(/^<[A-Z_]+>$/i)) {
                throw new Error(`Invalid symbol: "${nonTerminal}"`);
            }

            // Parse productions
            const productions = productionString.split('|').map(prod => {
                return prod.trim().split(/\s+/).filter(symbol => symbol.length > 0);
            });

            grammar[nonTerminal] = productions;
        }

        return grammar;
    }

    /**
     * Recursively expand a symbol using the CFG rules
     */
    function expandSymbol(symbol, grammar, maxDepth, currentDepth) {
        if (currentDepth > maxDepth) {
            throw new Error('Sentence too complex');
        }

        // Check if it's a non-terminal
        if (symbol.match(/^<[A-Z_]+>$/i)) {
            const productions = grammar[symbol];

            if (!productions || productions.length === 0) {
                throw new Error(`No rules for "${symbol}"`);
            }

            // Randomly select one production rule
            const randomIndex = Math.floor(Math.random() * productions.length);
            const production = productions[randomIndex];

            // Recursively expand each symbol
            return production.map(nextSymbol => {
                return expandSymbol(nextSymbol, grammar, maxDepth, currentDepth + 1);
            }).join(' ');
        } else {
            // Terminal (word)
            return symbol;
        }
    }

    /**
     * Generate a dialogue line using CFG with a specific rule type
     */
    function generateDialogueLine(grammars, ruleType) {
        // Get the grammar for this rule type
        if (!grammars[ruleType]) {
            throw new Error(`No grammar rule for type: ${ruleType}`);
        }

        // The grammar text for this specific rule type
        const ruleGrammarText = grammars[ruleType];
        
        // Find the start symbol by looking for the first rule definition
        const match = ruleGrammarText.match(/<[A-Z_]+>/);
        if (!match) {
            throw new Error(`Could not find start symbol in grammar for ${ruleType}`);
        }
        const startSymbol = match[0];

        // Parse the grammar for this specific rule
        const grammar = parseGrammar(ruleGrammarText);
        
        let line = expandSymbol(startSymbol, grammar, 10, 0);
        
        // Clean up spaces
        line = line.replace(/\s+/g, ' ').trim();

        return line;
    }

    /**
     * Main dialogue generation function with proper character names
     */
    function generateDialogue() {
        dialogueOutput.innerHTML = '<p class="placeholder loading">⏳ Generating dialogue...</p>';
        copyBtn.style.display = 'none';

        try {
            const dialogueType = DIALOGUE_TYPES[currentDialogueType];
            const numExchanges = parseInt(numExchangesInput.value, 10);

            if (isNaN(numExchanges) || numExchanges < 1) {
                throw new Error('Invalid number of exchanges');
            }

            const characters = dialogueType.characters;
            const grammars = dialogueType.grammars;
            const flow = dialogueType.dialogueFlow;
            let dialogueHTML = '';

            // --- Story Character Setup ---
            let storyChar1 = null;
            let storyChar2 = null;

            if (currentDialogueType === 'story') {
                const pool = dialogueType.characterPool;
                const char1Index = Math.floor(Math.random() * pool.length);
                let char2Index = Math.floor(Math.random() * pool.length);
                
                // Ensure we pick two different characters
                while (char2Index === char1Index) {
                    char2Index = Math.floor(Math.random() * pool.length);
                }

                storyChar1 = pool[char1Index];
                storyChar2 = pool[char2Index];
            }

            // -----------------------------
            // Generate dialogue based on the predefined flow

            for (let i = 0; i < numExchanges; i++) {
                // Cycle through the flow steps
                const flowStep = flow[i % flow.length];
                const speaker = characters[flowStep.speaker % characters.length];
                const speakerClass = `speaker${flowStep.speaker % characters.length + 1}`;
                const ruleType = flowStep.type;

                try {
                    let line = generateDialogueLine(grammars, ruleType);

                    // --- Story Name Replacement ---
                    if (currentDialogueType === 'story') {
                        // Replace generic names in the grammar with the chosen names
                        line = line.replace(/Luna|Max|Bella|Oliver|Ruby|Leo/g, () => {
                            return Math.random() > 0.5 ? storyChar1.name : storyChar2.name;
                        });
                        
                        // Replace creature types in the grammar with the chosen creature types
                        line = line.replace(/rabbit|fox|bear|bird|squirrel|deer/g, () => {
                            return Math.random() > 0.5 ? storyChar1.type : storyChar2.type;
                        });
                        
                        // Replace generic "friend" references with the other character's name
                        line = line.replace(/friend|wise owl|kind deer|clever squirrel|brave lion/g, storyChar2.name);
                    }
                    // -----------------------------

                    // Capitalize and add punctuation
                    if (line.length > 0) {
                        line = line.charAt(0).toUpperCase() + line.slice(1);
                    }
                    if (!line.endsWith('.') && !line.endsWith('!') && !line.endsWith('?')) {
                        line += '.';
                    }

                    // For story type, use narrator class for narrator lines
                    let finalClass = speakerClass;
                    if (currentDialogueType === 'story' && speaker === 'Narrator') {
                        finalClass = 'narrator';
                    }

                    dialogueHTML += `<div class="dialogue-line ${finalClass}">
                        <span class="speaker-name">${speaker}</span>
                        ${line}
                    </div>`;

                } catch (e) {
                    console.error('Error in CFG generation:', e);
                    // Fallback with a generic response
                    const fallbackLines = {
                        friends: "That's cool. What else is new?",
                        family: "That sounds nice. We should do that soon.",
                        story: "And the adventure continued, full of mystery.",
                        business: "Let's move forward with that. I'll follow up."
                    };
                    const fallback = fallbackLines[currentDialogueType] || "That's interesting.";

                    dialogueHTML += `<div class="dialogue-line ${speakerClass}">
                        <span class="speaker-name">${speaker}</span>
                        ${fallback}
                    </div>`;
                }
            }

            dialogueOutput.innerHTML = dialogueHTML;
            copyBtn.style.display = 'block';

        } catch (error) {
            dialogueOutput.innerHTML = `<p class="error">Error: ${error.message}</p>`;
            copyBtn.style.display = 'none';
        }
    }
});
