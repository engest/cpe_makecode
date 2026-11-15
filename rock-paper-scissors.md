# Rock-Paper-Scissors Showdown

## Introduction @unplugged
Have you ever played **Rock-Paper-Scissors** to settle a tie or challenge a friend? Today we are turning our gadgets into wireless dueling badges that beam our secret choices across the room using **Infrared (IR)** light and automatically referee who won!

To do this, we will use `||input:Input||` events (buttons and shaking), `||network:Network||` blocks (sending and receiving infrared numbers), `||variables:Variables||` (remembering our choice and doing a math trick), and `||logic:Logic||` (comparing choices to see who wins).

Our game has three secret weapons. Each weapon has a button you press to lock it in:

| Choice | Number | Button | Color | Tone |
| :--- | :--- | :--- | :--- | :--- |
| **Rock** | **1** | Button A | Red | Middle C (262) |
| **Paper** | **2** | Button B | Blue | Middle E (330) |
| **Scissors** | **3** | Buttons A+B | Green | Middle G (392) |

## Step 1: Create the Variables
Our game needs to remember our chosen weapon and the math difference between our choice and our opponent's choice!
Go to the `||variables:VARIABLES||` drawer and click `||variables:Make a Variable...||` to create each of these variables: `my_choice` and `diff`.

* `||variables:my_choice||` will hold the number (`1`, `2`, or `3`) of the weapon you picked.
* `||variables:diff||` will hold the answer when we subtract our opponent's number from `||variables:my_choice||`.

When your gadget turns on, let's make sure you start with **Rock** (`1`) ready to go! Open the `||loops:LOOPS||` drawer and drag out an `||loops:on start||` block (if it is not already on your workspace). Go to the `||variables:VARIABLES||` drawer, grab a `||variables:set my_choice to 0||` block, snap it inside `||loops:on start||`, and change the `0` to `1`.

```blocks
let my_choice = 1
let diff = 0
```

## Step 2: Pick Rock with Button A
When you press `||input:button A||`, we want to set `||variables:my_choice||` to `1`, flash the lights red, and play a note!
Open the `||input:INPUT||` drawer and drag an `||input:on button A click||` block onto your workspace.
Inside it, snap in these four blocks in order:
1. From the `||variables:VARIABLES||` drawer, add a `||variables:set my_choice to 0||` block and change the `0` to `1`.
2. From the `||light:LIGHT||` drawer, add a `||light:set all pixels to red||` block.
3. From the `||music:MUSIC||` drawer, add a `||music:play tone at Middle C for 1/2 beat||` block (Middle C is `262`).
4. From the `||light:LIGHT||` drawer, add a `||light:clear||` block at the bottom so your secret color turns off and your opponent can't peek!

```blocks
let my_choice = 1
input.buttonA.onEvent(ButtonEvent.Click, function () {
    my_choice = 1
    light.setAll(0xff0000)
    music.playTone(262, music.beat(BeatFraction.Half))
    light.clear()
})
```

## Step 3: Pick Paper and Scissors
Now let's set up `||input:button B||` for **Paper** (`2`) and `||input:buttons A+B||` for **Scissors** (`3`)!
Right-click on your `||input:on button A click||` block and click **Duplicate** twice so you have three button blocks total. Use the pull-down menu on the new blocks to change the second one to `||input:button B||` and the third one to `||input:buttons A+B||`.
Update the `||variables:set my_choice to 0||` numbers, `||light:set all pixels to red||` colors, and `||music:play tone at Middle C for 1/2 beat||` notes inside your duplicated blocks using this chart:

| Button | `||variables:my_choice||` | `||light:set all pixels||` Color | `||music:play tone||` Note |
| :--- | :--- | :--- | :--- |
| `||input:button A||` | `1` | Red | Middle C (262) |
| `||input:button B||` | `2` | Blue | Middle E (330) |
| `||input:buttons A+B||` | `3` | Green | Middle G (392) |

```blocks
let my_choice = 1
input.buttonA.onEvent(ButtonEvent.Click, function () {
    my_choice = 1
    light.setAll(0xff0000)
    music.playTone(262, music.beat(BeatFraction.Half))
    light.clear()
})
input.buttonB.onEvent(ButtonEvent.Click, function () {
    my_choice = 2
    light.setAll(0x0000ff)
    music.playTone(330, music.beat(BeatFraction.Half))
    light.clear()
})
input.buttonsAB.onEvent(ButtonEvent.Click, function () {
    my_choice = 3
    light.setAll(0x00ff00)
    music.playTone(392, music.beat(BeatFraction.Half))
    light.clear()
})
```

## Step 4: Shake to Shoot!
Once both players have picked their secret weapon, you will point your boards at each other and **Shake** to beam your number across with infrared light!
Open the `||input:INPUT||` drawer and drag an `||input:on shake||` block onto your workspace.
Inside the `||input:on shake||` block:
1. Open the `||network:NETWORK||` drawer and snap in an `||network:infrared send number 0||` block.
2. Open the `||variables:VARIABLES||` drawer and drag `||variables:my_choice||` over the `0` inside `||network:infrared send number 0||`.
3. Open the `||music:MUSIC||` drawer and snap in a `||music:play sound pew pew||` block right underneath it.

```blocks
let my_choice = 1
input.onGesture(Gesture.Shake, function () {
    network.infraredSendNumber(my_choice)
    music.pewPew.play()
})
```

## Step 5: Receive and Calculate the Difference
When your gadget catches the infrared number from your opponent's board, we can use a cool subtraction trick to figure out who won!
Open the `||network:NETWORK||` drawer and drag an `||network:on infrared received num||` block onto your workspace.
Inside it, go to the `||variables:VARIABLES||` drawer and snap in a `||variables:set diff to 0||` block.
Next, open the `||math:MATH||` drawer, grab a `||math:0 - 0||` subtraction block, and drop it over the `0` of `||variables:set diff to 0||`.
From the `||variables:VARIABLES||` drawer, drag `||variables:my_choice||` into the left `0` of the `||math:0 - 0||` block. Then drag the `||variables:num||` block directly from the `||network:on infrared received num||` header and drop it into the right `0` so it calculates `||math:my_choice - num||`!

```blocks
let diff = 0
let my_choice = 1
network.onInfraredReceivedNumber(function (num) {
    diff = my_choice - num
})
```

## Step 6: Check for a Tie or Win!
Look at the math when we subtract `||math:my_choice - num||`:
* If we picked the **same** weapon, `||variables:diff||` is `0` (**Tie!**).
* Paper beats Rock (`2 - 1 = 1`), Scissors beats Paper (`3 - 2 = 1`), and Rock beats Scissors (`1 - 3 = -2`). That means you **ONLY WIN** when `||variables:diff||` is `1` **or** `-2`!

Open the `||logic:LOGIC||` drawer, grab an `||logic:if true then / else||` block, and snap it right under `||variables:set diff to my_choice - num||`. Click the **(+)** plus icon at the bottom of the `||logic:if||` block once so you have `||logic:if||`, one `||logic:else if||`, and `||logic:else||`.

1. **For the `||logic:if||` condition (Tie):** From the `||logic:LOGIC||` drawer, drop a `||logic:0 = 0||` block over `true`. Drag `||variables:diff||` from the `||variables:VARIABLES||` drawer into the left `0`, and leave the right side as `0`.
2. **For the `||logic:else if||` condition (Win):** From the `||logic:LOGIC||` drawer, drop a `||logic:or||` block into the `||logic:else if||` hexagon. Then grab two `||logic:0 = 0||` blocks from `||logic:LOGIC||` and drop one into the left side of the `||logic:or||` block and one into the right side. Drag `||variables:diff||` from `||variables:VARIABLES||` into the first `0` of both `||logic:0 = 0||` blocks. Set the first comparison to `||logic:diff = 1||` and the second comparison to `||logic:diff = -2||`. Check the Hint to make sure your block matches!

```blocks
let diff = 0
let my_choice = 1
network.onInfraredReceivedNumber(function (num) {
    diff = my_choice - num
    if (diff == 0) {
    	
    } else if (diff == 1 || diff == -2) {
    	
    } else {
    	
    }
})
```

## Step 7: Show the Winner with Lights and Sounds!
Now let's fill in the lights and sounds for a **Tie**, a **Win**, and a **Loss**!
* **Inside `||logic:if diff = 0||` (Tie):**
  From the `||light:LIGHT||` drawer, add a `||light:show ring||` block and color all 10 pixels **yellow**. Underneath it, from the `||music:MUSIC||` drawer, add a `||music:play sound jump up||` block.
* **Inside `||logic:else if diff = 1 or diff = -2||` (You Win!):**
  From the `||music:MUSIC||` drawer, add a `||music:play sound ba ding||` block. Underneath it, from the `||light:LIGHT||` drawer, add a `||light:show animation for 500 ms||` block, keep the **rainbow** animation, and change `500 ms` to `2000 ms`.
* **Inside `||logic:else||` (You Lose!):**
  From the `||light:LIGHT||` drawer, add a `||light:show ring||` block and color all 10 pixels **red**. Underneath it, from the `||music:MUSIC||` drawer, add a `||music:play sound wawawawaa||` block.

Finally, at the *very bottom* of `||network:on infrared received num||` (outside of the `||logic:if / else||` block), open the `||control:CONTROL||` drawer (under `||advanced:ADVANCED||`) and add a `||control:wait 4 μs||` block, changing `4` to `2000000`. Right below that, add a `||light:clear||` block from the `||light:LIGHT||` drawer so the board resets for the next round!

```blocks
let my_choice = 1
let diff = 0
input.buttonA.onEvent(ButtonEvent.Click, function () {
    my_choice = 1
    light.setAll(0xff0000)
    music.playTone(262, music.beat(BeatFraction.Half))
    light.clear()
})
input.buttonB.onEvent(ButtonEvent.Click, function () {
    my_choice = 2
    light.setAll(0x0000ff)
    music.playTone(330, music.beat(BeatFraction.Half))
    light.clear()
})
input.buttonsAB.onEvent(ButtonEvent.Click, function () {
    my_choice = 3
    light.setAll(0x00ff00)
    music.playTone(392, music.beat(BeatFraction.Half))
    light.clear()
})
input.onGesture(Gesture.Shake, function () {
    network.infraredSendNumber(my_choice)
    music.pewPew.play()
})
network.onInfraredReceivedNumber(function (num) {
    diff = my_choice - num
    if (diff == 0) {
        light.showRing(
        `yellow yellow yellow yellow yellow yellow yellow yellow yellow yellow`
        )
        music.jumpUp.play()
    } else if (diff == 1 || diff == -2) {
        music.baDing.play()
        light.showAnimation(light.rainbowAnimation, 2000)
    } else {
        light.showRing(
        "red red red red red red red red red red"
        )
        music.wawawawaa.play()
    }
    control.waitMicros(2000000)
    light.clear()
})
forever(function () {
	
})
```

## Step 8: Showdown Time!
Test your game in the simulator first by clicking `||input:button A||`, `||input:button B||`, or `||input:buttons A+B||` and then clicking the **SHAKE** button! A second board will appear so you can test duels right on your screen.
Download the code to your gadget, plug in your battery pack, and challenge a friend:
1. Secretly press `||input:button A||` (**Rock**), `||input:button B||` (**Paper**), or `||input:buttons A+B||` (**Scissors**).
2. Face your boards toward each other and take turns **Shaking** to shoot your choice across!
3. Watch both boards automatically announce **Rainbow** (Winner!), **Red** (Loser!), or **Yellow** (Tie!).
