import { faker } from '@faker-js/faker';

function getRandomItem<T>(items: readonly T[]): T {
  const item = items[Math.floor(Math.random() * items.length)];
  if (item === undefined) {
    throw new Error('Expected at least one item in the collection.');
  }

  return item;
}

export const testData = {
  users: {
    validUser: {
      email: 'testuser@example.com',
      password: 'TestPass123!',
      firstName: 'Test',
      lastName: 'User'
    },
    invalidUser: {
      email: 'invalid@example.com',
      password: 'WrongPass123!'
    }
  },
  
  generateRandomUser() {
    return {
      email: faker.internet.email(),
      password: faker.internet.password(12, true, /[A-Za-z0-9]/, 'Test@123'),
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      phone: faker.phone.number('##########'),
      address: faker.location.streetAddress(),
      city: faker.location.city(),
      state: faker.location.state({ abbreviated: true }),
      zipCode: faker.location.zipCode('#####'),
      country: 'US'
    };
  },
  
  generateRandomProduct() {
    return {
      name: faker.commerce.productName(),
      description: faker.commerce.productDescription(),
      price: parseFloat(faker.commerce.price(10, 500, 2)),
      category: faker.commerce.department(),
      material: faker.commerce.productMaterial(),
      color: faker.color.human()
    };
  },
  
  generateRandomCard() {
    return {
      cardNumber: faker.finance.creditCardNumber('####-####-####-####'),
      expiry: faker.date.future({ years: 3 }).toLocaleDateString('en-US', { month: '2-digit', year: '2-digit' }),
      cvc: faker.finance.creditCardCVV(),
      name: faker.person.fullName()
    };
  },
  
  generateValidCardNumber(): string {
    const prefixes = ['4111', '5500', '3400', '3000', '6011', '4532'];
    const prefix = getRandomItem(prefixes);
    let number = prefix;
    
    while (number.length < 15) {
      number += Math.floor(Math.random() * 10);
    }
    
    let sum = 0;
    let isEven = false;
    
    for (let i = number.length - 1; i >= 0; i--) {
      const char = number[i];
      if (char === undefined) {
        throw new Error('Generated card number is missing a digit.');
      }

      let digit = parseInt(char, 10);
      
      if (isEven) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      
      sum += digit;
      isEven = !isEven;
    }
    
    const checkDigit = (10 - (sum % 10)) % 10;
    return number + checkDigit;
  },
  
  generateInvalidEmail(): string {
    const invalidEmails = [
      'invalid',
      'test@',
      '@example.com',
      'test@example',
      'test..test@example.com',
      'test@example..com',
      ''
    ];
    return getRandomItem(invalidEmails);
  },
  
  generateInvalidPassword(): string {
    const invalidPasswords = [
      '123',
      'password',
      'abc',
      '',
      'short'
    ];
    return getRandomItem(invalidPasswords);
  },
  
  searchTerms: {
    electronics: ['laptop', 'smartphone', 'tablet', 'camera', 'headphones'],
    clothing: ['shirt', 'pants', 'dress', 'jacket', 'shoes'],
    home: ['furniture', 'lamp', 'rug', 'curtain', 'bedding'],
    books: ['novel', 'textbook', 'magazine', 'comic', 'biography']
  },
  
  categories: {
    all: ['Electronics', 'Clothing', 'Home & Garden', 'Books', 'Sports'],
    electronics: ['Computers', 'Phones', 'Audio', 'Cameras', 'Accessories'],
    clothing: ['Men', 'Women', 'Kids', 'Shoes', 'Accessories'],
    home: ['Furniture', 'Decor', 'Kitchen', 'Bedding', 'Storage']
  },
  
  sortOptions: [
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'name-asc', label: 'Name: A to Z' },
    { value: 'name-desc', label: 'Name: Z to A' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'newest', label: 'Newest First' }
  ],
  
  couponCodes: {
    valid: ['SAVE10', 'SAVE20', 'WELCOME15', 'FLASH25'],
    expired: ['EXPIRED10', 'OLD20'],
    invalid: ['INVALID', 'WRONGCODE', 'FAKECOUPON']
  },
  
  shippingMethods: [
    { id: 'standard', name: 'Standard Shipping', price: 5.99, days: '5-7 business days' },
    { id: 'express', name: 'Express Shipping', price: 12.99, days: '2-3 business days' },
    { id: 'overnight', name: 'Overnight Shipping', price: 24.99, days: '1 business day' }
  ],
  
  paymentMethods: [
    { id: 'credit-card', name: 'Credit Card' },
    { id: 'paypal', name: 'PayPal' },
    { id: 'cash-on-delivery', name: 'Cash on Delivery' }
  ],
  
  productStatuses: ['in-stock', 'low-stock', 'out-of-stock', 'pre-order'],
  
  ratingStars: [1, 2, 3, 4, 5],
  
  timeouts: {
    short: 1000,
    medium: 3000,
    long: 5000,
    veryLong: 10000
  }
};

export const credentials = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce'
  },
  locked: {
    username: 'locked_out_user',
    password: 'secret_sauce'
  },
  problem: {
    username: 'problem_user',
    password: 'secret_sauce'
  },
  performance: {
    username: 'performance_glitch_user',
    password: 'secret_sauce'
  }
};
