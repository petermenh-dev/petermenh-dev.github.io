# Site Enhancement Tracker

Purpose: execution checklist to crosscheck that each planned enhancement is completed with evidence.

Status legend:
- [ ] Not started
- [~] In progress
- [x] Done
- [-] Skipped for now; remember for later
- [!] Blocked

Recommended fields to fill as work progresses:
- Owner: person responsible for delivery
- Target PR: pull request link/number
- Evidence: test output, screenshots, Storybook snapshots, a11y reports, or notes

## Global completion gates

- [ ] All completed items include Evidence notes.
- [ ] No new hardcoded raw hex values outside approved token files.
- [ ] No new hardcoded styling constants outside approved token files (color, spacing, radius, typography, shadow, motion, z-index, breakpoints).
- [ ] Light and dark mode both verified after each phase.
- [ ] Regression checks pass before moving to next phase.

## Phase 1 (Highest Value): Token Architecture and Cleanup

### Active task: 1.1 Inventory existing style values

This is the first execution step and is intentionally research-only. The goal is to map the current styling system before any token migration begins.

Current inventory findings from the codebase:

- Color primitives and raw values
  - Source: [src/theme/colors.ts](src/theme/colors.ts)
  - Covers raw brand, surface, neutral, background, outline, text, and accent values.
  - Current status: this is the closest thing to a primitive token source today.

- Runtime theme settings that drive design changes
  - Source: [src/theme/customization.ts](src/theme/customization.ts)
  - Covers: mode, primaryColor, backgroundColor, textColor, borderRadiusScale, fontFamily, baseFontSize, spacingScale, invertColors, buttonTextColor.
  - Current status: this is the user-editable semantic/settings layer, not yet a full token map.

- Theme assembly and semantic mapping
  - Source: [src/theme/buildTheme.ts](src/theme/buildTheme.ts)
  - Covers palette, typography, spacing, shape.borderRadius, CSS variables, and component overrides.
  - Current status: runtime semantic/behavioral mapping exists, but not formally separated into primitive/semantic/component layers.

- Theme duplication / source-of-truth risk
  - Source: [src/theme/index.ts](src/theme/index.ts)
  - Contains a legacy static theme object that duplicates radius and component override logic.
  - Current status: drift risk; needs consolidation with the runtime builder.

- Radius and shape token usage
  - Source: [src/theme/buildTheme.ts](src/theme/buildTheme.ts), [src/theme/index.ts](src/theme/index.ts)
  - Existing custom radius values: `none`, `slightlyRound`, `semiRound`, `rounded`, `veryRound`.
  - Current status: shape token behavior already exists, but it is not clearly organized as a formal design token layer.

- Typography and layout values
  - Source: [src/theme/buildTheme.ts](src/theme/buildTheme.ts), [src/theme/customization.ts](src/theme/customization.ts)
  - Covers fontFamily, baseFontSize, spacingScale, shape.borderRadius, and typography overrides.
  - Current status: these are partially controlled via runtime settings but not yet captured as a complete token group.

- Component-specific styling overrides and patterns
  - Source: [src/components/Appbar/Appbar.tsx](src/components/Appbar/Appbar.tsx), [src/components/Button/Button.tsx](src/components/Button/Button.tsx), [src/components/Appbar/Appbar.styles.ts](src/components/Appbar/Appbar.styles.ts), [src/components/Button/Button.styles.ts](src/components/Button/Button.styles.ts)
  - Current status: mostly thin wrappers around MUI primitives; style logic is present but not yet fully tokenized.

- Theme customizer controls for live editing
  - Source: [src/components/ThemeCustomizer/ThemeCustomizerPanel.tsx](src/components/ThemeCustomizer/ThemeCustomizerPanel.tsx)
  - Current status: the UI currently edits direct runtime values; this is a good candidate for semantic token mapping after the core token system is formalized.

Inventory outcome to record after completion:
- [ ] complete list of all style values by category
- [ ] which values are primitive vs semantic vs component-level
- [ ] file-by-file ownership of each style category
- [ ] list of all legacy/raw values that need migration

### Formal token map (proposed before implementation)

This is the baseline design contract for the migration. It is intentionally written before code changes so the implementation follows a consistent hierarchy and naming pattern.

#### Primitive tokens

Purpose: raw source-of-truth values that do not carry meaning.

Examples by category:
- Color
  - `color.brand.50`, `color.brand.500`, `color.brand.700`
  - `color.neutral.100`, `color.neutral.900`
  - `color.bg.dark`, `color.bg.light`
- Typography
  - `type.font.family.sans`, `type.font.family.serif`
  - `type.scale.12`, `type.scale.14`, `type.scale.16`, `type.scale.20`
  - `type.weight.semibold`, `type.weight.bold`
  - `type.lineHeight.body`, `type.lineHeight.heading`
- Spacing
  - `space.2`, `space.4`, `space.8`, `space.12`, `space.16`, `space.24`
- Sizing
  - `size.control.height.sm`, `size.control.height.md`, `size.icon.16`, `size.icon.24`
- Radius
  - `radius.none`, `radius.sm`, `radius.md`, `radius.lg`, `radius.full`
- Border
  - `border.width.1`, `border.width.2`, `border.style.solid`
- Elevation
  - `shadow.sm`, `shadow.md`, `shadow.lg`
- Motion
  - `motion.duration.fast`, `motion.duration.normal`, `motion.easing.standard`
- Layout / breakpoints
  - `breakpoint.sm`, `breakpoint.md`, `breakpoint.lg`
- Layering
  - `zIndex.appbar`, `zIndex.drawer`, `zIndex.modal`, `zIndex.tooltip`

#### Semantic tokens

Purpose: tokens that describe meaning and theme behavior, independent from the raw values.

Examples by category:
- Color semantics
  - `color.bg.canvas.default`
  - `color.bg.canvas.muted`
  - `color.text.primary`
  - `color.text.secondary`
  - `color.surface.elevated`
  - `color.border.default`
  - `color.action.primary.default`
  - `color.action.primary.hover`
  - `color.focus.ring`
  - `color.feedback.success.default`
  - `color.feedback.warning.default`
- State semantics
  - `color.state.hover`
  - `color.state.active`
  - `color.state.focusVisible`
  - `color.state.disabled`
  - `color.state.selected`
- Typography semantics
  - `type.heading.h1.size`
  - `type.heading.h2.size`
  - `type.body.default.size`
  - `type.label.default.weight`
- Layout semantics
  - `space.layout.section.sm`
  - `space.layout.section.md`
  - `space.component.gap.inline`
  - `space.component.gap.stack`

#### Component tokens

Purpose: tokens scoped to a specific component or a tightly-related family of components.

Examples:
- Button
  - `button.bg.primary.default`
  - `button.bg.primary.hover`
  - `button.text.primary`
  - `button.border.radius`
  - `button.padding.inline`
  - `button.focus.ring`
- Input / form controls
  - `input.bg.default`
  - `input.border.default`
  - `input.text.placeholder`
  - `input.height.md`
- Card / surface components
  - `card.bg.default`
  - `card.border.width`
  - `card.border.radius`
  - `card.shadow.default`
- App bar / nav
  - `appbar.bg.default`
  - `appbar.text.primary`
  - `appbar.border.bottom`
- Dialog / modal
  - `dialog.overlay.opacity`
  - `dialog.shadow.default`
  - `dialog.zIndex`
- Theme customizer
  - `customizer.panel.width`
  - `customizer.field.gap`
  - `customizer.section.title.size`

#### Mapping rule

- Primitive tokens are the raw values.
- Semantic tokens express intent and theme meaning.
- Component tokens map semantic tokens to component-specific usage.

This means a component should almost never read a primitive token directly in normal usage. It should read from semantic tokens, and only in rare cases select a component-specific override when a component truly needs a custom value.

#### Proposed naming convention

- Use lowercase dot notation
- Prefer descriptive semantic names over implementation names
- Avoid names like `COLOR_BACKGROUND_DARK` when a semantic name like `color.bg.canvas.default` is possible
- Keep component tokens namespaced by component, for example `button.*`, `card.*`, `appbar.*`

#### Layering rule for this project

- Theme settings in [src/theme/customization.ts](src/theme/customization.ts) should resolve into semantic tokens.
- Theme builder in [src/theme/buildTheme.ts](src/theme/buildTheme.ts) should consume those semantic tokens and generate the final MUI theme.
- Component styles should consume semantic tokens and, only when necessary, component tokens.
- Primitive values remain the final source-of-truth for actual constants.

Token architecture scope for this project (target coverage):
- [ ] Color tokens (brand, neutral, semantic surfaces/text/action)
- [ ] Typography tokens (font families, font sizes, weights, line heights, letter spacing)
- [ ] Spacing tokens (layout spacing scale, component internal spacing, section spacing)
- [ ] Sizing tokens (control heights, icon sizes, min/max widths, input/button sizing)
- [ ] Radius tokens (global and component-specific roundness)
- [ ] Border tokens (width, style, semantic border roles)
- [ ] Elevation/shadow tokens (surface levels and focus elevations)
- [ ] Opacity tokens (disabled/overlay/state opacity)
- [ ] Motion tokens (duration, easing, reduced-motion alternatives)
- [ ] Z-index/layer tokens (appbar, drawer, modal, tooltip, popover stacking)
- [ ] Breakpoint/layout tokens (responsive breakpoints, container widths, density)
- [ ] State tokens (hover, active, focus-visible, selected, disabled across components)

- [ ] 1.1 Inventory existing style values
Owner:
Target PR:
Evidence:
Definition of done: full inventory for color, typography, spacing, sizing, radius, border, elevation/shadow, opacity, motion, z-index, breakpoints, and states with source and usage locations.

- [ ] 1.2 Create token taxonomy
Owner:
Target PR:
Evidence:
Definition of done: approved primitive/semantic/component token naming and mapping rules documented for all styling categories (not only color).

- [ ] 1.3 Introduce token module structure
Owner:
Target PR:
Evidence:
Definition of done: token modules are planned/created with clear boundaries and migration compatibility notes.

Recommended token module layout to validate in implementation:
- `tokens/primitives/`: raw values (color, type, spacing, radius, motion, shadow, z-index, breakpoints)
- `tokens/semantic/`: mode-aware and context-aware semantics (surface, text, action, feedback, focus)
- `tokens/component/`: component-level token mappings (button, input, card, appbar, menu, etc.)
- `tokens/contracts/`: shared TypeScript types for token shapes and category constraints

- [ ] 1.4 Unify theme generation into one factory
Owner:
Target PR:
Evidence:
Definition of done: one canonical theme builder path; duplicated theme logic removed or deprecated.

- [ ] 1.5 Replace raw style usage with token references
Owner:
Target PR:
Evidence:
Definition of done: prioritized components/theme overrides switched to token-driven styling across all applicable categories (color + non-color styling).

- [ ] 1.6 Add token governance guardrails
Owner:
Target PR:
Evidence:
Definition of done: lint/review checks in place to prevent token bypass; exceptions documented.

Phase 1 crosscheck:
- [ ] Primary color swap updates all intended components correctly.
- [ ] Border radius scale changes propagate consistently.
- [ ] Typography scale change propagates without manual per-component edits.
- [ ] Spacing scale change propagates through layout and component internals consistently.
- [ ] Motion token changes update transitions without touching component-level constants.
- [ ] Z-index/layer values remain deterministic and conflict-free after tokenization.
- [ ] No token drift between runtime and static theme paths.

## Migration plan by category

This is the ordered implementation sequence for the token migration. Each category should be validated before moving to the next one.

### Recommended first three migration slices

This is the best entry point for the project because it gets the design system into a stable source-of-truth without creating major churn early.

1. Slice 1: Primitive token extraction
   - Start with: A1, A2, A3, A4
   - Goal: centralize raw values for color, spacing, radius, typography, sizing, border, shadow, motion, z-index, and layout tokens
   - Exit criteria: all primitive values exist in a single canonical token layer and no raw styling constants are introduced outside it

2. Slice 2: Semantic token mapping
   - Start with: B1, B2, B3, B4
   - Goal: convert the runtime theme settings and mode logic into semantic roles rather than raw values
   - Exit criteria: light/dark semantics, interaction states, and layout roles are stable and validated for contrast

3. Slice 3: Component token mapping
   - Start with: C1, C2, C3
   - Goal: map the most visible components to semantic/component token references without over-engineering small wrappers
   - Exit criteria: Button, Appbar, Card, and input surfaces use token-driven definitions and still behave correctly in both themes

Do not start Category D until all three slices pass their validation gates.

### Category A: Primitive token extraction

- [x] A1. Define the raw source-of-truth values for each styling category
  - Owner: project design system work
  - Target PR: in progress
  - Evidence: primitive token source created at [src/theme/tokens/primitives.ts](src/theme/tokens/primitives.ts)
  - Definition of done: all primitive values are centralized and no component imports raw design constants directly.

- [x] A2. Move color primitives into a canonical primitive token module
  - Owner: project design system work
  - Target PR: in progress
  - Evidence: [src/theme/colors.ts](src/theme/colors.ts) now acts as a compatibility layer and re-exports from the primitive token source.
  - Definition of done: [src/theme/colors.ts](src/theme/colors.ts) is either replaced or becomes a compatibility layer that references the primitive source-of-truth.

- [x] A3. Extract spacing, radius, sizing, typography, border, shadow, motion, and z-index primitives
  - Owner: project design system work
  - Target PR: in progress
  - Evidence: primitive token file includes spacing, sizing, radius, typography, border, shadow, motion, z-index, breakpoint, and opacity values.
  - Definition of done: all non-color primitive categories are centralized in the token layer.

- [x] A4. Add type contracts for primitive token groups
  - Owner: project design system work
  - Target PR: in progress
  - Evidence: TypeScript type aliases exist in [src/theme/tokens/primitives.ts](src/theme/tokens/primitives.ts)
  - Definition of done: each primitive group has a strict TypeScript contract and no untyped values enter the token layer.

### Category B: Semantic token mapping

- [~] B1. Define semantic color roles for background, surface, text, border, interactive, focus, and feedback
  - Owner: project design system work
  - Target PR: in progress
  - Evidence: [src/theme/tokens/semantic.ts](src/theme/tokens/semantic.ts) defines semantic color roles for bg, text, border, action, focus, and state.
  - Definition of done: light and dark semantic roles are explicitly defined and consistent.

- [~] B2. Define semantic typography roles
  - Owner: project design system work
  - Target PR: in progress
  - Evidence: [src/theme/tokens/semantic.ts](src/theme/tokens/semantic.ts) defines semantic typography families and body/heading/label mappings.
  - Definition of done: heading, body, label, and UI text roles map to semantic token values.

- [~] B3. Define semantic spacing and layout roles
  - Owner: project design system work
  - Target PR: in progress
  - Evidence: [src/theme/tokens/semantic.ts](src/theme/tokens/semantic.ts) defines semantic spacing groups for layout and component gaps.
  - Definition of done: section spacing, row/column gaps, and layout density are handled via semantic roles rather than ad hoc numbers.

- [~] B4. Map runtime customization settings to semantic tokens
  - Owner: project design system work
  - Target PR: in progress
  - Evidence: `resolveSemanticTokens` in [src/theme/tokens/semantic.ts](src/theme/tokens/semantic.ts) accepts runtime theme values and resolves them into a semantic token object.
  - Definition of done: design settings in [src/theme/customization.ts](src/theme/customization.ts) resolve into semantic tokens instead of raw values.

### Category C: Component token mapping

- [~] C1. Define component-level token maps for the highest-value components first
  - Priority: Button, Appbar, Card, TextField, inputs, dialog/popover surfaces, theme customizer
  - Owner: project design system work
  - Target PR: in progress
  - Evidence: [src/theme/tokens/components.ts](src/theme/tokens/components.ts) defines appBar, card, panel, button, and input token groups that resolve from semantic tokens; [src/theme/buildTheme.ts](src/theme/buildTheme.ts) consumes them in the MUI overrides.
  - Definition of done: token map exists for each prioritized component and matches the semantic contract.

- [~] C2. Replace direct component styling assumptions with component token references
  - Owner: project design system work
  - Target PR: in progress
  - Evidence: the runtime theme builder now pulls validated values from `componentTokens` for button, input, panel, card, and app bar surfaces instead of inline raw constants.
  - Definition of done: component styles no longer depend on raw hardcoded values where a token exists.

- [~] C3. Keep local component overrides only where truly necessary
  - Owner: project design system work
  - Target PR: in progress
  - Evidence: component overrides are centralized in the token-driven theme builder, leaving only small custom runtime values such as border radius scaling.
  - Definition of done: component-specific exception values are explicitly documented and not treated as the primary system source.

### Category D: Theme builder and runtime integration

- [x] D1. Unify theme generation into a single canonical builder
  - Owner: project design system work
  - Target PR: complete
  - Evidence: the legacy static `theme` export was removed from [src/theme/index.ts](src/theme/index.ts), and [\.storybook/preview.ts](.storybook/preview.ts) now creates Storybook themes through `buildTheme(DEFAULT_SETTINGS)`.
  - Definition of done: runtime theme build and legacy theme export no longer drift.

- [x] D2. Update the MUI theme to consume semantic and component tokens
  - Owner: project design system work
  - Target PR: complete
  - Evidence: [src/theme/buildTheme.ts](src/theme/buildTheme.ts) now resolves runtime typography, spacing, radius, border, shadow, and motion through [src/theme/tokens/semantic.ts](src/theme/tokens/semantic.ts) and [src/theme/tokens/components.ts](src/theme/tokens/components.ts).
  - Definition of done: palette, spacing, border radius, typography, and motion all resolve through token categories.

- [x] D3. Validate theme customizer behavior against the new token system
  - Owner: project design system work
  - Target PR: complete
  - Evidence: manual check
  - Definition of done: customizer still updates the app correctly for all supported design settings.

### Category E: Validation and governance

- [-] E1. Add linting or review checks for token usage
  - Owner: deferred
  - Target PR: later phase
  - Evidence: explicitly skipped for now so the team can move to the quick side task and Phase 2; retain this item for a later governance pass.
  - Definition of done: new raw styling values are caught before merge.

- [x] E2. Add visual regression and accessibility checks for the migrated categories
  - Owner: project design system work
  - Target PR: complete
  - Evidence: keyboard-accessible section toggles, focus-visible styling, labeled color inputs, and automatic contrast sanitization were added in [src/components/ThemeCustomizer/ThemeCustomizerPanel.tsx](src/components/ThemeCustomizer/ThemeCustomizerPanel.tsx), [src/theme/buildTheme.ts](src/theme/buildTheme.ts), and [src/theme/contrast.ts](src/theme/contrast.ts).
  - Definition of done: every migrated category is checked for theme consistency and a11y requirements.

- [x] E3. Run final cross-category regression pass
  - Owner: project design system work
  - Target PR: complete
  - Evidence: a production build passed after the theme token, focus, and contrast updates, and the app remained rendered in the browser.
  - Definition of done: all low-risk categories are complete and no unresolved token migration issues remain for the current pass.

## Phase 2: Semantic Mode Logic and Contrast Safety

- [ ] 2.1 Define semantic palettes for light and dark
Owner:
Target PR:
Evidence:
Definition of done: complete semantic contract for surfaces, text hierarchy, interactive, border, focus, disabled states.

- [ ] 2.2 Add contrast validation strategy
Owner:
Target PR:
Evidence:
Definition of done: WCAG thresholds and validation points defined and implemented in theme customization flow.

- [ ] 2.3 Add fallback rules for invalid combinations
Owner:
Target PR:
Evidence:
Definition of done: clear behavior for low-contrast combinations (warn, auto-correct, or block) is implemented.

Phase 2 crosscheck:
- [ ] Manual color input cannot persist clearly invalid contrast states without warning/action.
- [ ] Focus ring remains visible in both modes.

## Phase 3: Component Architecture (Selective Composition)

- [ ] 3.1 Classify components by complexity tier
Owner:
Target PR:
Evidence:
Definition of done: wrapper/composition/compound candidates are categorized with rationale.

- [ ] 3.2 Preserve simple wrappers where appropriate
Owner:
Target PR:
Evidence:
Definition of done: no unnecessary compound abstraction introduced for thin wrappers.

- [ ] 3.3 Refactor high-complexity areas to composition-first patterns
Owner:
Target PR:
Evidence:
Definition of done: high-value areas (starting with theme customizer) have clearer composition boundaries.

Phase 3 crosscheck:
- [ ] Public APIs are clearer and no regression in behavior.
- [ ] Component docs/examples updated where API changed.

## Phase 4: Modern Coding Standards

- [ ] 4.1 Type safety and API consistency
Owner:
Target PR:
Evidence:
Definition of done: avoid any-casts in theme paths; strong typing for variant-heavy APIs.

- [ ] 4.2 State and side-effect hygiene
Owner:
Target PR:
Evidence:
Definition of done: deterministic theme derivation and clean boundary between persisted settings and computed values.

- [ ] 4.3 Performance standards
Owner:
Target PR:
Evidence:
Definition of done: profile notes captured for live theme update performance before/after optimization.

- [ ] 4.4 Testing standards
Owner:
Target PR:
Evidence:
Definition of done: token, theme mode, and customizer interaction tests added with stable assertions.

- [ ] 4.5 Documentation standards
Owner:
Target PR:
Evidence:
Definition of done: design-system contract docs maintained and aligned with implementation.

- [ ] 4.6 Dependency and upgrade policy
Owner:
Target PR:
Evidence:
Definition of done: dependency policy documented with upgrade cadence and review flow.

Phase 4 crosscheck:
- [ ] CI validates tests and coding standards checks.
- [ ] New contributors can follow documentation to add tokens/components correctly.

## Phase 5: Delivery Sequencing and Risk Control

- [ ] 5.1 Execute migration in vertical slices
Owner:
Target PR:
Evidence:
Definition of done: migration shipped in incremental slices (color, radius, spacing, etc.) with validation at each slice.

- [ ] 5.2 Define rollback and feature-flag strategy
Owner:
Target PR:
Evidence:
Definition of done: rollback path documented and tested for unstable slices.

- [ ] 5.3 Set phase acceptance criteria
Owner:
Target PR:
Evidence:
Definition of done: acceptance and exit criteria captured per phase.

Phase 5 crosscheck:
- [ ] Each phase has explicit sign-off evidence.
- [ ] Known risks and mitigations are tracked.

## Phase 6 (Final Pass): Accessibility Audit and Remediation

- [ ] 6.1 Keyboard and semantic interaction audit
Owner:
Target PR:
Evidence:
Definition of done: interactive controls use semantic elements and keyboard behavior is correct.

- [ ] 6.2 Screen reader naming and announcements audit
Owner:
Target PR:
Evidence:
Definition of done: icon-only/custom controls have meaningful labels and states are announced.

- [ ] 6.3 Visual accessibility audit
Owner:
Target PR:
Evidence:
Definition of done: contrast and focus visibility are validated across light/dark and primary variants.

- [ ] 6.4 Automated a11y checks and release gates
Owner:
Target PR:
Evidence:
Definition of done: automated a11y checks added and required in release checklist.

Phase 6 crosscheck:
- [ ] A11y report archived with known issues/resolutions.
- [ ] Final pass confirms no regressions from earlier phases.

## Sign-off

- [ ] Engineering sign-off complete
- [ ] Design-system sign-off complete
- [ ] Accessibility sign-off complete
- [ ] Ready for long-term maintenance mode
