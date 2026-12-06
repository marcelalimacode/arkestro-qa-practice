---
name: gherkin-generator
description: Generates and reviews Gherkin scenarios from a user story. Use when the user asks for BDD scenarios or test cases.
---

# Gherkin Generator

Given a user story, generate scenarios in Gherkin following these rules:

1. Write in English, using Feature, Scenario, Given, When, Then.
2. Always include:
   - at least one positive scenario (happy path)
   - at least one negative scenario (errors, invalid data)
   - boundary values when there are numbers or limits
3. Reuse existing steps from the `steps/` folder whenever possible.
4. Use Scenario Outline with Examples when only the data changes.
5. Save the file in `features/` with a `.feature` extension.

After generating, review the scenarios and list:
- what is covered
- what is missing (gaps)

If the user points to an existing .feature file, review it using the same rules and suggest missing scenarios.