import React, { useState, useEffect, useRef } from "react";

// ═══ COLORS & FONT ═══
const C={bg:"#0f0f1e",surface:"#181830",surfL:"#242448",accent:"#58cc02",gold:"#ffc800",blue:"#1cb0f6",purple:"#ce82ff",red:"#ff4b4b",orange:"#ff9600",text:"#eeeef5",dim:"#8888aa",muted:"#555570",bdr:"rgba(255,255,255,0.06)"};
const font="'DM Sans','Segoe UI',system-ui,sans-serif";
const mono="'JetBrains Mono','Fira Code',monospace";
const rng=a=>a[Math.floor(Math.random()*a.length)];
const CB="```";

// ═══ LANGUAGES ═══
const LN={da:{f:"🇩🇰",n:"Dansk"},en:{f:"🇬🇧",n:"English"},es:{f:"🇪🇸",n:"Español"},fr:{f:"🇫🇷",n:"Français"},de:{f:"🇩🇪",n:"Deutsch"},pt:{f:"🇧🇷",n:"Português"},ja:{f:"🇯🇵",n:"日本語"},ko:{f:"🇰🇷",n:"한국어"},zh:{f:"🇨🇳",n:"中文"},ru:{f:"🇷🇺",n:"Русский"},tr:{f:"🇹🇷",n:"Türkçe"},sv:{f:"🇸🇪",n:"Svenska"},no:{f:"🇳🇴",n:"Norsk"},pl:{f:"🇵🇱",n:"Polski"},it:{f:"🇮🇹",n:"Italiano"},nl:{f:"🇳🇱",n:"Nederlands"},hi:{f:"🇮🇳",n:"हिन्दी"},ar:{f:"🇸🇦",n:"العربية"},th:{f:"🇹🇭",n:"ไทย"}};

// ═══ AVATARS ═══
const AVATARS=["🦊","🐱","🐶","🐼","🐸","🦁","🐯","🐨","🐵","🦄","🐲","🦖","🐙","🦉","🐺","🦝"];

// ═══ ACHIEVEMENTS ═══
const ACHIEVEMENTS=[
  {id:"first_lesson",name:"Første skridt",desc:"Klar din første lektion",icon:"🎯",check:d=>d.done.size>=1},
  {id:"five_lessons",name:"Godt i gang",desc:"Klar 5 lektioner",icon:"⭐",check:d=>d.done.size>=5},
  {id:"ten_lessons",name:"Dedikeret",desc:"Klar 10 lektioner",icon:"🔥",check:d=>d.done.size>=10},
  {id:"first_code",name:"Første kode",desc:"Skriv din første kode-opgave",icon:"💻",check:d=>d.codeCount>=1},
  {id:"ten_codes",name:"Programmør",desc:"Skriv 10 kode-opgaver",icon:"👨‍💻",check:d=>d.codeCount>=10},
  {id:"xp_100",name:"100 XP",desc:"Saml 100 XP",icon:"⚡",check:d=>d.xp>=100},
  {id:"xp_500",name:"500 XP",desc:"Saml 500 XP",icon:"💎",check:d=>d.xp>=500},
  {id:"xp_1000",name:"1000 XP",desc:"Saml 1000 XP",icon:"👑",check:d=>d.xp>=1000},
  {id:"streak_3",name:"3-dages streak",desc:"Log ind 3 dage i træk",icon:"🔥",check:d=>d.streak>=3},
  {id:"streak_7",name:"Uge-warrior",desc:"Log ind 7 dage i træk",icon:"⚡",check:d=>d.streak>=7},
  {id:"ai_island",name:"AI-elev",desc:"Brug AI Teacher",icon:"🤖",check:d=>d.aiIslandsCompleted>=1},
  {id:"complete_world",name:"Verden-erobrer",desc:"Gennemfør en hel verden",icon:"🌍",check:d=>d.worldsCompleted>=1},
];

// ═══ LEVELS ═══
const getLevel=xp=>Math.floor(xp/100)+1;
const xpForLevel=lv=>(lv-1)*100;
const xpForNextLevel=lv=>lv*100;
const LEVEL_TITLES=["Newbie","Beginner","Apprentice","Coder","Developer","Scripter","Expert","Master","Guru","Legend","Myth"];
const getLevelTitle=lv=>LEVEL_TITLES[Math.min(lv-1,LEVEL_TITLES.length-1)];

// ═══ WORLDS ═══
const WORLDS=[
  {name:"Beginner Island",icon:"🏝️",color:"#58cc02",bg:"linear-gradient(135deg,#0d2e12,#1a4a20)",desc:"Start din rejse"},
  {name:"Code Canyon",icon:"🏜️",color:"#1cb0f6",bg:"linear-gradient(135deg,#0d1e35,#1a3a58)",desc:"Dyk dybere i Luau"},
  {name:"Function Forest",icon:"🌲",color:"#ff9600",bg:"linear-gradient(135deg,#352a0d,#584a1a)",desc:"Mestrer funktioner"},
  {name:"Event Ocean",icon:"🌊",color:"#ce82ff",bg:"linear-gradient(135deg,#250d35,#4a1a58)",desc:"Events & netværk"},
  {name:"System Summit",icon:"🏔️",color:"#ff4b4b",bg:"linear-gradient(135deg,#350d0d,#581a1a)",desc:"Byg rigtige systemer"},
  {name:"Master Tower",icon:"🏰",color:"#ffc800",bg:"linear-gradient(135deg,#35320d,#58551a)",desc:"Bliv Roblox-pro"},
];

// ═══ LESSON DATA ═══
const W=[
  // WORLD 1 - Beginner Island
  [
    {t:"Variables",i:"📦",d:"Gem data",ls:[
      {t:"Din Første Variabel",xp:15,st:[
        {k:"i",c:"**🎯 Hvad vi lærer**\n\nI denne lektion lærer du at lave din første **variabel** i Luau. Når du er færdig, kan du gemme data som point, navne og liv.\n\n**📦 Hvad er en variabel?**\n\nForestil dig en kasse med et label. På labelet skriver du et navn. Inde i kassen putter du en værdi. Senere kan du åbne kassen og se hvad der er i den.\n\n"+CB+"\nlocal pointstand = 100\n"+CB+"\n\n1. **`local`** er et keyword som siger: 'Lav en ny variabel'\n2. **`pointstand`** er navnet på kassen\n3. **`= 100`** betyder 'put 100 ind i kassen'"},
        {k:"i",c:"**📦 Regler for navne**\n\n**✅ Lovlige navne:**\n"+CB+"\nlocal speed = 16\nlocal playerName = \"Alex\"\nlocal health100 = 100\nlocal _private = true\n"+CB+"\n\n**❌ Ikke lovlige:**\n"+CB+"\nlocal 2fast = 10        -- starter med tal\nlocal player name = 1   -- mellemrum\nlocal local = 5         -- er et keyword\n"+CB+"\n\n**💡 Pro tip: camelCase**\n- `playerName` ✅ (ikke `playername`)\n- `maxHealth` ✅\n- `isGameOver` ✅"},
        {k:"i",c:"**🎨 4 datatyper**\n\n**1. Numbers** - tal\n"+CB+"\nlocal speed = 16\nlocal health = 99.5\nlocal temp = -10\n"+CB+"\n\n**2. Strings** - tekst i `\"`\n"+CB+"\nlocal name = \"Alex\"\nlocal msg = 'Hej!'\n"+CB+"\n\n**3. Booleans** - true/false\n"+CB+"\nlocal alive = true\nlocal won = false\n"+CB+"\n\n**4. nil** - ingenting\n"+CB+"\nlocal empty = nil\n"+CB+"\n\n**🔍 Tjek typen:**\n"+CB+"\nprint(type(16))       -- \"number\"\nprint(type(\"hi\"))     -- \"string\"\nprint(type(true))     -- \"boolean\"\n"+CB},
        {k:"i",c:"**🖨️ print() - se dine data**\n\n"+CB+"\nlocal name = \"Alex\"\nprint(name)           -- Output: Alex\n\nlocal hp = 100\nprint(hp)             -- Output: 100\n\nprint(name, hp)       -- Output: Alex  100\nprint(\"HP:\", hp)      -- Output: HP: 100\n"+CB+"\n\n**💡 Hvorfor?**\n\nNår kode ikke virker, brug `print()` til at debugge:\n"+CB+"\nlocal score = 10\nprint(\"Før:\", score)\nscore = score + 5\nprint(\"Efter:\", score)\n-- Før: 10\n-- Efter: 15\n"+CB},
        {k:"i",c:"**🔄 Ændre variabler**\n\n"+CB+"\nlocal score = 0       -- LAV ny\nprint(score)          -- 0\n\nscore = 10            -- ÆNDRE\nprint(score)          -- 10\n\nscore = score + 5     -- += 5\nprint(score)          -- 15\n"+CB+"\n\n**⚠️ Vigtigt:**\n- Første gang: `local score = 0`\n- Senere: `score = 10` (ingen `local`)\n\n**⚡ Genveje:**\n"+CB+"\nscore += 5    -- score = score + 5\nscore -= 3    -- score = score - 3\nscore *= 2    -- score = score * 2\nscore /= 4    -- score = score / 4\n"+CB},
        {k:"m",q:"Hvilket keyword laver en ny variabel?",o:["var","let","local","create"],a:2},
        {k:"m",q:"Hvad er typen af `\"Hello\"`?",o:["number","boolean","string","nil"],a:2},
        {k:"m",q:"Hvad printer:\nlocal x = 5\nx = x + 3\nprint(x)",o:["5","3","8","x+3"],a:2},
        {k:"m",q:"Hvilket navn er IKKE tilladt?",o:["playerName","_score","2fast","maxHP"],a:2},
        {k:"f",p:"Lav en variabel 'score' med 100:",t:"___ score = 100",a:"local"},
        {k:"f",p:"Genvej for score=score+5:",t:"score ___ 5",a:"+="},
        {k:"c",task:"Lav 'speed' = 16 og print den.",s:"",sol:"local speed = 16\nprint(speed)",h:"local speed = 16 og derefter print(speed)"},
      ]},
      {t:"Strings (Tekst)",xp:15,st:[
        {k:"i",c:"**📝 Hvad er en string?**\n\nEn **string** er tekst. Sæt altid tekst i `\"` eller `'`:\n\n"+CB+"\nlocal name = \"Alex\"\nlocal msg = 'Hej verden!'\nlocal empty = \"\"\n"+CB+"\n\n**⚡ Vigtigt:** Uden anførselstegn tror Luau du mener en variabel:\n"+CB+"\nlocal name = Alex      -- ❌ fejl!\nlocal name = \"Alex\"    -- ✅ korrekt\n"+CB},
        {k:"i",c:"**🔗 Sæt strings sammen**\n\nBrug `..` (to prikker) til at kombinere strings:\n\n"+CB+"\nlocal first = \"Alex\"\nlocal last = \"Jensen\"\nlocal full = first .. \" \" .. last\nprint(full)   -- Alex Jensen\n"+CB+"\n\n`\" \"` er vigtig - ellers bliver det \"AlexJensen\"!\n\n**🔢 Tal + tekst:**\n"+CB+"\nlocal score = 100\nprint(\"Du har \" .. score .. \" point\")\n-- Du har 100 point\n"+CB},
        {k:"i",c:"**🛠️ String-funktioner**\n\n"+CB+"\nlocal s = \"Hello World\"\n\n-- Længde\nprint(#s)                -- 11\nprint(string.len(s))     -- 11\n\n-- Store/små bogstaver\nprint(string.upper(s))   -- HELLO WORLD\nprint(string.lower(s))   -- hello world\n\n-- Udtræk del\nprint(string.sub(s, 1, 5))  -- Hello\nprint(string.sub(s, 7))     -- World\n"+CB+"\n\n**🎨 String interpolation (Luau special):**\n"+CB+"\nlocal name = \"Alex\"\nlocal age = 15\nprint(`Hej {name}, du er {age}`)\n-- Hej Alex, du er 15\n"+CB},
        {k:"m",q:"Hvordan kombinerer man strings?",o:["+","..","&","concat"],a:1},
        {k:"m",q:"Hvad returnerer #\"hello\"?",o:["\"hello\"","5","4","nil"],a:1},
        {k:"f",p:"Kombiner strings:",t:"\"Hej \" ___ \" du\"",a:".."},
        {k:"f",p:"Gør alt store bogstaver:",t:"string.___(\"hej\")",a:"upper"},
        {k:"c",task:"a=\"Hello\", b=\"World\". Print dem sammen med mellemrum.",s:"",sol:"local a = \"Hello\"\nlocal b = \"World\"\nprint(a .. \" \" .. b)",h:"Brug .. med \" \""},
      ]},
      {t:"Numbers (Tal)",xp:15,st:[
        {k:"i",c:"**🔢 Regning i Luau**\n\n"+CB+"\nlocal a = 10\nlocal b = 3\n\nprint(a + b)    -- 13  (plus)\nprint(a - b)    -- 7   (minus)\nprint(a * b)    -- 30  (gange)\nprint(a / b)    -- 3.33 (dividere)\nprint(a % b)    -- 1   (rest)\nprint(a ^ 2)    -- 100 (i anden)\n"+CB+"\n\n**💡 Modulo (%)** giver resten:\n- `10 % 2 = 0` (lige)\n- `11 % 2 = 1` (ulige)\n- `15 % 4 = 3` (15/4 = 3 rest 3)"},
        {k:"i",c:"**📐 Math-biblioteket**\n\n"+CB+"\n-- Afrunding\nmath.floor(3.7)    -- 3\nmath.ceil(3.2)     -- 4\nmath.round(3.5)    -- 4\n\n-- Min/max\nmath.abs(-5)       -- 5\nmath.max(3, 7, 1)  -- 7\nmath.min(3, 7, 1)  -- 1\nmath.clamp(15,0,10) -- 10\n\n-- Kvadratrod & power\nmath.sqrt(16)      -- 4\nmath.pi            -- 3.14159...\n\n-- Tilfældig\nmath.random(1, 100)  -- 1-100\nmath.random()        -- 0.0-1.0\n"+CB},
        {k:"m",q:"Hvad er 2 ^ 5?",o:["10","32","25","7"],a:1},
        {k:"m",q:"math.clamp(15, 0, 10) = ?",o:["15","10","0","5"],a:1},
        {k:"m",q:"math.floor(3.9) = ?",o:["3","4","3.9","9"],a:0},
        {k:"f",p:"Power operator:",t:"10 ___ 3",a:"^"},
        {k:"c",task:"Cirkel areal med radius 7 (pi*r^2).",s:"local r = 7\n",sol:"local r=7\nlocal a=math.pi*r^2\nprint(a)",h:"math.pi * r ^ 2"},
      ]},
    ]},
    {t:"If / Else",i:"🔀",d:"Beslutninger",ls:[
      {t:"If Statements",xp:20,st:[
        {k:"i",c:"**🎯 Tag beslutninger**\n\nEn if-statement lader kode tage valg: 'HVIS dette, SÅ gør det'\n\n"+CB+"\nlocal health = 75\n\nif health > 50 then\n    print(\"Du har det godt!\")\nend\n"+CB+"\n\n1. `if` - start betingelse\n2. `health > 50` - selve testen\n3. `then` - 'så gør...'\n4. Koden indeni kører hvis sand\n5. `end` - slut"},
        {k:"i",c:"**🔄 Sammenligninger**\n\n"+CB+"\n==   -- lig med (IKKE bare =)\n~=   -- IKKE lig med\n>    -- større end\n<    -- mindre end\n>=   -- større end eller lig\n<=   -- mindre end eller lig\n\nprint(10 == 10)    -- true\nprint(10 ~= 5)     -- true\nprint(10 > 5)      -- true\nprint(\"a\" == \"a\")  -- true\n"+CB+"\n\n**⚠️ VIGTIG:**\n- `=` er TILDELING (gem værdi)\n- `==` er SAMMENLIGNING (tjek om ens)"},
        {k:"i",c:"**🌳 If / Else / Elseif**\n\n"+CB+"\nlocal score = 85\n\nif score > 90 then\n    print(\"A - Fantastisk!\")\nelseif score > 75 then\n    print(\"B - Godt!\")\nelseif score > 60 then\n    print(\"C - OK\")\nelse\n    print(\"F - Prøv igen\")\nend\n"+CB+"\n\nLuau tjekker oppefra og ned, og stopper ved **første** der er sand.\n\n**🧠 AND / OR / NOT:**\n"+CB+"\nif hp > 0 and ammo > 0 then\n    print(\"Kan skyde!\")\nend\n\nif isAdmin or isOwner then\n    print(\"Adgang!\")\nend\n\nif not isDead then\n    print(\"Stadig i live\")\nend\n"+CB},
        {k:"m",q:"Hvad afslutter en if?",o:["}","endif","end","fi"],a:2},
        {k:"m",q:"Hvad betyder ~=?",o:["Lig med","Ikke lig med","Næsten","Tildel"],a:1},
        {k:"m",q:"true and false = ?",o:["true","false","nil","error"],a:1},
        {k:"f",p:"Fuldfør if:",t:"if x > 10 ___ print(x) end",a:"then"},
        {k:"f",p:"Flere betingelser:",t:"___ score > 75 then",a:"elseif"},
        {k:"c",task:"health=30. Hvis >50 print \"OK\", ellers \"Danger!\"",s:"local health = 30\n",sol:"local health = 30\nif health > 50 then\nprint(\"OK\")\nelse\nprint(\"Danger!\")\nend",h:"if...then...else...end"},
      ]},
    ]},
    {t:"Loops",i:"🔄",d:"Gentag kode",ls:[
      {t:"For Loops",xp:20,st:[
        {k:"i",c:"**🔄 Hvad er et loop?**\n\nEt loop gentager kode. I stedet for:\n"+CB+"\nprint(1)\nprint(2)\nprint(3)\nprint(4)\nprint(5)\n"+CB+"\n\nSkriv:\n"+CB+"\nfor i = 1, 5 do\n    print(i)\nend\n-- Output: 1, 2, 3, 4, 5\n"+CB+"\n\n**Hvordan:**\n- `i = 1` - start ved 1\n- `5` - stop ved 5\n- `i` stiger med 1 hver gang\n- Koden inden `do...end` gentages"},
        {k:"i",c:"**⏭️ Step - spring over**\n\n"+CB+"\n-- Lige tal\nfor i = 0, 10, 2 do\n    print(i)  -- 0,2,4,6,8,10\nend\n\n-- Baglens\nfor i = 5, 1, -1 do\n    print(i)  -- 5,4,3,2,1\nend\n\n-- Store spring\nfor i = 0, 100, 25 do\n    print(i)  -- 0,25,50,75,100\nend\n"+CB+"\n\n**Format:** `for var = start, stop, step do`\n\nUden step er den automatisk 1."},
        {k:"i",c:"**🔁 While-loops**\n\nKører så længe en betingelse er sand:\n\n"+CB+"\nlocal count = 0\nwhile count < 5 do\n    print(count)\n    count = count + 1\nend\n-- 0, 1, 2, 3, 4\n"+CB+"\n\n**⚠️ Pas på evige loops!**\n"+CB+"\nwhile true do\n    print(\"uendeligt!\")\nend\n-- spillet går ned!\n"+CB+"\n\n**break og continue:**\n"+CB+"\nfor i = 1, 100 do\n    if i > 10 then\n        break  -- stop loop\n    end\n    if i % 2 == 0 then\n        continue  -- næste iteration\n    end\n    print(i) -- kun ulige 1-9\nend\n"+CB},
        {k:"m",q:"for i=1,3 do print(i) end =?",o:["1 2 3","0 1 2 3","1 2","3"],a:0},
        {k:"m",q:"Hvornår stopper while?",o:["Efter 1","Når false","Aldrig","Efter 10"],a:1},
        {k:"m",q:"break gør?",o:["Spring over","Afslut loop","Genstart","Intet"],a:1},
        {k:"f",p:"Loop 1-10:",t:"for i = 1, ___ do",a:"10"},
        {k:"c",task:"Print lige tal fra 2 til 20.",s:"",sol:"for i = 2, 20, 2 do\nprint(i)\nend",h:"for i = 2, 20, 2 do"},
      ]},
    ]},
    {t:"Tables",i:"📋",d:"Gem lister",ls:[
      {t:"Arrays",xp:20,st:[
        {k:"i",c:"**📋 Hvad er en table?**\n\nEn liste der kan indeholde mange værdier:\n\n"+CB+"\nlocal fruits = {\"apple\", \"banana\", \"cherry\"}\n\nprint(fruits[1])   -- apple\nprint(fruits[2])   -- banana\nprint(fruits[3])   -- cherry\n"+CB+"\n\n**⚠️ VIGTIG:** Lua starter ved **1** (ikke 0)!\n\n**Længde:**\n"+CB+"\nprint(#fruits)     -- 3\n"+CB},
        {k:"i",c:"**✏️ Ændre tables**\n\n"+CB+"\nlocal items = {\"sword\", \"shield\"}\n\n-- Tilføj\ntable.insert(items, \"potion\")\n-- {\"sword\", \"shield\", \"potion\"}\n\n-- Fjern nr. 2\ntable.remove(items, 2)\n-- {\"sword\", \"potion\"}\n\n-- Loop gennem\nfor i, item in ipairs(items) do\n    print(i .. \": \" .. item)\nend\n-- 1: sword\n-- 2: potion\n"+CB+"\n\n**Nyttige:**\n- `table.insert(t, val)` - tilføj\n- `table.remove(t, i)` - fjern\n- `table.sort(t)` - sorter\n- `table.find(t, val)` - find index"},
        {k:"i",c:"**🗺️ Dictionaries**\n\nMed navne i stedet for numre:\n\n"+CB+"\nlocal player = {\n    name = \"Alex\",\n    health = 100,\n    level = 5,\n    alive = true\n}\n\nprint(player.name)      -- Alex\nprint(player[\"health\"]) -- 100\n\nfor key, val in pairs(player) do\n    print(key, val)\nend\n"+CB+"\n\n**🔑 Forskel:**\n- `ipairs` = ordnet array\n- `pairs` = dictionary (tilfældig orden)"},
        {k:"m",q:"Tables starter ved?",o:["0","1","-1","Valgfrit"],a:1},
        {k:"m",q:"Hvordan fjerner man element 3?",o:["remove(t,3)","t[3]=nil","delete(t,3)","table.remove(t,3)"],a:3},
        {k:"f",p:"Længde af table:",t:"print(___ myTable)",a:"#"},
        {k:"f",p:"Loop dictionary:",t:"for k,v in ___(data) do",a:"pairs"},
        {k:"c",task:"Table {10,20,30}. Print summen.",s:"",sol:"local t = {10,20,30}\nprint(t[1]+t[2]+t[3])",h:"t[1]+t[2]+t[3]"},
      ]},
    ]},
    {t:"Functions",i:"⚡",d:"Genbrugelig kode",ls:[
      {t:"Funktioner",xp:20,st:[
        {k:"i",c:"**⚡ Hvad er en funktion?**\n\nEn opskrift du kan genbruge:\n\n"+CB+"\n-- Uden funktion (gentager kode)\nprint(\"Hej Alex!\")\nprint(\"Hej Sam!\")\nprint(\"Hej Emma!\")\n\n-- Med funktion (genbrug)\nlocal function greet(name)\n    print(\"Hej \" .. name .. \"!\")\nend\n\ngreet(\"Alex\")   -- Hej Alex!\ngreet(\"Sam\")    -- Hej Sam!\ngreet(\"Emma\")   -- Hej Emma!\n"+CB+"\n\n**Dele:**\n- `local function` - lav funktion\n- `greet` - navn\n- `(name)` - parameter (input)\n- `end` - slut"},
        {k:"i",c:"**↩️ Return - send værdi tilbage**\n\n"+CB+"\nlocal function add(a, b)\n    return a + b\nend\n\nlocal sum = add(5, 3)\nprint(sum)   -- 8\n\nprint(add(10, 20))  -- 30\n"+CB+"\n\n**Uden return** - gør noget (som print)\n**Med return** - beregner og giver svar\n\n"+CB+"\n-- Uden return\nlocal function hi()\n    print(\"Hej!\")\nend\n\n-- Med return\nlocal function double(x)\n    return x * 2\nend\nprint(double(5))  -- 10\n"+CB},
        {k:"i",c:"**🎯 Default values**\n\n"+CB+"\nlocal function greet(name)\n    name = name or \"Player\"\n    print(\"Hej \" .. name)\nend\n\ngreet()        -- Hej Player\ngreet(\"Alex\")  -- Hej Alex\n"+CB+"\n\n**Multiple return:**\n"+CB+"\nlocal function minMax(a, b)\n    return math.min(a,b), math.max(a,b)\nend\n\nlocal lo, hi = minMax(7, 3)\nprint(lo, hi)  -- 3  7\n"+CB},
        {k:"m",q:"Hvad gør return?",o:["Sletter","Sender værdi tilbage","Printer","Stopper alt"],a:1},
        {k:"m",q:"Default value pattern?",o:["x ?? y","x || y","x or y","x default y"],a:2},
        {k:"f",p:"Definer funktion:",t:"local ___ multiply(a, b)",a:"function"},
        {k:"f",p:"Default value:",t:"name = name ___ \"Player\"",a:"or"},
        {k:"c",task:"Funktion multiply(a,b) returnerer a*b. Test med 4,5.",s:"",sol:"local function multiply(a,b)\nreturn a*b\nend\nprint(multiply(4,5))",h:"return a * b"},
      ]},
    ]},
    {t:"Projekt: Hoppe-Pad",i:"🚀",d:"Byg din første ting",ls:[
      {t:"Hoppe-Pad Mini Projekt",xp:50,st:[
        {k:"i",c:"**🎮 Dit første projekt!**\n\nVi skal bygge en **hoppe-pad** - en plade spillere kan hoppe højt op fra. Dette er brugt i næsten alle Roblox-obbys!\n\n**📋 Hvad du skal vide:**\n- Parts (3D objekter)\n- Touched event\n- Humanoid (spillerens krop)\n- Velocity (hastighed)\n\n**🎯 Slutresultat:**\nEn plade der, når nogen rører den, kaster dem op i luften!"},
        {k:"i",c:"**Step 1: Opret pladen**\n\nI Roblox Studio:\n1. Insert → Part\n2. Gør den flad: Size = (4, 1, 4)\n3. Farve den blå\n4. Anchor den (så den ikke falder)\n\nI scriptet under pladen:\n\n"+CB+"\nlocal pad = script.Parent\npad.Anchored = true\npad.BrickColor = BrickColor.new(\"Bright blue\")\npad.Size = Vector3.new(4, 1, 4)\n"+CB+"\n\n**💡 script.Parent** er objektet scriptet ligger i - vores pad!"},
        {k:"i",c:"**Step 2: Lyt på Touched**\n\n"+CB+"\nlocal pad = script.Parent\n\npad.Touched:Connect(function(hit)\n    -- hit er den del der rørte pladen\n    print(hit.Name .. \" rørte pad!\")\nend)\n"+CB+"\n\n**💡 Touched event** fyrer hver gang noget rører pladen - spillere, andre parts, etc.\n\nVi skal tjekke at det er en **spiller** (ikke et tilfældigt objekt)."},
        {k:"i",c:"**Step 3: Find spilleren**\n\nSpillerens krop hedder en \"Character\" model. Den har en **Humanoid** inde i sig:\n\n"+CB+"\npad.Touched:Connect(function(hit)\n    -- Prøv at finde Humanoid\n    local humanoid = hit.Parent:FindFirstChild(\"Humanoid\")\n    \n    if humanoid then\n        print(\"En spiller rørte!\")\n        -- Vi hopper dem snart!\n    end\nend)\n"+CB+"\n\n**💡 FindFirstChild** returnerer objektet eller `nil` hvis det ikke findes."},
        {k:"i",c:"**Step 4: HOP dem op!**\n\nFor at få spilleren til at hoppe skal vi sætte deres **Velocity** (hastighed):\n\n"+CB+"\nlocal pad = script.Parent\nlocal BOUNCE_POWER = 100\n\npad.Touched:Connect(function(hit)\n    local hum = hit.Parent:FindFirstChild(\"Humanoid\")\n    local root = hit.Parent:FindFirstChild(\"HumanoidRootPart\")\n    \n    if hum and root then\n        -- Send dem op!\n        root.AssemblyLinearVelocity = \n            Vector3.new(0, BOUNCE_POWER, 0)\n    end\nend)\n"+CB+"\n\n**🎉 Færdig!** Test det - hop på pladen og fly!\n\n**HumanoidRootPart** er den usynlige midte af spilleren. Ved at ændre dens velocity, flytter vi hele spilleren."},
        {k:"i",c:"**🎨 Bonus: Gør det sejere**\n\n"+CB+"\nlocal pad = script.Parent\nlocal BOUNCE_POWER = 100\nlocal debounce = false\n\npad.Touched:Connect(function(hit)\n    if debounce then return end\n    \n    local hum = hit.Parent:FindFirstChild(\"Humanoid\")\n    local root = hit.Parent\n        :FindFirstChild(\"HumanoidRootPart\")\n    \n    if hum and root then\n        debounce = true\n        \n        -- Hop!\n        root.AssemblyLinearVelocity = \n            Vector3.new(0, BOUNCE_POWER, 0)\n        \n        -- Lyseffekt\n        pad.BrickColor = BrickColor.new(\"Bright yellow\")\n        \n        task.wait(0.5)\n        pad.BrickColor = BrickColor.new(\"Bright blue\")\n        debounce = false\n    end\nend)\n"+CB+"\n\n**💡 Debounce** forhindrer pladen i at fyre 100x pr. sekund!"},
        {k:"m",q:"Hvad er script.Parent?",o:["Spilleren","Objektet scriptet ligger i","Workspace","Et random part"],a:1},
        {k:"m",q:"Hvilket event fyrer når noget rører en part?",o:["Click","Touched","Hit","Enter"],a:1},
        {k:"m",q:"Hvad styrer hoppe-højden?",o:["Size","Velocity","Color","Transparency"],a:1},
        {k:"c",task:"Skriv et Touched event der printer hit.Name",s:"local pad = script.Parent\n",sol:"local pad = script.Parent\npad.Touched:Connect(function(hit)\nprint(hit.Name)\nend)",h:"pad.Touched:Connect(function(hit)...end)"},
      ]},
    ]},
  ],
  // WORLD 2 - Code Canyon (basic stuff)
  [
    {t:"Parts & 3D",i:"🧱",d:"3D objekter",ls:[
      {t:"Opret Parts",xp:20,st:[
        {k:"i",c:"**🧱 Hvad er en Part?**\n\nAlt i Roblox er et objekt. Det mest basale er **Part** - en 3D klods.\n\n"+CB+"\nlocal part = Instance.new(\"Part\")\npart.Parent = workspace\n"+CB+"\n\n- `Instance.new(\"Part\")` - opret ny Part\n- `part.Parent = workspace` - put den i verden\n\n**⚠️ Uden Parent** er parten usynlig!"},
        {k:"i",c:"**🎨 Part-egenskaber**\n\n"+CB+"\nlocal p = Instance.new(\"Part\")\np.Parent = workspace\n\n-- Position (X, Y, Z)\np.Position = Vector3.new(0, 10, 0)\n-- X = højre/venstre\n-- Y = op/ned\n-- Z = frem/tilbage\n\n-- Størrelse\np.Size = Vector3.new(4, 1, 2)\n\n-- Farve\np.BrickColor = BrickColor.new(\"Bright red\")\np.Color = Color3.fromRGB(255, 0, 0)\n\n-- Fysik\np.Anchored = true     -- falder ikke\np.CanCollide = false  -- gå igennem\n\n-- Materiale\np.Material = Enum.Material.Neon\np.Transparency = 0.5\n"+CB},
        {k:"m",q:"Hvad gør Anchored=true?",o:["Sletter","Usynlig","Falder ikke","Større"],a:2},
        {k:"m",q:"Vector3.new(X, Y, Z) - Y er?",o:["Højre","Op","Frem","Størrelse"],a:1},
        {k:"f",p:"Opret Part:",t:"Instance.___(\"Part\")",a:"new"},
        {k:"c",task:"Grøn anchored Part på (0,10,0).",s:"",sol:"local p=Instance.new(\"Part\")\np.Parent=workspace\np.Position=Vector3.new(0,10,0)\np.BrickColor=BrickColor.new(\"Bright green\")\np.Anchored=true",h:"Instance.new, Parent, Position, BrickColor, Anchored"},
      ]},
    ]},
    {t:"Events",i:"📡",d:"Reager på ting",ls:[
      {t:"Touched Event",xp:20,st:[
        {k:"i",c:"**📡 Events = reaktioner**\n\nEvents siger: 'NÅR dette sker, GØR dette'\n\nDet mest brugte er **Touched**:\n\n"+CB+"\nlocal part = script.Parent\n\npart.Touched:Connect(function(hit)\n    print(hit.Name .. \" rørte!\")\nend)\n"+CB+"\n\n1. `part.Touched` - eventet\n2. `:Connect()` - lyt på det\n3. `function(hit)` - kør denne kode\n4. `hit` - hvad der rørte"},
        {k:"i",c:"**👤 Find spilleren**\n\n"+CB+"\npart.Touched:Connect(function(hit)\n    -- hit er en del, hit.Parent er modellen\n    local player = game.Players\n        :GetPlayerFromCharacter(hit.Parent)\n    \n    if player then\n        print(player.Name .. \" rørte!\")\n    end\nend)\n"+CB+"\n\n**🔄 Debounce** - undgå spam:\n"+CB+"\nlocal debounce = false\n\npart.Touched:Connect(function(hit)\n    if debounce then return end\n    debounce = true\n    \n    print(\"Touched!\")\n    \n    task.wait(1)\n    debounce = false\nend)\n"+CB},
        {k:"m",q:"Hvordan forbinder man til event?",o:["Bind()","Listen()","Connect()","On()"],a:2},
        {k:"m",q:"Debounce forhindrer?",o:["Alle touches","Spam-triggers","Bevægelse"],a:1},
        {k:"f",p:"Lyt på touch:",t:"part.Touched:___(fn)",a:"Connect"},
      ]},
    ]},
    {t:"Server & Client",i:"🌐",d:"Netværk",ls:[
      {t:"Script-typer",xp:20,st:[
        {k:"i",c:"**🌐 Client-Server**\n\nRoblox har to sider:\n\n**Script (Server)**\n- Kører på Roblox' servere\n- Betroet og sikkert\n- Styrer spillogik, data\n- Eksploiters kan IKKE ændre det\n\n**LocalScript (Client)**\n- Kører på spillerens PC\n- Input, UI, kamera\n- Eksploiters KAN ændre det!\n\n**ModuleScript**\n- Delt kode (bibliotek)\n- Bruges af begge\n\n**🔑 Gylden regel: Stol ALDRIG på klienten!**"},
        {k:"m",q:"Hvilken kører på serveren?",o:["LocalScript","Script","ModuleScript","Alle"],a:1},
        {k:"m",q:"Stol aldrig på?",o:["Server","Client","DataStore","Modules"],a:1},
      ]},
    ]},
    {t:"Projekt: Skattekiste",i:"💎",d:"Byg en åbnende kiste",ls:[
      {t:"Skattekiste",xp:50,st:[
        {k:"i",c:"**💎 Projekt: Skattekiste**\n\nVi bygger en kiste der:\n- Åbner når spilleren rører den\n- Giver coins til spilleren\n- Lukker efter 5 sek\n- Kun virker én gang pr. spiller\n\n**📦 Ingredienser:**\n- En Part (kisten)\n- Touched event\n- leaderstats (coins)\n- Debounce per spiller"},
        {k:"i",c:"**Step 1: Setup leaderstats**\n\nLeaderstats viser spillernes point i scoreboard:\n\n"+CB+"\nlocal Players = game:GetService(\"Players\")\n\nPlayers.PlayerAdded:Connect(function(plr)\n    local stats = Instance.new(\"Folder\")\n    stats.Name = \"leaderstats\"\n    stats.Parent = plr\n    \n    local coins = Instance.new(\"IntValue\")\n    coins.Name = \"Coins\"\n    coins.Value = 0\n    coins.Parent = stats\nend)\n"+CB+"\n\n**💡 Folderen SKAL hedde \"leaderstats\"** for at Roblox viser den."},
        {k:"i",c:"**Step 2: Åbn kisten**\n\n"+CB+"\nlocal chest = script.Parent\nlocal opened = {}  -- hvem har åbnet?\nlocal REWARD = 50\n\nchest.Touched:Connect(function(hit)\n    local plr = Players\n        :GetPlayerFromCharacter(hit.Parent)\n    if not plr then return end\n    \n    -- Har de allerede åbnet?\n    if opened[plr.UserId] then return end\n    opened[plr.UserId] = true\n    \n    -- Giv coins!\n    plr.leaderstats.Coins.Value += REWARD\n    \n    -- Visuelt\n    chest.Transparency = 0.5\n    chest.BrickColor = BrickColor.new(\"Gold\")\n    \n    print(plr.Name .. \" fik \" .. REWARD .. \" coins!\")\nend)\n"+CB},
        {k:"i",c:"**Step 3: Luk igen efter 5 sek**\n\n"+CB+"\nchest.Touched:Connect(function(hit)\n    local plr = Players\n        :GetPlayerFromCharacter(hit.Parent)\n    if not plr or opened[plr.UserId] then return end\n    \n    opened[plr.UserId] = true\n    plr.leaderstats.Coins.Value += REWARD\n    chest.Transparency = 0.5\n    chest.BrickColor = BrickColor.new(\"Gold\")\n    \n    -- Luk efter 5 sek\n    task.wait(5)\n    chest.Transparency = 0\n    chest.BrickColor = BrickColor.new(\"Brown\")\n    \n    -- Reset så spilleren kan få igen\n    opened[plr.UserId] = nil\nend)\n"+CB+"\n\n**🎉 Færdig!** Du har nu din første rigtige Roblox-mekanik!"},
        {k:"m",q:"Hvad SKAL leaderstats folderen hedde?",o:["Stats","leaderstats","Leaderstats","Points"],a:1},
        {k:"m",q:"Hvad holder styr på hvem der åbnet?",o:["En variabel","En table","En string","LocalScript"],a:1},
        {k:"c",task:"Opret leaderstats folder med Coins=0 for ny spiller.",s:"Players.PlayerAdded:Connect(function(plr)\n",sol:"Players.PlayerAdded:Connect(function(plr)\nlocal s=Instance.new(\"Folder\")\ns.Name=\"leaderstats\"\ns.Parent=plr\nlocal c=Instance.new(\"IntValue\")\nc.Name=\"Coins\"\nc.Parent=s\nend)",h:"Folder kaldet leaderstats, IntValue Coins"},
      ]},
    ]},
  ],
  // WORLDS 3-6 (simpler, more focused)
  [
    {t:"Metatables & OOP",i:"🏗️",d:"Objekt-orienteret",ls:[
      {t:"OOP Klasser",xp:30,st:[
        {k:"i",c:"**🏗️ Klasser i Luau**\n\nLav dine egne 'typer' af objekter:\n\n"+CB+"\nlocal Enemy = {}\nEnemy.__index = Enemy\n\nfunction Enemy.new(name, hp)\n    return setmetatable({\n        Name = name, HP = hp\n    }, Enemy)\nend\n\nfunction Enemy:TakeDamage(d)\n    self.HP = self.HP - d\nend\n\nlocal g = Enemy.new(\"Goblin\", 50)\ng:TakeDamage(20)\nprint(g.HP)  -- 30\n"+CB},
        {k:"m",q:"self refererer til?",o:["Global","Instansen","Parent","Module"],a:1},
        {k:"f",p:"Opret instans:",t:"Enemy.___(\"Goblin\", 50)",a:"new"},
      ]},
    ]},
    {t:"Raycasting",i:"🎯",d:"Usynlige stråler",ls:[
      {t:"Basic Rays",xp:25,st:[
        {k:"i",c:"**🎯 Raycasting**\n\nSkyd en usynlig stråle for at finde objekter:\n\n"+CB+"\nlocal result = workspace:Raycast(\n    origin, direction, params)\n\nif result then\n    print(result.Instance.Name)\n    print(result.Position)\n    print(result.Distance)\nend\n"+CB+"\n\nBruges til: skydning, finde jord, laser-sigte"},
        {k:"m",q:"Raycast miss returnerer?",o:["false","0","nil","error"],a:2},
      ]},
    ]},
    {t:"TweenService",i:"🎭",d:"Animationer",ls:[
      {t:"Tweens",xp:20,st:[
        {k:"i",c:"**🎭 Glatte animationer**\n\n"+CB+"\nlocal TS = game:GetService(\"TweenService\")\nlocal info = TweenInfo.new(2,\n    Enum.EasingStyle.Quad)\n\nTS:Create(part, info, {\n    Position = Vector3.new(0,20,0),\n    Color = Color3.new(1,0,0)\n}):Play()\n"+CB},
        {k:"f",p:"Afspil:",t:"tween:___()",a:"Play"},
      ]},
    ]},
  ],
  [
    {t:"GUI Avanceret",i:"🖥️",d:"Brugerflader",ls:[
      {t:"UI Layouts",xp:25,st:[
        {k:"i",c:"**🖥️ Auto-layout**\n\n"+CB+"\nlocal list = Instance.new(\"UIListLayout\")\nlist.Parent = frame\nlist.Padding = UDim.new(0, 5)\n\nlocal corner = Instance.new(\"UICorner\")\ncorner.CornerRadius = UDim.new(0, 12)\ncorner.Parent = frame\n"+CB},
        {k:"f",p:"Runde hjørner:",t:"Instance.new(\"___\")",a:"UICorner"},
      ]},
    ]},
    {t:"DataStores",i:"💾",d:"Gem data",ls:[
      {t:"Saving",xp:30,st:[
        {k:"i",c:"**💾 Gem data permanent**\n\n"+CB+"\nlocal DSS = game:GetService(\"DataStoreService\")\nlocal store = DSS:GetDataStore(\"PlayerData\")\n\npcall(function()\n    store:SetAsync(\"Player_\"..plr.UserId, {\n        coins = 100\n    })\nend)\n"+CB+"\n\nAltid brug **pcall** for fejlsikkerhed!"},
        {k:"m",q:"Hvorfor pcall?",o:["Hurtigere","Håndter fejl","Påkrævet","Pænere"],a:1},
      ]},
    ]},
  ],
  [
    {t:"Kamp System",i:"⚔️",d:"Damage & combat",ls:[
      {t:"Damage",xp:25,st:[
        {k:"i",c:"**⚔️ Give skade**\n\n"+CB+"\nlocal function dealDamage(target, amount)\n    local h = target:FindFirstChild(\"Humanoid\")\n    if h and h.Health > 0 then\n        h:TakeDamage(amount)\n    end\nend\n"+CB},
        {k:"f",p:"Giv skade:",t:"hum:___(25)",a:"TakeDamage"},
      ]},
    ]},
    {t:"Round System",i:"🎲",d:"Spilleflow",ls:[
      {t:"Game Loop",xp:30,st:[
        {k:"i",c:"**🎲 Runde-system**\n\n"+CB+"\nlocal function gameLoop()\n    while true do\n        for i=15,0,-1 do\n            task.wait(1)\n        end\n        teleportToArena()\n        task.wait(120)\n        teleportToLobby()\n    end\nend\ntask.spawn(gameLoop)\n"+CB},
        {k:"m",q:"task.spawn gør?",o:["Venter","Ny tråd","Stopper","Looper"],a:1},
      ]},
    ]},
  ],
  [
    {t:"Publicering",i:"🚀",d:"Udgiv dit spil",ls:[
      {t:"Launch Tjekliste",xp:40,st:[
        {k:"i",c:"**🚀 Før du udgiver**\n\n"+CB+"\n-- 1. Gem ved shutdown\ngame:BindToClose(function()\n    for _, p in Players:GetPlayers() do\n        saveData(p)\n    end\nend)\n\n-- 2. Fejlhåndtering overalt\npcall(function() ... end)\n\n-- 3. Test med venner\n-- 4. Ikon + thumbnails\n-- 5. Beskrivelse + tags\n"+CB+"\n\n**🎉 Tillykke!** Du har gennemført hele kurset!\n\nDu er nu en rigtig **Roblox Scripter**!"},
        {k:"m",q:"BindToClose er for?",o:["UI","Gem ved shutdown","Lyd","Speed"],a:1},
      ]},
    ]},
  ],
];

// ═══ AI ISLANDS (pre-built) ═══
const AI_ISLANDS = {
  "anti-cheat":{title:"Anti-Cheat System",icon:"🛡️",color:"#ff4b4b",lessons:[
    {t:"Hvorfor Anti-Cheat?",xp:15,st:[
      {k:"i",c:"**🛡️ Hvorfor anti-cheat?**\n\nEksploiters kan:\n- Ændre LocalScripts\n- Sende falske RemoteEvents\n- Teleportere sig\n- Give sig selv uendeligt liv\n\n**🔑 Gylden regel:**\n"+CB+"\n-- STOL ALDRIG PÅ KLIENTEN!\n-- Valider ALTID på SERVEREN\n"+CB},
      {k:"m",q:"Hvor validerer man spillogik?",o:["Client","Server","Begge","Ligegyldigt"],a:1},
    ]},
    {t:"Server-side Validation",xp:25,st:[
      {k:"i",c:"**❌ Dårligt:**\n"+CB+"\n-- CLIENT sender damage\nDmgEvent:FireServer(target, 9999)\n\n-- SERVER stoler blindt\nDmgEvent.OnServerEvent:Connect(\n    function(plr, target, dmg)\n    target.Humanoid:TakeDamage(dmg)\nend)\n"+CB+"\n\n**✅ Godt:**\n"+CB+"\nAttackEvent.OnServerEvent:Connect(\n    function(plr)\n    local weapon = getWeapon(plr)\n    local target = findNearby(plr)\n    if target then\n        target.Humanoid:TakeDamage(\n            weapon.Damage)\n    end\nend)\n"+CB},
      {k:"m",q:"Hvem beregner damage?",o:["Client","Server","Begge","Random"],a:1},
    ]},
    {t:"Rate Limiting",xp:20,st:[
      {k:"i",c:"**🚦 Forhindre spam**\n\n"+CB+"\nlocal cooldowns = {}\n\nEvent.OnServerEvent:Connect(function(plr)\n    if cooldowns[plr] then return end\n    cooldowns[plr] = true\n    performAction(plr)\n    task.delay(0.5, function()\n        cooldowns[plr] = nil\n    end)\nend)\n"+CB},
      {k:"m",q:"Rate limiting forhindrer?",o:["Normal spil","Spam","Lyd"],a:1},
    ]},
    {t:"Distance Check",xp:20,st:[
      {k:"i",c:"**📏 Tjek afstand**\n\n"+CB+"\nlocal function isClose(plr, target, maxDist)\n    local hrp = plr.Character and \n        plr.Character:FindFirstChild(\n            \"HumanoidRootPart\")\n    if not hrp then return false end\n    return (hrp.Position - target.Position)\n        .Magnitude <= maxDist\nend\n"+CB},
      {k:"m",q:".Magnitude giver?",o:["Retning","Afstand","Vinkel"],a:1},
    ]},
    {t:"Færdig!",xp:30,st:[
      {k:"i",c:"**🎉 Tillykke!**\n\nDu kan nu bygge et anti-cheat system!\n\nDu lærte:\n- Server-side validering\n- Rate limiting\n- Distance checks\n- Aldrig stole på klienten\n\nDette stopper 95% af eksploits! 🛡️"},
    ]},
  ]},
  "round":{title:"Round System",icon:"🎲",color:"#ff9600",lessons:[
    {t:"Round Koncept",xp:15,st:[
      {k:"i",c:"**🎲 Round System**\n\nFaser i et round system:\n\n1. **Intermission** - vent i lobby\n2. **Countdown** - snart start\n3. **Playing** - selve runden\n4. **Round End** - vis resultat\n5. **Reset** - tilbage til lobby"},
      {k:"m",q:"Første fase?",o:["Playing","Intermission","End"],a:1},
    ]},
    {t:"Game Loop",xp:30,st:[
      {k:"i",c:"**🔄 Den komplete game loop:**\n\n"+CB+"\nlocal function gameLoop()\n    while true do\n        -- Intermission\n        for i = 15, 0, -1 do\n            StatusEvent:FireAllClients(\n                \"Start om: \"..i)\n            task.wait(1)\n        end\n        \n        teleportToArena()\n        \n        local winner, t = nil, 0\n        while t < 120 and not winner do\n            task.wait(1)\n            t += 1\n            winner = checkWinner()\n        end\n        \n        if winner then\n            winner.leaderstats.Wins.Value += 1\n        end\n        teleportToLobby()\n        task.wait(5)\n    end\nend\ntask.spawn(gameLoop)\n"+CB},
      {k:"m",q:"task.spawn?",o:["Venter","Ny tråd","Stopper"],a:1},
      {k:"f",p:"Send til alle:",t:"Event:___(data)",a:"FireAllClients"},
    ]},
    {t:"Færdig!",xp:25,st:[
      {k:"i",c:"**🏆 Du byggede et round system!**\n\nDu lærte:\n- Game loop med while true\n- Intermission countdown\n- Teleportering\n- Winner detection\n- task.spawn for threads"},
    ]},
  ]},
};

// Build for ANY topic
const ICONS=["🎮","⚡","🔧","🎯","🛡️","🚀","💎","🌟","🎲","⚔️","🏆","🔮"];
const TCOLORS=["#1cb0f6","#ff9600","#ce82ff","#ff4b4b","#58cc02","#ffc800"];

function buildLocalIsland(topic){
  const t=topic.toLowerCase();
  for(const k in AI_ISLANDS){
    if(AI_ISLANDS.hasOwnProperty(k)){
      const ws=k.split("-");
      for(let i=0;i<ws.length;i++){if(t.indexOf(ws[i])!==-1)return AI_ISLANDS[k];}
    }
  }
  if(t.indexOf("cheat")!==-1||t.indexOf("exploit")!==-1)return AI_ISLANDS["anti-cheat"];
  if(t.indexOf("round")!==-1||t.indexOf("match")!==-1)return AI_ISLANDS["round"];
  let name=topic.replace(/^(jeg vil gerne lære|i want to learn|how to|teach me|lav en|build a|create a|make a|lær mig)\s*/i,"").replace(/\s+/g," ").trim();
  if(!name)name=topic;
  const N=name.charAt(0).toUpperCase()+name.slice(1);
  const V=N.replace(/\s/g,"");
  return{
    title:N,icon:ICONS[Math.floor(Math.random()*ICONS.length)],color:TCOLORS[Math.floor(Math.random()*TCOLORS.length)],
    lessons:[
      {t:"Hvad er "+N+"?",xp:15,st:[{k:"i",c:"**🎯 "+N+"**\n\nI denne island lærer du at bygge **"+name+"** fra bunden.\n\nVi dækker:\n- Planlægning\n- Data struktur\n- Server logik\n- Client UI\n- Events\n- Saving"},{k:"m",q:"Hvor skal "+name+" køre?",o:["LocalScript","Script (server)","ModuleScript","Workspace"],a:1}]},
      {t:"Data Struktur",xp:20,st:[{k:"i",c:"**📦 Gem "+N+" data**\n\n"+CB+"\nlocal "+V+"Data = {}\n\nPlayers.PlayerAdded:Connect(function(plr)\n    "+V+"Data[plr.UserId] = {\n        active = false,\n        data = {}\n    }\nend)\n"+CB},{k:"f",p:"Unik nøgle:",t:"player.___",a:"UserId"}]},
      {t:"Server Logik",xp:25,st:[{k:"i",c:"**⚙️ Server-side**\n\n"+CB+"\nEvent.OnServerEvent:Connect(\n    function(player, action, data)\n    if not player.Character then return end\n    if action == \"start\" then\n        "+V+"Data[player.UserId].active = true\n    end\nend)\n"+CB},{k:"m",q:"Hvorfor validere input?",o:["Hurtigere","Forhindre exploits","Krav"],a:1}]},
      {t:"Client UI",xp:20,st:[{k:"i",c:"**🖥️ "+N+" UI**\n\n"+CB+"\nlocal sg = Instance.new(\"ScreenGui\")\nsg.Parent = plr.PlayerGui\n\nlocal btn = Instance.new(\"TextButton\")\nbtn.Size = UDim2.new(0,200,0,40)\nbtn.Text = \"Aktiver\"\nbtn.Parent = sg\n\nbtn.MouseButton1Click:Connect(function()\n    Event:FireServer(\"start\")\nend)\n"+CB},{k:"m",q:"Client sender med?",o:["FireClient","FireServer","FireAll"],a:1}]},
      {t:"Gem Data",xp:25,st:[{k:"i",c:"**💾 Gem "+N+"**\n\n"+CB+"\nlocal store = DSS:GetDataStore(\""+V+"\")\n\nPlayers.PlayerRemoving:Connect(function(plr)\n    pcall(function()\n        store:SetAsync(tostring(plr.UserId),\n            "+V+"Data[plr.UserId])\n    end)\nend)\n"+CB},{k:"f",p:"Gem ved shutdown:",t:"game:___(function()",a:"BindToClose"}]},
      {t:N+" Færdig!",xp:30,st:[{k:"i",c:"**🎉 Tillykke!**\n\nDu byggede et komplet **"+N+"** system!"}]},
    ]
  };
}

// ═══ LUA RUNNER ═══
function runLua(code){const lines=code.split("\n"),vars={},out=[];let i=0;while(i<lines.length){const t=lines[i].trim();if(!t||t.startsWith("--")){i++;continue;}const vm=t.match(/^local\s+(\w+)\s*=\s*(.+)$/);if(vm){let v=vm[2].trim();try{let e=v;for(const[k,val]of Object.entries(vars))if(typeof val!=="object")e=e.replace(new RegExp("\\b"+k+"\\b","g"),typeof val==="string"?"\""+val+"\"":val);e=e.replace(/math\.pi/g,Math.PI).replace(/\^/g,"**");if(e.includes("..")){vars[vm[1]]=e.split("..").map(p=>{p=p.trim();return(p[0]==='"'||p[0]==="'")?p.slice(1,-1):vars[p]!==undefined?vars[p]:p;}).join("");}else if(e[0]==='"'||e[0]==="'")vars[vm[1]]=e.slice(1,-1);else if(e==="true"||e==="false")vars[vm[1]]=e==="true";else vars[vm[1]]=eval(e);}catch(x){vars[vm[1]]=v;}i++;continue;}const pm=t.match(/^print\((.+)\)$/);if(pm){let v=pm[1].trim();if(vars[v]!==undefined&&typeof vars[v]!=="object")out.push(String(vars[v]));else{let e=v;for(const[k,val]of Object.entries(vars))if(typeof val!=="object")e=e.replace(new RegExp("\\b"+k+"\\b","g"),typeof val==="string"?"\""+val+"\"":val);e=e.replace(/math\.pi/g,Math.PI).replace(/\^/g,"**");try{out.push(String(eval(e)));}catch(x){out.push("["+v+"]");}}i++;continue;}const fl=t.match(/^for\s+(\w+)\s*=\s*(-?\d+)\s*,\s*(-?\d+)\s*(?:,\s*(-?\d+))?\s*do$/);if(fl){const vn=fl[1],s=+fl[2],en=+fl[3],st=fl[4]?+fl[4]:1,bd=[];i++;while(i<lines.length&&lines[i].trim()!=="end"){bd.push(lines[i]);i++;}for(let it=s;st>0?it<=en:it>=en;it+=st)for(const bl of bd){const bp=bl.trim().match(/^print\((.+)\)$/);if(bp)out.push(bp[1].trim()===vn?String(it):bp[1].trim());}i++;continue;}i++;}return out.length?out.join("\n"):"Kode kørt (ingen output)";}

// ═══ SYNTAX HIGHLIGHTING ═══
function highlightLua(code){
  const keywords=["local","function","end","if","then","else","elseif","for","do","while","repeat","until","return","break","continue","true","false","nil","and","or","not","in"];
  const builtins=["print","warn","error","pairs","ipairs","type","tostring","tonumber","string","math","table","task","Instance","Vector3","Color3","CFrame","BrickColor","UDim2","UDim","Enum","game","workspace","script"];
  let html=code.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  // Comments
  html=html.replace(/(--.*$)/gm,'<span style="color:#6a9955">$1</span>');
  // Strings
  html=html.replace(/("[^"]*"|'[^']*')/g,'<span style="color:#ce9178">$1</span>');
  // Numbers
  html=html.replace(/\b(\d+\.?\d*)\b/g,'<span style="color:#b5cea8">$1</span>');
  // Keywords
  keywords.forEach(k=>{html=html.replace(new RegExp("\\b"+k+"\\b","g"),'<span style="color:#569cd6">'+k+'</span>');});
  // Built-ins
  builtins.forEach(b=>{html=html.replace(new RegExp("\\b"+b+"\\b","g"),'<span style="color:#4ec9b0">'+b+'</span>');});
  return html;
}

// ═══ COMPONENTS ═══
function Confetti({show}){if(!show)return null;const c=[C.accent,C.gold,C.blue,C.purple,C.orange];return <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:999}}>{Array.from({length:40}).map((_,i)=> <div key={i} style={{position:"absolute",left:Math.random()*100+"%",top:-10,width:Math.random()*10+4,height:Math.random()*10+4,background:c[i%c.length],borderRadius:Math.random()>.5?"50%":"2px",animation:"cf "+(1.5+Math.random()*1.5)+"s cubic-bezier(0.4,0,0.2,1) forwards",animationDelay:Math.random()*.5+"s"}}/>)}<style>{"@keyframes cf{0%{transform:translateY(0) rotate(0) scale(0);opacity:1}10%{transform:translateY(10vh) rotate(90deg) scale(1);opacity:1}100%{transform:translateY(100vh) rotate(720deg) scale(0.5);opacity:0}}"}</style></div>;}
function PBar({v,mx,color,h,glow}){color=color||C.accent;h=h||10;return <div style={{background:"rgba(255,255,255,0.06)",borderRadius:h,height:h,width:"100%",overflow:"hidden"}}><div style={{width:Math.min(100,(v/mx)*100)+"%",height:"100%",background:"linear-gradient(90deg, "+color+", "+color+"dd)",borderRadius:h,transition:"width 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",boxShadow:glow?"0 0 14px "+color+"80":"none"}}/></div>;}
function HexNode({done,active,locked,onClick,size}){size=size||56;const[hover,setHover]=useState(false);return <div onClick={locked?undefined:onClick} onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} style={{width:size,height:size,clipPath:"polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)",background:done?C.accent:active?C.blue:"rgba(255,255,255,0.04)",display:"flex",alignItems:"center",justifyContent:"center",cursor:locked?"default":"pointer",opacity:locked?0.25:1,boxShadow:active?"0 0 0 3px "+C.bg+",0 0 0 6px "+C.blue+",0 6px 24px rgba(28,176,246,0.4)":done?"0 3px 14px "+C.accent+"50":"none",transition:"all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",transform:hover&&!locked?"scale(1.12) translateY(-2px)":"scale(1)",animation:active?"pulse 2s ease-in-out infinite":"none"}}>{done? <span style={{fontSize:size*0.4,color:"#fff",animation:"pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)"}}>✓</span>:locked? <span style={{fontSize:size*0.32}}>🔒</span>: <span style={{fontSize:size*0.36,animation:"wiggle 2s ease-in-out infinite"}}>⭐</span>}</div>;}
function PathLine({done}){return <div style={{width:4,height:24,background:done?C.accent:"rgba(255,255,255,0.06)",borderRadius:4,margin:"2px auto",transition:"background 0.6s ease",boxShadow:done?"0 0 10px "+C.accent+"60":"none"}}/>;}
function Info({text}){const parts=[];let ic=false,cl=[];text.split("\n").forEach(l=>{if(l.startsWith("```")){if(ic){parts.push({t:"c",v:cl.join("\n")});cl=[];}ic=!ic;return;}if(ic){cl.push(l);return;}parts.push({t:"t",v:l});});return <div>{parts.map((p,i)=>{if(p.t==="c")return <pre key={i} style={{background:"#0a0a15",color:"#ddd",padding:14,borderRadius:10,fontSize:12.5,lineHeight:1.6,margin:"10px 0",fontFamily:mono,overflowX:"auto",border:"1px solid "+C.bdr}} dangerouslySetInnerHTML={{__html:highlightLua(p.v)}}/>;if(!p.v.trim())return <div key={i} style={{height:6}}/>;const h=p.v.replace(/\*\*(.+?)\*\*/g,'<strong style="color:'+C.blue+'">$1</strong>').replace(/`(.+?)`/g,'<code style="background:#0a0a15;padding:1px 6px;border-radius:4px;font-size:11px;color:#7ee787;font-family:'+mono+'">$1</code>');return <p key={i} style={{margin:"6px 0",lineHeight:1.6,fontSize:14}} dangerouslySetInnerHTML={{__html:h}}/>;})}</div>;}
function Toast({msg,type}){if(!msg)return null;const bgs={ok:C.accent,error:C.red,info:C.blue,xp:C.gold};return <div style={{position:"fixed",top:70,left:"50%",transform:"translateX(-50%)",background:bgs[type]||bgs.info,color:"#111",padding:"10px 20px",borderRadius:30,fontWeight:800,fontSize:13,boxShadow:"0 6px 24px rgba(0,0,0,0.4)",zIndex:200,animation:"slideDown 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)"}}>{msg}</div>;}

// Code editor with syntax highlighting
function CodeEditor({value,onChange,disabled}){
  const ref = useRef(null);
  const handleKeyDown = (e) => {
    if(e.key==="Tab"){
      e.preventDefault();
      const start=e.target.selectionStart, end=e.target.selectionEnd;
      const newVal=value.substring(0,start)+"    "+value.substring(end);
      onChange(newVal);
      setTimeout(()=>{if(ref.current){ref.current.selectionStart=ref.current.selectionEnd=start+4;}},0);
    }
    // Auto-indent
    if(e.key==="Enter"){
      const start=e.target.selectionStart;
      const before=value.substring(0,start);
      const lastLine=before.split("\n").pop();
      const indent=lastLine.match(/^\s*/)[0];
      let extraIndent="";
      if(/\b(then|do|function|else|repeat)\s*$/.test(lastLine.trim())||lastLine.trim().endsWith("{")){extraIndent="    ";}
      e.preventDefault();
      const newVal=value.substring(0,start)+"\n"+indent+extraIndent+value.substring(start);
      onChange(newVal);
      setTimeout(()=>{if(ref.current){ref.current.selectionStart=ref.current.selectionEnd=start+1+indent.length+extraIndent.length;}},0);
    }
  };
  return <div style={{position:"relative",background:"#0a0a15",borderRadius:10,border:"1px solid "+C.bdr,overflow:"hidden"}}>
    <div style={{position:"absolute",top:12,left:12,right:12,pointerEvents:"none",fontSize:13,fontFamily:mono,lineHeight:1.65,whiteSpace:"pre-wrap",wordBreak:"break-word",color:"transparent"}} dangerouslySetInnerHTML={{__html:highlightLua(value||" ")}}/>
    <textarea ref={ref} value={value} onChange={e=>onChange(e.target.value)} onKeyDown={handleKeyDown} spellCheck={false} disabled={disabled} style={{position:"relative",width:"100%",minHeight:140,background:"transparent",color:"transparent",caretColor:"#fff",border:"none",padding:12,fontSize:13,fontFamily:mono,lineHeight:1.65,resize:"vertical",outline:"none",boxSizing:"border-box"}}/>
  </div>;
}

// ═══ MAIN APP ═══
export default function App(){
  const[user,setUser]=useState(null);
  const[lang,setLang]=useState("da");
  const[loginEmail,setLoginEmail]=useState("");
  const[loginPass,setLoginPass]=useState("");
  const[loginError,setLoginError]=useState("");
  const[loginMode,setLoginMode]=useState("login");
  const[loading,setLoading]=useState(true);
  const[verifyCode,setVerifyCode]=useState("");
  const[realCode,setRealCode]=useState("");
  const[loginStep,setLoginStep]=useState("form");
  const[showSplash,setShowSplash]=useState(true);

  const[xp,setXp]=useState(0);
  const[streak,setStreak]=useState(1);
  const[lastLogin,setLastLogin]=useState("");
  const[done,setDone]=useState(new Set());
  const[achievements,setAchievements]=useState(new Set());
  const[codeCount,setCodeCount]=useState(0);
  const[aiIslandsCompleted,setAiIslandsCompleted]=useState(0);
  const[worldsCompleted,setWorldsCompleted]=useState(0);
  const[avatar,setAvatar]=useState("🦊");
  const[soundOn,setSoundOn]=useState(true);
  const[bookmarks,setBookmarks]=useState(new Set());

  const[cur,setCur]=useState(null);
  const[si,setSi]=useState(0);
  const[sel,setSel]=useState(null);
  const[fill,setFill]=useState("");
  const[code,setCode]=useState("");
  const[origCode,setOrigCode]=useState("");
  const[output,setOutput]=useState("");
  const[fb,setFb]=useState(null);
  const[confetti,setConfetti]=useState(false);
  const[earned,setEarned]=useState(0);
  const[hintOn,setHintOn]=useState(false);
  const[page,setPage]=useState("worlds");
  const[worldIdx,setWorldIdx]=useState(0);
  const[aiMsg,setAiMsg]=useState(null);
  const[aiInput,setAiInput]=useState("");
  const[aiIsland,setAiIsland]=useState(null);
  const[aiDone,setAiDone]=useState(new Set());
  const[aiLoading,setAiLoading]=useState(false);
  const[showLang,setShowLang]=useState(false);
  const[showAvatar,setShowAvatar]=useState(false);
  const[toast,setToast]=useState(null);
  const[search,setSearch]=useState("");
  const[playgroundCode,setPlaygroundCode]=useState("-- Velkommen til Code Playground!\n-- Skriv din Luau kode her og test den\n\nlocal hello = \"Hej verden!\"\nprint(hello)\n\nfor i = 1, 5 do\n    print(\"Tal: \" .. i)\nend");
  const[playgroundOutput,setPlaygroundOutput]=useState("");

  // Sound effects using Web Audio API
  const audioCtxRef = useRef(null);
  const getAudio=()=>{if(!audioCtxRef.current)audioCtxRef.current=new (window.AudioContext||window.webkitAudioContext)();return audioCtxRef.current;};
  const playSound=(type)=>{if(!soundOn)return;try{const ctx=getAudio();const osc=ctx.createOscillator();const gain=ctx.createGain();osc.connect(gain);gain.connect(ctx.destination);if(type==="correct"){osc.frequency.value=800;gain.gain.value=0.1;osc.start();osc.frequency.exponentialRampToValueAtTime(1200,ctx.currentTime+0.1);gain.gain.exponentialRampToValueAtTime(0.01,ctx.currentTime+0.2);osc.stop(ctx.currentTime+0.2);}else if(type==="wrong"){osc.frequency.value=300;gain.gain.value=0.1;osc.start();osc.frequency.exponentialRampToValueAtTime(150,ctx.currentTime+0.15);gain.gain.exponentialRampToValueAtTime(0.01,ctx.currentTime+0.2);osc.stop(ctx.currentTime+0.2);}else if(type==="click"){osc.frequency.value=600;gain.gain.value=0.05;osc.start();gain.gain.exponentialRampToValueAtTime(0.01,ctx.currentTime+0.05);osc.stop(ctx.currentTime+0.05);}else if(type==="levelup"){osc.frequency.value=500;gain.gain.value=0.1;osc.start();osc.frequency.exponentialRampToValueAtTime(1500,ctx.currentTime+0.3);gain.gain.exponentialRampToValueAtTime(0.01,ctx.currentTime+0.4);osc.stop(ctx.currentTime+0.4);}}catch(e){}};

  // Show toast
  const showToast=(msg,type)=>{setToast({msg,type});setTimeout(()=>setToast(null),2500);};

  // Auto-load user
  useEffect(()=>{
    (async()=>{
      try{
        const r=await window.storage.get("current_user");
        if(r&&r.value){
          const emailKey=r.value;
          const u=await window.storage.get("user_"+emailKey);
          if(u){
            const d=JSON.parse(u.value);
            setUser(emailKey);setXp(d.xp||0);setDone(new Set(d.done||[]));
            setAchievements(new Set(d.achievements||[]));setCodeCount(d.codeCount||0);
            setAiIslandsCompleted(d.aiIslandsCompleted||0);setWorldsCompleted(d.worldsCompleted||0);
            setAvatar(d.avatar||"🦊");setSoundOn(d.soundOn!==false);
            setBookmarks(new Set(d.bookmarks||[]));setStreak(d.streak||1);setLastLogin(d.lastLogin||"");
            // Update streak
            const today=new Date().toDateString();
            const last=d.lastLogin||"";
            if(last!==today){
              const yesterday=new Date();yesterday.setDate(yesterday.getDate()-1);
              if(last===yesterday.toDateString()){setStreak((d.streak||0)+1);}else if(last){setStreak(1);}
              setLastLogin(today);
            }
          }
        }
      }catch(e){}
      setLoading(false);
      setTimeout(()=>setShowSplash(false),1200);
    })();
  },[]);

  // Save progress
  useEffect(()=>{
    if(!user)return;
    (async()=>{
      try{
        await window.storage.set("user_"+user,JSON.stringify({
          xp,done:[...done],achievements:[...achievements],codeCount,
          aiIslandsCompleted,worldsCompleted,avatar,soundOn,
          bookmarks:[...bookmarks],streak,lastLogin:new Date().toDateString()
        }));
      }catch(e){}
    })();
  },[user,xp,done,achievements,codeCount,aiIslandsCompleted,worldsCompleted,avatar,soundOn,bookmarks,streak]);

  // Check achievements
  useEffect(()=>{
    if(!user)return;
    const data={done,xp,codeCount,streak,aiIslandsCompleted,worldsCompleted};
    ACHIEVEMENTS.forEach(a=>{
      if(!achievements.has(a.id)&&a.check(data)){
        setAchievements(p=>new Set([...p,a.id]));
        showToast(a.icon+" "+a.name+" låst op!","xp");
        playSound("levelup");
      }
    });
  },[done,xp,codeCount,streak,aiIslandsCompleted,worldsCompleted]);

  // Level up detection
  const[prevLevel,setPrevLevel]=useState(getLevel(xp));
  useEffect(()=>{
    const newLevel=getLevel(xp);
    if(newLevel>prevLevel){
      showToast("🎉 Level "+newLevel+"! Du er nu "+getLevelTitle(newLevel),"xp");
      playSound("levelup");
      setPrevLevel(newLevel);
    }
  },[xp]);

  const step=cur?.st[si];
  const chapters=W[worldIdx]||[];
  const level=getLevel(xp);
  const levelTitle=getLevelTitle(level);

  const chDone=(wi,ci)=>(W[wi]||[])[ci]?.ls.every((_,li)=>done.has(wi+"-"+ci+"-"+li));
  const chOpen=(wi,ci)=>{if(ci===0)return wi===0||(W[wi-1]||[]).every((_,ci2)=>chDone(wi-1,ci2));return chDone(wi,ci-1);};
  const worldOpen=wi=>{if(wi===0)return true;return (W[wi-1]||[]).every((_,ci)=>chDone(wi-1,ci));};
  const chProg=(wi,ci)=>{let d=0;(W[wi]||[])[ci]?.ls.forEach((_,li)=>{if(done.has(wi+"-"+ci+"-"+li))d++;});return d;};
  const worldProg=wi=>{let d=0,t=0;(W[wi]||[]).forEach((ch,ci)=>{ch.ls.forEach((_,li)=>{t++;if(done.has(wi+"-"+ci+"-"+li))d++;});});return{d,t};};

  const startL=(l,isAi=false)=>{
    setCur({...l,isAi});setSi(0);setSel(null);setFill("");
    const initCode=l.st[0]?.s||"";setCode(initCode);setOrigCode(initCode);
    setOutput("");setFb(null);setHintOn(false);setAiMsg(null);setPage("lesson");
    playSound("click");
  };
  const advance=()=>{
    if(si<cur.st.length-1){
      const n=cur.st[si+1];setSi(si+1);setSel(null);setFill("");
      const initCode=n?.s||"";setCode(initCode);setOrigCode(initCode);
      setOutput("");setFb(null);setHintOn(false);setAiMsg(null);
    }else{
      setEarned(cur.xp);setXp(p=>p+cur.xp);setConfetti(true);
      if(cur.isAi){
        setAiDone(p=>new Set([...p,cur.key]));
        if(aiIsland&&aiIsland.lessons.every((_,i)=>new Set([...aiDone,cur.key]).has("ai-"+i))){
          setAiIslandsCompleted(p=>p+1);
        }
        setPage("ai_island");
      }else{
        const newDone=new Set([...done,cur.key]);
        setDone(newDone);
        // Check world completion
        const currentWorld=parseInt(cur.key.split("-")[0]);
        const worldChapters=W[currentWorld]||[];
        const worldDone=worldChapters.every((ch,ci)=>ch.ls.every((_,li)=>newDone.has(currentWorld+"-"+ci+"-"+li)));
        if(worldDone)setWorldsCompleted(p=>p+1);
        setPage("complete");
      }
      setTimeout(()=>setConfetti(false),3500);
    }
  };
  const check=()=>{
    if(!step)return;let ok=false;
    if(step.k==="m")ok=sel===step.a;
    else if(step.k==="f")ok=fill.trim().toLowerCase()===step.a.toLowerCase();
    else if(step.k==="c"){
      const n=s=>s.replace(/\s+/g," ").replace(/--.*$/gm,"").trim().toLowerCase();
      const u=n(code);
      const ks=step.sol.split("\n").filter(l=>l.trim()&&!l.trim().startsWith("--")).map(l=>l.trim().toLowerCase());
      let m=0;for(const k of ks)if(u.indexOf(k.replace(/\s+/g," "))!==-1)m++;
      ok=m>=ks.length*0.4;
      if(ok)setCodeCount(p=>p+1);
    }
    if(ok){setFb("ok");playSound("correct");setTimeout(advance,1000);}
    else{setFb("no");playSound("wrong");setTimeout(()=>setFb(null),1200);}
  };

  const generateIsland=async()=>{
    const topic=aiInput.trim();if(!topic||aiLoading)return;setAiInput("");setAiLoading(true);
    let island=buildLocalIsland(topic);
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:4096,messages:[{role:"user",content:"Roblox Luau teacher. Create course about: \""+topic+"\"\n\nJSON ONLY: {\"title\":\"...\",\"icon\":\"emoji\",\"color\":\"#hex\",\"lessons\":[{\"t\":\"Title\",\"xp\":15,\"st\":[{\"k\":\"i\",\"c\":\"Theory with **bold** and ```code```\"},{\"k\":\"m\",\"q\":\"Q?\",\"o\":[\"A\",\"B\",\"C\",\"D\"],\"a\":2}]}]}\n\n5-7 lessons, 2-4 steps. Real Luau code. ONLY JSON."}]})});
      if(res.ok){
        const data=await res.json();
        let text=(data.content||[]).filter(c=>c.type==="text").map(c=>c.text).join("");
        if(text){
          let clean=text.replace(/```json\s*/g,"").replace(/```\s*/g,"").trim();
          const s2=clean.indexOf("{"),e2=clean.lastIndexOf("}");
          if(s2!==-1&&e2!==-1){
            const parsed=JSON.parse(clean.slice(s2,e2+1));
            if(parsed.title&&parsed.lessons?.length>0){
              parsed.icon=parsed.icon||"📚";parsed.color=parsed.color||"#1cb0f6";
              parsed.lessons=parsed.lessons.filter(l=>l.t&&Array.isArray(l.st)&&l.st.length>0);
              parsed.lessons.forEach(l=>{if(!l.xp)l.xp=15;});
              if(parsed.lessons.length>0)island=parsed;
            }
          }
        }
      }
    }catch(e){}
    setAiIsland(island);setAiDone(new Set());setAiLoading(false);setPage("ai_island");
  };

  const isValidEmail=(email)=>{
    const e=email.trim().toLowerCase();
    if(!/^[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/.test(e))return false;
    const domain=e.slice(e.indexOf("@")+1);
    const known=["gmail.com","yahoo.com","hotmail.com","outlook.com","icloud.com","live.com","protonmail.com","aol.com"];
    const endings=[".dk",".com",".net",".org",".edu",".gov",".io",".co",".me",".uk",".de",".fr",".se",".no"];
    return known.includes(domain)||endings.some(e2=>domain.includes(e2));
  };

  const doLogin=async()=>{
    if(!loginEmail.trim()){setLoginError("Indtast email");return;}
    if(!isValidEmail(loginEmail)){setLoginError("Det ligner ikke en rigtig email");return;}
    if(loginStep==="form"){
      if(loginMode==="signup"){
        if(!loginPass.trim()||loginPass.length<6){setLoginError("Kodeord mindst 6 tegn");return;}
        try{const ex=await window.storage.get("account_"+loginEmail.trim().toLowerCase());if(ex){setLoginError("Email allerede registreret");return;}}catch(e){}
      }else{
        if(!loginPass.trim()){setLoginError("Indtast kodeord");return;}
        try{const acc=await window.storage.get("account_"+loginEmail.trim().toLowerCase());if(!acc){setLoginError("Ingen konto");return;}const data=JSON.parse(acc.value);if(data.pass!==loginPass){setLoginError("Forkert kodeord");return;}}catch(e){setLoginError("Fejl");return;}
      }
      setRealCode(String(100000+Math.floor(Math.random()*900000)));setVerifyCode("");setLoginStep("verify");setLoginError("");return;
    }
    if(loginStep==="verify"){
      if(verifyCode.trim()!==realCode){setLoginError("Forkert kode");return;}
      const emailKey=loginEmail.trim().toLowerCase();
      try{
        if(loginMode==="signup")await window.storage.set("account_"+emailKey,JSON.stringify({pass:loginPass}));
        await window.storage.set("current_user",emailKey);
        setUser(emailKey);setLoginError("");setLoginStep("form");
        try{const r=await window.storage.get("user_"+emailKey);if(r){const d=JSON.parse(r.value);setXp(d.xp||0);setDone(new Set(d.done||[]));setAchievements(new Set(d.achievements||[]));setCodeCount(d.codeCount||0);setAvatar(d.avatar||"🦊");setBookmarks(new Set(d.bookmarks||[]));setStreak(d.streak||1);}}catch(e){}
      }catch(e){setLoginError("Fejl");}
    }
  };
  const doLogout=async()=>{try{await window.storage.delete("current_user");}catch(e){}setUser(null);setXp(0);setDone(new Set());setAchievements(new Set());setPage("worlds");setLoginStep("form");setLoginPass("");};

  const globalStyles=<style>{"@keyframes pulse{0%,100%{box-shadow:0 0 0 3px "+C.bg+",0 0 0 6px "+C.blue+",0 6px 24px rgba(28,176,246,0.4)}50%{box-shadow:0 0 0 3px "+C.bg+",0 0 0 8px "+C.blue+",0 8px 32px rgba(28,176,246,0.7)}}@keyframes pop{0%{transform:scale(0) rotate(-180deg)}60%{transform:scale(1.2) rotate(10deg)}100%{transform:scale(1) rotate(0)}}@keyframes wiggle{0%,100%{transform:rotate(0)}25%{transform:rotate(-8deg)}75%{transform:rotate(8deg)}}@keyframes slideUp{0%{opacity:0;transform:translateY(20px)}100%{opacity:1;transform:translateY(0)}}@keyframes slideDown{0%{opacity:0;transform:translate(-50%,-20px)}100%{opacity:1;transform:translate(-50%,0)}}@keyframes fadeIn{0%{opacity:0}100%{opacity:1}}@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}@keyframes spin{0%{transform:rotate(0)}100%{transform:rotate(360deg)}}@keyframes glow{0%,100%{filter:brightness(1)}50%{filter:brightness(1.2)}}button:not(:disabled){transition:all 0.2s cubic-bezier(0.4,0,0.2,1)}button:not(:disabled):hover{transform:translateY(-1px);filter:brightness(1.1)}button:not(:disabled):active{transform:translateY(0) scale(0.98)}input,textarea{transition:border-color 0.2s,box-shadow 0.2s}input:focus,textarea:focus{border-color:"+C.blue+" !important;box-shadow:0 0 0 3px "+C.blue+"25}"}</style>;

  // ═══ SPLASH ═══
  if(showSplash) return <div style={{background:C.bg,minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:font,color:C.text,flexDirection:"column",gap:20}}>{globalStyles}<div style={{background:C.accent,color:"#111",width:80,height:80,borderRadius:20,display:"flex",alignItems:"center",justifyContent:"center",fontSize:40,fontWeight:900,animation:"bounce 1s ease-in-out infinite"}}>R</div><h1 style={{fontSize:28,fontWeight:900,margin:0,animation:"fadeIn 0.8s"}}>RobloxDev</h1><p style={{color:C.dim,fontSize:13,margin:0,animation:"fadeIn 0.8s 0.3s both"}}>Lær Roblox scripting</p></div>;

  if(loading) return <div style={{background:C.bg,minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:font,color:C.text}}>{globalStyles}<div style={{fontSize:48,animation:"spin 1s linear infinite"}}>⚙️</div></div>;

  // ═══ LOGIN ═══
  if(!user) return <div style={{background:C.bg,minHeight:"100vh",fontFamily:font,color:C.text,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>{globalStyles}<div style={{maxWidth:380,width:"100%",animation:"slideUp 0.5s cubic-bezier(0.34,1.56,0.64,1)"}}><div style={{textAlign:"center",marginBottom:36}}><div style={{background:C.accent,color:"#111",width:56,height:56,borderRadius:14,display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:28,fontWeight:900,marginBottom:14,animation:"bounce 2s ease-in-out infinite"}}>R</div><h1 style={{fontSize:28,fontWeight:900,margin:"0 0 6px"}}>RobloxDev</h1><p style={{color:C.dim,fontSize:14}}>Lær Roblox scripting gratis</p></div><div style={{background:C.surface,borderRadius:18,padding:28,border:"1px solid "+C.bdr}}>{loginStep==="verify"?<div><div style={{textAlign:"center",marginBottom:20}}><div style={{fontSize:40,marginBottom:10}}>📧</div><h3 style={{fontSize:18,fontWeight:800,margin:"0 0 8px"}}>Bekræft email</h3><p style={{color:C.dim,fontSize:13,margin:0}}>Kode sendt til</p><p style={{color:C.blue,fontSize:14,fontWeight:700,margin:"4px 0"}}>{loginEmail}</p></div><div style={{background:C.accent+"15",border:"1px solid "+C.accent+"30",borderRadius:12,padding:"12px 16px",marginBottom:20,textAlign:"center"}}><div style={{fontSize:11,color:C.accent,fontWeight:700,marginBottom:4}}>DIN KODE</div><div style={{fontSize:32,fontWeight:900,letterSpacing:8,color:C.accent}}>{realCode}</div><div style={{fontSize:10,color:C.dim,marginTop:4}}>I en rigtig app ville denne blive emailet</div></div><input value={verifyCode} onChange={e=>setVerifyCode(e.target.value.replace(/\D/g,"").slice(0,6))} onKeyDown={e=>e.key==="Enter"&&doLogin()} placeholder="000000" maxLength={6} style={{width:"100%",background:C.surfL,border:"2px solid "+C.bdr,borderRadius:10,padding:14,color:C.text,fontSize:24,fontFamily:font,outline:"none",boxSizing:"border-box",textAlign:"center",letterSpacing:8,marginBottom:14}}/>{loginError && <div style={{color:C.red,fontSize:13,marginBottom:14,textAlign:"center"}}>{loginError}</div>}<button onClick={doLogin} disabled={verifyCode.length!==6} style={{width:"100%",background:verifyCode.length===6?C.accent:"rgba(255,255,255,0.1)",color:verifyCode.length===6?"#111":C.muted,border:"none",padding:14,borderRadius:12,fontSize:16,fontWeight:800,cursor:verifyCode.length===6?"pointer":"default",fontFamily:font}}>Bekræft</button><button onClick={()=>{setLoginStep("form");setLoginError("");}} style={{width:"100%",background:"none",border:"none",color:C.dim,padding:12,fontSize:13,cursor:"pointer",fontFamily:font,marginTop:8}}>← Tilbage</button></div>:<div><div style={{display:"flex",marginBottom:24,background:C.surfL,borderRadius:10,padding:3}}>{["login","signup"].map(m=><button key={m} onClick={()=>{setLoginMode(m);setLoginError("");}} style={{flex:1,padding:10,borderRadius:8,border:"none",background:loginMode===m?C.accent:"transparent",color:loginMode===m?"#111":C.dim,fontWeight:800,fontSize:14,cursor:"pointer",fontFamily:font}}>{m==="login"?"Log ind":"Opret konto"}</button>)}</div><div style={{marginBottom:16}}><label style={{fontSize:12,fontWeight:700,color:C.dim,display:"block",marginBottom:6}}>Email</label><input value={loginEmail} onChange={e=>setLoginEmail(e.target.value)} placeholder="din@email.com" style={{width:"100%",background:C.surfL,border:"2px solid "+C.bdr,borderRadius:10,padding:"12px 14px",color:C.text,fontSize:14,fontFamily:font,outline:"none",boxSizing:"border-box"}}/></div><div style={{marginBottom:20}}><label style={{fontSize:12,fontWeight:700,color:C.dim,display:"block",marginBottom:6}}>Kodeord {loginMode==="signup" && <span style={{color:C.muted,fontWeight:400}}>(min. 6 tegn)</span>}</label><input type="password" value={loginPass} onChange={e=>setLoginPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&doLogin()} placeholder="Dit kodeord" style={{width:"100%",background:C.surfL,border:"2px solid "+C.bdr,borderRadius:10,padding:"12px 14px",color:C.text,fontSize:14,fontFamily:font,outline:"none",boxSizing:"border-box"}}/></div>{loginError && <div style={{color:C.red,fontSize:13,marginBottom:14,textAlign:"center",animation:"shake 0.3s"}}>{loginError}</div>}<button onClick={doLogin} style={{width:"100%",background:C.accent,color:"#111",border:"none",padding:14,borderRadius:12,fontSize:16,fontWeight:800,cursor:"pointer",fontFamily:font}}>{loginMode==="login"?"Log ind":"Opret konto"}</button></div>}</div><p style={{textAlign:"center",color:C.muted,fontSize:11,marginTop:16}}>100% gratis. Din progress gemmes.</p></div></div>;

  // Top bar
  const topBar=<div style={{background:C.surface,borderBottom:"1px solid "+C.bdr,padding:"0 14px",position:"sticky",top:0,zIndex:50,backdropFilter:"blur(10px)"}}><div style={{maxWidth:540,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between",height:54}}><div style={{fontWeight:900,fontSize:18,display:"flex",alignItems:"center",gap:7,cursor:"pointer"}} onClick={()=>setPage("worlds")}><span style={{background:C.accent,color:"#111",width:28,height:28,borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:900}}>R</span>RobloxDev</div><div style={{display:"flex",gap:10,alignItems:"center"}}><span style={{fontWeight:700,color:C.orange,fontSize:13}}>🔥{streak}</span><span style={{fontWeight:700,color:C.gold,fontSize:13}}>⭐{xp}</span><button onClick={()=>{setShowLang(!showLang);playSound("click");}} style={{background:C.surfL,border:"1px solid "+C.bdr,borderRadius:7,padding:"3px 8px",cursor:"pointer",fontSize:14,color:C.text,fontFamily:font}}>{LN[lang].f}</button><button onClick={()=>{setPage("profile");playSound("click");}} style={{background:"transparent",border:"none",fontSize:22,cursor:"pointer",padding:0}}>{avatar}</button></div></div></div>;

  const langModal=showLang && <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.7)",zIndex:100,display:"flex",alignItems:"center",justifyContent:"center",animation:"fadeIn 0.2s"}} onClick={()=>setShowLang(false)}><div onClick={e=>e.stopPropagation()} style={{background:C.surface,borderRadius:16,padding:18,maxWidth:380,width:"92%",maxHeight:"80vh",overflowY:"auto",border:"1px solid "+C.bdr}}><h3 style={{margin:"0 0 14px",fontSize:17,fontWeight:800}}>Sprog</h3><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5}}>{Object.entries(LN).map(([k,v])=><button key={k} onClick={()=>{setLang(k);setShowLang(false);}} style={{background:k===lang?C.accent+"20":C.surfL,border:"2px solid "+(k===lang?C.accent:C.bdr),borderRadius:8,padding:7,cursor:"pointer",display:"flex",alignItems:"center",gap:5,color:C.text,fontFamily:font,fontSize:12,fontWeight:600}}><span style={{fontSize:16}}>{v.f}</span>{v.n}</button>)}</div></div></div>;

  const avatarModal=showAvatar && <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.7)",zIndex:100,display:"flex",alignItems:"center",justifyContent:"center",animation:"fadeIn 0.2s"}} onClick={()=>setShowAvatar(false)}><div onClick={e=>e.stopPropagation()} style={{background:C.surface,borderRadius:16,padding:20,maxWidth:380,width:"92%",border:"1px solid "+C.bdr}}><h3 style={{margin:"0 0 14px",fontSize:17,fontWeight:800}}>Vælg avatar</h3><div style={{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:8}}>{AVATARS.map(a=><button key={a} onClick={()=>{setAvatar(a);setShowAvatar(false);playSound("click");}} style={{background:avatar===a?C.accent+"20":C.surfL,border:"2px solid "+(avatar===a?C.accent:C.bdr),borderRadius:10,padding:14,cursor:"pointer",fontSize:32}}>{a}</button>)}</div></div></div>;

  const bottomNav=<div style={{position:"fixed",bottom:0,left:0,right:0,background:C.surface,borderTop:"1px solid "+C.bdr,padding:"8px 0",zIndex:50,backdropFilter:"blur(10px)"}}><div style={{maxWidth:540,margin:"0 auto",display:"flex",justifyContent:"space-around"}}>{[{i:"🗺️",l:"Lær",p:"worlds"},{i:"💻",l:"Playground",p:"playground"},{i:"🏆",l:"Achievements",p:"achievements"},{i:"🤖",l:"AI",p:"ai"},{i:"👤",l:"Profil",p:"profile"}].map(tab=><button key={tab.p} onClick={()=>{setPage(tab.p);playSound("click");}} style={{background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:2,color:page===tab.p||(page==="chapters"&&tab.p==="worlds")||(page==="ai_island"&&tab.p==="ai")?C.accent:C.muted,fontFamily:font,fontSize:10,fontWeight:700}}><span style={{fontSize:22}}>{tab.i}</span>{tab.l}</button>)}</div></div>;

  // ═══ PROFILE ═══
  if(page==="profile") return <div style={{background:C.bg,minHeight:"100vh",fontFamily:font,color:C.text}}>{globalStyles}{topBar}{langModal}{avatarModal}{toast&&<Toast msg={toast.msg} type={toast.type}/>}<div style={{maxWidth:540,margin:"0 auto",padding:"20px 16px 100px",animation:"slideUp 0.4s cubic-bezier(0.34,1.56,0.64,1)"}}><div style={{background:"linear-gradient(135deg,"+C.accent+"20,"+C.blue+"20)",borderRadius:20,padding:24,textAlign:"center",border:"1px solid "+C.bdr,marginBottom:20}}><button onClick={()=>setShowAvatar(true)} style={{background:C.surfL,border:"3px solid "+C.accent,fontSize:56,width:90,height:90,borderRadius:"50%",cursor:"pointer",marginBottom:12}}>{avatar}</button><h2 style={{fontSize:20,fontWeight:900,margin:"0 0 4px"}}>{user.split("@")[0]}</h2><p style={{color:C.dim,fontSize:12,margin:0}}>{user}</p><div style={{marginTop:14,background:C.surface,borderRadius:12,padding:12,display:"flex",alignItems:"center",justifyContent:"center",gap:10}}><span style={{fontSize:24}}>👑</span><div><div style={{fontSize:11,color:C.dim}}>Level {level}</div><div style={{fontWeight:800,fontSize:15}}>{levelTitle}</div></div></div><div style={{marginTop:12}}><PBar v={xp-xpForLevel(level)} mx={100} color={C.gold} h={8} glow/><div style={{fontSize:11,color:C.dim,marginTop:4}}>{xp-xpForLevel(level)}/100 XP til level {level+1}</div></div></div><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:20}}>{[{l:"XP",v:xp,c:C.gold,i:"⭐"},{l:"Streak",v:streak,c:C.orange,i:"🔥"},{l:"Lektioner",v:done.size,c:C.blue,i:"📚"},{l:"Kode",v:codeCount,c:C.purple,i:"💻"},{l:"AI Islands",v:aiIslandsCompleted,c:C.accent,i:"🤖"},{l:"Achievements",v:achievements.size,c:C.red,i:"🏆"}].map(s=><div key={s.l} style={{background:C.surface,borderRadius:12,padding:14,border:"1px solid "+C.bdr}}><div style={{fontSize:20,marginBottom:4}}>{s.i}</div><div style={{fontSize:22,fontWeight:900,color:s.c}}>{s.v}</div><div style={{fontSize:11,color:C.dim}}>{s.l}</div></div>)}</div><div style={{background:C.surface,borderRadius:12,padding:16,border:"1px solid "+C.bdr,marginBottom:14}}><h3 style={{margin:"0 0 12px",fontSize:14,fontWeight:800}}>⚙️ Indstillinger</h3><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 0"}}><span style={{fontSize:13}}>🔊 Lyde</span><button onClick={()=>{setSoundOn(!soundOn);playSound("click");}} style={{width:44,height:24,borderRadius:12,background:soundOn?C.accent:C.surfL,border:"none",cursor:"pointer",position:"relative"}}><div style={{width:20,height:20,borderRadius:"50%",background:"#fff",position:"absolute",top:2,left:soundOn?22:2,transition:"left 0.2s"}}/></button></div></div><button onClick={doLogout} style={{width:"100%",background:C.red+"20",color:C.red,border:"1px solid "+C.red+"40",padding:12,borderRadius:10,cursor:"pointer",fontWeight:700,fontSize:13,fontFamily:font}}>Log ud</button></div>{bottomNav}</div>;

  // ═══ ACHIEVEMENTS ═══
  if(page==="achievements") return <div style={{background:C.bg,minHeight:"100vh",fontFamily:font,color:C.text}}>{globalStyles}{topBar}{langModal}{toast&&<Toast msg={toast.msg} type={toast.type}/>}<div style={{maxWidth:540,margin:"0 auto",padding:"20px 16px 100px",animation:"slideUp 0.4s cubic-bezier(0.34,1.56,0.64,1)"}}><h2 style={{fontSize:22,fontWeight:900,margin:"0 0 4px"}}>🏆 Achievements</h2><p style={{color:C.dim,fontSize:13,marginBottom:20}}>{achievements.size} af {ACHIEVEMENTS.length} låst op</p><PBar v={achievements.size} mx={ACHIEVEMENTS.length} color={C.gold} h={10} glow/><div style={{marginTop:20,display:"flex",flexDirection:"column",gap:10}}>{ACHIEVEMENTS.map(a=>{const unlocked=achievements.has(a.id);return <div key={a.id} style={{background:unlocked?"linear-gradient(135deg,"+C.gold+"15,"+C.accent+"10)":C.surface,borderRadius:14,padding:16,border:"1px solid "+(unlocked?C.gold+"40":C.bdr),display:"flex",gap:14,alignItems:"center",opacity:unlocked?1:0.5,transition:"all 0.3s"}}><div style={{fontSize:36,filter:unlocked?"none":"grayscale(1)"}}>{a.icon}</div><div style={{flex:1}}><div style={{fontWeight:800,fontSize:14,marginBottom:2}}>{a.name}</div><div style={{fontSize:12,color:C.dim}}>{a.desc}</div></div>{unlocked && <div style={{background:C.gold,color:"#111",padding:"3px 10px",borderRadius:20,fontSize:10,fontWeight:800}}>✓</div>}</div>;})}</div></div>{bottomNav}</div>;

  // ═══ PLAYGROUND ═══
  if(page==="playground") return <div style={{background:C.bg,minHeight:"100vh",fontFamily:font,color:C.text}}>{globalStyles}{topBar}{langModal}{toast&&<Toast msg={toast.msg} type={toast.type}/>}<div style={{maxWidth:700,margin:"0 auto",padding:"20px 16px 100px",animation:"slideUp 0.4s cubic-bezier(0.34,1.56,0.64,1)"}}><div style={{textAlign:"center",marginBottom:20}}><span style={{fontSize:44}}>💻</span><h2 style={{fontSize:22,fontWeight:900,margin:"8px 0 4px"}}>Code Playground</h2><p style={{color:C.dim,fontSize:13}}>Test din Luau kode frit - ingen regler!</p></div><CodeEditor value={playgroundCode} onChange={setPlaygroundCode}/><div style={{display:"flex",gap:8,marginTop:10}}><button onClick={()=>{setPlaygroundOutput(runLua(playgroundCode));playSound("click");}} style={{background:C.accent,color:"#111",border:"none",padding:"10px 20px",borderRadius:10,cursor:"pointer",fontWeight:800,fontSize:13,fontFamily:font,flex:1}}>▶ Kør kode</button><button onClick={()=>{setPlaygroundCode("-- Velkommen til Code Playground!\n\n");setPlaygroundOutput("");}} style={{background:C.surfL,color:C.text,border:"1px solid "+C.bdr,padding:"10px 20px",borderRadius:10,cursor:"pointer",fontWeight:700,fontSize:13,fontFamily:font}}>🗑️ Ryd</button></div>{playgroundOutput && <div style={{background:"#0a0a15",borderRadius:10,padding:14,marginTop:12,border:"1px solid "+C.bdr}}><div style={{fontSize:10,color:C.muted,fontWeight:700,marginBottom:6}}>OUTPUT</div><pre style={{margin:0,fontSize:13,color:"#7ee787",fontFamily:mono,whiteSpace:"pre-wrap"}}>{playgroundOutput}</pre></div>}</div>{bottomNav}</div>;

  // ═══ AI TEACHER ═══
  if(page==="ai") return <div style={{background:C.bg,minHeight:"100vh",fontFamily:font,color:C.text}}>{globalStyles}{topBar}{langModal}{toast&&<Toast msg={toast.msg} type={toast.type}/>}<div style={{maxWidth:540,margin:"0 auto",padding:"20px 16px 100px",animation:"slideUp 0.4s cubic-bezier(0.34,1.56,0.64,1)"}}><div style={{textAlign:"center",marginBottom:24}}><span style={{fontSize:56,animation:"wiggle 3s ease-in-out infinite",display:"inline-block"}}>🤖</span><h2 style={{fontSize:22,fontWeight:900,margin:"10px 0 6px"}}>AI Teacher</h2><p style={{color:C.dim,fontSize:13}}>Skriv hvad du vil lære - jeg laver en <strong style={{color:C.blue}}>hel island</strong>!</p></div>{aiLoading && <div style={{textAlign:"center",padding:20}}><div style={{fontSize:32,animation:"spin 1s linear infinite",display:"inline-block"}}>⚙️</div><p style={{color:C.dim,fontSize:13,marginTop:8}}>Bygger din island...</p></div>}<div style={{marginBottom:20}}><div style={{fontSize:12,fontWeight:700,color:C.dim,marginBottom:8}}>POPULÆRE EMNER</div><div style={{display:"flex",flexWrap:"wrap",gap:6}}>{["🛡️ Anti-Cheat","🎲 Round System","⚔️ Combat","🎒 Inventory","💾 DataStore","👥 Party System","🐾 Pet System","🔄 Trading","🏠 Building","🎵 Music Player"].map(label=>{const q=label.slice(2).trim().toLowerCase();return <button key={q} onClick={()=>setAiInput(q)} style={{background:C.surfL,border:"1px solid "+C.bdr,borderRadius:10,padding:"8px 14px",color:C.text,fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:font}}>{label}</button>;})}</div></div><div style={{display:"flex",gap:8}}><input value={aiInput} onChange={e=>setAiInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&generateIsland()} placeholder="F.eks. pet system, party system..." style={{flex:1,background:C.surfL,border:"2px solid "+C.bdr,borderRadius:12,padding:"14px 16px",color:C.text,fontSize:14,fontFamily:font,outline:"none"}} disabled={aiLoading}/><button onClick={generateIsland} disabled={!aiInput.trim()||aiLoading} style={{background:C.accent,color:"#111",border:"none",borderRadius:12,padding:"0 22px",fontWeight:800,fontSize:14,cursor:"pointer",fontFamily:font,opacity:!aiInput.trim()||aiLoading?0.5:1}}>{aiLoading?"...":"Go"}</button></div></div>{bottomNav}</div>;

  // ═══ AI ISLAND ═══
  if(page==="ai_island"&&aiIsland) return <div style={{background:C.bg,minHeight:"100vh",fontFamily:font,color:C.text}}>{globalStyles}{topBar}{langModal}{toast&&<Toast msg={toast.msg} type={toast.type}/>}<div style={{maxWidth:540,margin:"0 auto",padding:"12px 16px 100px",animation:"slideUp 0.4s cubic-bezier(0.34,1.56,0.64,1)"}}><button onClick={()=>setPage("ai")} style={{background:"none",border:"1px solid "+C.bdr,color:C.dim,padding:"5px 14px",borderRadius:8,cursor:"pointer",fontSize:12,fontFamily:font,marginBottom:14}}>← Tilbage</button><div style={{background:"linear-gradient(135deg,"+aiIsland.color+"15,"+aiIsland.color+"08)",borderRadius:16,padding:"20px 22px",border:"2px solid "+aiIsland.color+"40",marginBottom:24,textAlign:"center"}}><span style={{fontSize:44}}>{aiIsland.icon}</span><h2 style={{fontSize:20,fontWeight:900,margin:"8px 0 4px"}}>{aiIsland.title}</h2><p style={{color:C.dim,fontSize:12}}>{aiIsland.lessons.length} lektioner</p><div style={{marginTop:12,maxWidth:200,margin:"12px auto 0"}}><PBar v={aiDone.size} mx={aiIsland.lessons.length} color={aiIsland.color} h={8} glow/></div></div><div style={{display:"flex",flexDirection:"column",alignItems:"center"}}>{aiIsland.lessons.map((les,li)=>{const key="ai-"+li;const d=aiDone.has(key);const prev=li===0||aiDone.has("ai-"+(li-1));const act=!d&&prev;const lk=!d&&!act;const ox=li%2===0?-30:30;return <div key={li} style={{display:"flex",flexDirection:"column",alignItems:"center"}}>{li>0 && <PathLine done={d}/>}<div style={{transform:"translateX("+ox+"px)"}}><HexNode done={d} active={act} locked={lk} onClick={()=>!lk&&startL({...les,key},true)}/></div><div style={{transform:"translateX("+ox+"px)",marginTop:4,fontSize:11,fontWeight:700,color:lk?C.muted:d?aiIsland.color:C.text,textAlign:"center",maxWidth:120}}>{les.t}</div>{act && <button onClick={()=>startL({...les,key},true)} style={{transform:"translateX("+ox+"px)",marginTop:6,background:C.blue,color:"#fff",border:"none",padding:"7px 22px",borderRadius:10,fontWeight:800,fontSize:12,cursor:"pointer",fontFamily:font,textTransform:"uppercase"}}>Fortsæt</button>}</div>;})}</div></div>{bottomNav}</div>;

  // ═══ WORLDS ═══
  if(page==="worlds") return <div style={{background:C.bg,minHeight:"100vh",fontFamily:font,color:C.text}}>{globalStyles}{topBar}{langModal}{toast&&<Toast msg={toast.msg} type={toast.type}/>}<div style={{maxWidth:540,margin:"0 auto",padding:"16px 16px 100px",animation:"slideUp 0.4s cubic-bezier(0.34,1.56,0.64,1)"}}><div style={{background:"linear-gradient(135deg,"+C.accent+"20,"+C.blue+"15)",borderRadius:16,padding:16,marginBottom:16,border:"1px solid "+C.bdr,display:"flex",alignItems:"center",gap:14}}><div style={{fontSize:36}}>{avatar}</div><div style={{flex:1}}><div style={{fontSize:11,color:C.dim,fontWeight:700}}>VELKOMMEN TILBAGE</div><div style={{fontSize:16,fontWeight:800}}>{levelTitle} lvl {level}</div><div style={{marginTop:6}}><PBar v={xp-xpForLevel(level)} mx={100} color={C.gold} h={6}/></div></div></div><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 Søg lektioner..." style={{width:"100%",background:C.surface,border:"1px solid "+C.bdr,borderRadius:12,padding:"10px 14px",color:C.text,fontSize:13,fontFamily:font,outline:"none",boxSizing:"border-box",marginBottom:16}}/><div style={{display:"flex",flexDirection:"column",gap:10}}>{WORLDS.map((w,wi)=>{const open=worldOpen(wi);const prog=worldProg(wi);const comp=prog.d===prog.t&&prog.t>0;if(search && !w.name.toLowerCase().includes(search.toLowerCase()))return null;return <div key={wi} onClick={()=>{if(open){setWorldIdx(wi);setPage("chapters");playSound("click");}}} style={{background:open?w.bg:"linear-gradient(135deg,#1a1a28,#1a1a28)",borderRadius:16,padding:"18px 20px",border:"2px solid "+(open?w.color+"50":"rgba(255,255,255,0.03)"),cursor:open?"pointer":"default",opacity:open?1:0.35,transition:"all 0.3s",position:"relative"}}>{comp && <div style={{position:"absolute",top:10,right:12,background:w.color,color:"#111",padding:"2px 10px",borderRadius:20,fontSize:10,fontWeight:800}}>✓</div>}<div style={{display:"flex",alignItems:"center",gap:14}}><span style={{fontSize:36,filter:open?"none":"grayscale(1)"}}>{w.icon}</span><div style={{flex:1}}><div style={{fontSize:10,fontWeight:800,textTransform:"uppercase",letterSpacing:2,color:open?w.color:C.muted}}>Verden {wi+1}</div><div style={{fontSize:17,fontWeight:900}}>{w.name}</div><div style={{fontSize:11,color:C.dim}}>{w.desc}</div></div></div>{open && <div style={{marginTop:12,display:"flex",alignItems:"center",gap:8}}><PBar v={prog.d} mx={prog.t||1} color={w.color} h={7} glow/><span style={{fontSize:11,fontWeight:700,color:w.color}}>{prog.d}/{prog.t}</span></div>}</div>;})}</div></div>{bottomNav}</div>;

  // ═══ CHAPTERS ═══
  if(page==="chapters"){const w=WORLDS[worldIdx];return <div style={{background:C.bg,minHeight:"100vh",fontFamily:font,color:C.text}}>{globalStyles}{topBar}{langModal}{toast&&<Toast msg={toast.msg} type={toast.type}/>}<div style={{maxWidth:540,margin:"0 auto",padding:"12px 16px 100px",animation:"slideUp 0.4s cubic-bezier(0.34,1.56,0.64,1)"}}><button onClick={()=>setPage("worlds")} style={{background:"none",border:"1px solid "+C.bdr,color:C.dim,padding:"5px 14px",borderRadius:8,cursor:"pointer",fontSize:12,fontFamily:font,marginBottom:14}}>← Tilbage</button><div style={{background:w.bg,borderRadius:14,padding:"14px 18px",border:"2px solid "+w.color+"40",marginBottom:20}}><div style={{display:"flex",alignItems:"center",gap:12}}><span style={{fontSize:32}}>{w.icon}</span><div><div style={{fontSize:10,fontWeight:800,color:w.color,textTransform:"uppercase",letterSpacing:2}}>Verden {worldIdx+1}</div><div style={{fontSize:18,fontWeight:900}}>{w.name}</div></div></div></div>{chapters.map((ch,ci)=>{const open=chOpen(worldIdx,ci);const comp=chDone(worldIdx,ci);const prog=chProg(worldIdx,ci);const hue=(ci*37+worldIdx*60)%360;const col="hsl("+hue+",65%,55%)";return <div key={ci} style={{marginBottom:6}}><div style={{background:open?"hsl("+hue+",35%,14%)":"#1a1a28",borderRadius:12,padding:"12px 16px",border:"2px solid "+(open?col+"45":"rgba(255,255,255,0.02)"),opacity:open?1:0.35,position:"relative"}}>{comp && <div style={{position:"absolute",top:8,right:10,background:col,color:"#111",padding:"1px 8px",borderRadius:20,fontSize:9,fontWeight:800}}>✓</div>}<div style={{display:"flex",alignItems:"center",gap:10}}><span style={{fontSize:22,filter:open?"none":"grayscale(1)"}}>{ch.i}</span><div style={{flex:1}}><div style={{fontSize:14,fontWeight:800}}>{ch.t}</div><div style={{fontSize:11,color:C.dim}}>{ch.d}</div></div></div>{open && <div style={{marginTop:10,display:"flex",alignItems:"center",gap:6}}><PBar v={prog} mx={ch.ls.length} color={col} h={6}/><span style={{fontSize:10,fontWeight:700,color:col}}>{prog}/{ch.ls.length}</span></div>}</div>{open && <div style={{padding:"8px 0 12px",display:"flex",flexDirection:"column",alignItems:"center"}}>{ch.ls.map((les,li)=>{const key=worldIdx+"-"+ci+"-"+li;const d=done.has(key);const pk=li>0?worldIdx+"-"+ci+"-"+(li-1):null;const pd=pk===null||done.has(pk);const act=!d&&pd;const lk=!d&&!act;const ox=li%2===0?-30:30;return <div key={li} style={{display:"flex",flexDirection:"column",alignItems:"center"}}>{li>0 && <PathLine done={d}/>}<div style={{transform:"translateX("+ox+"px)"}}><HexNode done={d} active={act} locked={lk} onClick={()=>!lk&&startL({...les,key})}/></div><div style={{transform:"translateX("+ox+"px)",marginTop:4,fontSize:10,fontWeight:700,color:lk?C.muted:d?col:C.text,textAlign:"center",maxWidth:100}}>{les.t}</div>{act && <button onClick={()=>startL({...les,key})} style={{transform:"translateX("+ox+"px)",marginTop:5,background:C.blue,color:"#fff",border:"none",padding:"5px 18px",borderRadius:10,fontWeight:800,fontSize:11,cursor:"pointer",fontFamily:font,textTransform:"uppercase"}}>Fortsæt</button>}</div>;})}</div>}</div>;})}</div>{bottomNav}</div>;}

  // ═══ COMPLETE ═══
  if(page==="complete") return <div style={{background:C.bg,minHeight:"100vh",fontFamily:font,color:C.text,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center",padding:24}}>{globalStyles}<Confetti show={confetti}/>{toast&&<Toast msg={toast.msg} type={toast.type}/>}<div style={{fontSize:72,marginBottom:12,animation:"pop 0.6s cubic-bezier(0.34,1.56,0.64,1)"}}>🎉</div><h1 style={{fontSize:26,fontWeight:900,marginBottom:6,animation:"slideUp 0.4s 0.1s both"}}>Lektion klaret!</h1><p style={{color:C.dim,fontSize:13,marginBottom:28,animation:"slideUp 0.4s 0.2s both"}}>{cur?.t}</p><div style={{display:"flex",gap:24,marginBottom:32,animation:"slideUp 0.4s 0.3s both"}}><div><div style={{fontSize:28,fontWeight:900,color:C.gold}}>+{earned}</div><div style={{fontSize:10,color:C.muted}}>XP</div></div><div><div style={{fontSize:28,fontWeight:900,color:C.accent}}>⭐{xp}</div><div style={{fontSize:10,color:C.muted}}>Total</div></div></div><button onClick={()=>setPage("chapters")} style={{background:C.accent,color:"#111",border:"none",padding:"12px 44px",borderRadius:12,fontSize:15,fontWeight:800,cursor:"pointer",fontFamily:font,textTransform:"uppercase",animation:"slideUp 0.4s 0.4s both"}}>Fortsæt</button></div>;

  // ═══ LESSON ═══
  if(page==="lesson"&&cur&&step){
    const canChk=step.k==="i"||(step.k==="m"&&sel!==null)||(step.k==="f"&&fill.trim())||step.k==="c";
    return <div style={{background:C.bg,minHeight:"100vh",fontFamily:font,color:C.text,display:"flex",flexDirection:"column"}}>{globalStyles}{toast&&<Toast msg={toast.msg} type={toast.type}/>}<div style={{padding:"10px 14px 6px",display:"flex",alignItems:"center",gap:8}}><button onClick={()=>setPage(cur.isAi?"ai_island":"chapters")} style={{background:"none",border:"none",color:C.dim,fontSize:18,cursor:"pointer",fontFamily:font}}>✕</button><div style={{flex:1}}><PBar v={si+(fb==="ok"?1:0)} mx={cur.st.length} glow/></div><span style={{fontWeight:700,color:C.gold,fontSize:11}}>+{cur.xp} XP</span></div><div style={{flex:1,maxWidth:600,margin:"0 auto",padding:"10px 16px 120px",width:"100%",boxSizing:"border-box",animation:"slideUp 0.3s"}}>{step.k==="i" && <Info text={step.c}/>}{step.k==="m" && <div><h2 style={{fontSize:17,fontWeight:800,marginBottom:18,lineHeight:1.4}}>{step.q}</h2><div style={{display:"flex",flexDirection:"column",gap:8}}>{step.o.map((o,oi)=>{const s=sel===oi,ic=fb&&oi===step.a,iw=fb==="no"&&s;let bc=C.bdr,bg=C.surface;if(s&&!fb){bc=C.blue;bg=C.blue+"10";}if(ic&&fb){bc=C.accent;bg=C.accent+"12";}if(iw){bc=C.red;bg=C.red+"12";}return <button key={oi} onClick={()=>{if(!fb){setSel(oi);playSound("click");}}} style={{background:bg,border:"2px solid "+bc,borderRadius:12,padding:"12px 14px",color:C.text,fontSize:14,fontWeight:600,cursor:fb?"default":"pointer",fontFamily:font,textAlign:"left",display:"flex",alignItems:"center",gap:10,animation:iw?"shake 0.3s":"none"}}><span style={{width:26,height:26,borderRadius:"50%",border:"2px solid "+(s?C.blue:"rgba(255,255,255,0.1)"),display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,background:ic&&fb?C.accent:iw?C.red:"transparent",color:(ic&&fb)||iw?"#fff":C.dim,flexShrink:0}}>{ic&&fb?"✓":iw?"✕":String.fromCharCode(65+oi)}</span>{o}</button>;})}</div></div>}{step.k==="f" && <div><h2 style={{fontSize:17,fontWeight:800,marginBottom:8}}>{step.p}</h2><div style={{background:"#0a0a15",borderRadius:12,padding:16,border:"1px solid "+C.bdr}}><pre style={{fontFamily:mono,fontSize:15,lineHeight:1.7,color:"#e0e0e0",margin:0,whiteSpace:"pre-wrap"}}>{step.t.split("___").map((p,i,a)=><span key={i}>{p}{i<a.length-1 && <input value={fill} onChange={e=>setFill(e.target.value)} style={{background:fb==="ok"?"rgba(88,204,2,0.2)":fb==="no"?"rgba(255,75,75,0.2)":"rgba(28,176,246,0.15)",border:"2px solid "+(fb==="ok"?C.accent:fb==="no"?C.red:C.blue),borderRadius:7,color:"#fff",padding:"3px 10px",fontSize:15,fontFamily:mono,width:Math.max(55,fill.length*10+22),outline:"none"}} placeholder="?" autoFocus/>}</span>)}</pre></div></div>}{step.k==="c" && <div><div style={{background:C.blue+"10",border:"1px solid "+C.blue+"30",borderRadius:12,padding:"10px 14px",marginBottom:12}}><div style={{fontSize:10,fontWeight:800,color:C.blue,textTransform:"uppercase",letterSpacing:1.5,marginBottom:2}}>🎯 Opgave</div><p style={{margin:0,fontSize:13,lineHeight:1.5}}>{step.task}</p></div><CodeEditor value={code} onChange={setCode}/><div style={{display:"flex",gap:6,marginTop:8,flexWrap:"wrap"}}><button onClick={()=>{setOutput(runLua(code));playSound("click");}} style={{background:C.surfL,color:C.text,border:"1px solid "+C.bdr,padding:"7px 14px",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:11,fontFamily:font}}>▶ Kør</button>{step.h && <button onClick={()=>setHintOn(!hintOn)} style={{background:C.surfL,color:C.gold,border:"1px solid "+C.gold+"25",padding:"7px 14px",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:11,fontFamily:font}}>💡 Hint</button>}<button onClick={()=>{setCode(origCode);setOutput("");}} style={{background:C.surfL,color:C.red,border:"1px solid "+C.red+"30",padding:"7px 14px",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:11,fontFamily:font}}>🔄 Reset</button></div>{hintOn && step.h && <div style={{background:C.gold+"08",border:"1px solid "+C.gold+"20",borderRadius:10,padding:"8px 12px",marginTop:8,fontSize:12,color:C.gold,animation:"slideUp 0.3s"}}>💡 {step.h}</div>}{output && <div style={{background:"#0a0a15",borderRadius:10,padding:"8px 12px",marginTop:8,border:"1px solid "+C.bdr}}><div style={{fontSize:9,color:C.muted,fontWeight:700,marginBottom:2}}>OUTPUT</div><pre style={{margin:0,fontSize:12,color:"#7ee787",fontFamily:mono,whiteSpace:"pre-wrap"}}>{output}</pre></div>}</div>}</div><div style={{position:"fixed",bottom:0,left:0,right:0,background:fb==="ok"?C.accent+"15":fb==="no"?C.red+"15":C.surface,borderTop:"1px solid "+(fb==="ok"?C.accent:fb==="no"?C.red:C.bdr),padding:"10px 16px",backdropFilter:"blur(10px)"}}><div style={{maxWidth:600,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between"}}>{fb?<div style={{display:"flex",alignItems:"center",gap:6}}><span style={{fontSize:18}}>{fb==="ok"?"🎉":"😕"}</span><span style={{fontWeight:800,fontSize:14,color:fb==="ok"?C.accent:C.red}}>{fb==="ok"?"Korrekt!":"Prøv igen!"}</span></div>:<div/>}<button onClick={()=>{if(fb)return;if(step.k==="i"){playSound("click");advance();}else check();}} disabled={!canChk||fb==="ok"} style={{background:canChk&&fb!=="ok"?C.accent:"rgba(255,255,255,0.08)",color:canChk?"#111":C.muted,border:"none",padding:"10px 36px",borderRadius:12,fontSize:14,fontWeight:800,cursor:canChk?"pointer":"default",fontFamily:font,textTransform:"uppercase",opacity:fb==="ok"?0.5:1}}>{step.k==="i"?"Fortsæt":fb==="ok"?"✓":"Tjek"}</button></div></div></div>;
  }

  return null;
}
