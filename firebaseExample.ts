import {
  addDoc,
  arrayUnion,
  collection,
  getDoc,
  deleteDoc,
  doc,
  DocumentReference,
  getDocs,
  updateDoc,
  terminate,
} from "firebase/firestore";
import { db } from "./firebaseConfig";
import { Drink, User, OrderItem, DrinkSize } from "./types"; // <-- Imported DrinkSize

// Exercise 1: Obtain the menu
async function getMenu() {
  try {
    // TODO: Get a reference to the "Drinks" collection
    // TODO: Use getDocs() to fetch the snapshot (remember to await)
    // TODO: Map over snapshot.docs, call .data() on each, and return the resulting array.
    // Make sure to use "as" to assert that each resulting element is a Drink (... as Drink)
  } catch (error) {
    console.error("Error getting menu:", error);
    return [];
  }
}

// Exercise 2: Creating a new user (customer)
async function createCustomer(firstName: string, lastName?: string) {
  try {
    // TODO: Get a reference to the "Users" collection.
    // TODO: Create a new object of type User.
    //       - Set the role to "Customer"
    //       - Set orders to an empty array []
    // TODO: Use addDoc() to add the user to the collection and return the resulting reference.
  } catch (error) {
    console.error("Error creating customer:", error);
    return null;
  }
}

// Exercise 3: Promote a user
async function promoteToAdmin(userRef: DocumentReference) {
  try {
    // TODO: Use updateDoc() to change the user's role to "Admin".
    // the second arg is an object containing only the fields you want to update (which should be one).
  } catch (error) {
    console.error("Error promoting user:", error);
  }
}

// Exercise 4: Placing an order
async function addDrinkToOrder(
  userRef: DocumentReference,
  drinkRef: DocumentReference<Drink>,
  quantity: number,
  size: DrinkSize,
) {
  try {
    // TODO: Create an object of type OrderItem using drinkRef, quantity, and size.
    // TODO: Use updateDoc() to add this new order to the user's 'orders' array.
    // hint: use arrayUnion()
  } catch (error) {
    console.error("Error adding drink to order:", error);
  }
}

// Exercise 5: Delete account
async function deleteAccount(userRef: DocumentReference) {
  try {
    // TODO: Use deleteDoc() to remove the user document
  } catch (error) {
    console.error("Error deleting account:", error);
  }
}

// Provided function: Print a user's order
// DO NOT MODIFY
async function printUserOrder(userRef: DocumentReference) {
  try {
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      console.log("User does not exist ;-;");
      return;
    }

    const userData = userSnap.data() as User;

    if (!userData.orders || userData.orders.length === 0) {
      console.log(`${userData.firstName} has no orders.`);
      return;
    }

    let totalCost = 0;
    console.log(`==${userData.firstName}'s order==`);

    // loop thru all OrderItems
    for (const order of userData.orders) {
      // userData.orders has document references, need to use getDoc to get
      // the specific documents
      const drinkSnap = await getDoc(order.item);

      if (drinkSnap.exists()) {
        const drinkData = drinkSnap.data() as Drink;

        const unitCost = drinkData.costs[order.size];
        const lineItemCost = unitCost * order.quantity;
        totalCost += lineItemCost;

        // Check if size exists on the order object, default to an empty string if not
        const sizeLabel = `[${order.size}] `;
        console.log(
          `- ${order.quantity}x ${sizeLabel}${drinkData.name}: $${lineItemCost.toFixed(2)}`,
        );
      }
    }

    console.log(`order total: $${totalCost.toFixed(2)}`);
  } catch (error) {
    console.error("Error printing user order:", error);
  }
}

// Main function
async function main() {
  // IMPORTANT:
  // Change this number to test your code for different exercises
  const EXERCISE_TO_RUN: number = 1;

  switch (EXERCISE_TO_RUN) {
    case 1:
      console.log("Exercise 1: getMenu()");
      const menu = await getMenu();
      console.log(menu);
      break;

    case 2:
      console.log("Exercise 2: createCustomer()");
      // TODO: Replace with your name
      const newCustomerRef = await createCustomer("FirstName", "LastName");
      if (newCustomerRef) {
        // MAKE SURE TO SAVE THIS ID!!!!!
        console.log(
          "COPY AND PASTE THIS ID SOMEWHERE SAFE - you'll need it for later exercises",
        );
        console.log(`Created user with ID: ${newCustomerRef.id}`);
      }
      break;

    case 3:
      console.log("Exercise 3: promoteToAdmin()");
      // TODO: copy a user document id and paste it below
      const userToPromoteId = "Replaceme";

      const promoteRef = doc(db, "users", userToPromoteId);
      await promoteToAdmin(promoteRef);
      break;

    case 4:
      console.log("Exercise 4: ");
      // TODO: copy a user document id, drink id and paste below
      // feel free to change orderCount, orderSize
      const orderUserId = "ReplaceMe";
      const orderDrinkId = "ReplaceMe";
      const orderCount = 3;
      const orderSize: DrinkSize = "L"; 

      const orderUserRef = doc(db, "users", orderUserId);
      const orderDrinkRef = doc(
        db,
        "drinks",
        orderDrinkId,
      ) as DocumentReference<Drink>;

      await addDrinkToOrder(orderUserRef, orderDrinkRef, orderCount, orderSize);
      await printUserOrder(orderUserRef);
      break;

    case 5:
      console.log("Exercise 5: deleteAccount()");
      // TODO: copy a user document id and paste below
      const userToDeleteId = "Replaceme";

      const deleteRef = doc(db, "users", userToDeleteId);
      await deleteAccount(deleteRef);
      break;

    default:
      console.log("set EXERCISE_TO_RUN to a valid number between 1 and 5.");
  }
}

await main();
await terminate(db); // close database connection now that we're done
