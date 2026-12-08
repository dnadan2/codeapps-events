* General
Avoid casting where possible.

* Implementation:


* Testing:
Prefer spy ons to mocks.
Prefer afterEach to beforeEach to ensure cleanup.
Ensure all branches of code logic are tested.
You do not need to ensure more snapshot testing of ui such as class names excepting where they are important to fundamental functioning of the app.
Casting may be acceptable where it simplifies tests, keep what type security you can such as using a partial.