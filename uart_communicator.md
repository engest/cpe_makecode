# Serial Color Messenger

In this project, you will use **Serial** communication to send and receive color commands (`"R"` for red and `"B"` for blue). Pressing **Button A** or **Button B** sends a letter over serial and blinks the onboard red LED, receiving `"R"` or `"B"` lights up the NeoPixel ring, and sliding the **switch right** turns the ring off.

## Step 1

Open the **VARIABLES** drawer and create a variable named `data`.

From the **SERIAL** drawer (under **Advanced**), drag an ``||serial:on serial data received||`` block onto the workspace. Inside it, set ``||variables:data||`` to ``||serial:serial read string||``.

```blocks
let data = ""
serial.onEvent(SerialEvent.DataReceived, function () {
    data = serial.readString()
})
```

## Step 2

Inside ``||serial:on serial data received||``, add an ``||logic:if then else||`` block from **LOGIC**, click **`+`** to add an `else if` branch, and click **`-`** to remove the final `else`:

* **If `data == "R"`:** Add ``||light:show ring||`` set to all **red**, followed by ``||control:wait micros||`` set to `200000` (0.2 seconds).
* **Else if `data == "B"`:** Add ``||light:show ring||`` set to all **blue**, followed by ``||control:wait micros||`` set to `200000`.

```blocks
let data = ""
serial.onEvent(SerialEvent.DataReceived, function () {
    data = serial.readString()
    if (data == "R") {
        light.showRing(
        `red red red red red red red red red red`
        )
        control.waitMicros(200000)
    } else if (data == "B") {
        light.showRing(
        `blue blue blue blue blue blue blue blue blue blue`
        )
        control.waitMicros(200000)
    }
})
```

## Step 3

Now set up **Button A** to send `"R"` inside a ``||loops:forever||`` loop:
1. From **LOGIC**, place an ``||logic:if then||`` block inside ``||loops:forever||`` with ``||input:button A is pressed||`` from **INPUT** as the condition.
2. From **CONSOLE** (under **Advanced**), add ``||console:console log||`` `"Sending Red 'R'"`.
3. From **SERIAL**, add ``||serial:serial write string||`` `"R"`.
4. From **PINS** (under **Advanced**), add ``||pins:digital write pin LED to||`` `true`, then ``||control:wait micros||`` `200000`, then ``||pins:digital write pin LED to||`` `false` to blink the onboard red LED.

```blocks
forever(function () {
    if (input.buttonA.isPressed()) {
        console.log("Sending Red 'R'")
        serial.writeString("R")
        pins.LED.digitalWrite(true)
        control.waitMicros(200000)
        pins.LED.digitalWrite(false)
    }
})
```

## Step 4

Duplicate the ``||logic:if then||`` block inside ``||loops:forever||`` to set up **Button B**:
* Change the condition to ``||input:button B is pressed||``.
* Change the console message to `"Sending Blue 'B'"`.
* Change the serial string to `"B"`.

```blocks
forever(function () {
    if (input.buttonA.isPressed()) {
        console.log("Sending Red 'R'")
        serial.writeString("R")
        pins.LED.digitalWrite(true)
        control.waitMicros(200000)
        pins.LED.digitalWrite(false)
    }
    if (input.buttonB.isPressed()) {
        console.log("Sending Blue 'B'")
        serial.writeString("B")
        pins.LED.digitalWrite(true)
        control.waitMicros(200000)
        pins.LED.digitalWrite(false)
    }
})
```

## Step 5

Add one final ``||logic:if then||`` block at the bottom of ``||loops:forever||``:
1. Set the condition to ``||input:switch right||`` from the **INPUT** drawer.
2. Inside it, place ``||light:set all pixels to||`` **black** (`0x000000`) from **LIGHT** so flipping the slide switch to the right clears the ring.

```blocks
forever(function () {
    if (input.buttonA.isPressed()) {
        console.log("Sending Red 'R'")
        serial.writeString("R")
        pins.LED.digitalWrite(true)
        control.waitMicros(200000)
        pins.LED.digitalWrite(false)
    }
    if (input.buttonB.isPressed()) {
        console.log("Sending Blue 'B'")
        serial.writeString("B")
        pins.LED.digitalWrite(true)
        control.waitMicros(200000)
        pins.LED.digitalWrite(false)
    }
    if (input.switchRight()) {
        light.setAll(0x000000)
    }
})
```

## Step 6 @unplugged

Test your code in the simulator and open **Show console Simulator** to watch the `"Sending Red 'R'"` and `"Sending Blue 'B'"` messages appear when you press **Button A** and **Button B**.

Once downloaded to your board, you can test serial communication by wiring **TX** to **RX**, **RX** to **TX**, and **GND** to **GND** between two Circuit Playground Express boards (or looping TX to RX on a single board). Click ``|Finish|`` when you're done!
