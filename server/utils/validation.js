function validateProduct(data) {
  const { name, price, description, countInStock, category, discount, color } =
    data;

  const validationStatus = {
    isValid: true,
    errors: [],
  };

  // Validate name
  if (!name || typeof name !== "string" || name.trim().length < 3) {
    validationStatus.isValid = false;
    validationStatus.errors.push("Name must be at least 3 characters");
  }

  // Validate price
  if (typeof price !== "number" || price <= 0) {
    validationStatus.isValid = false;
    validationStatus.errors.push("Price must be a positive number");
  }

  // Validate description
  if (!description || description.trim().length === 0) {
    validationStatus.isValid = false;
    validationStatus.errors.push("Description cannot be empty");
  }

  // Validate countInStock
  if (typeof countInStock !== "number" || countInStock < 0) {
    validationStatus.isValid = false;
    validationStatus.errors.push("Stock count must be a non-negative number");
  }

  // Validate category
  if (!category || typeof category !== "string") {
    validationStatus.isValid = false;
    validationStatus.errors.push("Collection/Category ID is required");
  }

  // validate color
  if (!color || typeof color !== "string") {
    validationStatus.isValid = false;
    validationStatus.errors.push("Color for the product is required!");
  }

  // Validate discount
  if (discount !== undefined && discount.percentage !== undefined) {
    if (
      typeof discount.percentage !== "number" ||
      discount.percentage < 0 ||
      discount.percentage > 100
    ) {
      validationStatus.isValid = false;
      validationStatus.errors.push("Discount should be between 0 to 100");
    }
    if (
      discount.isActive !== undefined &&
      typeof discount.isActive !== "boolean"
    ) {
      validationStatus.isValid = false;
      validationStatus.errors.push(
        "Discount isActive must be either true or false",
      );
    }
  }

  return validationStatus;
}

function validateUser(data) {
  const { username, email, password } = data;

  const validationStatus = {
    isValid: true,
    errors: [],
    data: {},
  };

  let normalizedUsername;
  let normalizedEmail;

  // validate username
  if (!username || typeof username !== "string") {
    validationStatus.isValid = false;
    validationStatus.errors.push("Username must be at least 5 characters");
  } else {
    normalizedUsername = username.trim();

    if (normalizedUsername.length < 5) {
      validationStatus.isValid = false;
      validationStatus.errors.push("Username must be at least 5 characters");
    }
  }

  // validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email || typeof email !== "string") {
    validationStatus.isValid = false;
    validationStatus.errors.push("Please enter a valid Email");
  } else {
    normalizedEmail = email.trim().toLowerCase();

    if (!emailRegex.test(normalizedEmail)) {
      validationStatus.isValid = false;
      validationStatus.errors.push("Please enter a valid Email");
    }
  }

  // validate password
  if (!password || typeof password !== "string" || password.length < 8) {
    validationStatus.isValid = false;
    validationStatus.errors.push("Password must be at least 8 characters");
  }

  if (validationStatus.isValid) {
    validationStatus.data = {
      username: normalizedUsername,
      email: normalizedEmail,
      password,
    };
  }

  return validationStatus;
}

function validatePayment(order, payload) {
  const validationStatus = {
    isValid: true,
    errors: [],
  };

  const { totalPrice, crypto } = order;

  const {
    order_id: orderId,
    payment_id: paymentId,
    payment_status: paymentStatus,
    price_amount: priceAmount,
    price_currency: priceCurrency,
    pay_currency: payCurrency,
    pay_amount: payAmount,
    actually_paid: actuallyPaid,
  } = payload;

  if (Number(totalPrice) !== Number(priceAmount)) {
    validationStatus.isValid = false;
    validationStatus.errors.push(
      "Payment amount does not match the order's total amount!",
    );
  }

  if (Number(actuallyPaid) < Number(payAmount)) {
    validationStatus.isValid = false;
    validationStatus.errors.push("Paid amount does not match the pay amount!");
  }

  if (!priceCurrency || priceCurrency.toLowerCase() !== "usd") {
    validationStatus.isValid = false;
    validationStatus.errors.push("Payment currency must be in USD!");
  }

  return validationStatus;
}

export { validateProduct, validateUser, validatePayment };
