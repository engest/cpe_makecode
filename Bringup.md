# Circuit Playground Express Bring-Up

Welcome! This quick bring-up project verifies that your Adafruit Circuit Playground Express powers on, flashes firmware over USB, and drives all 10 onboard NeoPixel LEDs properly by cycling between the **rainbow** and **comet** animations.

## Step 1

Start with a ``||loops:forever||`` block from the **LOOPS** drawer. Any code placed inside this loop will run continuously as long as the board has power.

```blocks
forever(function () {
	
})
```

## Step 2

Open the **LIGHT** drawer and drag a ``||light:show animation||`` block inside the ``||loops:forever||`` loop. Leave the animation set to **rainbow** and change the duration from `500 ms` to `2 seconds` (`2000 ms`).

```blocks
forever(function () {
    light.showAnimation(light.rainbowAnimation, 2000)
})
```

## Step 3

Drag a second ``||light:show animation||`` block from the **LIGHT** drawer and snap it directly below the first one inside the ``||loops:forever||`` loop. Click the animation dropdown to select **comet**, and set the duration to `2 seconds` (`2000 ms`).

```blocks
forever(function () {
    light.showAnimation(light.rainbowAnimation, 2000)
    light.showAnimation(light.cometAnimation, 2000)
})
```

## Step 4

Check the virtual Circuit Playground Express simulator on the left. You should see the NeoPixel ring play the **rainbow** animation for 2 seconds, switch to the **comet** animation for 2 seconds, and repeat.

## Step 5

Plug your Circuit Playground Express into your computer using a data-capable USB cable.

Try the built-in direct programming method first:
1. Click the **gear icon (⚙️)** in the upper-right corner of MakeCode.
2. Select ``|Pair device|`` from the menu and follow the prompts to select your board.
3. If pairing succeeds, you will see a **blue confirmation box**. You can now click ``|Download|`` to program your board directly—skip ahead to **Step 7**!

## Step 6

**Only if pairing did not work:** you can program the board manually with a file instead.

1. Press the **Reset** button in the center of the board once so the LEDs turn green and the `CPLAYBOOT` drive appears on your computer.
2. Click ``|Download|`` to save your code as a `.uf2` file.
3. Drag and drop that `.uf2` file onto the `CPLAYBOOT` drive.

## Step 7 @unplugged

Once programming finishes, the board will automatically reboot and begin running your bring-up animation. If all 10 NeoPixels cycle smoothly between rainbow and comet, your USB connection, bootloader, and LED ring are all working properly. Click ``|Finish|`` to keep experimenting!
