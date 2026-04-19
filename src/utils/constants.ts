export const constants = {
  BASE_URL: process.env.BASE_URL || 'https://www.saucedemo.com',
  
  TIMEZONE: 'America/New_York',
  
  DATE_FORMAT: 'MM/DD/YYYY',
  DATETIME_FORMAT: 'MM/DD/YYYY HH:mm:ss',
  
  PAGINATION: {
    DEFAULT_PAGE_SIZE: 20,
    MAX_PAGE_SIZE: 100
  },
  
  WAIT_TIMES: {
    SHORT: 1000,
    MEDIUM: 3000,
    LONG: 5000,
    VERY_LONG: 10000,
    EXPLICIT: 30000
  },
  
  BROWSER: {
    CHROME: 'chromium',
    FIREFOX: 'firefox',
    SAFARI: 'safari',
    EDGE: 'msedge',
    WEBKIT: 'webkit'
  },
  
  DEVICE: {
    DESKTOP: 'Desktop',
    TABLET: 'Tablet',
    MOBILE: 'Mobile'
  },
  
  VIEWPORT: {
    DESKTOP: { width: 1920, height: 1080 },
    LAPTOP: { width: 1366, height: 768 },
    TABLET: { width: 768, height: 1024 },
    MOBILE: { width: 375, height: 667 },
    IPHONE_X: { width: 375, height: 812 },
    IPAD_PRO: { width: 1024, height: 1366 }
  },
  
  COLORS: {
    PRIMARY: '#007bff',
    SECONDARY: '#6c757d',
    SUCCESS: '#28a745',
    DANGER: '#dc3545',
    WARNING: '#ffc107',
    INFO: '#17a2b8',
    LIGHT: '#f8f9fa',
    DARK: '#343a40'
  },
  
  CURRENCY: {
    USD: '$',
    EUR: '€',
    GBP: '£'
  },
  
  ERROR_MESSAGES: {
    REQUIRED_FIELD: 'This field is required',
    INVALID_EMAIL: 'Please enter a valid email address',
    INVALID_PASSWORD: 'Password must be at least 8 characters with 1 uppercase, 1 lowercase, and 1 number',
    PASSWORD_MISMATCH: 'Passwords do not match',
    INVALID_CARD_NUMBER: 'Please enter a valid card number',
    INVALID_CVC: 'Please enter a valid CVC',
    INVALID_EXPIRY: 'Please enter a valid expiry date',
    INVALID_PHONE: 'Please enter a valid phone number',
    INVALID_POSTAL_CODE: 'Please enter a valid postal code',
    NETWORK_ERROR: 'Network error occurred. Please try again.',
    TIMEOUT_ERROR: 'Request timed out. Please try again.',
    SERVER_ERROR: 'Server error. Please try again later.',
    UNAUTHORIZED: 'You are not authorized to perform this action',
    NOT_FOUND: 'The requested resource was not found',
    ALREADY_EXISTS: 'This item already exists',
    OUT_OF_STOCK: 'This item is out of stock',
    MAX_QUANTITY_EXCEEDED: 'Maximum quantity exceeded',
    MIN_QUANTITY_NOT_MET: 'Minimum quantity not met',
    COUPON_EXPIRED: 'This coupon has expired',
    COUPON_INVALID: 'This coupon code is invalid',
    COUPON_ALREADY_USED: 'This coupon has already been used',
    SHIPPING_NOT_AVAILABLE: 'Shipping is not available for this address',
    PAYMENT_FAILED: 'Payment failed. Please try again.',
    INVALID_CREDENTIALS: 'Invalid email or password',
    ACCOUNT_LOCKED: 'Your account has been locked. Please try again later.',
    SESSION_EXPIRED: 'Your session has expired. Please log in again.'
  },
  
  SUCCESS_MESSAGES: {
    LOGIN_SUCCESS: 'You have successfully logged in',
    LOGOUT_SUCCESS: 'You have successfully logged out',
    REGISTER_SUCCESS: 'Your account has been created successfully',
    PASSWORD_RESET_SENT: 'Password reset email has been sent',
    PASSWORD_RESET_SUCCESS: 'Your password has been reset successfully',
    ITEM_ADDED_TO_CART: 'Item added to cart',
    ITEM_REMOVED_FROM_CART: 'Item removed from cart',
    CART_UPDATED: 'Cart has been updated',
    COUPON_APPLIED: 'Coupon has been applied',
    ORDER_PLACED: 'Your order has been placed successfully',
    REVIEW_SUBMITTED: 'Your review has been submitted',
    WISHLIST_UPDATED: 'Wishlist has been updated',
    ADDRESS_SAVED: 'Address has been saved',
    ACCOUNT_UPDATED: 'Account has been updated'
  },
  
  PLACEHOLDER_TEXTS: {
    SEARCH: 'Search products...',
    EMAIL: 'Enter your email',
    PASSWORD: 'Enter your password',
    FIRST_NAME: 'First name',
    LAST_NAME: 'Last name',
    ADDRESS: 'Address line 1',
    ADDRESS_2: 'Address line 2',
    CITY: 'City',
    STATE: 'State/Province',
    POSTAL_CODE: 'ZIP/Postal code',
    PHONE: 'Phone number',
    CARD_NUMBER: 'Card number',
    EXPIRY: 'MM/YY',
    CVC: 'CVC',
    CARDHOLDER_NAME: 'Name on card',
    COUPON_CODE: 'Enter coupon code'
  },
  
  PAGE_TITLES: {
    HOME: 'Home',
    LOGIN: 'Login',
    REGISTER: 'Register',
    PRODUCT: 'Product',
    CART: 'Cart',
    CHECKOUT: 'Checkout',
    ORDER_CONFIRMATION: 'Order Confirmation',
    ACCOUNT: 'My Account',
    ORDERS: 'My Orders',
    WISHLIST: 'Wishlist'
  },
  
  ROUTES: {
    HOME: '/',
    LOGIN: '/login',
    REGISTER: '/register',
    PRODUCTS: '/products',
    PRODUCT_DETAIL: '/product',
    CART: '/cart',
    CHECKOUT: '/checkout',
    ORDER_CONFIRMATION: '/order-confirmation',
    ACCOUNT: '/account',
    ORDERS: '/orders',
    WISHLIST: '/wishlist',
    FORGOT_PASSWORD: '/forgot-password',
    RESET_PASSWORD: '/reset-password'
  },
  
  API: {
    TIMEOUT: 30000,
    RETRIES: 3,
    ENDPOINTS: {
      LOGIN: '/api/auth/login',
      REGISTER: '/api/auth/register',
      LOGOUT: '/api/auth/logout',
      PRODUCTS: '/api/products',
      PRODUCT: '/api/products/{id}',
      CART: '/api/cart',
      CHECKOUT: '/api/checkout',
      ORDERS: '/api/orders'
    }
  },
  
  SEO: {
    META_TAGS: ['title', 'description', 'keywords', 'author'],
    OG_TAGS: ['og:title', 'og:description', 'og:image', 'og:url'],
    TWITTER_TAGS: ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']
  },
  
  ACCESSIBILITY: {
    ARIA_LABELS: {
      MENU: 'Main menu',
      SEARCH: 'Search',
      CART: 'Shopping cart',
      LOGIN: 'Login',
      LOGOUT: 'Logout',
      CLOSE: 'Close',
      OPEN: 'Open',
      NEXT: 'Next',
      PREVIOUS: 'Previous',
      ADD_TO_CART: 'Add to cart',
      REMOVE_FROM_CART: 'Remove from cart',
      FILTER: 'Filter',
      SORT: 'Sort'
    }
  }
};

export const selectors = {
  COMMON: {
    LOADING: '.loading, [data-testid="loading"], .spinner',
    ERROR: '.error, [data-testid="error"], .alert-error',
    SUCCESS: '.success, [data-testid="success"], .alert-success',
    MODAL: '.modal, [role="dialog"]',
    DROPDOWN: '.dropdown, [role="combobox"]',
    CHECKBOX: 'input[type="checkbox"]',
    RADIO: 'input[type="radio"]',
    BUTTON: 'button, [role="button"]',
    LINK: 'a',
    IMAGE: 'img',
    FORM: 'form',
    INPUT: 'input, textarea, select',
    HEADING: 'h1, h2, h3, h4, h5, h6',
    PARAGRAPH: 'p',
    LIST: 'ul, ol',
    TABLE: 'table'
  },
  
  NAVIGATION: {
    HEADER: 'header, nav:first-of-type',
    FOOTER: 'footer',
    NAV_LINKS: 'nav a, .nav-link',
    BREADCRUMB: '.breadcrumb, nav[aria-label="Breadcrumb"]',
    SIDEBAR: '.sidebar, aside'
  },
  
  PRODUCT: {
    CARD: '.product-card, [data-testid="product-card"], .product-item',
    IMAGE: '.product-image img, [data-testid="product-image"]',
    TITLE: '.product-title, .product-name, h3',
    PRICE: '.product-price, .price, [data-testid="price"]',
    RATING: '.product-rating, .rating, .stars',
    ADD_TO_CART: '[data-testid="add-to-cart"], button:has-text("Add to Cart")',
    QUANTITY: 'input[name="quantity"], [data-testid="quantity"]',
    DESCRIPTION: '.product-description, .description',
    DETAILS: '.product-details, .details'
  },
  
  CART: {
    ITEMS: '.cart-item, [data-testid="cart-item"]',
    TOTAL: '.cart-total, [data-testid="cart-total"]',
    EMPTY: '.empty-cart, [data-testid="empty-cart"]',
    BADGE: '.cart-badge, .cart-count',
    CHECKOUT_BUTTON: '[data-testid="checkout"], button:has-text("Checkout")'
  },
  
  FORM: {
    INPUT_ERROR: '.input-error, .field-error',
    INPUT_SUCCESS: '.input-success',
    SUBMIT_BUTTON: 'button[type="submit"]',
    CANCEL_BUTTON: 'button:has-text("Cancel")'
  }
};
