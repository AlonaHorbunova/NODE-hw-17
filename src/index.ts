//1
function calculateTotal(
  price: number,
  quantity: number,
  discount: number = 0,
): number {
  const total = price * quantity;
  return total - total * (discount / 100);
}

const totalPrice = calculateTotal(218, 6, 10);
console.log(`Общая стоимость: $${totalPrice}`);

//2
let id: string | number;

function displayId(id: string | number): void {
  if (typeof id === "string") {
    console.log(`ID: ${id.toUpperCase()}`);
  } else {
    console.log(`ID: ${id * 10}`);
  }
}

displayId("кукарача");
displayId(33);

//3
interface Order {
  orderId: string;
  amount: number;
  status: "pending" | "shipped" | "delivered";
}

const orders: Order[] = [
  { orderId: "1", amount: 100, status: "pending" },
  { orderId: "2", amount: 250, status: "shipped" },
  { orderId: "3", amount: 150, status: "delivered" },
];

function filterOrdersByStatus(
  orders: Order[],
  status: "pending" | "shipped" | "delivered",
): Order[] {
  return orders.filter((order) => order.status === status);
}

//4
type ProductInfo = [string, number, number];

const product: ProductInfo = ["Pineapples", 150, 10];

function updateStock(
  inventory: Record<string, number>,
  productInfo: ProductInfo,
): Record<string, number> {
  const [name, , quantityChange] = productInfo;

  inventory[name] = (inventory[name] || 0) + quantityChange;

  return inventory;
}

const currentInventory = { Bananas: 5 };
console.log(updateStock(currentInventory, product));
