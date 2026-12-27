import type { ComponentType } from 'react';

import { AvatarDemo, CardDemo, IconButtonDemo, IconTileDemo, SwitchDemo, TextDemo } from './basics';
import { ButtonDemo } from './button';
import {
  ActionCardDemo,
  AddCardDemo,
  BookedCardDemo,
  HeroCardDemo,
  MediaCardDemo,
  MediaRowDemo,
  PlaceCardDemo,
  PostCardDemo,
  PromoCardDemo,
  UploadCardDemo,
} from './cards';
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
import { CartItemDemo, CartSummaryDemo, ProductBannerDemo, ProductCardDemo } from './store';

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
  'promo-card': { title: 'Promo card', Demo: PromoCardDemo },
  'action-card': { title: 'Action card', Demo: ActionCardDemo },
  'media-card': { title: 'Media card', Demo: MediaCardDemo },
  'media-row': { title: 'Media row', Demo: MediaRowDemo },
  'booked-card': { title: 'Booked card', Demo: BookedCardDemo },
  'place-card': { title: 'Place card', Demo: PlaceCardDemo },
  'hero-card': { title: 'Hero card', Demo: HeroCardDemo },
  'post-card': { title: 'Post card', Demo: PostCardDemo },
  'upload-card': { title: 'Upload card', Demo: UploadCardDemo },
  'add-card': { title: 'Add card', Demo: AddCardDemo },
  'product-card': { title: 'Product card', Demo: ProductCardDemo },
  'product-banner': { title: 'Product banner', Demo: ProductBannerDemo },
  'cart-item': { title: 'Cart item', Demo: CartItemDemo },
  'cart-summary': { title: 'Cart summary', Demo: CartSummaryDemo },
  'ring-progress': { title: 'Ring progress', Demo: RingProgressDemo },
};
