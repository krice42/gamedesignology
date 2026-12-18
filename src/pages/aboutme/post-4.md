---
#This is contained in the frontmatter astro prop
layout: "../../layouts/TutorialPostLayout.astro"
title: Wizard Dungeon
date: 2026-07-01
author: Kory Rice
image: { src: "/images/wizard_dungeon_cover.png", alt: "Wizard Dungeon title art: pixel-art wizards casting spells in an isometric dungeon", position: "right" }
# For SEO
description: Kory Rice's work as a programmer on Wizard Dungeon, covering save data, settings persistence and playtesting support.
draft: false
# Position on the About Me page (1 = first)
order: 1
category: ARPG
---

## Programmer

### 6/1/2026 to 7/1/2026 (1 mos)

[Give the game a play on itch.io!](https://tonyhork.itch.io/wizard-dungeon)

Wizard Dungeon is an old school action RPG inspired by Diablo 1 and 2, with a unique pixel art style inspired by NES and Gameboy aesthetics. The gameplay includes fighting hordes of monsters in dungeons as a Glacial Sorceress or an Ashari Tempest. Level up your character to gain stats and skill points to spend in your class skill trees, loot items with random stats, manage your inventory, upgrade items with enchanting, fight through dungeons and enemies that scale in difficulty, add affixes to dungeons to increase the risk and the rewards, defeat fun boss encounters that test your skill and power!

Wizard Dungeon was made by a close friend and fantastic developer [Chris Justo](https://www.linkedin.com/in/chris-justo-93a86a169/) who used to work with me at Intrepid Studios on Ashes of Creation. Chris was preparing to interview at Blizzard for a position on the Diablo team and did what any normal person would do, decided to make an entire ARPG inspired by Diablo on his own. The game's design, programming, art, animations and vfx are entirely done by Chris with the exception of some code support by myself and the music which was done by his sister Beatrice.

After spending about 6 years working on Ashes of Creation which was developed using Unreal Engine, Chris wanted to learn a new game engine, so Wizard Dungeon was developed using Godot.

Chris and I had been chatting about his progress on Wizard Dungeon while I streamed myself playtesting his latest build. We discussed some of the game's designs and core loops, what he was hoping to get out of the process and how he was planning to make it all happen in a reasonable amount of time all while on the hunt for a new job. We fiddled around with reproducing a combat bug for a bit together and it required restarting the game frequently to set it up. We joked about getting jump scared by the volume of the placeholder music and he mentioned he wished the settings would save so he wouldn't have to fiddle with it each time. This is where I offered to see if I could help out.

I hadn't made anything with Godot myself and was interested in learning the engine and the scripting language. We got the project set up with Git and I went off to start my first task. After watching some videos on Godot basics, reading some documentation and watching some tutorials on save data and persistence in Godot I implemented a settings_manager.gd script that created an ini file to store the settings and implemented some functions to set and save values like the music volume, fullscreen/windowed and keybindings.

<figure class="code-figure">
  <img src="/images/wizard_dungeon_settings_manager.webp" width="1026" height="1815" loading="lazy" alt="Diff of the new settings_manager.gd script: default audio and video values, writing them to user://settings.ini on first run or loading the file otherwise, and functions to save and load the audio and video settings">
  <figcaption>settings_manager.gd</figcaption>
</figure>

Then I dug around in the UI_Settings.gd script that Chris had made to handle his UI settings menu and added the functions I created to persist those values.

<figure class="code-figure">
  <img src="/images/wizard_dungeon_ui_settings.webp" width="1036" height="1816" loading="lazy" alt="Diff of UI_Settings.gd: the settings menu loads the saved values into its checkboxes and volume sliders, and saves each change through SettingsManager">
  <figcaption>UI_Settings.gd</figcaption>
</figure>

Easy breezy!

Outside of the settings persistence task, I fixed a small ability bug where the hitbox radius didn't match the animation art and a UI bug with some text in the ability description didn't match the ability name.

<figure class="post-figure">
  <img src="/images/wizard_dungeon_honest_work.webp" width="1200" height="762" loading="lazy" alt="Meme of a smiling farmer in overalls standing in a field, captioned: It ain't much, but it's honest work">
</figure>

What a nice way to get comfortable with Godot and an awesome opportunity to work on a game with Chris again!
