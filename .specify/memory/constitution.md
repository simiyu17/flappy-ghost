<!--
Sync Impact Report
Version change: unratified scaffold -> 1.0.0
Modified principles: template placeholders replaced by the eight principles below.
Added sections: Engineering Constraints, Development Workflow, and project Governance.
Removed sections: none.
Follow-up TODOs: none.
Remove this report before committing the constitution.
-->

# Flappy Ghost Constitution

## Core Principles

### I. Test-Driven Development (NON-NEGOTIABLE)

Every change in behavior MUST follow the Red-Green-Refactor cycle: first write a test
that demonstrates the required behavior and observe it fail for the expected reason;
then implement only the minimum code required to make that test pass; finally
refactor while keeping the tests passing. The cycle and its results MUST be
demonstrable during review. Tests MUST NOT be modified or weakened merely to make
them pass.

### II. Separation of Game Logic

Game logic MUST be separate from rendering and browser interaction. Rendering and
browser-facing code MUST interact with game logic through defined interfaces rather
than embedding game rules in those layers.

### III. Maintainable JavaScript

JavaScript MUST be modular, readable, and maintainable. Modules MUST have clear
responsibilities, and names and interfaces MUST communicate their purpose.

### IV. Independently Testable Game Logic

Game logic MUST be executable and testable independently of rendering, the DOM, and
browser interaction. External inputs and browser-dependent effects MUST be supplied
through interfaces or otherwise kept outside the logic.

### V. Built-in Node.js Testing

Tests MUST use Node.js built-in testing capabilities, including the built-in test
runner and assertion facilities, rather than a third-party test framework.

### VI. Minimal Dependencies

Third-party dependencies MUST NOT be added when built-in capabilities or existing
project code adequately meet the requirement. Any proposed dependency MUST have a
documented justification explaining why it is necessary.

### VII. Requirement and Acceptance Traceability

Every feature MUST be traceable to an approved requirement and at least one
acceptance criterion. Implementation tasks and tests MUST identify the requirement
and acceptance criterion they address.

### VIII. Approved MVP Scope

Functionality MUST NOT be implemented outside the approved MVP specification.
Changes to that scope MUST be approved in the specification before implementation.

## Engineering Constraints

- Game rules MUST remain usable without a browser or rendering environment.
- Node.js built-in testing capabilities MUST be used for automated tests.
- Dependencies MUST satisfy the justification requirement in Principle VI.

## Development Workflow

1. Establish the approved requirement and acceptance criterion before implementing
   a feature, and record their relationship to the implementation tasks and tests.
2. Demonstrate the failing test, implement the minimum code to pass it, and
   refactor with tests passing. Repeat the cycle for each behavior.
3. Before completion, run the relevant automated tests and review the change for
   separation of concerns, independent testability, dependency justification, and
   compliance with the approved MVP scope.

## Governance

This constitution governs project engineering practices and takes precedence over
conflicting project practices. All changes and reviews MUST verify compliance with
its principles, including evidence of the test-first cycle and traceability to the
approved MVP specification.

Amendments MUST document the proposed changes and their impact, be approved by a
project maintainer, and include a migration plan when existing work is affected.
The constitution version MUST follow semantic versioning: MAJOR for backward-
incompatible principle removals or redefinitions, MINOR for new principles or
materially expanded guidance, and PATCH for non-semantic clarifications or fixes.
The last-amended date MUST be updated when an amendment is adopted; the ratification
date remains the date of initial adoption.

**Version**: 1.0.0 | **Ratified**: 2026-11-26 | **Last Amended**: 2026-11-26
