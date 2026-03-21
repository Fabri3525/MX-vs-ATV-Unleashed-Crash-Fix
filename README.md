# MX vs. ATV Unleashed Crash Fix
A Node.js script that fixes **MX vs. ATV Unleashed** crashing when starting a race.

The instability is caused by the Sunflare effect during the race loading screen. This tool automates the tedious process of manually hex-editing map files. It iterates through the game's .pak archives and disables the sunflare parameters, ensuring full compatibility with 64-bit Windows 10 and 11.

---

## Key Features:

- No need to edit files one by one.
- Only modifies specific hex strings.
- Once applied, the game will no longer crash during the race loading sequence.

---

## How to Use:
- Run as Administrator (required to modify files in Program Files).
- You will see a menu to choose your game source. Type the number that matches your version and press Enter.
- The script will search for the map files. Once found, it will apply the fix to each one. This usually takes only a few seconds.
