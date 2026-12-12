# AI usage

## Tool

Claude Code (Anthropic).

## What I used it for

- Reading the assignment brief and planning the work in four steps
- Setting up the development tools and the project
- Writing most of the application code, the Jest tests and the commit messages
- Finding a replacement when the REST Countries API turned out to be shut down
- Taking the screenshots and drafting the README and this file

I directed the features, tested each step on an Android emulator and approved it before it was
pushed. I asked for the currency converter, the floating hearts and the search on Favourites,
which the brief does not require.

## Where I corrected or changed its output

1. **Sign-up message.** After registering, the app showed a long green message about DummyJSON
   not saving accounts. While testing I could not sign in with my new account, and the message was
   not something a normal user would understand. It was replaced with a short "Account created"
   notice and a **Try the demo account** button.
2. **Password rule.** The first version accepted a password with only letters and numbers. I asked
   for at least one symbol to be required, and the rule and its test were added.
