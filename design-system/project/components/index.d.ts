// BAKEN components — window.BAKEN (React 18)

/** Signal-blue pill. Navigation only, label "Zarezerwuj". */
export interface ButtonProps { children?: string; href?: string; type?: "button" | "submit"; onClick?: () => void; className?: string }
/** Uppercase Regular link with a 1px ink underline. */
export interface TextLinkProps { children: string; href?: string; tone?: "default" | "inverse"; className?: string }
/** Top navigation on the hero: language left, menu and pill right. `logo` adds the 22px text logo at the far right (venue page). */
export interface NavBarProps { items?: string[]; reserveLabel?: string; reserveHref?: string; lang?: string; logo?: boolean; className?: string }
/** Time-of-day card: heading on a rule line, one sentence, tall photo 440×560. */
export interface DaypartCardProps { title: string; text: string; image?: string; alt?: string }
/** One venue. `hours` uses "\n" between lines. Default links: "Zobacz lokal", "Rezerwacja". */
export interface LocationCardProps { name: string; district: string; address: string; hours: string; phone: string; image?: string; alt?: string; routeHref?: string; links?: string[] }
/** Wide card for events and catering, photo 670×480. */
export interface FeatureCardProps { title: string; text: string; links?: string[]; image?: string; alt?: string }
/** Shop item: photo 325×380, name and price, closed with a rule line. */
export interface ProductCardProps { name: string; price: string; image?: string; alt?: string }
/** Gallery photo with a one-line caption. Default ratio 325 / 433. */
export interface FigureProps { caption: string; image?: string; alt?: string; ratio?: string }
/** Practical-info column: rule, small label, value, optional link. `value` uses "\n" between lines. */
export interface InfoColumnProps { label: string; value?: string; children?: string; link?: string; href?: string }
/** Stacked menu tabs; inactive ones are faded to 20%. */
export interface MenuTabsProps { tabs: { label: string; hours?: string }[]; active?: string; label?: string; onChange?: (label: string) => void }
/** Menu position: name 24px, price, ingredients. */
export interface MenuItemProps { name: string; price: string; description?: string }
/** Price list of add-ons with an uppercase group label. */
export interface MenuAddonsProps { title?: string; items: { name: string; price: string }[] }
/** White panel on a photo: intro, label/value rows, links. */
export interface SpecPanelProps { intro?: string; rows: { label: string; value: string }[]; links?: string[] }
/** Booking panel: three select fields underlined in ink, note and submit link. */
export interface ReservationWidgetProps { title?: string; provider?: string; fields?: { label: string; options: string[]; value?: string }[]; note?: string; submitLabel?: string; id?: string; onSubmit?: (e: Event) => void }
/** Newsletter panel; put it on a photo. */
export interface NewsletterFormProps { intro?: string; consent?: string; id?: string; onSubmit?: (e: Event) => void }
