# DemoBlaze Test Plan

## Application Overview

DemoBlaze is a sample e-commerce storefront with product browsing, category filtering, cart management, and authentication flows. The test plan should cover core user journeys, validation, and edge cases for a QA team.

## Test Scenarios

### 1. Core User Journeys

**Seed:** `tests/seed.spec.ts`

#### 1.1. Homepage and navigation

**File:** `tests/demoBlaze/homepage-navigation.spec.ts`

**Steps:**
  1. Open the DemoBlaze homepage
    - expect: The homepage loads successfully with the product store header and main navigation visible.
  2. Verify top navigation links and category filters are displayed
    - expect: The navigation menu shows expected sections such as Home, Contact, About Us, Cart, and Login.
  3. Click through each product category
    - expect: Products update appropriately for Phones, Laptops, and Monitors, and the page remains responsive.
  4. Use the carousel controls if available
    - expect: The homepage carousel changes slides without breaking layout.

#### 1.2. Product discovery and details

**File:** `tests/demoBlaze/product-discovery.spec.ts`

**Steps:**
  1. Browse the product list on the homepage
    - expect: Products are displayed with names, prices, and action buttons.
  2. Open a product detail page
    - expect: The selected product name, price, description, and Add to cart action are shown.
  3. Return to the product listing
    - expect: The user is returned to the correct product category view without errors.

#### 1.3. Cart workflow

**File:** `tests/demoBlaze/cart-workflow.spec.ts`

**Steps:**
  1. Add a product to the cart from the listing page
    - expect: The cart count updates and the product appears in the cart.
  2. Open the cart and review the selected product
    - expect: The product name, price, and quantity are displayed correctly.
  3. Place a order from the cart
    - expect: The user can complete the checkout form and receive a confirmation flow.

### 2. Authentication and Account Handling

**Seed:** `tests/seed.spec.ts`

#### 2.1. Sign up flow

**File:** `tests/demoBlaze/signup-flow.spec.ts`

**Steps:**
  1. Open the Sign up modal
    - expect: The modal opens with username and password fields.
  2. Submit a valid new username and password
    - expect: The account is created successfully and the user can proceed.
  3. Attempt to create an account with an existing username
    - expect: The application shows a clear error or validation message.

#### 2.2. Login flow

**File:** `tests/demoBlaze/login-flow.spec.ts`

**Steps:**
  1. Open the Login modal
    - expect: The login dialog is displayed.
  2. Log in with valid credentials
    - expect: The user is authenticated and the UI reflects the logged-in state.
  3. Attempt login with invalid credentials
    - expect: The application shows a validation or error message and the user remains logged out.

### 3. Validation and Error Handling

**Seed:** `tests/seed.spec.ts`

#### 3.1. Form validation

**File:** `tests/demoBlaze/form-validation.spec.ts`

**Steps:**
  1. Leave required form fields empty in sign up, login, and order forms
    - expect: The application prevents submission and highlights invalid input.
  2. Enter malformed or too-short input
    - expect: The interface shows appropriate validation messages.

#### 3.2. Edge cases

**File:** `tests/demoBlaze/edge-cases.spec.ts`

**Steps:**
  1. Try to add duplicate items to the cart
    - expect: The application handles duplicates consistently and the cart remains stable.
  2. Refresh the cart page after adding items
    - expect: The cart state is preserved or handled correctly according to expected behavior.
  3. Navigate away from the cart and return
    - expect: The session state remains consistent and no critical errors appear.
