# Roadmap

Where the kit is going, for people who want to help. Nothing here has a date.

## Known gaps

Good places to start:

- **Contrast.** These pairs are as in the design, but hard to read: white text on yellow (1.6:1), orange (2.1:1) and red
  (3.1:1), green text on white (1.9:1) and on the light green secondary button (1.6:1), and the grey secondary text in the
  light theme (2.9:1). Part of the fix is in the theme. `chips`, `line-chart`, `icon-tile`, `progress-stat`,
  `radial-menu` and `waveform-trimmer` have white written in them, and have to use the theme's `-foreground` colours first.
- **Screen readers.** Roles, names and states are tested, but nobody has listened to the components with TalkBack or
  VoiceOver yet.
- **iOS.** Never tested. Screenshots from a simulator on GitHub's Mac machines would be a good first step.
- **The npm command on Windows and macOS.** Only tried on Linux.
- **Touch areas below 48** in `rating`, `cart-item`, `booked-card`, `comment-field` and `waveform-trimmer`, and in
  `line-chart`, `stacked-bars` and `calendar` when there is little room for each value.
- **The middle of `waveform-trimmer`**, which moves the selection, has no name for screen readers.
- **`line-chart` keeps its own selection.** The app can hear about it, but not change it.

## Direction

- **Better before more.** The kit has more components than most apps need. Fixing the gaps above is worth more than
  a new one.
- **Follow Expo.** The kit supports the newest stable SDK. People on an older one already have their copy of the
  components.
- **Stay easy to read.** When a new option makes a component hard to follow, it should be two components, or the
  app's own edit.

## Not planned

- A package that you import instead of copy. ([0001](decisions/0001-copy-the-source.md))
- Components for one kind of app only, unless several people ask.
- Live maps, audio playback or a card form. The kit draws these; doing them is the app's work.
- Plain React for the web. shadcn/ui already does that well.
