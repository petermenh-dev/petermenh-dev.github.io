# Design System and Standards Enhancement Plan

## 1. Executive summary

The project already has a solid foundation: it centralizes theme settings, uses Material UI theming, keeps component folders organized, and exposes a live theme customizer. The strongest improvements are not about rewriting the app, but about making the design tokens and component architecture more intentional and more predictable.

The biggest gap is that the project is partially using a token model, but it is not yet a formal primitive -> semantic -> component token system. The runtime customizer is powerful, but it is currently operating on raw color values without a clear semantic token layer, which makes future changes to dark mode, primary accent, focus states, and border radii more fragile than they need to be.

The second key opportunity is to clarify when components should stay as simple wrappers and when they should become composition-oriented or compound components. Most of the current wrapper components are thin shells around MUI and should remain simple unless their API genuinely grows into a multi-part pattern.

The third gap is accessibility: a few controls and expandable sections are visually okay but not robust from a keyboard and semantics standpoint. The dynamic theme customizer is especially important to make fully accessible because it alters the whole visual system.

---

## 2. Current assessment of the theme/token structure

### What is already in place

- `src/theme/colors.ts` is acting as a primitive token source of truth for raw colors.
- `src/theme/buildTheme.ts` is creating the runtime theme and mapping values into MUI palette and CSS variables.
- `src/theme/customization.ts` exposes the editable runtime settings.
- `src/theme/ThemeCustomizationProvider.tsx` centralizes live updates and persistence.
- Several component style files read from the theme and refer to custom radius tokens via `theme.customBorderRadius`.

### What is missing or inconsistent

- There is no explicit, formal separation between primitive tokens, semantic tokens, and component tokens.
- The theme and radius values are duplicated between `src/theme/buildTheme.ts` and `src/theme/index.ts`.
- A large amount of styling logic still sits in ad hoc runtime overrides instead of a token-driven semantic layer.
- The component layer is not yet expressing a clear contract between base theme values and component-specific decisions.

### Conclusion

This is a partially tokenized system, not a fully layered design system yet. It already has the right ingredients, but it needs a clearer token map and a single source of truth.

---

## 3. Enhancement opportunities

### 3.1 Formalize primitive, semantic, and component tokens

#### Why this matters

Right now, the colors are present in `src/theme/colors.ts`, and some semantic usage appears in palette and CSS variables in `src/theme/buildTheme.ts`, but there is no enforced design-token ladder. That means future edits can accidentally bypass the intended design system and place raw color values directly in components or style overrides.

This is especially risky for:

- switching between light and dark themes
- tuning primary accent colors
- changing focus and hover behavior
- keeping accessible contrast between text, surfaces, and interactive states
- adjusting border radius scales consistently across components

#### What to change

Create a clearer layer structure such as:

- Primitive tokens: raw values like color, spacing, radius, and typography scales
- Semantic tokens: meaning-based values such as `bg.canvas`, `text.primary`, `surface.elevated`, `action.primary.default`
- Component tokens: component-bound values such as `button.primary.background`, `card.border`, `appbar.surface`, `input.focusRing`

Example model:

- Primitive: `color.brand.500`, `color.neutral.900`, `radius.md`, `space.8`
- Semantic: `color.bg.page.default`, `color.text.primary`, `color.interactive.primary.default`
- Component: `button.primary.bg`, `button.primary.text`, `card.border.radius`

#### How to implement it

- Add a `src/theme/tokens/` folder with a `primitive.ts`, `semantic.ts`, and `component.ts` structure.
- Keep `src/theme/colors.ts` as a compatibility adapter or move the values under primitive tokens.
- Build a `resolveThemeTokens(settings)` helper that assigns semantic tokens from runtime theme settings.
- Base `buildTheme()` on semantic tokens instead of mixing raw values and direct MUI palette fields.

#### Steps to achieve it

1. Inventory all current colors and radius values used across the app.
2. Categorize each one as primitive, semantic, or component-level.
3. Replace direct color strings in runtime styling with token references.
4. Update `buildTheme()` so it resolves semantic tokens before creating the final MUI theme.
5. Add a small documentation file for the token map and naming convention.

---

### 3.2 Replace the duplicated theme source-of-truth with a single theme factory

#### Why this matters

There is a static `theme` object exported from `src/theme/index.ts`, and a separate dynamic `buildTheme()` in `src/theme/buildTheme.ts`. Both define custom border radius values and component overrides, which creates drift risk.

The app is already using runtime theme customization, so the static theme object looks like legacy scaffolding rather than a real design-system source of truth.

#### What to change

- Consolidate theme construction into one canonical path.
- Keep one `createBaseTheme()` or `buildTheme()` function as the single entry point.
- Use module augmentation only where necessary, but avoid duplicating the same override list in multiple places.

#### How to implement it

- Keep `buildTheme()` as the canonical runtime theme generator.
- Deprecate or remove the legacy static `theme` export from `src/theme/index.ts` when the runtime provider is the standard app path.
- Move the custom property augmentation into a single central theme typing file.

#### Steps to achieve it

1. Identify all duplicated theme fields.
2. Merge the static theme object into the runtime builder.
3. Remove duplicated radius and override logic.
4. Ensure every component consumes the same theme object rather than a legacy fallback.

---

### 3.3 Create semantic rules for light/dark mode, accessibility, and contrast safety

#### Why this matters

The customizer allows users to edit primary, background, text, and button text colors independently. This is flexible, but it can easily produce an organism of mismatched contrast and poor readability.

The current `updateSetting` logic resets `backgroundColor` and `textColor` when the user switches modes, which is helpful, but it does not enforce contrast checks or semantic consistency between mode, primary, and focus colors.

#### What to change

Introduce a system for semantic mode presets, for example:

- base surfaces
- elevated surfaces
- neutral borders
- text on surfaces
- text on interactive surfaces
- focus ring colors
- disabled states

Then derive those from the chosen primary and mode settings, while validating contrast against WCAG thresholds.

#### How to implement it

- Add a `resolveAccessiblePalette()` helper.
- Add contrast validation for text/icons against surfaces.
- Automatically adjust hover, focus, disabled, and selected states if the chosen colors fail the threshold.
- Use alert/warning messaging in the customizer when colors are too low contrast.

#### Steps to achieve it

1. Define semantic palette outputs for both light and dark modes.
2. Add a contrast checker.
3. Hook warnings into the customizer UI.
4. Require a minimum contrast threshold before saving or applying changes.

---

### 3.4 Standardize component styling around tokens, not raw hex values and inline styles

#### Why this matters

Some components still accept ad hoc props such as `backgroundColor` and apply inline style values directly. That is useful for experimentation, but it weakens the design system by bypassing theme tokens.

Examples of this pattern include:

- `src/components/Button/Button.tsx`
- `src/components/Appbar/Appbar.tsx`
- theme overrides in `src/theme/buildTheme.ts`

This does not mean the pattern is wrong for one-off overrides, but it does mean the project should define a clear rule: when a style is reusable, it should come from theme tokens; when it is truly one-off, it can still be an inline override.

#### What to change

- Limit inline style overrides to transient UI states or user-driven runtime customizations.
- Prefer `sx`, `styled`, and theme token consumption for reusable component design.
- Keep style logic in the component style file or theme style override instead of scattered across props and runtime values.

#### How to implement it

- Create a “theme token first” styling rule in the project guide.
- Move component-specific visual decisions into semantic or component tokens.
- Keep only dynamic values, like color pickers, as runtime exceptions.

#### Steps to achieve it

1. Review all component files for inline `style=` object usage.
2. Replace reusable styles with theme token references.
3. Add a linting rule or review standard to discourage raw hex colors outside the token layer.

---

### 3.5 Refactor component composition selectively, but do not force compound components everywhere

#### Why this matters

The codebase already has a strong folder-per-component pattern, which is good. However, several components are simply wrappers around MUI primitives. That is not a problem by itself. It becomes a problem only when a component is complex enough to benefit from a multi-part API or internal composition.

Examples:

- `Button.tsx` is a thin wrapper; it should stay a simple component unless it gains multiple contextual subparts.
- `Appbar.tsx` is also a thin wrapper; it does not need to become a compound component yet.
- `ThemeCustomizerPanel.tsx` is a better candidate for decomposition into smaller, reusable internal sections because it already has `ControlRow`, `ExpandableSection`, and `ColorControl` helper patterns.

#### What to change

Use a rule like this:

- Simple atomic wrappers: keep as standard components.
- Multi-part UIs with repeated child behavior: prefer composition.
- Stateful UI with nested interactions: consider compound components only when there are clear child APIs and repeated usage patterns.

#### How to implement it

- Leave `Button` and `Appbar` as simple wrappers unless they clearly need subcomponents.
- Split the theme customizer into a more explicit `ThemeCustomizer` + `ThemeCustomizerSection` + `ThemeCustomizerField` structure.
- Only introduce compound patterns for larger, nested components such as `Navbar`, `Drawer`, or menu-like composite patterns if they evolve into a repeated pattern.

#### Steps to achieve it

1. Identify current components that are purely wrappers.
2. Identify components that have actually repeated, nested substructures.
3. Convert only the latter into composition-first patterns.
4. Add a documented rule to the project guide: compound components only when there is real complexity, not just for stylistic preference.

---

### 3.6 Improve keyboard and screen-reader accessibility in the customizer and interactive controls

#### Why this matters

The customizer is a very visible part of the app, and it contains lots of interactive surfaces. A few controls are not yet robust from an a11y perspective.

Examples of likely issues:

- `ExpandableSection` in `src/components/ThemeCustomizer/ThemeCustomizerPanel.tsx` is implemented as a clickable `Box` rather than a semantic button.
- Some icon-only controls may rely on visual affordance rather than accessible labels.
- Theme toggles and sliding controls should be keyboard-operable with clear labels and focus states.
- Dynamic color changes may produce poor contrast or focus ring visibility if the customizer color values are not validated.

#### What to change

- Use real semantic buttons for expandable sections.
- Ensure every icon button has a descriptive `aria-label`.
- Keep keyboard focus indicators strong and visible across all modes.
- Validate the live theme for text and interactive contrast.
- Respect reduced-motion preferences for transitions and animations.

#### How to implement it

- Replace clickable `Box` header rows with `button` elements or proper `aria-expanded` states.
- Add `onKeyDown` handling for any custom controls that are not native interactive elements.
- Ensure all toggles have accessible names and proper roles.
- Use motion-safe transitions when `prefers-reduced-motion` is enabled.

#### Steps to achieve it

1. Audit every interactive element in the theme customizer.
2. Replace non-semantic clickable containers with proper accessible controls.
3. Add focus-visible styling checks for all interactive styles.
4. Run automated a11y checks (axe or similar) and fix the issues.

---

### 3.7 Standardize naming and documentation rules around tokens and component APIs

#### Why this matters

The project already has a decent naming and folder convention, but the design-system vocabulary is not fully standardized. In a design system, naming is part of the product itself: if token names are unclear, future updates become risky.

#### What to change

Use one clear naming pattern across the theme, for example:

- `color.bg.canvas.default`
- `color.text.primary`
- `color.action.primary.default`
- `space.8`, `radius.md`, `font.size.body`

Avoid mixing raw naming patterns like `COLOR_BACKGROUND_DARK` and `customBorderRadius` with semantic names in the same context. The token names should communicate meaning, not only implementation details.

#### How to implement it

- Add a short naming convention note to the project guide.
- Require all new tokens to follow the semantic naming pattern.
- Document how `ThemeSettings` maps to token groups.

#### Steps to achieve it

1. Review current token names.
2. Align them to semantic naming.
3. Add a checklist for new theme additions.
4. Keep documentation in sync with the token map.

---

### 3.8 Add automated visual and component-level validation for themes

#### Why this matters

Since the app includes a live customizer, theme regressions can happen silently. A palette change can cause unreadable text or a broken focus state without immediately failing static tests.

#### What to change

Add lightweight automated validation:

- unit tests for token generation
- visual or storybook snapshots for light and dark themes
- a11y checks on customizer interactions
- regression tests for theme resets and mode switching

#### How to implement it

- Create token snapshot tests for palette outputs.
- Add a few theme stories demonstrating the default light and dark variants.
- Run a11y checks during CI or local development.

#### Steps to achieve it

1. Add a theme snapshot test for default and alternate primary colors.
2. Cover mode switching and reset behavior.
3. Add a simple accessibility test pass on the customizer and navigation surfaces.

---

## 4. Recommended priority order

### High priority

1. Formalize primitive/semantic/component token structure.
2. Consolidate theme generation into one source of truth.
3. Add contrast validation and accessible focus management.
4. Fix keyboard semantics around expandable customizer sections.

### Medium priority

5. Standardize styling rules and reduce raw inline overrides.
6. Decide on compound component boundaries and apply them only where complexity justifies it.
7. Add theme regression and a11y tests.

### Lower priority

8. Clean up naming and legacy export patterns.
9. Consolidate documentation and design-system references.

---

## 5. Final recommendation

The strongest improvement is to treat the current theme system as a design-system-in-progress and make the layering explicit. The project is already close to a good token-based system, but it needs a single source of truth, clearer semantic mapping, and stronger accessibility conventions.

The code should not be converted into compound components wholesale. Instead, the project should keep thin wrappers for atomic MUI components, while using composition or compound patterns only where there is real multi-part complexity. That gives the codebase a cleaner evolution path without over-engineering simple components.

The next incremental steps would be:

1. classify the existing theme values into primitive, semantic, and component tokens
2. unify the theme generation code
3. add a11y-safe customizer controls and contrast checks
4. then decide whether any larger components should become composition-based

That sequence gives the best balance between maintainability, design flexibility, and accessibility without forcing large refactors before the patterns are fully understood.

---

## 6. Prioritized implementation checklist

This checklist is ordered for highest impact first and lowest implementation risk early. It is written as an execution plan only; no code changes are included yet.

### Phase 1 (highest value): Token architecture and cleanup

Goal: make tokens the single source of truth so color, dark/light mode, and shape changes are safe and fast.

- [ ] 1.1 Inventory existing style values
	- Collect all colors, spacing values, radii, typography sizes, focus ring values, and elevation/border usage from the theme and component styles.
	- Record where each value is currently defined and where it is consumed.
	- Outcome: a complete token inventory map.

- [ ] 1.2 Create token taxonomy
	- Define primitive tokens (raw values), semantic tokens (meaning-based), and component tokens (component-scoped).
	- Approve naming rules before migration starts.
	- Outcome: a stable token naming contract.

- [ ] 1.3 Introduce token module structure
	- Plan a theme token folder with clear boundaries:
		- primitive tokens
		- semantic resolver
		- component token mapping
	- Keep compatibility aliases during transition to avoid wide breakage.
	- Outcome: one canonical token architecture.

- [ ] 1.4 Unify theme generation around a single factory
	- Consolidate duplicated theme setup into one canonical theme builder path.
	- Keep theme typing/module augmentation in one place.
	- Outcome: no drift between static and runtime theme definitions.

- [ ] 1.5 Replace direct raw style usage with token references
	- Prioritize global theme overrides and common components first.
	- Keep inline styles only for true runtime or one-off visual overrides.
	- Outcome: predictable theme behavior when swapping brand or mode values.

- [ ] 1.6 Add token governance guardrails
	- Add lint/review rules to block new raw hex usage outside token files.
	- Document allowed exceptions (for example temporary migration shims).
	- Outcome: token discipline is maintained over time.

### Phase 2: Semantic mode logic and contrast safety

Goal: prevent invalid visual combinations while preserving customizability.

- [ ] 2.1 Define semantic palettes for light and dark modes
	- Define required semantic outputs: surface layers, text hierarchy, interactive states, borders, focus, disabled.
	- Outcome: complete semantic color contract.

- [ ] 2.2 Add contrast validation strategy
	- Define WCAG thresholds for body text, large text, and non-text interactive indicators.
	- Plan where validation runs: on input change, on commit, and before persistence.
	- Outcome: measurable accessibility safeguards for theme edits.

- [ ] 2.3 Add fallback rules for invalid color combinations
	- Specify adjustment behavior when contrast fails.
	- Decide whether to auto-correct, warn, or block persistence.
	- Outcome: resilient runtime theming under user customization.

### Phase 3: Component architecture decisions (selective composition)

Goal: improve maintainability without over-engineering wrappers.

- [ ] 3.1 Classify components by complexity tier
	- Tier A: thin wrappers (keep simple)
	- Tier B: repeated nested structure (candidate for composition)
	- Tier C: complex stateful composites (candidate for compound patterns)
	- Outcome: objective criteria for refactoring decisions.

- [ ] 3.2 Keep simple wrappers as wrappers
	- Preserve atomic wrappers unless there is a repeated multi-part API need.
	- Outcome: avoids unnecessary abstraction cost.

- [ ] 3.3 Refactor high-complexity UI areas to composition-first structure
	- Start with the theme customizer, where repeated section and control patterns already exist.
	- Outcome: clearer API boundaries and easier incremental enhancement.

### Phase 4: Modern coding standards upgrades

Goal: modernize reliability, maintainability, and developer velocity standards around the design system.

- [ ] 4.1 Type safety and API consistency
	- Use strict TypeScript patterns for component props and public APIs.
	- Avoid any-casts in theme access paths.
	- Prefer discriminated unions for variant-heavy components.

- [ ] 4.2 State and side-effect hygiene
	- Keep theme derivation pure and deterministic.
	- Separate state mutation from token/palette derivation.
	- Define clear boundaries for persisted settings versus computed theme values.

- [ ] 4.3 Performance standards
	- Define acceptable rerender behavior for live theme updates.
	- Memoize expensive style derivations and avoid avoidable global churn.
	- Add profiling checkpoints before and after token migration.

- [ ] 4.4 Testing standards
	- Add unit coverage for token resolution and mode switching.
	- Add Storybook visual regression baselines for key themes.
	- Add interaction tests for customizer behavior and reset flow.

- [ ] 4.5 Documentation standards
	- Maintain a concise design-system contract: token layers, naming, allowed overrides, and migration rules.
	- Keep implementation docs close to theme modules.

- [ ] 4.6 Dependency and upgrade standards
	- Set version policy for MUI and related theme tooling.
	- Define upgrade cadence and changelog review process.

### Phase 5: Delivery sequencing and risk control

Goal: ship safely in small slices.

- [ ] 5.1 Execute migration in vertical slices
	- Move one token category at a time (for example color, then radius, then spacing).
	- Validate each slice with tests and visual checks before continuing.

- [ ] 5.2 Define rollback and feature-flag plan
	- Ensure runtime customization can fall back to stable defaults if a slice regresses.
	- Keep migration shims until replacement usage is complete.

- [ ] 5.3 Define completion criteria per phase
	- Each phase should have clear acceptance criteria and evidence artifacts.

### Phase 6 (final pass): Accessibility audit and remediation pass

Goal: finalize with a dedicated, system-level a11y quality gate after token and architecture work settles.

- [ ] 6.1 Keyboard and semantic interaction audit
	- Verify all clickable containers are semantic interactive controls.
	- Ensure tab order, escape behavior, and expansion semantics are correct.

- [ ] 6.2 Screen reader and naming audit
	- Confirm meaningful labels for icon-only and custom controls.
	- Verify state announcements for toggle and expandable controls.

- [ ] 6.3 Visual accessibility audit
	- Validate contrast for text, borders, focus indicators, and interactive states in both light and dark modes.
	- Validate reduced-motion behavior for animated transitions.

- [ ] 6.4 Automated a11y checks and regression gates
	- Add automated checks for key pages and interactive controls.
	- Add a release checklist item requiring a11y pass results.

---

## 7. Suggested tracking approach

For now, keeping the checklist in this file is appropriate so strategy and implementation plan stay together.

Create a separate checklist file only when execution starts and work is split across multiple pull requests. At that point, a dedicated implementation tracker can hold status, ownership, and links to commits while this file remains the long-form rationale.
