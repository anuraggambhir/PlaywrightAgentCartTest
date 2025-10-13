# GreenKart E-Commerce Application - Test Plan for Automation

**Seed File:** `seed.spec.ts`

## Application Overview

GreenKart (https://rahulshettyacademy.com/seleniumPractise/#/) is an e-commerce platform for purchasing fruits and vegetables. The application includes:

- **Product Catalog**: Browse and search for fruits and vegetables
- **Shopping Cart**: Add/remove items and manage quantities
- **Search Functionality**: Find specific products
- **Checkout Process**: Complete purchase with delivery details
- **Price Calculation**: Dynamic total calculation based on cart contents

---

## Test Scenarios for Automation

### 1. Product Browsing and Display

#### 1.1 View Product Catalog
**Seed:** `tests/1.1-view-product-catalog.spec.ts`

**Steps:**
1. Navigate to https://rahulshettyacademy.com/seleniumPractise/#/
2. Wait for page to load completely
3. Verify products are displayed
4. Count the number of products visible
5. Verify each product has name, image, price, and add to cart button

**Expected Results:**
- Page loads without errors
- Multiple products are visible (at least 20+)
- All product images load correctly
- Each product card is properly formatted

---

#### 1.2 Product Information Display
**Seed:** `tests/1.2-product-information.spec.ts`

**Steps:**
1. Navigate to the homepage
2. Select the first product card
3. Verify product name is visible
4. Verify price is displayed with proper format
5. Verify product image loads
6. Verify ADD TO CART button is present

**Expected Results:**
- Product name is clearly visible and not empty
- Price shows numeric value
- Image element exists and has valid src
- Add to cart button is clickable

---

### 2. Search Functionality

#### 2.1 Search for Existing Product
**Seed:** `tests/2.1-search-existing-product.spec.ts`

**Steps:**
1. Navigate to https://rahulshettyacademy.com/seleniumPractise/#/
2. Locate the search input field
3. Type "tomato" in the search field
4. Wait for search results to filter
5. Count visible products
6. Verify only matching products are shown

**Expected Results:**
- Search filters products in real-time
- Only products containing "tomato" are visible
- Product count updates to show filtered results
- Search is case-insensitive

---

#### 2.2 Search with Partial Text
**Seed:** `tests/2.2-search-partial-text.spec.ts`

**Steps:**
1. Navigate to homepage
2. Type "bro" in search field
3. Wait for results to update
4. Verify "Brocolli" appears in results

**Expected Results:**
- Partial text matching works
- Products containing "bro" are displayed
- Results update dynamically as user types

---

#### 2.3 Search with No Results
**Seed:** `tests/2.3-search-no-results.spec.ts`

**Steps:**
1. Navigate to homepage
2. Type "xyz123invalid" in search field
3. Wait for results
4. Verify no products are displayed
5. Check for appropriate messaging

**Expected Results:**
- No products visible after invalid search
- Page doesn't break or show errors
- Application remains functional

---

#### 2.4 Clear Search
**Seed:** `tests/2.4-clear-search.spec.ts`

**Steps:**
1. Navigate to homepage
2. Type "tomato" in search
3. Verify filtered results
4. Clear the search field
5. Verify all products are displayed again

**Expected Results:**
- All products return after clearing search
- Product count returns to full catalog

---

### 3. Adding Items to Cart

#### 3.1 Add Single Item to Cart
**Seed:** `tests/3.1-add-single-item.spec.ts`

**Steps:**
1. Navigate to homepage
2. Find product "Brocolli"
3. Click "ADD TO CART" button for Brocolli
4. Verify button text changes to "ADDED"
5. Verify cart counter increments by 1
6. Click cart icon to view cart
7. Verify Brocolli is in cart

**Expected Results:**
- Button changes state after clicking
- Cart counter shows "1"
- Product appears in cart view
- Product remains visible in catalog

---

#### 3.2 Add Multiple Different Items
**Seed:** `tests/3.2-add-multiple-items.spec.ts`

**Steps:**
1. Navigate to homepage with empty cart
2. Add "Brocolli" to cart
3. Add "Cauliflower" to cart
4. Add "Cucumber" to cart
5. Verify cart counter shows 3
6. Open cart and verify all 3 items present

**Expected Results:**
- Cart counter shows "3"
- All three products in cart
- Each product's add button shows "ADDED" state

---

#### 3.3 Adjust Quantity Before Adding
**Seed:** `tests/3.3-adjust-quantity-before-add.spec.ts`

**Steps:**
1. Navigate to homepage
2. Find product "Tomato"
3. Click increment button 2 times (quantity = 3)
4. Click "ADD TO CART"
5. Open cart view
6. Verify Tomato quantity is 3
7. Verify subtotal = unit price × 3

**Expected Results:**
- Quantity selector increases to 3
- Cart contains 3 units of Tomato
- Price calculated correctly (78 × 3 = 234)

---

#### 3.4 Use Decrement Quantity Control
**Seed:** `tests/3.4-decrement-quantity.spec.ts`

**Steps:**
1. Navigate to homepage
2. Find any product
3. Verify default quantity is 1
4. Try to click decrement button
5. Verify quantity doesn't go below 1

**Expected Results:**
- Quantity stays at minimum value (1)
- Decrement button disabled or prevents going below 1
- No negative quantities allowed

---

#### 3.5 Add Multiple Quantities of Same Item
**Seed:** `tests/3.5-add-same-item-multiple-times.spec.ts`

**Steps:**
1. Navigate to homepage
2. Find "Carrot"
3. Set quantity to 2
4. Click "ADD TO CART"
5. Set quantity to 3
6. Click "ADD TO CART" again
7. Open cart and verify total quantity

**Expected Results:**
- Cart updates with combined quantity
- Total Carrot quantity = 5 (2 + 3) or shows as separate line items
- Price calculation is accurate

---

### 4. Shopping Cart Management

#### 4.1 View Cart Contents
**Seed:** `tests/4.1-view-cart-contents.spec.ts`

**Steps:**
1. Add "Brocolli" (120) to cart
2. Add "Cauliflower" (60) to cart
3. Click cart icon
4. Verify cart page/modal opens
5. Verify both items are listed
6. Verify each shows name, quantity, price
7. Verify total price displayed

**Expected Results:**
- Cart view opens successfully
- All items displayed with details
- Total = 180 (120 + 60)
- Cart properly formatted

---

#### 4.2 Verify Price Calculations
**Seed:** `tests/4.2-verify-price-calculations.spec.ts`

**Steps:**
1. Add "Brocolli" (120) quantity 1
2. Add "Cauliflower" (60) quantity 2
3. Open cart view
4. Verify Brocolli subtotal = 120
5. Verify Cauliflower subtotal = 120 (60 × 2)
6. Verify cart total = 240

**Expected Results:**
- Individual subtotals calculated correctly
- Cart total = sum of all subtotals
- All prices displayed properly

---

#### 4.3 Update Quantity in Cart
**Seed:** `tests/4.3-update-quantity-in-cart.spec.ts`

**Steps:**
1. Add "Tomato" to cart
2. Open cart view
3. Locate quantity controls in cart
4. Increase quantity to 3
5. Verify subtotal updates automatically
6. Verify total cart value updates

**Expected Results:**
- Quantity can be modified in cart
- Subtotal recalculates (78 × 3 = 234)
- Total updates in real-time

---

#### 4.4 Remove Item from Cart
**Seed:** `tests/4.4-remove-item-from-cart.spec.ts`

**Steps:**
1. Add multiple items to cart (Brocolli, Tomato, Carrot)
2. Open cart view
3. Locate remove/delete button for Tomato
4. Click remove button
5. Verify Tomato is removed
6. Verify other items still present
7. Verify cart total recalculates

**Expected Results:**
- Selected item removed from cart
- Cart total updates correctly
- Cart counter decrements
- Other items unaffected

---

#### 4.5 Empty Cart Completely
**Seed:** `tests/4.5-empty-cart.spec.ts`

**Steps:**
1. Add 3 items to cart
2. Open cart view
3. Remove all items one by one
4. Verify cart is empty
5. Verify cart counter shows 0

**Expected Results:**
- All items successfully removed
- Cart shows empty state
- Counter displays 0
- No errors occur

---

### 5. Checkout Process

#### 5.1 Proceed to Checkout with Items
**Seed:** `tests/5.1-proceed-to-checkout.spec.ts`

**Steps:**
1. Add "Brocolli" and "Tomato" to cart
2. Open cart view
3. Click "PROCEED TO CHECKOUT" button
4. Verify navigation to checkout page
5. Verify order summary displayed
6. Verify checkout form visible

**Expected Results:**
- Successfully navigates to checkout
- Cart contents carried forward
- Order summary shows correct items and total
- Checkout form elements present

---

#### 5.2 Apply Valid Promo Code
**Seed:** `tests/5.2-apply-valid-promo.spec.ts`

**Steps:**
1. Add items to cart and proceed to checkout
2. Locate promo code input field
3. Enter "rahulshettyacademy"
4. Click "Apply" button
5. Wait for response
6. Verify discount applied
7. Verify order total updates

**Expected Results:**
- Promo code accepted
- Success message displayed
- Discount reflected in total
- Promo field shows applied state

---

#### 5.3 Apply Invalid Promo Code
**Seed:** `tests/5.3-apply-invalid-promo.spec.ts`

**Steps:**
1. Proceed to checkout with items
2. Enter invalid code "INVALID123"
3. Click "Apply" button
4. Verify error message displayed
5. Verify no discount applied
6. Verify order total unchanged

**Expected Results:**
- Error message shown
- No discount applied
- Order total remains same
- Can try different code

---

#### 5.4 Complete Checkout - Valid Data
**Seed:** `tests/5.4-complete-checkout-valid.spec.ts`

**Steps:**
1. Add items and proceed to checkout
2. Click country selection dropdown
3. Type "Ind" to filter
4. Select "India" from dropdown
5. Check "Agree to Terms" checkbox
6. Click "Proceed" button
7. Verify success/confirmation

**Expected Results:**
- Country selection works
- Terms checkbox can be checked
- Form submits successfully
- Order confirmation shown or next step reached

---

#### 5.5 Complete Checkout - Missing Fields
**Seed:** `tests/5.5-checkout-validation.spec.ts`

**Steps:**
1. Proceed to checkout with items
2. Leave country field empty
3. Leave terms checkbox unchecked
4. Attempt to click "Proceed" button
5. Verify validation errors displayed

**Expected Results:**
- Validation prevents submission
- Error messages shown for required fields
- Proceed button disabled or blocked
- Clear guidance to user

---

#### 5.6 Country Dropdown Search
**Seed:** `tests/5.6-country-dropdown-search.spec.ts`

**Steps:**
1. Navigate to checkout page
2. Click country dropdown
3. Type "Ind" in search
4. Verify filtered results show India
5. Type "Uni" in search
6. Verify filtered results show United States, United Kingdom

**Expected Results:**
- Dropdown filters countries dynamically
- Search is case-insensitive
- Matching countries displayed
- Can select from filtered results

---

### 6. Navigation and UI

#### 6.1 Header Navigation
**Seed:** `tests/6.1-header-navigation.spec.ts`

**Steps:**
1. Navigate to homepage
2. Verify header is visible
3. Go to checkout page
4. Click logo/home link in header
5. Verify returns to product catalog

**Expected Results:**
- Header visible on all pages
- Logo/home link navigates to homepage
- Cart icon always accessible
- Consistent navigation

---

#### 6.2 Cart Icon Functionality
**Seed:** `tests/6.2-cart-icon.spec.ts`

**Steps:**
1. Start with empty cart
2. Verify cart counter shows 0 or is hidden
3. Add item to cart
4. Verify cart counter updates
5. Navigate to different pages
6. Verify cart icon remains visible and accurate

**Expected Results:**
- Cart icon visible on all pages
- Counter updates in real-time
- Clicking icon opens cart
- Counter always accurate

---

### 7. Data Persistence

#### 7.1 Cart Persistence on Refresh
**Seed:** `tests/7.1-cart-persistence-refresh.spec.ts`

**Steps:**
1. Add multiple items to cart
2. Note cart contents and counter
3. Refresh page (page.reload())
4. Verify cart contents after refresh

**Expected Results:**
- Cart contents preserved (if using storage)
- OR cart cleared (if session-based)
- Consistent behavior
- No errors after refresh

---

#### 7.2 Cart Persistence Across Navigation
**Seed:** `tests/7.2-cart-persistence-navigation.spec.ts`

**Steps:**
1. Add items to cart on homepage
2. Navigate to checkout
3. Navigate back to home
4. Verify cart contents maintained
5. Verify cart counter accurate

**Expected Results:**
- Cart contents maintained across pages
- Counter remains accurate
- No items lost during navigation

---

### 8. Edge Cases and Error Handling

#### 8.1 Maximum Quantity Handling
**Seed:** `tests/8.1-maximum-quantity.spec.ts`

**Steps:**
1. Select a product
2. Increment quantity to 50
3. Add to cart
4. Verify cart handles large quantity
5. Verify price calculation accurate

**Expected Results:**
- System handles large quantities
- No calculation errors
- May have maximum limit enforced
- Price calculations remain accurate

---

#### 8.2 Special Characters in Search
**Seed:** `tests/8.2-special-characters-search.spec.ts`

**Steps:**
1. Type special characters in search: "@#$%^&*()"
2. Verify application handles gracefully
3. Check for JavaScript errors in console
4. Verify app remains functional

**Expected Results:**
- No JavaScript errors
- Application doesn't crash
- Returns no results or handles appropriately
- Can continue using app normally

---

#### 8.3 Direct Checkout URL Navigation
**Seed:** `tests/8.3-direct-checkout-url.spec.ts`

**Steps:**
1. Navigate directly to checkout URL
2. Without adding items to cart first
3. Verify application behavior

**Expected Results:**
- Redirects to home or cart page
- OR shows empty checkout with validation
- Handles gracefully without crashing

---

### 9. End-to-End User Flows

#### 9.1 Complete Purchase Flow
**Seed:** `tests/9.1-complete-purchase-flow.spec.ts`

**Steps:**
1. Navigate to homepage
2. Search for "Brocolli"
3. Add Brocolli (quantity 2) to cart
4. Search for "Tomato"
5. Add Tomato (quantity 1) to cart
6. Open cart and verify contents
7. Proceed to checkout
8. Apply promo code
9. Select country "India"
10. Agree to terms
11. Complete checkout

**Expected Results:**
- Complete flow executes without errors
- All steps work as expected
- Final order placed successfully
- User receives confirmation

---

#### 9.2 Browse, Modify Cart, Checkout
**Seed:** `tests/9.2-browse-modify-checkout.spec.ts`

**Steps:**
1. Add 5 different items to cart
2. Open cart view
3. Remove 2 items
4. Update quantity of 1 item
5. Verify cart total recalculates
6. Proceed to checkout
7. Complete purchase

**Expected Results:**
- Cart modifications work correctly
- Totals update accurately
- Checkout reflects final cart state
- Purchase completes successfully

---

## Test Data Reference

### Products (Name - Price)
- Brocolli - 120
- Cauliflower - 60
- Cucumber - 48
- Beetroot - 57
- Carrot - 27
- Tomato - 78
- Beans - 60
- Brinjal - 30
- Capsicum - 60
- Mushroom - 69
- Potato - 24
- Onion - 15
- Pumpkin - 36
- Water Melon - 48
- Raspberry - 32
- Strawberry - 36
- Mango - 54
- Corn - 30
- Nuts Mixture - 180
- Sweet Lime - 60

### Promo Codes
- Valid: "rahulshettyacademy"
- Invalid: "INVALID123", "TEST", "EXPIRED"

### Countries
- India
- United States
- United Kingdom
- Australia

---

## Automation Guidelines

### Page Objects to Create
1. **HomePage** - Product listing, search, add to cart
2. **CartPage** - View cart, update quantities, remove items
3. **CheckoutPage** - Promo codes, country selection, terms, proceed

### Common Selectors (to be identified)
- Search input field
- Product cards
- ADD TO CART buttons
- Cart icon and counter
- Cart item rows
- Quantity increment/decrement buttons
- Remove item buttons
- Proceed to checkout button
- Promo code input and apply button
- Country dropdown
- Terms checkbox
- Final proceed button

### Best Practices
- Use `await page.waitForLoadState('networkidle')` after navigation
- Use `await expect(locator).toBeVisible()` for element verification
- Add appropriate timeouts for dynamic content
- Use data-testid or stable selectors when available
- Implement proper error handling
- Add screenshot on failure
- Use fixtures for test data

---

**Test Plan Version**: 1.0  
**Created**: October 13, 2025  
**Application URL**: https://rahulshettyacademy.com/seleniumPractise/#/  
**Total Test Scenarios**: 35+  
**Status**: Ready for Automation

---

## Notes for Generator Agent

- Each scenario should be implemented as a separate test file
- Use descriptive test names matching the scenario titles
- Implement Page Object Model for maintainability
- Add proper assertions for all expected results
- Include error handling and logging
- Use Playwright best practices for element selection and waits
- Ensure tests are independent and can run in parallel
- Add retry logic for flaky operations if needed