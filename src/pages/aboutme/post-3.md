---
#This is contained in the frontmatter astro prop
layout: "../../layouts/TutorialPostLayout.astro"
title: Lord of the Rings Online
date: 2019-07-20
author: Kory Rice
image: { src: "/images/lotro_cover.png", alt: "The Lord of the Rings Online logo" }
# Large header image on this page (the card above keeps `image`).
# position: which part to keep when cropping to the header shape
banner: { src: "/images/lotro_banner.webp", alt: "A shield-maiden drives her sword into an armored, crowned wraith as a halfling strikes from below, amid a battlefield", position: "top" }
# For SEO
description: "Kory Rice's time as a Lord of the Rings Online game master at Daybreak Games: taking over support from Turbine, fighting gold spam and building tools for the team."
draft: false
# Position on the About Me page (1 = first)
order: 3
category: MMORPG
---

## Game Master

### Jan 2016 to July 2019 (3 yr 7 months)

[Lord of the Rings Online](https://www.lotro.com/home) is a Free-To-Play MMORPG set in J.R.R. Tolkien's legendary Middle-earth. Players can choose from a vast array of races, classes, and professions, plus earn countless titles, skills, and traits, direct from the stories of Middle-earth. Originally launched in 2007, LOTRO has withstood the test of time and continues to deliver content and features beloved by fans. I am honored to be a part of the game's legacy as an in-game customer support game master from 2016 to 2019. For any adventurers that may have wandered here from the verdant fields of the Shire, GM Maji would be happy to host a second breakfast in your honor!

### My Big Break

So how did I join the fellowship? Well, in 2016 I was attending Coleman University working on my Bachelors in Game Development and Design and my teacher Tommy Mitchell suggested that I apply to the role at Daybreak Games. Tommy had worked for Sony for some time and said that he might have some connections there to help get a student in for an interview. Thanks to Tommy and some luck I was hired and began my training. A full time job while going to school full time, it had been quite some time since I had done that!

### Cue The Rocky Training Montage

The training process was an awesome and challenging experience! Daybreak had just purchased the publishing rights of Lord of the Rings Online and Dungeons & Dragons Online from Turbine and myself and a handful of others were hired to learn how Turbine's team handled customer support and take over their responsibilities as soon as possible to be handled at Daybreak in San Diego. Michelle, Jack and Valentine from Turbine flew out to San Diego to train us in person for the first few weeks and to this day I remain extremely impressed with how great of a job they did and how much effort they put into supporting all of the new trainees with what would turn out to be quite a herculean feat! I didn't know it when I started but I would be supporting both LOTRO and DDO!

Once we started to dive into training, reality really started to set in for me on what I was in for. LOTRO released in 2007 and DDO in 2006, each game boasting a massive list of features and about 10 years of content! I had so much to learn about these games before I could really do my job. Live service games like MMOs also have massive toolsets to aid players in game and outside of the game with their accounts! Being a lifelong fan of MMOs which was a driving factor for my decision to pursue game development as a career, I was excited to see behind the curtain and learn what it takes to run a live service game, it was time to dive in!

The Turbine team had put together a fantastic training program for us but the one part that ended up making a massive positive impact on me both in my ability to excel at the job and my development as a game designer was their suggestion to just play the games. As a starry-eyed game developer in training getting their first shot in the industry, I took this suggestion extremely seriously and fully immersed myself in both LOTRO and DDO. At first we had a few hours of each shift to play the game but I found myself using nearly all my free time outside of school and work to live in the worlds the Turbine developers and their community of players had created. I cannot stress enough how much playing the games helped me quickly improve at my job. I still feel strongly that this is the single most important thing you can do as a game designer, you have to play the game! If you don't play the game you are making, then why should anyone else? This is my credo and a rule I live by as a game designer!

### Key Contributions

Over the nearly 4 years on the team I earned a reputation internally and in the LOTRO player community for strong communication skills and deep knowledge of the game and its tools. Players were happy with better and faster customer service and the powers that be could count on our team running like a well oiled machine. It was a blast developing relationships with our players and earning their trust by showing them we cared and had their best interests in mind.

One of the things that I decided to champion was trying to improve both our players' and the customer service team's experience with gold selling and their extremely disruptive "marketing" techniques.

<figure class="post-figure">
  <img src="/images/lotro_gold_spam.webp" width="584" height="872" loading="lazy" alt="LOTRO chat window flooded with the same gold seller advertisement repeated over and over in World chat, while players complain that the spammer is getting past their ignore lists and has been spamming for more than two hours">
</figure>

One of the challenges of being a free to play game is that there is an extremely low barrier to entry when it comes to creating new accounts. With no safeguards, there is little we could do when a gold selling operation would make hundreds of characters and spam our players with gold selling messages in general chat every few hours all day every day. This was extremely exhausting both for our players and for the customer service team. The gold spam was so disruptive to chat that we would receive hundreds and sometimes thousands of report tickets begging us to ban the accounts and stop the spam. It took our team a significant amount of time to handle banning the accounts and clearing our ticket queue of all the tickets related to the spam so that we could continue helping our players. The amount of time the support team was spending and the negative effects on our players was ultimately costing the company a very significant amount of money. It took some time to run it up the chain but once my manager and I had some hard data on how much money we were throwing in the garbage we got some support. Together we developed some clever features that ultimately won us some extremely hard fought battles in the great gold spam war. I plan to write a full article over in the Game Design section of the site on what we ended up doing.

Another thing I did was create templates for repeat issues to help resolve them faster for players. We were already doing this for simple things like bulk responses to gold spam reports. We could select from a dropdown in our tool a "Thank you for your gold spam report..." option and fire them away in bulk to like reports. It saved a ton of time but we really only used it for extreme cases like the gold spam. I started to make my own library of repeat responses and shared them with my manager who then got us some developer support to make it so we could add them to our support tool easily. These templates saved all of us a ton of time and ended up helping our team all stay on the same page when it came to repeat issues. It also ended up giving us valuable data on player sentiment and frequency of specific issues.

A large part of our job required us to go into game and use a GM command panel and commands in chat to resolve issues for our players. Oftentimes it took a bunch of commands in a certain sequence to resolve something which was tedious and very error prone. Much like the response templates, I ended up making myself a large document with all my frequently used batch commands. After sharing them with my manager and talking to a tools engineer, I was able to code up a tool for the team that allowed us to paste batches of commands into the GM panel or via a text file. We could save them in the GM panel which over time resulted in a huge library of one button fixes to complex issues that previously took a significant amount of time. This felt good!

Because our customer support team was in San Diego at Daybreak and all of the other teams and employees were in Boston at Turbine we definitely started out with some communication challenges. We couldn't walk down the hall and ask a designer if what a player reported was a bug or if it was working as intended and at the time we couldn't even do so virtually. A specific moment that stands out to me and sort of a tipping point for improvement in this area was when the Mordor expansion launched in July 2017. The customer support team basically had no knowledge that the expansion was about to launch, I only personally knew because I played the game and was excited to play it. I was asking questions leading up to the launch, would we get to playtest? Would we get a heads up on known issues? Would we get a list of new commands we would need to know? Unfortunately the answer to all of these questions ended up being no and supporting the launch ended up extremely chaotic and challenging. We essentially had to support players through issues related to something we knew less about than they did. This was upsetting to everyone involved and resulted in some sweeping changes to how we distribute information and prepare for all of our releases from hotfixes and patches to entire expansions.

### Valuable Lessons Learned

How to communicate with players. Players are passionate and oftentimes this is because of how much they care, sometimes you might need to filter through their feelings to find the core meaning.

Outside factors like gold spam can have massive negative effects on your game and your players. Plan ahead the best you can and do not ignore these problems when you have them.

Interdepartmental communication is extremely important for your game, your players and your work relationships.

Good tools are force multipliers. Ask for tools early, iterate often and everyone benefits.

Play the game!
