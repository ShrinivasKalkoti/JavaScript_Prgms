class CoffeeMachine {
    boilWater() {
        console.log("Boiling water...");
    }
    addCoffee() {
        console.log("Adding coffee powder...");
    }
    addMilk() {
        console.log("Adding milk...");
    }
    makeCoffee() {
        this.boilWater();
        this.addCoffee();
        this.addMilk();
        console.log("Coffee ready...");
    }
}

const machine = new CoffeeMachine();
machine.makeCoffee();