# Venue Seating Selector - Usage Guide

## Overview
A comprehensive venue seating selector that allows you to build custom venue layouts and manage seat selection with dynamic pricing.

## Features

### 🏗️ Venue Builder Mode
Create and customize your venue layout completely:

#### 1. **Basic Information Tab**
- Set venue name (e.g., "Madison Square Garden")
- Set event name (e.g., "Summer Concert 2024")
- Configure service fee percentage (e.g., 10%)
- Configure tax percentage (e.g., 8%)

#### 2. **Price Tiers Tab**
- Create unlimited custom price tiers
- For each tier, customize:
  - **Name**: Premium, VIP, Standard, Budget, etc.
  - **Price**: Any dollar amount
  - **Color**: Pick any color for visual identification
  - **Description**: Details about the tier
- Edit or delete existing tiers
- All sections using a tier will automatically update when tier price changes

#### 3. **Sections Tab**
- Add unlimited sections to your venue
- For each section, customize:
  - **Name**: Section A, Floor, Balcony, etc.
  - **Price Tier**: Select from your created tiers
  - **Rows**: Number of rows (1-26, labeled A-Z)
  - **Seats per Row**: How many seats in each row (1-50)
  - **Position & Size**: X, Y coordinates and width/height for map placement
- Visual preview updates in real-time
- See total seats count instantly
- Edit or delete any section

### 🎯 Seat Selection Mode
After building your venue:

1. **Interactive Venue Map**
   - Click any section to view its seat grid
   - Color-coded sections by price tier
   - Stage indicator for orientation

2. **Seat Grid**
   - Click individual seats to select/deselect
   - Visual states: Available (gray), Selected (amber), Sold (dark/disabled)
   - Automatic aisle spacing for better UX
   - Row labels on both sides
   - Hover to see seat details and price

3. **Shopping Cart**
   - Real-time cart updates
   - Individual seat details with section, row, and number
   - Remove individual seats or clear all
   - Automatic calculation of:
     - Subtotal
     - Service fee (your configured %)
     - Tax (your configured %)
     - Total amount
   - Seat hold timer notification

## How to Use

### Starting Fresh
1. Application opens in **Builder Mode**
2. Configure your venue:
   - Start with Basic Info tab
   - Create price tiers in Price Tiers tab
   - Add and position sections in Sections tab
3. Click "Save & Go to Selector" to start selling seats

### Editing Existing Venue
1. Click "Edit Venue" button in top-right corner
2. Make your changes in any tab
3. Click "Save & Go to Selector" when done

### Selling Seats
1. In Selector mode, click a section on the map
2. Click individual seats to add to cart
3. Review cart summary on the right
4. Click "Proceed to Checkout" when ready

## Tips & Best Practices

### Venue Layout
- Position sections strategically (x, y coordinates)
- Use consistent widths and heights for uniform look
- Leave space between sections for visual clarity
- Use the stage position (top center) as reference

### Price Tiers
- Create 3-5 tiers for best results
- Use distinct colors for easy identification
- Common tiers: VIP, Premium, Standard, Economy
- Update tier prices anytime - all sections update automatically

### Sections
- Name sections clearly (Section A, Floor 1, Balcony Left, etc.)
- Consider row visibility: 8-12 rows work well
- Seats per row: 10-16 provides good visibility
- Total capacity = rows × seatsPerRow × number of sections

### Customization Examples

**Small Theater (500 capacity)**
- 3 tiers: Orchestra ($120), Mezzanine ($80), Balcony ($50)
- 10 sections with 10 rows, 5 seats per row each
- 5% service fee, 6% tax

**Arena (15,000 capacity)**
- 4 tiers: Floor ($250), Lower Bowl ($150), Upper Bowl ($80), Nosebleeds ($40)
- 50 sections varying in size
- Larger floor sections: 20 rows × 15 seats
- Upper sections: 25 rows × 12 seats
- 15% service fee, 8.5% tax

**Outdoor Festival**
- 5 tiers: VIP Pit ($300), GA Floor ($150), Reserved ($100), Lawn A ($60), Lawn B ($40)
- Mix of seated and standing sections
- 10% service fee, 7% tax

## Technical Details

- Rows are labeled A-Z (supports up to 26 rows)
- Seat numbers start from 1
- Coordinates use 0-100 scale (percentage of map)
- All prices in USD ($)
- Percentages support decimals (e.g., 8.5%)
- Responsive design works on all screen sizes
- Data persists during session (resets on page reload)

## Future Enhancement Ideas

- Save/Load venue configurations
- Export/Import venue data
- Multiple venue templates
- Sold seat data integration
- Real-time availability updates
- Seat reservation system
- Payment processing integration
- Ticket generation
- Analytics dashboard
- Mobile app version
