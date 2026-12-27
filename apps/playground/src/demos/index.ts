import type { ComponentType } from 'react';

import { AvatarDemo, CardDemo, IconButtonDemo, IconTileDemo, SwitchDemo, TextDemo } from './basics';
import { ButtonDemo } from './button';
import { CarouselDemo, PageDotsDemo } from './carousel';
import {
  ChipsDemo,
  FieldDemo,
  OtpInputDemo,
  PhoneFieldDemo,
  ProgressTileDemo,
  SearchBarDemo,
  SelectRowDemo,
} from './inputs';
import { BadgeDemo, ContactRowDemo, ListRowDemo } from './lists';
import { HeaderDemo, RadialMenuDemo, SideMenuDemo, TabBarDemo } from './navigation';
import { RingProgressDemo } from './ring-progress';
import { SheetDemo } from './sheet';

type DemoEntry = {
  title: string;
  Demo: ComponentType;
  /** The example draws the whole page itself. */
  fullScreen?: boolean;
};

export const demos: Record<string, DemoEntry> = {
  text: { title: 'Text', Demo: TextDemo },
  button: { title: 'Button', Demo: ButtonDemo },
  'icon-button': { title: 'Icon button', Demo: IconButtonDemo },
  'icon-tile': { title: 'Icon tile', Demo: IconTileDemo },
  avatar: { title: 'Avatar', Demo: AvatarDemo },
  badge: { title: 'Badge', Demo: BadgeDemo },
  switch: { title: 'Switch', Demo: SwitchDemo },
  card: { title: 'Card', Demo: CardDemo },
  sheet: { title: 'Sheet', Demo: SheetDemo },
  field: { title: 'Field', Demo: FieldDemo },
  'phone-field': { title: 'Phone field', Demo: PhoneFieldDemo },
  'otp-input': { title: 'Code input', Demo: OtpInputDemo },
  'search-bar': { title: 'Search bar', Demo: SearchBarDemo },
  'select-row': { title: 'Select row', Demo: SelectRowDemo },
  chips: { title: 'Chips', Demo: ChipsDemo },
  'progress-tile': { title: 'Progress tile', Demo: ProgressTileDemo },
  'tab-bar': { title: 'Tab bar', Demo: TabBarDemo },
  header: { title: 'Header', Demo: HeaderDemo },
  'side-menu': { title: 'Side menu', Demo: SideMenuDemo, fullScreen: true },
  'radial-menu': { title: 'Radial menu', Demo: RadialMenuDemo },
  'page-dots': { title: 'Page dots', Demo: PageDotsDemo },
  carousel: { title: 'Carousel', Demo: CarouselDemo },
  'list-row': { title: 'List row', Demo: ListRowDemo },
  'contact-row': { title: 'Contact row', Demo: ContactRowDemo },
  'ring-progress': { title: 'Ring progress', Demo: RingProgressDemo },
};
