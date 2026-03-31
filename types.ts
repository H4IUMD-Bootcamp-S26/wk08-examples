import { DocumentReference } from "firebase/firestore";
// TODO: Implement DrinkSize type
// (use union)
// OPTIONS: 'S' or 'M' or 'L'
// export type DrinkSize = ...;


// TODO: Implement DrinkCostMap type
// This is so for a given drink you can map for example, that:
//    'S' -> $4.30
//    'M' -> $4.45
//    'L' -> $5.00
// SEE LINK BELOW:
// https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type
// export type DrinkCostMap = Record<??, ??>

// TODO: Implement Drink interface
// Should have a name property and a costs property
//   - name is just e.g. 'Mocha Latte'
//   - costs is a DrinkCostMap
// export interface Drink {
//    prop1: type;
//    prop2: type;
// }


// GAVIN: Add link to DocumentReference documentation
// TODO: Implement OrderItem interface
// Properties: 
//    - item (A Drink DocumentReference - remember generics!)
//    - quantity is self-explanatory
//    - size: a DrinkSize


// TODO: Implement UserRole type
// (use union)
// OPTIONS: "Admin" or "Customer"

// TODO: Implement User interface
// Properties:
//    - firstName
//    - lastName (OPTIONAL)
//    - orders is an array of OrderItems
//    - role is of type UserRole
// export interface User { ... }

