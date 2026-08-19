export const PROMOTIONS = [
  {
    code: "WELCOME10",
    name: "New Gourmet Welcome",
    discountType: "percentage",
    discountValue: 10,
    minOrder: 0,
    description: "Enjoy 10% off your entire artisan bakery order",
    badge: "10% OFF"
  },
  {
    code: "SWEET15",
    name: "Sweet Feast Savings",
    discountType: "fixed",
    discountValue: 15,
    minOrder: 50.00,
    description: "$15 off on orders over $50 across all bakery vendors",
    badge: "$15 OFF"
  },
  {
    code: "FREESHIP",
    name: "Complimentary Fresh Courier",
    discountType: "free_shipping",
    discountValue: 4.99,
    minOrder: 35.00,
    description: "Free same-day thermal courier delivery on orders $35+",
    badge: "FREE DELIVERY"
  }
];

export function validateCoupon(code, subtotal) {
  if (!code) return { valid: false, error: "Please enter a coupon code." };
  const cleanCode = code.trim().toUpperCase();
  const promo = PROMOTIONS.find(p => p.code === cleanCode);
  
  if (!promo) {
    return {
      valid: false,
      error: `Coupon code "${code}" is invalid or expired.`
    };
  }

  if (subtotal < promo.minOrder) {
    return {
      valid: false,
      error: `Code "${cleanCode}" requires a minimum order of $${promo.minOrder.toFixed(2)}. Your current subtotal is $${subtotal.toFixed(2)}.`
    };
  }

  let discountAmount = 0;
  if (promo.discountType === "percentage") {
    discountAmount = (subtotal * promo.discountValue) / 100;
  } else if (promo.discountType === "fixed") {
    discountAmount = Math.min(promo.discountValue, subtotal);
  } else if (promo.discountType === "free_shipping") {
    discountAmount = promo.discountValue; // Handles shipping deduction
  }

  return {
    valid: true,
    promo,
    discountAmount,
    message: `Coupon "${cleanCode}" applied! ${promo.description}`
  };
}
