# General Requirements Quality Checklist: Gestión de Tareas Personales (misTareas)

**Purpose**: Lightweight, author-facing review of spec.md's completeness, clarity, and consistency before running `/speckit-plan`
**Created**: 2026-07-20
**Feature**: [spec.md](../spec.md)

**Note**: This checklist tests the requirements as written — not the future implementation. Each item asks whether the spec says enough, clearly enough, and consistently enough.

## Requirement Completeness

- [ ] CHK001 Are requirements defined for what happens when the user enters an invalid/malformed fecha de necesidad, as opposed to just a missing one? [Gap, Spec §FR-003]
- [ ] CHK002 Is a maximum or reasonable length documented for the free-text fields (descripción, observaciones, tiempo estimado)? [Gap]
- [ ] CHK003 Is it specified where the state counters (FR-020) are displayed relative to the three welcome-screen entry points (FR-023)? [Gap, Spec §FR-020, FR-023]

## Requirement Clarity

- [ ] CHK004 Is "fecha actual" in FR-024 clarified as the date on the user's device, so it is unambiguous across time zones/devices? [Clarity, Spec §FR-024]
- [ ] CHK005 Is the boundary between "editar", "cambiar estado" and "eliminar" within the task detail view (FR-028) precise enough to avoid overlapping or ambiguous controls? [Clarity, Spec §FR-028]

## Requirement Consistency

- [ ] CHK006 Are the section labels ("Pendientes", "En Proceso", "Cumplidas") used consistently between FR-007–FR-009 and the welcome-screen requirements FR-023–FR-026? [Consistency, Spec §FR-007-FR-009, FR-023-FR-026]
- [ ] CHK007 Do the sort-order rules in FR-024–FR-026 (including the tie-breaks added in Clarifications) align with the corresponding acceptance scenarios in User Story 2? [Consistency, Spec §Clarifications, US2]

## Acceptance Criteria Quality

- [ ] CHK008 Can SC-001 and SC-002 ("en menos de 20/15 segundos") be verified without referencing any implementation detail? [Measurability, Spec §SC-001, SC-002]
- [ ] CHK009 Is SC-005 ("sin capacitación previa") expressed with an observable/testable criterion rather than a subjective judgment? [Measurability, Spec §SC-005]

## Scenario Coverage

- [ ] CHK010 Are requirements defined for the alternate flow where a Cumplida task is reopened directly, without passing through En Proceso? [Coverage, Spec §FR-012]
- [ ] CHK011 Are exception-flow requirements defined beyond missing descripción/fecha (e.g., a failed save to Local Storage)? [Gap, Exception Flow]
- [ ] CHK012 Are recovery requirements defined for the scenario where previously stored task data is unreadable or corrupted? [Gap, Recovery Flow]

## Edge Case Coverage

- [ ] CHK013 Are edge cases addressed for editing a task's fecha de necesidad to a past date while it remains Pendiente/En Proceso? [Edge Case, Spec §Edge Cases]
- [ ] CHK014 Is the true first-use scenario (zero tasks ever created) distinguished from an ordinary empty filtered section? [Edge Case, Spec §Edge Cases]

## Non-Functional Requirements

- [ ] CHK015 Are non-functional expectations (performance, Desktop/Mobile compatibility, offline availability) stated in spec.md itself, rather than left implicit in the project constitution? [Gap, Completeness]
- [ ] CHK016 Is a Local Storage capacity/task-volume assumption documented anywhere in the spec? [Gap, Assumption]

## Dependencies & Assumptions

- [ ] CHK017 Is the assumption that no delete-confirmation step is required clearly flagged as an assumption rather than a settled requirement? [Assumption, Spec §Assumptions]
- [ ] CHK018 Is the dependency on browser Local Storage availability — and what happens when it's unavailable — documented explicitly? [Dependency, Gap]

## Ambiguities & Conflicts

- [ ] CHK019 Is the FR-/SC- identifier scheme free of gaps or duplicate numbers across the document? [Traceability]
- [ ] CHK020 Are there any remaining terms in spec.md that read as assumptions but are not listed in the Assumptions section? [Ambiguity]

## Notes

- Focus area: general requirements coverage (Q1: A). Depth: lightweight (Q2: A). Audience/timing: author, pre-`/speckit-plan` self-review (Q3: A).
- Check items off as reviewed; if an item reveals a real gap worth fixing, resolve it in spec.md (or via `/speckit-clarify` for high-impact items) before moving to `/speckit-plan`.
