import { validate, lookup, subtotal, delivery } from "./steps.js";

export async function checkout({ itemId, quantity }) {
  const check = validate({ itemId, quantity });
  if (check.reason) return check;

  const dishInfo = await lookup({ itemId, quantity });
  if (dishInfo.reason) return dishInfo;

  const { unitPrice, available } = dishInfo;

  const { subtotalPaise } = subtotal({ unitPrice, quantity });

  const finalBill = delivery({ subtotalPaise });

  return {
    ...finalBill,
    subtotalPaise,
    unitPrice,
    available,
    ...dishInfo,
    ...check,
  };
}

console.log(await checkout({ itemId: "V02", quantity: 5 }));
