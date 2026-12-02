import french from './chatgpt-galerie-art.fr.mjs';

export default {
  slug: 'chatgpt-art-galleries', path: '/chatgpt-art-galleries/', language: 'en',
  category: 'Artificial intelligence', title: 'ChatGPT and art galleries.',
  description: 'How to use ChatGPT and ChatGPT Work in an art gallery: artwork inventory, collector correspondence, scheduled tasks and a daily briefing.',
  author: {name:'R.R Studio',role:'Design and technology for the art world',url:'/#studio',type:'Organization'},
  published: '2026-12-02', updated: '2026-12-02',
  translations: {fr:'/fr/chatgpt-galerie-art/',en:'/chatgpt-art-galleries/'},
  intro: [
    'You may already use ChatGPT to write emails, rework exhibition press releases, ask accounting questions or find the right words to set boundaries with an artist. You have found someone to think things through with, whether you need a legal perspective, help with art research, a look at the numbers or a sounding board.',
    'But ChatGPT can do more than advise you. You can give it a complete task: review your emails, find works in your inventory, create a document and prepare it to send.',
    'It can also run scheduled tasks: prepare a summary of your emails each morning, identify collectors to follow up with or track news about the artists you represent.',
    'Connected to your tools, ChatGPT can become a practical assistant for the day-to-day work of your gallery.'
  ],
  sections: [
    {type:'ModularSection',id:'connections',title:'Connect ChatGPT to your gallery’s tools',visual:'connections',label:'A connected workspace',paragraphs:[
      'ChatGPT can connect to applications such as Gmail and Google Drive to work with your emails and documents directly.',
      'You can ask it to find a conversation with a collector, consult an exhibition archive or bring together information from several files.',
      'Custom integrations can also connect it to your CRM, artwork inventory or gallery management software such as Artlogic, depending on the technical capabilities of each tool.',
      'You no longer have to copy and paste every piece of information into ChatGPT.'
    ],note:'Availability depends on your account. Inventory systems, CRMs and Artlogic require custom integrations and a compatibility check.',source:['apps','Connected apps']},
    {type:'ModularSection',id:'inventory',title:'Work with your artwork inventory in ChatGPT',visual:'inventory',label:'From data to a selection',paragraphs:[
      'With an Excel file or a connected database, you can ask questions about your inventory in ordinary language.'
    ],list:[
      'Which paintings are available between €5,000 and €15,000?',
      'Which works by this artist have not yet been sold?',
      'Which artwork records have missing information?',
      'Prepare a selection of five works for this collector.'
    ],after:['ChatGPT can also restructure your files, create tables and prepare documents from the data you already have.'],note:'An export reflects your inventory at the time it was created. Check prices and availability in your source system before sharing a selection.',source:['data','Analyse an Excel or CSV file']},
    {type:'ModularSection',id:'scheduled-tasks',title:'Automate your gallery’s everyday tasks',visual:'brief',label:'Recurring tasks',paragraphs:[
      'You can schedule tasks for ChatGPT to run automatically at a particular time or frequency.',
      'Imagine receiving an 8 am briefing each morning that includes:'
    ],list:[
      'Important emails received since the previous day.',
      'Collector enquiries that still need a reply.',
      'The day’s appointments and deadlines.',
      'News about the artists you represent.',
      'Upcoming institutional opportunities.'
    ],after:[
      'Once configured, the briefing can be prepared without you opening ChatGPT. A push or email notification can let you know it is ready; delivery of the complete briefing by email depends on your setup.',
      'The same approach can support a weekly art-market update, collector follow-ups or a sales report.'
    ],note:'Exact scheduling, accessible sources and notifications depend on your account. An action awaiting approval can pause a task.',source:['tasks','Scheduled tasks in ChatGPT']},
    {type:'ModularSection',id:'work',title:'ChatGPT Work: delegate a complete task',visual:'work',label:'Delegate an outcome',paragraphs:[
      'With ChatGPT Work, you ask for a result rather than just an answer. You define the goal and ChatGPT organises the steps needed to complete it.',
      'Take a collector you met at an art fair who asks for a selection of available paintings.',
      'You can give ChatGPT Work the following task:'
    ],quote:'Find my latest Gmail exchanges with this collector. Identify their preferences and budget. Search our inventory, select five available works and prepare a PDF with images, dimensions and prices. Draft the email that will accompany the selection.',after:[
      'ChatGPT can find the information, consult accessible files, produce the document and prepare the email draft without you carrying out every step yourself.',
      'You review the selection and approve what happens next.'
    ],note:'Available tools depend on your environment. Specify the sources it may use and require approval before anything is sent.',source:['work','Get started with ChatGPT Work']},
    {type:'ModularSection',id:'projects',title:'Build a working memory for your gallery',visual:'knowledge',label:'Projects built around your work',paragraphs:[
      'ChatGPT projects bring documents, conversations and instructions together in dedicated workspaces.',
      'You can create a project for each artist, exhibition or art fair, gathering biographies, texts, archives and useful background information.',
      'You can also define your writing preferences, vocabulary and approach to collector correspondence.',
      'ChatGPT can then work with context specific to your gallery, which you develop over time.'
    ],note:'Projects organise your sources; they are not an exhaustive or permanent memory.',source:['projects','Projects, files and instructions']},
    {type:'ModularSection',id:'data',title:'Keep control of your gallery’s data',visual:'permissions',label:'Clear access permissions',paragraphs:[
      'Connecting ChatGPT to your gallery means deciding which information it can access and which actions it may take.',
      'Collector information, confidential prices and sales histories need an appropriate setup: the right subscription, privacy settings, access rights and approval of sensitive actions.'
    ],note:'Limit access to the documents needed for the task. Review your account’s data controls and workspace policies.',source:['privacy','Data controls']},
    {type:'ArticleCTA',id:'get-started',title:'Bring AI into your gallery’s working day',paragraphs:[
      'You do not necessarily need new software to bring artificial intelligence into your work.',
      'R.R Studio helps galleries and art advisors set up ChatGPT, connect their applications and automate everyday tasks.',
      'Remotely or at your gallery, we start with the way you work to build a setup that fits your needs.'
    ],cta:{text:'Let’s talk about how you work.',href:'/contact/'}}
  ],
  sources: french.sources,
  related: [
    ['Artwork inventory cleanup and migration','/art-inventory-migration/'],
    ['Practical tools for gallery work','/#products'],
    ['Our approach','/approach/']
  ]
};
