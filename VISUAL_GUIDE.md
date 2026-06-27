# 🎨 Visual Component Guide & Layout Mockups

## ProductCard Component Visual

```
┌─────────────────────────┐
│    [PRODUCT IMAGE]  ⭐  │ ← Badge (Bestseller)
│                    ⚡    │ ← Quick Add button
├─────────────────────────┤
│ Chocolate Fudge Cake    │ ← Product Name
│ Bakery · Celebration    │ ← Category
│ ★★★★★ (4.8)            │ ← Rating
├─────────────────────────┤
│ ₹850        [+ Add]    │ ← Price + Button
└─────────────────────────┘

Hover State:
┌─────────────────────────┐
│ [ZOOMED IMAGE]    ⭐    │
│ [Dark Overlay]    ⚡    │ ← Appears on hover
└─────────────────────────┘
```

## Cart Drawer Component Visual

```
┏━━━━━━━━━━━━━━━━━━━━━━┓
┃ Shopping Cart    ✕    ┃ ← Header
┗━━━━━━━━━━━━━━━━━━━━━━┛

┌──────────────────────┐
│  [IMG] Chocolate...  │
│  ₹850      − 2 +   🗑 │
├──────────────────────┤
│  [IMG] Masala Chai   │
│  ₹120      − 1 +   🗑 │
├──────────────────────┤
│  (scroll area)       │
└──────────────────────┘

┌──────────────────────┐
│ Subtotal    ₹1820   │
│ Delivery     FREE   │
│ Tax         ₹91    │
├──────────────────────┤
│ TOTAL       ₹1911   │
└──────────────────────┘

[🔄 Proceed to Checkout]
```

## Menu Page Layout

```
┌─────────────────────────────────────────┐
│ ☕ Enterprise Cafeteria   🏠 Menu 🛒 2  │
└─────────────────────────────────────────┘

📄 EXPLORE MENU
All products this week

[All] [Bakery] [North Indian] [South Indian] [Drinks]

┌──────────┬──────────┬──────────┬──────────┐
│ Product  │ Product  │ Product  │ Product  │
│  Card    │  Card    │  Card    │  Card    │
├──────────┼──────────┼──────────┼──────────┤
│ Product  │ Product  │ Product  │ Product  │
│  Card    │  Card    │  Card    │  Card    │
├──────────┼──────────┼──────────┼──────────┤
│ Product  │ Product  │ Product  │ Product  │
│  Card    │  Card    │  Card    │  Card    │
└──────────┴──────────┴──────────┴──────────┘

[Floating Cart Button] 🛒 Cart (2)
```

## Home Page Hero Section

```
╔════════════════════════════════════════╗
║                                        ║
║   ☕ CaféCorp Enterprise Platform 2025 ║
║                                        ║
║   Where Every Break                    ║
║   Becomes a [GOLD]Delight[/GOLD]       ║
║                                        ║
║   Premium cafeteria · artisan bakery   ║
║   · pantry · bookstall — all in one    ║
║                                        ║
║  [🍽 Explore Menu] [📊 View Analytics] ║
║                                        ║
║      4.8★ Avg Rating                   ║
║      2,400+ Orders Daily               ║
║      18+ Cuisines                      ║
║      ₹12L+ Monthly Revenue             ║
║                                        ║
╚════════════════════════════════════════╝

[Marquee Strip Below]
🌟 Artisan Bakery 🌟 Fresh Pastries 🌟 South Indian...
```

## Bakery Module Card (Flip Card)

```
FRONT (Normal):
┌──────────────────┐
│                  │
│  [🧁 Image]      │
│                  │
│   Bakery         │
│   Artisan &      │
│   celebration    │
│   cakes          │
└──────────────────┘

BACK (On Hover):
┌──────────────────┐
│                  │
│  Artisan Bakery  │
│                  │
│  Fresh cakes,    │
│  pastries,       │
│  croissants &    │
│  custom orders   │
│                  │
│  [Explore →]     │
└──────────────────┘
```

## Bill/Order Confirmation Page

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃    ☕ CaféCorp          ┃
┃  SMART ORDER BILL       ┃
┃  Enterprise Edition     ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━┛

Order #: ORD-123456
Date: 14-May-2026 14:30

┌─────────────────────────┐
│ 2x Chocolate Cake  ₹1700│
│ 1x Masala Chai       ₹60│
│ 1x Almonds          ₹450│
└─────────────────────────┘

Subtotal:      ₹2210
Tax (5%):       ₹111
──────────────────────
TOTAL:        ₹2321

Thank you for your order!
[Print Receipt]
```

## Analytics Dashboard

```
┌─────────────────────────────────────────────────┐
│              📊 Analytics Dashboard            │
├─────────────────────────────────────────────────┤

[Today] [This Week] [This Month]

┌──────────┬──────────┬──────────┬──────────┐
│ Revenue  │ Orders   │ Products │ Customers│
│₹123,450  │  2,400   │   240    │  15,000 │
│ ↑ 12%   │ ↑ 8%    │ ↓ 2%    │ ↑ 5%    │
└──────────┴──────────┴──────────┴──────────┘

                REVENUE TREND
        ┌─────────────────────────┐
        │         📈              │
        │        ╱│               │
        │       ╱ │               │
        │      ╱  │               │
        │     ╱   │               │
        │    ╱    │               │
        │   ╱     └─ This Week   │
        └─────────────────────────┘

TOP PRODUCTS              RECENT ORDERS
────────────────────    ───────────────
1. Chocolate Cake        ORD-001 Delivered
2. Butter Chicken        ORD-002 Processing
3. Masala Dosa           ORD-003 Delivered
4. Paneer Tikka          ORD-004 Pending
5. Beverage Bundle       ORD-005 Processing

```

## Coupons Page

```
📄 AVAILABLE COUPONS

┌────────────────────────────────────┐
│    🎟 WELCOME20                    │ ← Coupon Code
│  20% OFF your first order          │
│  Valid till 31-Dec-2026            │ ← Terms
│  [Premium] Coupon (Ribbon)         │
└────────────────────────────────────┘

┌────────────────────────────────────┐
│    🎟 SUMMER50                     │
│  Flat ₹50 off on orders > ₹500     │
│  Valid till 30-Jun-2026            │
│  [Seasonal] Coupon (Ribbon)        │
└────────────────────────────────────┘

┌────────────────────────────────────┐
│    🎟 FREESHIP                     │
│  FREE delivery on all orders       │
│  Valid till 15-Jun-2026            │
│  [Limited] Coupon (Ribbon)         │
└────────────────────────────────────┘
```

## Mobile Responsive View (< 640px)

```
┌────────────────────────┐
│ ☕ CaféCorp    🛒 Cart │
├────────────────────────┤
│  [Tab Nav - Horizontal │
│   Scroll]              │
├────────────────────────┤
│  [FULL WIDTH]          │
│  Product Card 1        │
│  ┌─────────────────────┤
│  │ [Image]             │
│  │ Name                │
│  │ Price [+ Add]       │
│  └─────────────────────┤
├────────────────────────┤
│  Product Card 2        │
│  ┌─────────────────────┤
│  │ [Image]             │
│  │ Name                │
│  │ Price [+ Add]       │
│  └─────────────────────┤
├────────────────────────┤
│         ...            │
├────────────────────────┤

        🛒 Cart Button
        (Fixed at bottom right)
        Shows item count badge
```

## Animation Examples

### ProductCard Hover
```
Static       →  Hover State
Scale 1.0       Scale 1.02
Y: 0px          Y: -8px
Shadow: none    Shadow: 20px 50px
```

### FlipCard Hover
```
Front View   →  Flip (0.7s)  →  Back View
X: 0deg         Rotating       X: 180deg
```

### CartDrawer Slide-in
```
Hidden                   →  Visible
translateX(100%)         translateX(0%)
(Duration: 0.3s ease)
```

### ProductQuickAdd Button
```
Hidden              →  Visible on Hover
opacity: 0          opacity: 1
translateY(20px)    translateY(0)
(Duration: 0.3s)
```

## Color System Usage

```
Primary Actions:
[🛒 Add to Cart]     ← Coffee (#3B1F0A) bg, white text

Secondary Actions:
[Explore →]         ← Caramel (#C8711A) bg

Prices & Highlights:
₹850                ← Caramel (#C8711A) text

Success/Badges:
[Bestseller]        ← Gold (#E8A820) or Caramel

Links & Hover:
→ Explore           ← Gold (#E8A820) text

Positive Indicators:
✓ Delivered         ← Forest (#2D7A4A)

Backgrounds:
Page bg             ← Warm White (#FDFAF6)
Card bg             ← Pure White (#FFFFFF)
Hover bg            ← Blush (#F5E6D8)
```

## Typography Hierarchy

```
H1: Hero Title (Playfair 80px, 900wt)
"Where Every Break Becomes a Delight"

H2: Section Title (Playfair 32px, 700wt)
"Explore Menu"

H3: Card Title (DM Sans 15px, 600wt)
"Chocolate Fudge Cake"

Body: DM Sans 14px, 400wt
Product descriptions, body copy

Small: DM Sans 12px, 400wt
Category, subtitle text

Tiny: DM Sans 11px, 500wt
Badge, coupon terms
```

## Spacing Guide

```
Container padding:     2rem (32px)
Section padding:       1.5rem (24px)
Card padding:          1rem (16px)
Inner spacing:         0.5rem (8px)

Grid gaps:            20px
Component gaps:       12-16px
Flex gaps:            8-10px

Vertical rhythm:       1.5x of font-size
```

## Interactive States

### Button States
```
Default     → Hover      → Active       → Disabled
Full color  Darker shade Slightly scale Opacity: 50%
            +shadow      +scale(0.95)   cursor: not-allowed
```

### Form Input States
```
Empty       → Filled      → Error
Border gray Border coffee Error bg
            Focus shadow  Error border
```

### Checkout Flow
```
Cart        Checkout      Confirm       Complete
[Fill]  →   [Process] →   [Review]  →   [Order #]
            Spinner       Order sum     Success msg
```

---

## Component Sizing Reference

| Component | Width | Height | Notes |
|-----------|-------|--------|-------|
| ProductCard | 210px min | - | Auto height |
| FlipCard | 170px min | 200px | Square-ish |
| CartButton | - | 44px | Touch target |
| Modal | 90vw | auto | Mobile responsive |
| Drawer | 420px max | 100vh | Mobile: 100% |
| Hero | 100% | 620px | Full screen |

---

This visual guide shows you exactly how components should look and behave! Use this as reference while building. 🎨
