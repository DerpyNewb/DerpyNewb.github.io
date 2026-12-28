export const MODS_PAGE = {
  "title": "Total War: WARHAMMER III mods",
  "tagline": "Eight mods by Yohann Mar Gayao, for campaigns and battles.",
  "steam": "https://steamcommunity.com/id/d3rpyn3wb/myworkshopfiles/?appid=1142710",
  "workshop": { "items": 69, "subs": 444060 },
  "tested": {
    "heading": "Tested outside the game",
    "text": "Campaign scripts run inside a closed game. There's no test runner, and an error inside a listener gets dropped without a single log line. So the checks run outside it: most of these mods are generated from Python, and their Lua runs under Lua 5.1 against a stubbed campaign before it ships.",
    "facts": "Source and tools only. None of the repos include the game's art."
  },
  "status": "Statuses and Steam subscriptions as of 28 December 2026.",
  "mods": [
    {
      "id": "grand-trade-exchange",
      "name": "The Grand Trade Exchange",
      "subs": 4717,
      "say": "A commodities market and stock exchange for the Chaos Dwarfs. The game prices all 17 trade goods at a flat 50. Here each one moves with who makes it, who's at war and what the player keeps buying, and on top of that sit faction shares, standing orders, contracts, funds and bonds.",
      "facts": "Python generators, Lua 5.1, .twui.xml UI · 10 DB tables, 1,643 rows, 5,402 text strings",
      "ledger": [
        {
          "done": true,
          "label": "Checked",
          "text": "The shipped Lua runs through 20 harnesses and 87 groups of checks, including one that the Python price model and the Lua agree."
        }
      ],
      "links": [
        [
          "Source on GitHub",
          "https://github.com/DerpyNewb/Grand-Trade-Exchange"
        ],
        [
          "Steam Workshop page",
          "https://steamcommunity.com/sharedfiles/filedetails/?id=3798516851"
        ]
      ]
    },
    {
      "id": "iron-court",
      "name": "The Iron Court",
      "subs": 1752,
      "say": "Gives the Chaos Dwarfs a court. Lords and heroes belong to parties, you seat them in fourteen offices and as governors, and every seat moves a party's share of the court and its loyalty. Let a party's loyalty run out and it secedes, taking provinces and lords to war under its own name.",
      "facts": "Python generators, Lua 5.1, .twui.xml UI · courts for Chaos Dwarf and Dwarf factions",
      "ledger": [
        {
          "done": true,
          "label": "Checked",
          "text": "Playable, and tested live in Chaos Dwarf campaigns. A Lua harness runs the model, parties and panel against a stubbed campaign, plus a mutation runner. On the Steam Workshop since 2 November."
        }
      ],
      "links": [
        [
          "Source on GitHub",
          "https://github.com/DerpyNewb/derpy-iron-court"
        ],
        [
          "Steam Workshop page",
          "https://steamcommunity.com/sharedfiles/filedetails/?id=3832328087"
        ]
      ]
    },
    {
      "id": "great-guilds",
      "name": "The Great Guilds",
      "subs": 2947,
      "say": "Seven guilds, and every faction of your race earns reputation with them just by playing: trading, fighting, researching, building. Favour buys services, bounties turn into real missions, and the AI factions of your race compete to lead each guild. Twelve races take part, each with its own guild names and services.",
      "facts": "Python generators, Lua 5.1 · 104 services across the twelve races",
      "ledger": [
        {
          "done": true,
          "label": "Checked",
          "text": "Playable, and tested live in Chaos Dwarf, Empire, Tomb Kings and Norsca campaigns. A mutation script breaks the rules 328 ways, and a harness has to catch every one."
        },
        {
          "done": false,
          "label": "Not yet",
          "text": "The Warriors of Chaos version hasn't been tested in game, and no campaign has been played on two machines."
        }
      ],
      "links": [
        [
          "Source on GitHub",
          "https://github.com/DerpyNewb/derpy-great-guilds"
        ],
        [
          "Steam Workshop page",
          "https://steamcommunity.com/sharedfiles/filedetails/?id=3815248936"
        ]
      ]
    },
    {
      "id": "house-ancillaries",
      "name": "Chaos Dwarf House Ancillaries",
      "subs": 4073,
      "say": "430 pieces of equipment for the Chaos Dwarf houses, and four ways to earn them: commission rites, a binding gamble, battle spoils and a conquered house's vault. 30 battle abilities were written for it rather than borrowed from the base game.",
      "facts": "All generated from Python · 30 DB tables, 2,636 rows, 1,350 text strings",
      "ledger": [
        {
          "done": true,
          "label": "Checked",
          "text": "Read back from 2,027 of the game's own script logs: every commission that reached its due turn delivered."
        },
        {
          "done": false,
          "label": "Not yet",
          "text": "The spoils route checked 163 won battles and never met one of its fourteen houses, so nobody has seen its dice roll yet."
        }
      ],
      "links": [
        [
          "Source on GitHub",
          "https://github.com/DerpyNewb/Chaos-Dwarf-House-Ancillaries"
        ],
        [
          "Steam Workshop page",
          "https://steamcommunity.com/sharedfiles/filedetails/?id=3791479740"
        ]
      ]
    },
    {
      "id": "third-person-battles",
      "name": "Third-Person Battles",
      "subs": 55800,
      "say": "Play one unit of a battle from behind, like an action game. F2 takes a unit, WASD walks it, the mouse swings and shoots, and a hotbar casts its abilities. F2 again hands it back.",
      "facts": "Lua 5.1, memreader Plus · every memory address lives in one file, so a game patch that moves one turns off only the feature behind it",
      "ledger": [
        {
          "done": true,
          "label": "Checked",
          "text": "A harness loads the real modules against a stubbed battle and presses keys frame by frame: 773 tests. A two-machine simulation adds 49 more. Out as a beta on the Steam Workshop."
        },
        {
          "done": false,
          "label": "Not yet",
          "text": "Players have run multiplayer on two machines since 23 October, but it hasn't been tested that way here."
        }
      ],
      "links": [
        [
          "Source on GitHub",
          "https://github.com/DerpyNewb/derpy-third-person-battles"
        ],
        [
          "Steam Workshop page",
          "https://steamcommunity.com/sharedfiles/filedetails/?id=3822187184"
        ]
      ]
    },
    {
      "id": "artillery-on-walls",
      "name": "Artillery on Walls",
      "subs": 19072,
      "say": "Puts artillery on settlement walls in siege battles. Select a battery and right-click a wall section, as you would with infantry, and the guns climb the stairs, take the wall slots and fire from the walkway. 50 of the base game's units can go up, and 8 more, whose guns are drawn by animals, fire from the middle of the walkway. It switches itself off in multiplayer and on any game build it wasn't written for.",
      "facts": "Lua 5.1, memreader Plus, a Python generator · 21 small machine-code patches to the running game",
      "ledger": [
        {
          "done": true,
          "label": "Checked",
          "text": "Every patch was measured in the running game. An x64 emulator runs each one through every path, and the generator breaks the assembly 47 ways and fails if any broken patch still passes. On the Steam Workshop."
        },
        {
          "done": false,
          "label": "Not yet",
          "text": "A cannon won't fire almost straight along its own wall. The AI is allowed to use walls, but in both tests it kept its guns on the ground."
        }
      ],
      "links": [
        [
          "Source on GitHub",
          "https://github.com/DerpyNewb/derpy-artillery-on-walls"
        ],
        [
          "Steam Workshop page",
          "https://steamcommunity.com/sharedfiles/filedetails/?id=3837212899"
        ]
      ]
    },
    {
      "id": "hashut-legendary-lords",
      "name": "Hashut's Legendary Lords: the tools",
      "subs": 16390,
      "say": "The build and audit tools behind a Chaos Dwarf mod that gives each house its own legendary lords, a fifth tier for the Tower of Zharr, a naval horde, and 46 alternative victory routes across 13 houses. The repo holds the tools; the mod itself is on the Workshop.",
      "facts": "41 Python tools, about 19,000 lines · the mod: 152 DB tables, 77 Lua scripts",
      "ledger": [
        {
          "done": true,
          "label": "Checked",
          "text": "The generated victory-route script runs under Lua 5.1.5 against a stubbed campaign, and 13 mutants each break one line of it and have to be caught."
        }
      ],
      "links": [
        [
          "Source on GitHub",
          "https://github.com/DerpyNewb/derpy-hashut-legendary-lords"
        ],
        [
          "Steam Workshop page",
          "https://steamcommunity.com/sharedfiles/filedetails/?id=3432966208"
        ]
      ]
    },
    {
      "id": "resource-overhaul",
      "name": "Derpy Resource Overhaul",
      "subs": 5144,
      "say": "41 new trade goods, each made by the buildings the lore says would make it, and only where the lore puts it. A jungle port lands rum and pearls, and a Dwarf hold digs gromril. It needs no map edit or new start position.",
      "facts": "Python generator · extra packs for Immortal Empires Expanded and the Old World campaign",
      "ledger": [
        {
          "done": true,
          "label": "Checked",
          "text": "Tested in Immortal Empires and Immortal Empires Expanded campaigns over a live connection to the running game, where a Salted Fish surplus traded in a vanilla trade agreement. On the Steam Workshop, with both extra packs."
        },
        {
          "done": false,
          "label": "Not yet",
          "text": "It hasn't been tested in the Old World or Realm of Chaos campaigns with the trade roads, or in multiplayer on two machines."
        }
      ],
      "links": [
        [
          "Source on GitHub",
          "https://github.com/DerpyNewb/derpy-resource-overhaul"
        ],
        [
          "Steam Workshop page",
          "https://steamcommunity.com/sharedfiles/filedetails/?id=3833299348"
        ]
      ]
    }
  ]
};
