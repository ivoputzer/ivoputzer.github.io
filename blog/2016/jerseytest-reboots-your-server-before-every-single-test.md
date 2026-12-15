---
date: 2016-08-02
slug: jerseytest-reboots-your-server-before-every-single-test
tags: til,java,junit,testing,rest
description: "JerseyTest starts and stops its embedded container in JUnit 4's @Before and @After hooks, rebooting before every @Test and clashing with @BeforeClass."
related:
  - java-8-streams-arent-always-cleaner-or-faster-than-a-for-loop
  - mocks-arent-stubs-and-why-integrated-tests-tripped-me-up
  - how-do-you-tdd-a-test-runner
urls:
  - https://stackoverflow.com/questions/38654948/how-to-use-beforeclass-and-afterclass-within-a-jerseytest-suite
---

# Why `JerseyTest` Reboots Your Server Before Every Single Test (And Fighting `@BeforeClass`)

![A heavy charcoal server box being repeatedly lifted and dropped on a crimson spring before every small teal test cube along a conveyor line, creating an exaggerated bounce arc.](jerseytest-reboots-your-server-before-every-single-test.webp)

Writing JAX-RS endpoint tests with `JerseyTest` in JUnit 4 looks tidy at first, right until your test class grows past ten methods and you notice the embedded container tearing down and booting back up before every single `@Test`.

That happens because `JerseyTest` annotates its own `setUp()` and `tearDown()` methods with `@Before` and `@After`. Each test method gets a fresh Grizzly or Jetty instance, which isolates state at the cost of burning seconds on every assertion.

Trying to move container startup into `@BeforeClass` and `@AfterClass` runs straight into a JUnit 4 wall: `@BeforeClass` methods must be `static`, while `JerseyTest` stores its `TestContainer` and `target()` client on the test instance. I hit this exact clash on Friday morning and ended up asking about it on [Stack Overflow (`#38654948`)](https://stackoverflow.com/questions/38654948/how-to-use-beforeclass-and-afterclass-within-a-jerseytest-suite).

If you genuinely need to share one embedded container across a class, the cleanest escape hatch is stopping subclassing `JerseyTest` directly and managing a single `JerseyTest` instance inside a JUnit `@ClassRule`:

```java
@ClassRule
public static final ExternalResource server = new ExternalResource() {
    @Override protected void before() throws Throwable { jersey.setUp(); }
    @Override protected void after() { jersey.tearDown(); }
};
```

Beyond that workaround, slow `JerseyTest` boot times are usually a design signal: keep only thin HTTP serialization and status-code checks behind the embedded server, and push domain rules down into plain JUnit tests that never open a socket.
