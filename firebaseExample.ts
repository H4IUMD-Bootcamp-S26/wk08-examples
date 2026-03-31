import {
  addDoc,
  arrayUnion,
  collection,
  deleteDoc,
  DocumentReference,
  getDocs,
  query,
  updateDoc,
  where,
  DocumentSnapshot,
  getDoc,
} from "firebase/firestore";
import { Firestore } from "firebase/firestore";

import { db } from "./firebaseConfig";
import { Food, User } from "./types";

// GIVEN: This function will return a list of all the users
// in the users collection.
async function getUsers() {
  try {
    // get reference to the users collection
    const usersCol = collection(db, "Users");
    // get a QuerySnapshot that has all the DocumentSnapshot objects
    // representing the results of this getDocs()
    const userSnapshot = await getDocs(usersCol);

    // Map over the docs in the snapshot to get the data for each object
    const userList = userSnapshot.docs.map((doc) => doc.data());
    return userList;
  } catch (error) {
    console.error("Something went wrong", error);
    return null;
  }
}

// Given: Given a name, return the document reference
//       for that user if it exists in the users collection
async function getUser(name: string) {
  try {
    // get reference to users collection
    const usersCol = collection(db, "Users");
    // Create a query to the users collection asking for all
    // documents where their name is equal to the passed in name
    const q = query(usersCol, where("name", "==", name));
    const snapshot = await getDocs(q);

    // if query returned nothing, handle that
    if (snapshot.empty) {
      console.warn(`No user found with name: ${name}`);
      return null;
    }

    // for simplicity, let's assume no duplicate names.
    // then snapshot.docs is an array with 1 element.
    // get that element with [0], then get the document reference.
    return snapshot.docs[0].ref;
  } catch (error) {
    console.error("Something went wrong", error);
    return null;
  }
}

//  return type: DocumentReference | null
async function addUser(user: User) {
  try {
    // TODO: Get a reference to the users collection with collection()
    const usersRef = collection(db, "Users");

    // TODO: addDoc returns a reference to the doc you just created.
    //       Try to return it.
    //       - don't forget addDoc is asynchronous.
    //   Note, use spread operator, but for orders to handle the optional property
    //      use orders: user.orders ?? []
    //      ^ just checks if user.orders exists. if not, just uses [].
    return await addDoc(usersRef, {
      ...user,
      orders: user.orders ?? []
    });

  } catch (error) {
    console.error("Something went wrong in addUser:", error);
    return null;
  }
}

async function removeUser(user: DocumentReference) {
  try {
    // TODO: Super simple, one line, use deleteDoc to remove the user.
    //   this is an async function, so what keyword must you use?
    await deleteDoc(user);
  } catch (error) {
    console.error("Something went wrong in removeUser:", error);
  }
}

// basically identical to getUsers() but for food
async function getFoods() {
  try {
    // TODO: Get a reference to the food collection
    const foodCol = collection(db, "Food");
    // TODO: Uncomment the below line, and set it to what getDocs return
    //       when you try to get all the food documents (don't forget getDocs is async)
    const foodSnapshot = await getDocs(foodCol);
    // TODO: Uncomment the below line, and use foodSnapshot.docs to map over the documents and use
    //       .data() to get the data associated with each document.
    const foodList = foodSnapshot.docs.map(doc => doc.data());
    // Todo: Return foodList (just uncomment this line)
    return foodList;
  } catch (error) {
    console.error("Something went wrong in getFoods:", error);
  }
}

// basically identical to getFood(0 but for food)
async function getFood(name: string) {
  try {
    // TODO: get ref to food collection
    // TODO: Create a query for food collection where the name is equal to the name parameter
    // TODO: const snapshot = ... result of calling getDocs() with the query
    //    don't forget getDocs() is asynchronous
    // TODO: If the snapshot is empty, make use console.warn() and return null
    // TODO: Uncomment this line below to return a reference to the food document
    // return snapshot.docs[0].ref;
  } catch (error) {
    console.error("Something went wrong in getFood:", error);
  }
}

async function addFood(food: Food) {
  try {
    // TODO: Get ref to food collection
    // TODO: Call addDoc() (don't forget the important keyword)
    // and return the result (which is a ref to the new doc)
  } catch (error) {
    console.error("Something went wrong in addFood:", error);
  }
}

async function addOrder(userRef: DocumentReference, order: DocumentReference) {
  try {
    // TODO: Use updateDoc to add the given order into the given user document.
    //    Hint: updateDoc is asynchronous.
    //   Hint: don't have to return anything for
    //    Hint: First parameter is the userRef
    //    Second parameter: Should be an object.
    //     key is the field you want to update
    //    for the value, use arrayUnion(order) to basically say "Add this order to the order array"

  } catch (error) {
    console.error("Something went wrong in addOrder:", error);
  }
}

async function main() {
  //retrieve users
  console.log("=====Initial list=====");
  const userList = await getUsers();
  console.log(userList);


  // TODO: Add a new user to the user collection
  const newUser: User = {
    address: "SDFLKJLSDKFJ",
    name: "FIRST USER IDK HELP",
    phoneNumber:"1234596"
  }
  // call addUser (don't forget that's an asynchronous function)
  const userRef = await addUser(newUser);

  removeUser(userRef!);

  

  // TODO: Use getUsers() and then output the new list
  console.log("=====After first addUser()=====")

  // TODO: Test removing the user you just added
  // const userRef = 
  /*
  if (userRef) {
    // delete the document
    console.log("deleted a user");
  } else {
    console.log("Could not find a user to delete");  
  }
  */

  // TODO: Use getUsers() to output the new list
  console.log("=====After first removeUser()()=====");


  // TODO: Add a new food to the collection
  //   with addFood()

  // TODO: Output the entire food collection
  console.log("=====food collection (after addFood())=====");

  const foods = await getFoods();

  console.log(foods);

  // TODO: Get a reference to any of your neighbor's user document
  // const neighborRef = 

  // TODO: Get a reference to your favorite food in the food collection
  // const favFoodRef = 


  // TODO: Uncomment lines below to use addOrder to add a food reference
  //  to that neighbor

  /*
  if (neighborRef && favFoodRef) {
    await addOrder(neighborRef, favFoodRef);
    console.log("added food to someone's order")
  }
  */
}

main();
