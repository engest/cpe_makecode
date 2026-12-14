# Sound Effects

In this project, you will program the two onboard buttons on your Circuit Playground Express to trigger different sound and light effects: **Button A** will fire a "pew pew" laser with a quick comet flash, and **Button B** will sound a siren with flashing red and blue lights.

## Step 1

Open the **INPUT** drawer and drag an ``||input:on button A click||`` block onto the workspace.

```blocks
input.buttonA.onEvent(ButtonEvent.Click, function () {
	
})
```

## Step 2

Inside ``||input:on button A click||``, add the following three blocks in order:
1. From **MUSIC**, add ``||music:play sound||`` and select **pew pew**.
2. From **LIGHT**, add ``||light:show animation||``, select **comet**, and set the duration to `100 ms`.
3. From **LIGHT**, add ``||light:clear||`` so the LEDs turn off when the animation finishes.

```blocks
input.buttonA.onEvent(ButtonEvent.Click, function () {
    music.pewPew.play()
    light.showAnimation(light.cometAnimation, 100)
    light.clear()
})
```

## Step 3

Drag another ``||input:on button A click||`` block from the **INPUT** drawer and change the dropdown from **button A** to **button B**.

From the **MUSIC** drawer, place a ``||music:play sound||`` block inside it and select **siren**.

```blocks
input.buttonB.onEvent(ButtonEvent.Click, function () {
    music.siren.play()
})
```

## Step 4

Now create the first red-and-blue flash pattern inside ``||input:on button B click||``:
1. From **LIGHT**, add a ``||light:show ring||`` block and color the LEDs alternating **blue** and **red** (`blue red blue red blue red blue red blue red`).
2. From **CONTROL**, add a ``||control:wait micros||`` block and set it to `100000` (0.1 seconds).
3. Add a second ``||light:show ring||`` block with the colors swapped (`red blue red blue red blue red blue red blue`).
4. Add another ``||control:wait micros||`` block set to `100000`.

```blocks
input.buttonB.onEvent(ButtonEvent.Click, function () {
    music.siren.play()
    light.showRing(
    `blue red blue red blue red blue red blue red`
    )
    control.waitMicros(100000)
    light.showRing(
    `red blue red blue red blue red blue red blue`
    )
    control.waitMicros(100000)
})
```

## Step 5

Repeat that alternating pair two more times (for a total of 6 ``||light:show ring||`` and ``||control:wait micros||`` pairs). You can right-click blocks and choose **Duplicate** to save time.

Finally, snap a ``||light:clear||`` block from the **LIGHT** drawer at the very bottom of ``||input:on button B click||`` to turn off the LEDs when the siren finishes.

```blocks
input.buttonB.onEvent(ButtonEvent.Click, function () {
    music.siren.play()
    light.showRing(
    `blue red blue red blue red blue red blue red`
    )
    control.waitMicros(100000)
    light.showRing(
    `red blue red blue red blue red blue red blue`
    )
    control.waitMicros(100000)
    light.showRing(
    `blue red blue red blue red blue red blue red`
    )
    control.waitMicros(100000)
    light.showRing(
    `red blue red blue red blue red blue red blue`
    )
    control.waitMicros(100000)
    light.showRing(
    `blue red blue red blue red blue red blue red`
    )
    control.waitMicros(100000)
    light.showRing(
    `red blue red blue red blue red blue red blue`
    )
    control.waitMicros(100000)
    light.clear()
})
```

## Step 6 @unplugged

Test both **Button A** and **Button B** on the virtual simulator on the left to hear the sounds and see the light patterns. When everything works as expected, download your code to your Circuit Playground Express and click ``|Finish|``!
