---
date: 2013-08-19
slug: spotting-solid-violations-in-thirty-lines-racing-car-katas
tags: solid,java,clean-code,kata,apprenticeship
description: "Emily Bache's Racing Car Katas in Java made SOLID stop sounding like scary textbook theory once a 20-line Alarm class refused to be unit-tested cleanly."
related:
  - what-puzzled-me-about-dont-look-for-things-and-singletons
  - tell-dont-ask-and-my-data-bag-objects
books:
  - "9780132350884" # Clean Code - Robert C. Martin
  - "9780201616224" # The Pragmatic Programmer - Andrew Hunt, David Thomas
---

# Spotting SOLID Violations Inside Twenty Lines (Racing Car Katas)

![A sleek minimalist vintage racing car dashboard gauge with a glowing crimson alarm needle, where a tangled sensor wire is cleanly unplugged into a neat modular teal socket.](spotting-solid-violations-in-thirty-lines-racing-car-katas.webp)

Up until this week, whenever I heard developers mention the [SOLID principles](https://web.archive.org/web/20130819/http://butunclebob.com/ArticleS.UncleBob.PrinciplesOfOod), my brain kind of tuned out. Single Responsibility, Open-Closed, Liskov Substitution, Interface Segregation, Dependency Inversion: five giant textbook names that sounded like something you only worry about in huge 100,000-line Java systems.

Then [`starway-to-orione`](https://web.archive.org/web/20130819/https://github.com/xpeppers/starway-to-orione) threw me at Emily Bache's [Racing Car Katas](https://web.archive.org/web/20130819/https://github.com/emilybache/Racing-Car-Katas).

What makes those exercises so good is how tiny they are. You open `TirePressureMonitoringSystem`, look at `Alarm.java`, and the entire class is basically twenty lines:

```java
public class Alarm
{
    private final double LowPressureThreshold = 17;
    private final double HighPressureThreshold = 21;

    Sensor sensor = new Sensor();

    boolean alarmOn = false;

    public void check()
    {
        double psiPressureValue = sensor.popNextPressurePsiValue();

        if (psiPressureValue < LowPressureThreshold || HighPressureThreshold < psiPressureValue)
        {
            alarmOn = true;
        }
    }

    public boolean isAlarmOn()
    {
        return alarmOn;
    }
}
```

At first glance it looks totally harmless. Then you try to write one JUnit test asserting that `isAlarmOn()` turns `true` when tire pressure drops to `16.5`, and you hit a wall immediately.

Inside `Sensor`, `popNextPressurePsiValue()` uses `java.util.Random`! And because `Alarm` hardcodes `Sensor sensor = new Sensor();` right inside its own field declaration, `Alarm` is welded directly to a concrete random-number sensor. You cannot pass a fake `Sensor` into a constructor, and you cannot depend on an interface.

All of a sudden Dependency Inversion wasn't abstract OOP philosophy anymore; it was the exact reason I couldn't test a five-line `if` statement! Same thing in `UnicodeFileToHtmlTextConverter`, where opening a `BufferedReader` from a file path on disk was jammed directly inside the HTML escaping loop, breaking Single Responsibility and making it painful to test string escaping without creating temporary files.

Watching [*Is SOLID A Good Idea?*](https://web.archive.org/web/20130819/http://vimeo.com/20388419) right afterward actually helped calm me down too, because my first temptation after fixing `Alarm` was slapping interfaces onto every single class in the repo just in case. Having to write a real test first seems like a much saner filter: if a class is easy to test and only has one reason to change, leave it alone instead of inventing `IEverything` interfaces nobody asked for.
