// Resources Database by Exam Type
const ieltsResources = {
    reading: [
        {
            title: "British Council - IELTS Reading Practice Tests",
            description: "Official practice tests from British Council with authentic IELTS General Training reading passages.",
            url: "https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-practice-tests/reading/general-training"
        },
        {
            title: "IDP IELTS - Free Reading Practice",
            description: "Free IELTS reading practice materials from IDP, one of the official IELTS test providers.",
            url: "https://www.ielts.org/for-test-takers/how-to-prepare/practice-tests"
        },
        {
            title: "IELTS Liz - Reading Tips and Practice",
            description: "Comprehensive reading tips, strategies, and practice materials from IELTS expert Liz.",
            url: "https://ieltsliz.com/ielts-reading-lessons-tips-strategies-practice/"
        },
        {
            title: "Cambridge IELTS - Sample Tests",
            description: "Sample reading tests from Cambridge, the creators of IELTS.",
            url: "https://www.cambridgeenglish.org/exams-and-tests/ielts/"
        },
        {
            title: "IELTS Buddy - Reading Practice",
            description: "Free reading practice tests with answers and explanations.",
            url: "https://www.ieltsbuddy.com/ielts-reading.html"
        }
    ],
    listening: [
        {
            title: "British Council - IELTS Listening Practice",
            description: "Official listening practice tests with audio files and answer keys.",
            url: "https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-practice-tests/listening"
        },
        {
            title: "IELTS Liz - Listening Practice Tests",
            description: "Free listening tests with tips for improving your score.",
            url: "https://ieltsliz.com/ielts-listening-practice-tests/"
        },
        {
            title: "IDP IELTS - Listening Preparation",
            description: "Official listening materials and practice tests from IDP.",
            url: "https://www.ielts.org/for-test-takers/how-to-prepare/practice-tests"
        },
        {
            title: "BBC Learning English - 6 Minute English",
            description: "Improve your listening skills with engaging 6-minute podcasts on various topics.",
            url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english"
        },
        {
            title: "IELTS Essentials - Listening Practice",
            description: "Free listening exercises with different accents and question types.",
            url: "https://www.ieltsessentials.com/prepare_for_ielts/free_practice_tests.aspx"
        }
    ],
    writing: [
        {
            title: "British Council - Writing Practice and Tips",
            description: "Official writing tasks, sample answers, and examiner tips for both Task 1 and Task 2.",
            url: "https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-practice-tests/writing/general-training"
        },
        {
            title: "IELTS Liz - Writing Task 1 & 2 Lessons",
            description: "Comprehensive writing lessons, model answers, and tips from IELTS expert.",
            url: "https://ieltsliz.com/ielts-writing-task-1-lessons-and-tips/"
        },
        {
            title: "IELTS Advantage - Writing Task 2 Topics",
            description: "Collection of common Task 2 topics with sample answers and strategies.",
            url: "https://www.ieltsadvantage.com/ielts-writing-task-2/"
        },
        {
            title: "IELTS Mentor - Writing Samples",
            description: "Large collection of model answers for both Task 1 letters and Task 2 essays.",
            url: "https://www.ielts-mentor.com/writing-sample"
        },
        {
            title: "Write & Improve by Cambridge",
            description: "Free tool that checks your writing and gives feedback instantly.",
            url: "https://writeandimprove.com/"
        }
    ],
    speaking: [
        {
            title: "British Council - Speaking Practice",
            description: "Speaking tips, sample questions, and advice from IELTS examiners.",
            url: "https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-practice-tests/speaking"
        },
        {
            title: "IELTS Liz - Speaking Topics and Questions",
            description: "Common speaking topics, sample answers, and pronunciation tips.",
            url: "https://ieltsliz.com/ielts-speaking/"
        },
        {
            title: "IELTS.org - Speaking Practice Videos",
            description: "Watch real IELTS speaking tests with examiner feedback.",
            url: "https://www.ielts.org/for-test-takers/how-to-prepare/practice-tests"
        },
        {
            title: "IELTS Speaking Assistant",
            description: "Practice speaking with common IELTS questions and topics.",
            url: "https://www.ieltsadvantage.com/ielts-speaking-topics/"
        }
    ]
};

// CELPIP Resources Database
const celpipResources = {
    reading: [
        {
            title: "CELPIP Official Practice Tests",
            description: "Official CELPIP practice tests with authentic reading passages and comprehension questions.",
            url: "https://www.celpip.ca/prepare-for-celpip/free-resources/"
        },
        {
            title: "Paragon Testing - CELPIP Reading Tips",
            description: "Comprehensive reading strategies and sample questions for CELPIP General Test.",
            url: "https://www.paragontesting.ca/prepare-for-celpip/reading/"
        },
        {
            title: "CELPIP Store - Free Practice Materials",
            description: "Free sample questions and practice materials for CELPIP reading section.",
            url: "https://www.celpipstore.com/collections/free-resources"
        },
        {
            title: "CELPIP Reading Practice - StudyPug",
            description: "Practice materials and tips for mastering CELPIP reading comprehension.",
            url: "https://www.studypug.com/celpip-reading"
        }
    ],
    listening: [
        {
            title: "CELPIP Official Listening Practice",
            description: "Official listening practice materials with audio samples and question types.",
            url: "https://www.celpip.ca/prepare-for-celpip/free-resources/"
        },
        {
            title: "Paragon Testing - Listening Tips",
            description: "Expert tips and strategies for CELPIP listening section.",
            url: "https://www.paragontesting.ca/prepare-for-celpip/listening/"
        },
        {
            title: "CBC Radio - Canadian English Listening",
            description: "Improve listening skills with authentic Canadian English content.",
            url: "https://www.cbc.ca/radio"
        },
        {
            title: "CELPIP Listening Practice Tests",
            description: "Free listening exercises focusing on Canadian English pronunciation.",
            url: "https://www.celpipstore.com/collections/listening"
        }
    ],
    writing: [
        {
            title: "CELPIP Official Writing Resources",
            description: "Official writing tasks, sample responses, and scoring criteria.",
            url: "https://www.celpip.ca/prepare-for-celpip/free-resources/"
        },
        {
            title: "Paragon Testing - Writing Tips",
            description: "Comprehensive guide for CELPIP writing tasks (email and survey response).",
            url: "https://www.paragontesting.ca/prepare-for-celpip/writing/"
        },
        {
            title: "CELPIP Writing Samples",
            description: "Sample writing tasks with high-scoring responses and analysis.",
            url: "https://www.celpipstore.com/collections/writing-samples"
        },
        {
            title: "CELPIP Writing Task Guide",
            description: "Detailed guide covering both Task 1 (email) and Task 2 (survey response).",
            url: "https://hzadeducation.com/product/celpip-writing/"
        }
    ],
    speaking: [
        {
            title: "CELPIP Official Speaking Practice",
            description: "Official speaking tasks and sample responses with scoring guidelines.",
            url: "https://www.celpip.ca/prepare-for-celpip/free-resources/"
        },
        {
            title: "Paragon Testing - Speaking Tips",
            description: "Expert strategies for all CELPIP speaking tasks.",
            url: "https://www.paragontesting.ca/prepare-for-celpip/speaking/"
        },
        {
            title: "CELPIP Speaking Practice Questions",
            description: "Practice questions for all 8 speaking tasks with tips and strategies.",
            url: "https://www.celpipstore.com/collections/speaking"
        },
        {
            title: "CELPIP Speaking Templates",
            description: "Useful templates and structures for CELPIP speaking responses.",
            url: "https://hzadeducation.com/product/celpip-speaking/"
        }
    ]
};

// Vocabulary Database - Essential IELTS Words
const vocabularyData = {
    academic: [
        { word: "Analyze", definition: "To examine something in detail", example: "Scientists analyze data to understand patterns." },
        { word: "Comprehensive", definition: "Complete and including everything", example: "The report provides a comprehensive overview of the issue." },
        { word: "Demonstrate", definition: "To show clearly", example: "The study demonstrates the benefits of exercise." },
        { word: "Evaluate", definition: "To assess the value or quality of something", example: "Teachers evaluate student performance regularly." },
        { word: "Hypothesis", definition: "A proposed explanation that can be tested", example: "The scientist developed a hypothesis about climate change." },
        { word: "Methodology", definition: "A system of methods used in a particular field", example: "The research methodology was clearly explained." },
        { word: "Significant", definition: "Important or notable", example: "There was a significant increase in sales." },
        { word: "Substantial", definition: "Considerable in amount or degree", example: "The project requires substantial funding." },
        { word: "Theory", definition: "A system of ideas explaining something", example: "Darwin's theory of evolution changed biology." },
        { word: "Valid", definition: "Logical and true", example: "She raised a valid point in the discussion." },
        { word: "Affect", definition: "To have an influence on", example: "The weather can affect our mood." },
        { word: "Context", definition: "The circumstances surrounding something", example: "Understanding context is crucial for learning." },
        { word: "Derive", definition: "To obtain from a source", example: "We derive energy from food." },
        { word: "Emphasis", definition: "Special importance given to something", example: "The teacher placed emphasis on grammar." },
        { word: "Framework", definition: "A basic structure underlying a system", example: "The legal framework protects citizens' rights." },
        { word: "Implication", definition: "A conclusion that can be drawn", example: "The findings have serious implications." },
        { word: "Perspective", definition: "A particular way of viewing something", example: "The book offers a new perspective on history." },
        { word: "Principle", definition: "A fundamental truth or rule", example: "Democracy is based on the principle of equality." },
        { word: "Assess", definition: "To evaluate or estimate", example: "We need to assess the risks involved." },
        { word: "Coherent", definition: "Logical and consistent", example: "Her argument was clear and coherent." },
        { word: "Relevant", definition: "Closely connected to the matter", example: "Please provide relevant examples." },
        { word: "Apparent", definition: "Clearly visible or understood", example: "It became apparent that we needed more time." },
        { word: "Advocate", definition: "To publicly support or recommend", example: "She advocates for environmental protection." },
        { word: "Diverse", definition: "Showing variety", example: "London has a diverse population." },
        { word: "Evident", definition: "Clear and obvious", example: "The benefits are evident from the results." },
        { word: "Fundamental", definition: "Forming a necessary base", example: "Reading is a fundamental skill." },
        { word: "Inevitable", definition: "Certain to happen", example: "Change is inevitable in technology." },
        { word: "Paradigm", definition: "A typical example or pattern", example: "This represents a paradigm shift in thinking." },
        { word: "Pragmatic", definition: "Practical rather than theoretical", example: "We need a pragmatic solution." },
        { word: "Sustain", definition: "To maintain or support", example: "We must sustain economic growth." },
        { word: "Ambiguous", definition: "Open to more than one interpretation", example: "The message was ambiguous." },
        { word: "Arbitrary", definition: "Based on random choice", example: "The decision seemed arbitrary." },
        { word: "Implicit", definition: "Suggested but not directly expressed", example: "There was an implicit understanding." },
        { word: "Explicit", definition: "Stated clearly and directly", example: "She gave explicit instructions." },
        { word: "Coincide", definition: "To occur at the same time", example: "Our meetings coincide with the conference." },
        { word: "Constrain", definition: "To limit or restrict", example: "Budget constraints affect our plans." },
        { word: "Controversy", definition: "Disagreement or argument", example: "The policy sparked controversy." },
        { word: "Distinguish", definition: "To recognize differences", example: "Can you distinguish between the two?" },
        { word: "Equivalent", definition: "Equal in value or meaning", example: "These qualifications are equivalent." },
        { word: "Facilitate", definition: "To make easier", example: "Technology facilitates communication." },
        { word: "Inherent", definition: "Existing as a natural part", example: "Risk is inherent in business." },
        { word: "Proportion", definition: "A part considered in relation to the whole", example: "A large proportion of students passed." },
        { word: "Rational", definition: "Based on reason or logic", example: "We need a rational approach." },
        { word: "Subsequent", definition: "Coming after something", example: "Subsequent events proved him right." },
        { word: "Adequate", definition: "Satisfactory or sufficient", example: "We have adequate resources." },
        { word: "Complement", definition: "To complete or enhance", example: "The sides complement the main dish." },
        { word: "Conventional", definition: "Traditional or usual", example: "He took a conventional approach." },
        { word: "Criterion", definition: "A standard for judgment", example: "What criteria will you use?" },
        { word: "Expand", definition: "To increase in size or scope", example: "The company plans to expand." },
        { word: "Phase", definition: "A stage in a process", example: "We're in the testing phase." }
    ],
    everyday: [
        { word: "Accommodate", definition: "To provide lodging or adjust to", example: "The hotel can accommodate 200 guests." },
        { word: "Accomplish", definition: "To achieve or complete successfully", example: "She accomplished all her goals this year." },
        { word: "Appreciate", definition: "To recognize the value of something", example: "I appreciate your help with this project." },
        { word: "Benefit", definition: "An advantage or profit", example: "Regular exercise has many health benefits." },
        { word: "Collaborate", definition: "To work together", example: "We collaborate with several organizations." },
        { word: "Compromise", definition: "An agreement where both sides give up something", example: "They reached a compromise on the issue." },
        { word: "Enhance", definition: "To improve or increase quality", example: "This software enhances productivity." },
        { word: "Genuine", definition: "Real and authentic", example: "She showed genuine concern for others." },
        { word: "Maintain", definition: "To keep in good condition", example: "It's important to maintain friendships." },
        { word: "Obtain", definition: "To get or acquire", example: "You can obtain a permit at the office." },
        { word: "Participate", definition: "To take part in", example: "Everyone is encouraged to participate." },
        { word: "Preliminary", definition: "Coming before the main event", example: "These are just preliminary results." },
        { word: "Reliable", definition: "Dependable and trustworthy", example: "He's a reliable employee." },
        { word: "Substantial", definition: "Large in amount or importance", example: "We made substantial progress." },
        { word: "Sufficient", definition: "Enough for a particular purpose", example: "Do we have sufficient time?" },
        { word: "Accommodate", definition: "To provide what is needed", example: "We'll accommodate your request." },
        { word: "Adjacent", definition: "Next to or adjoining", example: "The park is adjacent to the school." },
        { word: "Anxious", definition: "Worried or nervous", example: "She felt anxious about the interview." },
        { word: "Apparent", definition: "Clearly visible or understood", example: "It was apparent that he was tired." },
        { word: "Appropriate", definition: "Suitable for a particular situation", example: "Wear appropriate clothing." },
        { word: "Clarify", definition: "To make clear or easier to understand", example: "Can you clarify what you mean?" },
        { word: "Communicate", definition: "To share information", example: "We communicate via email." },
        { word: "Convenient", definition: "Easy to use or suitable", example: "Online shopping is very convenient." },
        { word: "Cope", definition: "To deal with difficulties", example: "He learned to cope with stress." },
        { word: "Diligent", definition: "Showing care and effort", example: "She is a diligent student." },
        { word: "Efficient", definition: "Working well without waste", example: "This is a more efficient method." },
        { word: "Enthusiasm", definition: "Strong excitement or interest", example: "She showed great enthusiasm." },
        { word: "Flexible", definition: "Able to adapt or bend", example: "We need a flexible schedule." },
        { word: "Hesitate", definition: "To pause before doing something", example: "Don't hesitate to ask questions." },
        { word: "Implement", definition: "To put into action", example: "We'll implement the new policy." },
        { word: "Initiative", definition: "The ability to act independently", example: "He took the initiative to help." },
        { word: "Inquire", definition: "To ask for information", example: "I'd like to inquire about the course." },
        { word: "Justify", definition: "To show to be right or reasonable", example: "Can you justify your decision?" },
        { word: "Legitimate", definition: "Legal or reasonable", example: "That's a legitimate concern." },
        { word: "Minimum", definition: "The least possible amount", example: "There's a minimum age requirement." },
        { word: "Modify", definition: "To change slightly", example: "We need to modify the plan." },
        { word: "Neutral", definition: "Not supporting either side", example: "Try to remain neutral." },
        { word: "Obvious", definition: "Easy to see or understand", example: "The answer is obvious." },
        { word: "Occasion", definition: "A particular time or event", example: "It was a special occasion." },
        { word: "Opportunity", definition: "A chance to do something", example: "This is a great opportunity." },
        { word: "Permanent", definition: "Lasting forever", example: "She got a permanent job." },
        { word: "Postpone", definition: "To delay to a later time", example: "We'll postpone the meeting." },
        { word: "Precise", definition: "Exact and accurate", example: "Give me a precise answer." },
        { word: "Priority", definition: "Something more important than others", example: "Safety is our priority." },
        { word: "Proceed", definition: "To continue or go forward", example: "Please proceed with caution." },
        { word: "Reluctant", definition: "Unwilling or hesitant", example: "He was reluctant to leave." },
        { word: "Resemble", definition: "To look like or be similar to", example: "She resembles her mother." },
        { word: "Resolve", definition: "To solve or settle", example: "Let's resolve this issue." },
        { word: "Temporary", definition: "Lasting for a limited time", example: "This is a temporary solution." },
        { word: "Thorough", definition: "Complete and careful", example: "Do a thorough check." }
    ],
    workplace: [
        { word: "Agenda", definition: "A list of items to be discussed", example: "Let's review the meeting agenda." },
        { word: "Allocate", definition: "To distribute for a particular purpose", example: "We need to allocate resources wisely." },
        { word: "Collaborate", definition: "To work jointly with others", example: "Teams collaborate on projects." },
        { word: "Deadline", definition: "The latest time by which something must be completed", example: "The project deadline is Friday." },
        { word: "Delegate", definition: "To assign tasks to others", example: "Good managers delegate effectively." },
        { word: "Efficiency", definition: "Working well without wasting resources", example: "We aim to improve efficiency." },
        { word: "Implement", definition: "To put a plan into action", example: "We'll implement changes next month." },
        { word: "Objective", definition: "A goal or aim", example: "Our main objective is customer satisfaction." },
        { word: "Productive", definition: "Achieving good results", example: "It was a productive meeting." },
        { word: "Strategy", definition: "A plan of action", example: "We developed a marketing strategy." },
        { word: "Accountability", definition: "Responsibility for one's actions", example: "There's clear accountability in our team." },
        { word: "Benchmark", definition: "A standard for comparison", example: "We use industry benchmarks." },
        { word: "Competence", definition: "The ability to do something well", example: "She demonstrated great competence." },
        { word: "Coordinate", definition: "To organize different parts to work together", example: "I'll coordinate the event." },
        { word: "Criteria", definition: "Standards for making decisions", example: "What are the selection criteria?" },
        { word: "Exceed", definition: "To go beyond a limit", example: "Sales exceeded our targets." },
        { word: "Initiative", definition: "A new plan or action", example: "She launched a new initiative." },
        { word: "Milestone", definition: "An important stage in development", example: "We reached a major milestone." },
        { word: "Negotiate", definition: "To discuss to reach agreement", example: "We need to negotiate terms." },
        { word: "Proposal", definition: "A plan or suggestion", example: "Submit your proposal by Monday." },
        { word: "Quarterly", definition: "Every three months", example: "We have quarterly reviews." },
        { word: "Revenue", definition: "Income from business activities", example: "Revenue increased this quarter." },
        { word: "Stakeholder", definition: "A person with interest in a business", example: "We consulted all stakeholders." },
        { word: "Streamline", definition: "To make more efficient", example: "Let's streamline the process." },
        { word: "Agenda", definition: "A list of meeting topics", example: "Please review the agenda." },
        { word: "Capacity", definition: "The maximum amount possible", example: "We're working at full capacity." },
        { word: "Comply", definition: "To follow rules or requests", example: "We must comply with regulations." },
        { word: "Forecast", definition: "To predict future events", example: "We forecast strong growth." },
        { word: "Infrastructure", definition: "Basic physical systems", example: "We need better IT infrastructure." },
        { word: "Leverage", definition: "To use something to advantage", example: "We'll leverage our strengths." },
        { word: "Optimize", definition: "To make as effective as possible", example: "Optimize your workflow." },
        { word: "Proficiency", definition: "Skill or expertise", example: "She has proficiency in Spanish." },
        { word: "Restructure", definition: "To organize differently", example: "We're restructuring the department." },
        { word: "Scalable", definition: "Able to grow or expand", example: "We need a scalable solution." },
        { word: "Synergy", definition: "Combined effect greater than sum of parts", example: "The merger created synergy." },
        { word: "Timeline", definition: "A schedule of events", example: "Here's the project timeline." },
        { word: "Workflow", definition: "The sequence of work processes", example: "Improve your workflow efficiency." },
        { word: "Asset", definition: "A valuable resource", example: "Employees are our greatest asset." },
        { word: "Budget", definition: "A financial plan", example: "We need to stay within budget." },
        { word: "Consensus", definition: "General agreement", example: "We reached a consensus." },
        { word: "Deliverable", definition: "A tangible output or result", example: "What are the project deliverables?" },
        { word: "Expedite", definition: "To speed up a process", example: "Can we expedite delivery?" },
        { word: "Facilitate", definition: "To make easier", example: "I'll facilitate the discussion." },
        { word: "Inventory", definition: "A complete list of items", example: "Check the inventory levels." },
        { word: "Liaison", definition: "Communication between groups", example: "She's our client liaison." },
        { word: "Overhead", definition: "Ongoing business expenses", example: "We need to reduce overhead costs." },
        { word: "Protocol", definition: "Official procedures", example: "Follow the safety protocol." },
        { word: "Quota", definition: "A required amount", example: "We exceeded our sales quota." },
        { word: "Retention", definition: "Keeping employees or customers", example: "Employee retention is improving." },
        { word: "Turnover", definition: "Rate of employee departures", example: "We have low staff turnover." },
        { word: "Viable", definition: "Capable of working successfully", example: "Is this plan viable?" }
    ],
    descriptive: [
        { word: "Abundant", definition: "Existing in large quantities", example: "The area has abundant natural resources." },
        { word: "Adequate", definition: "Enough for the purpose", example: "We have adequate supplies." },
        { word: "Beneficial", definition: "Having a good effect", example: "Exercise is beneficial for health." },
        { word: "Considerable", definition: "Notably large", example: "There was considerable interest." },
        { word: "Diverse", definition: "Showing variety", example: "The city has a diverse population." },
        { word: "Exceptional", definition: "Unusually good", example: "She did an exceptional job." },
        { word: "Extensive", definition: "Large in amount or scope", example: "He has extensive experience." },
        { word: "Favorable", definition: "Positive or advantageous", example: "The conditions are favorable." },
        { word: "Influential", definition: "Having great influence", example: "He's an influential leader." },
        { word: "Moderate", definition: "Average in amount or intensity", example: "The temperature is moderate." },
        { word: "Negligible", definition: "So small as to be insignificant", example: "The risk is negligible." },
        { word: "Prominent", definition: "Important or well-known", example: "She's a prominent scientist." },
        { word: "Remarkable", definition: "Worthy of attention", example: "He made remarkable progress." },
        { word: "Substantial", definition: "Large in size or importance", example: "We need substantial evidence." },
        { word: "Vigorous", definition: "Strong and active", example: "They conducted a vigorous debate." },
        { word: "Adverse", definition: "Harmful or unfavorable", example: "Smoking has adverse health effects." },
        { word: "Ancient", definition: "Very old", example: "They discovered ancient ruins." },
        { word: "Cautious", definition: "Careful to avoid problems", example: "Be cautious when driving." },
        { word: "Concise", definition: "Brief but comprehensive", example: "Give a concise answer." },
        { word: "Contemporary", definition: "Modern or current", example: "Contemporary art is popular." },
        { word: "Crucial", definition: "Extremely important", example: "This is a crucial decision." },
        { word: "Delicate", definition: "Fragile or requiring care", example: "It's a delicate situation." },
        { word: "Dire", definition: "Extremely serious", example: "The situation is dire." },
        { word: "Elaborate", definition: "Detailed and complicated", example: "They made elaborate plans." },
        { word: "Enormous", definition: "Very large", example: "The building is enormous." },
        { word: "Essential", definition: "Absolutely necessary", example: "Water is essential for life." },
        { word: "Extraordinary", definition: "Very unusual or remarkable", example: "She has extraordinary talent." },
        { word: "Immense", definition: "Extremely large", example: "The project requires immense effort." },
        { word: "Inadequate", definition: "Not enough", example: "The response was inadequate." },
        { word: "Indispensable", definition: "Absolutely necessary", example: "She's an indispensable team member." },
        { word: "Intricate", definition: "Very detailed or complicated", example: "The design is intricate." },
        { word: "Marginal", definition: "Small and not important", example: "There was marginal improvement." },
        { word: "Meticulous", definition: "Very careful and precise", example: "He's meticulous about details." },
        { word: "Obsolete", definition: "No longer in use", example: "The technology is obsolete." },
        { word: "Optimal", definition: "Best or most favorable", example: "Find the optimal solution." },
        { word: "Persistent", definition: "Continuing despite difficulty", example: "She made persistent efforts." },
        { word: "Prevalent", definition: "Widespread", example: "This disease is prevalent." },
        { word: "Profound", definition: "Very great or intense", example: "She had a profound impact." },
        { word: "Rigorous", definition: "Extremely thorough", example: "The training is rigorous." },
        { word: "Scarce", definition: "In short supply", example: "Water is scarce in the desert." },
        { word: "Significant", definition: "Important or noteworthy", example: "We made significant progress." },
        { word: "Sophisticated", definition: "Complex or refined", example: "It's a sophisticated system." },
        { word: "Superficial", definition: "On the surface only", example: "The damage is superficial." },
        { word: "Tedious", definition: "Boring and repetitive", example: "The work is tedious." },
        { word: "Tremendous", definition: "Very large or great", example: "They faced tremendous challenges." },
        { word: "Trivial", definition: "Of little importance", example: "It's a trivial matter." },
        { word: "Unique", definition: "One of a kind", example: "Each person is unique." },
        { word: "Urgent", definition: "Requiring immediate attention", example: "This is an urgent matter." },
        { word: "Versatile", definition: "Able to adapt to many uses", example: "She's a versatile performer." },
        { word: "Vital", definition: "Extremely important", example: "Sleep is vital for health." }
    ],
    phrasal: [
        { word: "Break down", definition: "To stop working (machine) or analyze in detail", example: "The car broke down on the highway." },
        { word: "Bring up", definition: "To mention or raise (a topic)", example: "She brought up an important issue." },
        { word: "Call off", definition: "To cancel", example: "They called off the meeting." },
        { word: "Carry out", definition: "To perform or complete", example: "We carried out the experiment." },
        { word: "Come across", definition: "To find by chance", example: "I came across an old photo." },
        { word: "Cut down on", definition: "To reduce", example: "You should cut down on sugar." },
        { word: "Deal with", definition: "To handle or manage", example: "How do you deal with stress?" },
        { word: "Figure out", definition: "To understand or solve", example: "I can't figure out this problem." },
        { word: "Get along", definition: "To have a good relationship", example: "We get along well." },
        { word: "Give up", definition: "To stop trying or quit", example: "Don't give up on your dreams." },
        { word: "Go over", definition: "To review or examine", example: "Let's go over the plan again." },
        { word: "Keep up with", definition: "To maintain pace with", example: "It's hard to keep up with technology." },
        { word: "Look after", definition: "To take care of", example: "She looks after her elderly parents." },
        { word: "Look into", definition: "To investigate", example: "We'll look into the matter." },
        { word: "Make up", definition: "To invent or reconcile", example: "They made up after the argument." },
        { word: "Pick up", definition: "To collect or learn", example: "I'll pick you up at 6pm." },
        { word: "Point out", definition: "To indicate or mention", example: "He pointed out the error." },
        { word: "Put off", definition: "To postpone", example: "Don't put off until tomorrow." },
        { word: "Run into", definition: "To meet by chance", example: "I ran into an old friend." },
        { word: "Set up", definition: "To establish or arrange", example: "We set up a new company." },
        { word: "Take after", definition: "To resemble (family)", example: "She takes after her father." },
        { word: "Take off", definition: "To remove or depart (plane)", example: "The plane takes off at noon." },
        { word: "Turn down", definition: "To reject or reduce volume", example: "He turned down the job offer." },
        { word: "Work out", definition: "To exercise or solve", example: "I work out three times a week." },
        { word: "Catch up", definition: "To reach the same level", example: "Let's catch up over coffee." },
        { word: "Check in", definition: "To register arrival", example: "We need to check in at the hotel." },
        { word: "Come up with", definition: "To think of or produce", example: "She came up with a great idea." },
        { word: "Drop off", definition: "To deliver or fall asleep", example: "I'll drop off the package." },
        { word: "Fall behind", definition: "To fail to keep up", example: "Don't fall behind in your studies." },
        { word: "Fill in", definition: "To complete (form) or substitute", example: "Please fill in this form." },
        { word: "Find out", definition: "To discover information", example: "We need to find out the truth." },
        { word: "Get over", definition: "To recover from", example: "It took time to get over the illness." },
        { word: "Give in", definition: "To surrender or yield", example: "Finally, she gave in to pressure." },
        { word: "Hang on", definition: "To wait or hold tight", example: "Hang on, I'll be right back." },
        { word: "Hold on", definition: "To wait or grip", example: "Hold on to the railing." },
        { word: "Join in", definition: "To participate", example: "Everyone can join in the discussion." },
        { word: "Keep on", definition: "To continue", example: "Keep on trying, don't stop." },
        { word: "Let down", definition: "To disappoint", example: "I won't let you down." },
        { word: "Look forward to", definition: "To anticipate with pleasure", example: "I look forward to meeting you." },
        { word: "Pass away", definition: "To die (polite)", example: "Her grandmother passed away last year." },
        { word: "Put up with", definition: "To tolerate", example: "I can't put up with this noise." },
        { word: "Run out of", definition: "To exhaust supply", example: "We've run out of milk." },
        { word: "Show up", definition: "To appear or arrive", example: "He didn't show up for the meeting." },
        { word: "Take over", definition: "To assume control", example: "She'll take over as manager." },
        { word: "Think over", definition: "To consider carefully", example: "Think over my proposal." },
        { word: "Turn up", definition: "To appear or increase volume", example: "Turn up the music." },
        { word: "Warm up", definition: "To prepare by exercising", example: "Always warm up before running." },
        { word: "Wear out", definition: "To become unusable from use", example: "My shoes are wearing out." },
        { word: "Wind up", definition: "To end up or conclude", example: "We wound up at a nice restaurant." },
        { word: "Write down", definition: "To record in writing", example: "Write down the important points." },
        { word: "Zoom in", definition: "To focus closely on", example: "Zoom in on the details." }
    ]
};

// CELPIP Vocabulary - Canadian English and General Usage
const celpipVocabularyData = {
    academic: [
        { word: "Analyze", definition: "To examine something in detail", example: "Scientists analyze data to understand patterns." },
        { word: "Comprehensive", definition: "Complete and including everything", example: "The report provides a comprehensive overview of the issue." },
        { word: "Demonstrate", definition: "To show clearly", example: "The study demonstrates the benefits of exercise." },
        { word: "Evaluate", definition: "To assess the value or quality of something", example: "Teachers evaluate student performance regularly." },
        { word: "Hypothesis", definition: "A proposed explanation that can be tested", example: "The scientist developed a hypothesis about climate change." },
        { word: "Methodology", definition: "A system of methods used in a particular field", example: "The research methodology was clearly explained." },
        { word: "Significant", definition: "Important or notable", example: "There was a significant increase in sales." },
        { word: "Substantial", definition: "Considerable in amount or degree", example: "The project requires substantial funding." },
        { word: "Theory", definition: "A system of ideas explaining something", example: "Darwin's theory of evolution changed biology." },
        { word: "Valid", definition: "Logical and true", example: "She raised a valid point in the discussion." }
    ],
    canadian: [
        { word: "Toque", definition: "A knitted winter hat", example: "Don't forget your toque when going outside in winter." },
        { word: "Loonie", definition: "Canadian one-dollar coin", example: "The coffee costs two loonies." },
        { word: "Toonie", definition: "Canadian two-dollar coin", example: "I need a toonie for the parking meter." },
        { word: "Chesterfield", definition: "A couch or sofa (traditional Canadian)", example: "Have a seat on the chesterfield." },
        { word: "Double-double", definition: "Coffee with two creams and two sugars", example: "I'll have a double-double, please." },
        { word: "Eh", definition: "A question tag used in Canadian English", example: "Nice weather today, eh?" },
        { word: "Washroom", definition: "Bathroom or restroom", example: "Where's the washroom?" },
        { word: "Parkade", definition: "Parking garage", example: "Park your car in the parkade." },
        { word: "Pencil crayon", definition: "Colored pencil", example: "Use pencil crayons for the drawing." },
        { word: "Garburator", definition: "Garbage disposal unit", example: "Don't put that down the garburator." },
        { word: "Hydro", definition: "Electricity (in some provinces)", example: "The hydro bill is due next week." },
        { word: "Serviette", definition: "Napkin", example: "Pass me a serviette, please." },
        { word: "Pop", definition: "Soft drink or soda", example: "Would you like some pop?" },
        { word: "Bachelor", definition: "Studio apartment", example: "She lives in a bachelor apartment downtown." },
        { word: "Runners", definition: "Athletic shoes, sneakers", example: "I need new runners for jogging." }
    ],
    everyday: [
        { word: "Accommodate", definition: "To provide lodging or adjust to", example: "The hotel can accommodate 200 guests." },
        { word: "Appreciate", definition: "To recognize the value of something", example: "I appreciate your help with this project." },
        { word: "Collaborate", definition: "To work together", example: "We collaborate with several organizations." },
        { word: "Enhance", definition: "To improve or increase quality", example: "This software enhances productivity." },
        { word: "Maintain", definition: "To keep in good condition", example: "It's important to maintain friendships." },
        { word: "Participate", definition: "To take part in", example: "Everyone is encouraged to participate." },
        { word: "Reliable", definition: "Dependable and trustworthy", example: "He's a reliable employee." },
        { word: "Communicate", definition: "To share information", example: "We communicate via email." },
        { word: "Convenient", definition: "Easy to use or suitable", example: "Online shopping is very convenient." },
        { word: "Efficient", definition: "Working well without waste", example: "This is a more efficient method." }
    ],
    workplace: [
        { word: "Agenda", definition: "A list of items to be discussed", example: "Let's review the meeting agenda." },
        { word: "Collaborate", definition: "To work jointly with others", example: "Teams collaborate on projects." },
        { word: "Deadline", definition: "The latest time by which something must be completed", example: "The project deadline is Friday." },
        { word: "Delegate", definition: "To assign tasks to others", example: "Good managers delegate effectively." },
        { word: "Implement", definition: "To put a plan into action", example: "We'll implement changes next month." },
        { word: "Objective", definition: "A goal or aim", example: "Our main objective is customer satisfaction." },
        { word: "Productive", definition: "Achieving good results", example: "It was a productive meeting." },
        { word: "Strategy", definition: "A plan of action", example: "We developed a marketing strategy." },
        { word: "Benchmark", definition: "A standard for comparison", example: "We use industry benchmarks." },
        { word: "Coordinate", definition: "To organize different parts to work together", example: "I'll coordinate the event." }
    ],
    descriptive: [
        { word: "Abundant", definition: "Existing in large quantities", example: "Canada has abundant natural resources." },
        { word: "Beneficial", definition: "Having a good effect", example: "Exercise is beneficial for health." },
        { word: "Diverse", definition: "Showing variety", example: "Toronto has a diverse population." },
        { word: "Exceptional", definition: "Unusually good", example: "She did an exceptional job." },
        { word: "Extensive", definition: "Large in amount or scope", example: "He has extensive experience." },
        { word: "Favorable", definition: "Positive or advantageous", example: "The conditions are favorable." },
        { word: "Crucial", definition: "Extremely important", example: "This is a crucial decision." },
        { word: "Essential", definition: "Absolutely necessary", example: "Water is essential for life." },
        { word: "Significant", definition: "Important or noteworthy", example: "We made significant progress." },
        { word: "Vital", definition: "Extremely important", example: "Sleep is vital for health." }
    ],
    phrasal: [
        { word: "Break down", definition: "To stop working (machine) or analyze in detail", example: "The car broke down on the highway." },
        { word: "Bring up", definition: "To mention or raise (a topic)", example: "She brought up an important issue." },
        { word: "Call off", definition: "To cancel", example: "They called off the meeting." },
        { word: "Carry out", definition: "To perform or complete", example: "We carried out the experiment." },
        { word: "Deal with", definition: "To handle or manage", example: "How do you deal with stress?" },
        { word: "Figure out", definition: "To understand or solve", example: "I can't figure out this problem." },
        { word: "Get along", definition: "To have a good relationship", example: "We get along well." },
        { word: "Look into", definition: "To investigate", example: "We'll look into the matter." },
        { word: "Point out", definition: "To indicate or mention", example: "He pointed out the error." },
        { word: "Work out", definition: "To exercise or solve", example: "I work out three times a week." }
    ]
};
