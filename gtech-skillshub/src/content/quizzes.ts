export type Question = {
	question: string;
	options: string[];
	/** Position of the correct option, counting from 0. */
	answer: number;
	explanation: string;
};

/** Quiz questions for each lesson, keyed by lesson path. */
export const quizzes: Record<string, Question[]> = {
	'phase-1/module-1': [
		{
			question: 'What does a person with a growth mindset believe?',
			options: [
				'Intelligence is fixed at birth',
				'Skills can grow through effort and good strategies',
				'Only talented people should learn programming'
			],
			answer: 1,
			explanation: 'A growth mindset means you believe your abilities can develop with practice.'
		},
		{
			question: 'Which sentence uses the Power of "Yet"?',
			options: [
				'I cannot write code, so I will stop.',
				'Other people are better than me.',
				'I cannot write code yet.'
			],
			answer: 2,
			explanation: 'Adding "yet" reminds you that you are still learning.'
		},
		{
			question: 'You want to study programming every day. Which is a good 2-minute habit?',
			options: [
				'Open the code editor for two minutes each day',
				'Study for five hours every Saturday',
				'Wait until you feel motivated'
			],
			answer: 0,
			explanation: 'A tiny action is easy to start, and starting is the hardest part.'
		},
		{
			question: 'Why are systems more useful than motivation?',
			options: [
				'Systems remove the need to practice',
				'Motivation is always bad',
				'Motivation comes and goes, but a routine keeps you moving'
			],
			answer: 2,
			explanation: 'A daily routine helps you continue even on days when you do not feel motivated.'
		}
	],
	'phase-1/module-2': [
		{
			question: 'Which is an identity-based statement?',
			options: [
				'I am the kind of person who finishes what they start.',
				'I want a high grade.',
				'I must work harder than everyone.'
			],
			answer: 0,
			explanation: 'It describes the person you want to become, not only a result.'
		},
		{
			question: 'What is micro-productivity?',
			options: [
				'Doing many tasks at the same time',
				'Breaking a big goal into small daily tasks',
				'Working only on small goals'
			],
			answer: 1,
			explanation: 'Small tasks make a large goal easier to manage.'
		},
		{
			question: 'Which is an example of habit piling?',
			options: [
				'Starting ten new habits today',
				'Stopping an old habit',
				'After I brush my teeth, I read one page'
			],
			answer: 2,
			explanation: 'You attach the new habit to something you already do every day.'
		},
		{
			question: 'What does a Habit Buddy do?',
			options: [
				'Does your work for you',
				'Checks in with you and gives honest, respectful feedback',
				'Gives you a grade'
			],
			answer: 1,
			explanation: 'A Habit Buddy supports you and helps you keep your promises.'
		}
	],
	'phase-1/module-3': [
		{
			question: 'What is receptive communication?',
			options: ['Speaking loudly', 'Writing long emails', 'Listening and understanding'],
			answer: 2,
			explanation: 'Receptive means receiving. Expressive communication is sharing your own ideas.'
		},
		{
			question: 'A team has psychological safety when members can...',
			options: [
				'share ideas and concerns without fear of embarrassment',
				'avoid all difficult conversations',
				'agree with the leader every time'
			],
			answer: 0,
			explanation: 'People speak up when they know they will not be punished or laughed at.'
		},
		{
			question: 'How should an elevator pitch end?',
			options: [
				'With your full life story',
				'With a question or a call to action',
				'With an apology for taking time'
			],
			answer: 1,
			explanation: 'A question or call to action keeps the conversation going.'
		},
		{
			question: 'In "Two Stars and One Wish", what is the wish?',
			options: [
				'A gift for your partner',
				'A third compliment',
				'A respectful suggestion for improvement'
			],
			answer: 2,
			explanation: 'The two stars are things done well. The wish is one idea to improve.'
		}
	],
	'phase-1/module-4': [
		{
			question: 'Which of these is hardware?',
			options: ['A web browser', 'A keyboard', 'A password'],
			answer: 1,
			explanation: 'Hardware is any part of a computer that you can touch.'
		},
		{
			question: 'What does a padlock icon next to a web address tell you?',
			options: [
				'Your connection to the site is encrypted',
				'The website is honest and safe',
				'The website belongs to the government'
			],
			answer: 0,
			explanation: 'Scam sites can have a padlock too, so always check the web address as well.'
		},
		{
			question:
				'An email says your account will close today unless you click a link. What should you do?',
			options: [
				'Click quickly before it closes',
				'Reply with your password',
				'Do not click. Open the official website yourself and check'
			],
			answer: 2,
			explanation:
				'Phishing messages try to rush you. Going to the official site yourself is safer.'
		},
		{
			question:
				'You collected phone numbers from customers. What must you do before sending adverts?',
			options: [
				'Nothing, the numbers are yours',
				'Get their clear permission',
				'Share the list with a friend first'
			],
			answer: 1,
			explanation: 'Responsible use of data means asking for consent first.'
		}
	],
	'phase-2/module-5': [
		{
			question: 'What may happen if you start with solutions before you understand the problem?',
			options: [
				'You may solve the wrong problem',
				'You always save time',
				'You no longer need a team'
			],
			answer: 0,
			explanation: 'Time spent understanding the problem helps you work on the right thing.'
		},
		{
			question: 'What do you do during divergent thinking?',
			options: [
				'Choose the single best idea',
				'Criticise weak ideas',
				'Create many ideas without judging them'
			],
			answer: 2,
			explanation: 'Divergent thinking opens up options. Convergent thinking narrows them down.'
		},
		{
			question: 'Which is the best way to reframe "The internet is too slow"?',
			options: [
				'The internet company is terrible.',
				'In what ways might we study well with a slow connection?',
				'We should stop studying online.'
			],
			answer: 1,
			explanation: '"In what ways might we...?" turns a complaint into an open question.'
		},
		{
			question: 'Why do you ask "What\'s stopping you?"',
			options: [
				'To find the real barriers, including fears',
				'To blame someone',
				'To end the discussion'
			],
			answer: 0,
			explanation: 'It helps you separate real limits from barriers in your own mind.'
		}
	],
	'phase-2/module-6': [
		{
			question: 'What is the purpose of root cause analysis?',
			options: [
				'To describe the symptoms in detail',
				'To find the main reason a problem happens',
				'To find who is guilty'
			],
			answer: 1,
			explanation: 'If you fix only the symptom, the problem will probably come back.'
		},
		{
			question: 'How does the "5 Whys" method work?',
			options: [
				'You ask five different people one question',
				'You write five solutions',
				'You ask "Why?" again and again until you reach the root cause'
			],
			answer: 2,
			explanation: 'Each answer becomes the start of the next "Why?" question.'
		},
		{
			question: 'Which question examines an assumption?',
			options: ['How do we know that is true?', 'What time is the meeting?', 'Who is the leader?'],
			answer: 0,
			explanation: 'It asks for proof of something people may believe without checking.'
		},
		{
			question: 'Which of these is a psychological barrier?',
			options: ['No electricity', 'Fear of failing', 'A broken laptop'],
			answer: 1,
			explanation: 'It is inside your mind. The other two are physical limits.'
		}
	],
	'phase-2/module-7': [
		{
			question: 'Where does Human-Centered Design start?',
			options: ['With the technology', 'With the budget', 'With the people you are designing for'],
			answer: 2,
			explanation: 'You begin with what people need, then look at what is possible and affordable.'
		},
		{
			question: 'What does "feasibility" ask?',
			options: ['Can we actually build and run this?', 'Do people want this?', 'Is it beautiful?'],
			answer: 0,
			explanation: 'Desirability asks what people want. Viability asks if it can last financially.'
		},
		{
			question: 'How many groups or personas should one empathy map describe?',
			options: ['As many as possible', 'One', 'At least three'],
			answer: 1,
			explanation: 'Mixing groups, such as teachers and students, makes your insights unclear.'
		},
		{
			question: 'Why should you observe people as well as interview them?',
			options: [
				'Interviews are not allowed',
				'Observation is always faster',
				'What people say and what they do can be different'
			],
			answer: 2,
			explanation: 'Seeing people in their real setting shows things they may not mention.'
		}
	],
	'phase-2/module-8': [
		{
			question: 'What does the "E" in POEMS stand for?',
			options: ['Energy', 'Environments', 'Emails'],
			answer: 1,
			explanation: 'POEMS means People, Objects, Environments, Messages, and Services.'
		},
		{
			question: 'What happens in Photovoice?',
			options: [
				'Community members take photos and explain their own experiences',
				'Researchers take photos secretly',
				'A company sells photos'
			],
			answer: 0,
			explanation: 'It does research with people, not on them.'
		},
		{
			question: 'What is Affinity Diagramming used for?',
			options: [
				'Drawing a map of a village',
				'Choosing a team leader',
				'Grouping notes to find themes'
			],
			answer: 2,
			explanation: 'You put related sticky notes together until patterns appear.'
		},
		{
			question: 'Which sentence is an objective observation?',
			options: [
				'The students are lazy.',
				'Six students are sharing two computers.',
				'The room feels sad.'
			],
			answer: 1,
			explanation: 'It states what you can see and count, without judging.'
		}
	],
	'phase-2/module-9': [
		{
			question: 'What is a variable?',
			options: ['A named place to store data', 'A mistake in the code', 'A type of computer'],
			answer: 0,
			explanation: 'Think of it as a labeled bucket that holds a value.'
		},
		{
			question: "What type of data is 'Kigali' in Python?",
			options: ['Integer', 'Loop', 'String'],
			answer: 2,
			explanation: 'Text inside quotes is a string. Whole numbers are integers.'
		},
		{
			question:
				'What will this code print?\n\nage = 17\nif age >= 18:\n    print("Yes")\nelse:\n    print("No")',
			options: ['Yes', 'No', 'Nothing'],
			answer: 1,
			explanation: '17 is not greater than or equal to 18, so Python runs the else part.'
		},
		{
			question: 'When is a loop useful?',
			options: [
				'When you need to repeat an action many times',
				'When you want to store one name',
				'When you want to turn off the computer'
			],
			answer: 0,
			explanation: 'A loop repeats code, so you do not have to write it again and again.'
		}
	],
	'phase-3/module-10': [
		{
			question: 'Which formula adds up a group of numbers?',
			options: ['AVERAGE', 'SUM', 'VLOOKUP'],
			answer: 1,
			explanation: 'SUM adds. AVERAGE finds the mean, and VLOOKUP searches for a value.'
		},
		{
			question: 'What does an offline-first tool do when there is no internet?',
			options: [
				'It deletes your changes',
				'It stops working',
				'It saves your work on the device and syncs later'
			],
			answer: 2,
			explanation: 'Your changes wait on your device until the connection returns.'
		},
		{
			question: 'An AI tool creates a spreadsheet formula for you. What should you do next?',
			options: [
				'Test it and check the result',
				'Trust it because it is AI',
				'Delete the spreadsheet'
			],
			answer: 0,
			explanation: 'AI can make mistakes, so check its work with numbers you know.'
		},
		{
			question: 'You want to track items in a small shop. Which columns are most useful?',
			options: ['Favourite colour, weather, mood', 'Item, quantity, price', 'Only the shop name'],
			answer: 1,
			explanation: 'These columns let you calculate stock and total value.'
		}
	],
	'phase-3/module-11': [
		{
			question: 'What does a Python dictionary store?',
			options: ['Only numbers', 'Only one word', 'Pairs of keys and values'],
			answer: 2,
			explanation: "For example, in {'item': 'Lamp'}, 'item' is the key and 'Lamp' is the value."
		},
		{
			question: 'Why do programmers use functions?',
			options: [
				'To reuse code instead of writing it again',
				'To make the program longer',
				'To hide errors'
			],
			answer: 0,
			explanation: 'You write the steps once, then call the function whenever you need it.'
		},
		{
			question: 'In check_low_stock(inventory, 5), what is the 5?',
			options: [
				'The number of items in the list',
				'The stock limit given to the function',
				'The price of an item'
			],
			answer: 1,
			explanation: 'It is passed into the function as "limit".'
		},
		{
			question: 'Your program shows an error message. What is the best first step?',
			options: [
				'Delete all the code',
				'Close the computer',
				'Read the message to find where the problem is'
			],
			answer: 2,
			explanation: 'Error messages usually tell you the line and the type of problem.'
		}
	],
	'phase-3/module-12': [
		{
			question: 'What is low-context communication?',
			options: [
				'Clear and direct, with the meaning in the words',
				'Mostly silent',
				'Communication only between friends'
			],
			answer: 0,
			explanation:
				'In high-context communication, relationships and body language carry more of the meaning.'
		},
		{
			question: 'In a low power distance workplace, what do leaders usually expect?',
			options: [
				'That nobody asks questions',
				'That employees share ideas and take initiative',
				'That employees wait for every instruction'
			],
			answer: 1,
			explanation: 'Questions are seen as a sign that you are engaged.'
		},
		{
			question: 'What is the best way to use the 5:1 feedback idea?',
			options: [
				'Count every comment exactly',
				'Never correct anyone',
				'Give honest praise often, so correction is easier to accept'
			],
			answer: 2,
			explanation: 'It is a rule of thumb, not an exact formula.'
		},
		{
			question:
				'You are not sure you understood a colleague from another culture. What should you do?',
			options: [
				'Repeat what you understood and ask if it is correct',
				'Pretend that you understood',
				'Complain to the manager'
			],
			answer: 0,
			explanation: 'This is active listening. It finds misunderstandings early.'
		}
	],
	'phase-3/module-13': [
		{
			question: 'What is your personal brand?',
			options: [
				'The clothes you wear',
				'How you present your professional identity to others',
				'A company logo'
			],
			answer: 1,
			explanation: 'It shows people who you are and the value you bring.'
		},
		{
			question: 'Which is the strongest CV bullet point?',
			options: [
				'Used Excel.',
				'I am good with computers.',
				'Built a spreadsheet to track 40 library books and find late returns.'
			],
			answer: 2,
			explanation: 'It says what you did and why it was useful. Only write things that are true.'
		},
		{
			question: 'What does "autonomy" mean when you apply for a job?',
			options: ['You can take initiative', 'You refuse to work with others', 'You own a car'],
			answer: 0,
			explanation: 'Competence is having the skills. Relatedness is working well with people.'
		},
		{
			question: 'Why is it helpful to imagine your future self clearly?',
			options: [
				'It guarantees you a job',
				'It connects what you do today with your goals',
				'It replaces the need to study'
			],
			answer: 1,
			explanation: 'A clear picture of your future makes daily effort feel more meaningful.'
		}
	],
	'phase-3/module-14': [
		{
			question: 'You do not know the answer to a technical question. What should you do?',
			options: [
				'Invent an answer',
				'Stay silent',
				'Say so honestly, then explain how you would find the answer'
			],
			answer: 2,
			explanation: 'Honesty and a clear plan show that you can learn and solve problems.'
		},
		{
			question: 'How long should your interview pitch be?',
			options: ['About 60 seconds', 'About 10 minutes', 'Exactly 5 seconds'],
			answer: 0,
			explanation: 'It is a longer version of the 30-second pitch from Module 3.'
		},
		{
			question: 'Which of these is a discourse marker?',
			options: ['Laptop', 'For example', 'Rwanda'],
			answer: 1,
			explanation: 'Words like "because", "however" and "for example" connect your ideas.'
		},
		{
			question: 'In the Pixar Pitch, what do you share in the "Until finally..." part?',
			options: [
				'The normal daily routine',
				'The first introduction',
				'The result and what you learned'
			],
			answer: 2,
			explanation: 'It is the end of the story, where you share the outcome.'
		}
	],
	'phase-4/module-15': [
		{
			question: 'What does a transformational leader do?',
			options: [
				'Inspires and supports each team member',
				'Makes every decision alone',
				'Only checks that tasks are finished'
			],
			answer: 0,
			explanation: 'This style of leadership helps people feel motivated and creative.'
		},
		{
			question: 'In this lesson, what is the "Clockwork" of an organization?',
			options: [
				'The office clock',
				'Its plans, structure and goals',
				'The friendships between people'
			],
			answer: 1,
			explanation: 'The "Neuronal Network" is the relationships and trust between people.'
		},
		{
			question: 'Your team is afraid to share ideas. What is the best action?',
			options: [
				'Punish people who stay quiet',
				'Choose all the ideas yourself',
				'Thank people for ideas, even unusual ones'
			],
			answer: 2,
			explanation: 'A respectful response makes it safer to speak next time.'
		},
		{
			question: 'Which action shows low power distance?',
			options: [
				'Asking your team for their opinion before you decide',
				'Telling people not to question you',
				'Speaking only to senior staff'
			],
			answer: 0,
			explanation: 'Leaders with low power distance consult their teams and welcome questions.'
		}
	],
	'phase-4/module-16': [
		{
			question: 'What makes a team different from a group?',
			options: [
				'A team is always bigger',
				'Team members depend on each other and share a goal',
				'A team has no leader'
			],
			answer: 1,
			explanation: 'A group is only a collection of people.'
		},
		{
			question: 'In which stage do disagreements and frustration usually appear?',
			options: ['Forming', 'Performing', 'Storming'],
			answer: 2,
			explanation: 'The stages are Forming, Storming, Norming, and Performing.'
		},
		{
			question: 'What does Ubuntu teach?',
			options: ['I am because we are', 'Work alone to win', 'The leader is always right'],
			answer: 0,
			explanation: 'Ubuntu values the success of the community over personal ego.'
		},
		{
			question: 'What helps a team avoid confusion about who does what?',
			options: [
				'Letting everyone guess',
				'Discussing and agreeing on roles early',
				'Giving all the work to one person'
			],
			answer: 1,
			explanation: 'Clear roles are part of building shared understanding.'
		}
	],
	'phase-4/module-17': [
		{
			question:
				'Two teammates disagree about how to solve a technical problem. What type of conflict is this?',
			options: ['Goal conflict', 'Behavioral conflict', 'Cognitive conflict'],
			answer: 2,
			explanation: 'It is about ideas. Handled well, it can lead to better solutions.'
		},
		{
			question: 'How is collaboration different from compromise?',
			options: [
				'It looks for a solution that meets the needs of both sides',
				'One side gives up everything',
				'Both sides avoid the topic'
			],
			answer: 0,
			explanation: 'In a compromise, each side gives something up.'
		},
		{
			question: 'What does "Make It Safe" mean in a difficult conversation?',
			options: [
				'Lock the door',
				'Help people feel they can speak honestly',
				'Cancel the conversation'
			],
			answer: 1,
			explanation: 'When people feel safe, they share what they really think.'
		},
		{
			question: 'Which is a respectful Socratic question?',
			options: [
				'Why are you always wrong?',
				'Can we stop talking about this?',
				'Can you walk me through the reasons for your idea?'
			],
			answer: 2,
			explanation: 'It explores the idea without attacking the person.'
		}
	],
	'phase-4/module-18': [
		{
			question: 'What is an AI "hallucination"?',
			options: [
				'False information that the AI presents as true',
				'A computer virus',
				'A very slow answer'
			],
			answer: 0,
			explanation: 'AI can sound confident and still be wrong, so always check.'
		},
		{
			question: 'Why can AI be biased?',
			options: [
				'It has personal feelings',
				'It learns from human data that contains bias',
				'It is always offline'
			],
			answer: 1,
			explanation: 'If the data leaves out some communities, the answers may leave them out too.'
		},
		{
			question: 'What does "human in the loop" mean?',
			options: [
				'AI makes the final decision',
				'People stop using AI',
				'A person checks and decides before using the result'
			],
			answer: 2,
			explanation: 'You stay responsible for the work, even when AI helps.'
		},
		{
			question: 'Your school allows AI for language support. What is the honest way to use it?',
			options: [
				'Write your own ideas and say how you used AI',
				'Submit an AI essay as your own',
				'Use AI and hide it'
			],
			answer: 0,
			explanation: 'The main ideas must be yours, and you should be open about using AI.'
		}
	],
	'phase-4/module-19': [
		{
			question: 'What does PREP stand for?',
			options: [
				'Plan, Read, Edit, Print',
				'Point, Reason, Example, Point',
				'People, Research, Energy, Pitch'
			],
			answer: 1,
			explanation: 'You state your point, support it, then repeat it at the end.'
		},
		{
			question: 'Why should you use local examples in a presentation?',
			options: [
				'They make it longer',
				'They hide missing facts',
				'They help the audience understand and care'
			],
			answer: 2,
			explanation: 'People connect more easily with stories from their own world.'
		},
		{
			question: 'What can a short pause before an important point do?',
			options: ['Draw the audience in', 'Show that you forgot everything', 'End the presentation'],
			answer: 0,
			explanation: 'A pause tells listeners that something important is coming.'
		},
		{
			question:
				'Someone asks a difficult question after your presentation. What is the best response?',
			options: [
				'Ignore the person',
				'Stay calm and ask a question to understand their view',
				'Argue until they stop'
			],
			answer: 1,
			explanation: 'A respectful question can turn a challenge into a useful discussion.'
		}
	],
	'phase-4/module-20': [
		{
			question: 'What should you do first in your Capstone project?',
			options: [
				'Write as much code as possible',
				'Design a logo',
				'Understand a real problem in your community'
			],
			answer: 2,
			explanation: 'Fall in love with the problem before you choose a solution.'
		},
		{
			question: 'What is participatory design?',
			options: [
				'The people who will use the solution help to create it',
				'Only experts make decisions',
				'A design competition'
			],
			answer: 0,
			explanation: 'Users know their own needs best, so they are part of the process.'
		},
		{
			question: 'What does a Theory of Change explain?',
			options: [
				'How to change a computer password',
				'How and why your project will lead to the result you want',
				'How to replace a team member'
			],
			answer: 1,
			explanation:
				'It connects your activities to the change you hope to see, so you can measure it.'
		},
		{
			question:
				"In the lesson's code, what does entry.get('issue', 'Unknown') return if 'issue' is missing?",
			options: ['An error', 'The number 0', "'Unknown'"],
			answer: 2,
			explanation: 'The second value is a default. Python uses it when the key does not exist.'
		}
	]
};
