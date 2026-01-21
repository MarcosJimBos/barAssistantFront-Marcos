import { Warrior } from "./Warrior";
import { Weapon } from "./Weapon";

export class Armament {
  id: number;
  price: number;
  //Armament N--1 Warrior
  warrior: Warrior;
  //Armament N--1 Weapon
  weapon: Weapon;
  constructor() {
    this.id = 0;
    this.price = 0;
    this.warrior = {} as Warrior;
    this.weapon = {} as Weapon;
  }
}
