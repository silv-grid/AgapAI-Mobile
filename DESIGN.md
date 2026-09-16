# AgapAI Mobile design

## Overview
A practical recording viewer for the existing AgapAI hardware/backend project. Preserve the original navy, blue, cloud logo and Inter type. Prioritize selecting a recording, distinguishing unavailable data and reading explanations. No new sleep-health claims.

## Colors
Deep navy `#041027` and `#081A3A` anchor the screen. Cards use `#102241`. Text uses `#F5F8FF` and `#B8C8E8`; focus uses `#9BC1F5`. Errors use pale red. Remove decorative floating gradient circles while keeping the established dark blue background.

## Typography
Keep bundled Inter fonts and the incumbent reading hierarchy. Use readable sentence labels, tabular measurement strings and explicit units. Avoid creating new decorative labels. Numeric values must be finite or displayed as unavailable.

## Layout
Phone-first vertical flows with a bounded 880px reading width on larger displays. Allow forms to scroll, wrap long device/session identifiers, and keep native navigation available. Charts scale to available width; unavailable samples remain gaps.

## Elevation & Depth
Subtle existing borders and card separation support the data hierarchy. No ornamental glow layers. Avoid adding nested containers when a heading and spacing suffice.

## Shapes
Retain the existing rounded cards and pill actions. Controls maintain at least the shared 52px primary action target. Selection is also communicated through native accessibility state.

## Components
Profile owns backend connection and an ephemeral token. Reconnection resets views. History supports all devices and exact device filtering, with paged results. Session screens expose overview/live/samples/insights. Chat states its storage behavior and answer source.

## Motion
Button compression and stack navigation are interaction responses. Reduced-motion users get static button geometry and no stack animation. Loading spinners appear only while a request is pending; completion and errors stop them. No staged content entrances.

## Do's and Don'ts
- Preserve original identity and real assets.
- Keep missing data distinct from a measured zero.
- Label raw microphone data as device units.
- Never silently switch to a hosted backend or ship tokens in public environment variables.
- Never claim encryption, sleep-stage detection or diagnosis that the implementation does not provide.
- Treat native bundle checks and browser previews as separate from installed-device acceptance.

## Detector review
One source scan reported no mechanical findings. Native installed-device acceptance remains separate from the browser captures and successful Hermes exports.
