class BankBalance {
    #balance;
    constructor(balance) {
        this.#balance = balance;
    }
    getBalance() {
        return this.#balance;
    }
    deposit(amt) {
        this.#balance += amt
        console.log(`Deposited:${amt}`);
    }
    withdraw(amt) {
        this.#balance -= amt;
        console.log(`Withdrawn: ${amt}`);
    }
}
let b = new BankBalance(20000);
b.deposit(200);
console.log("Available balance is: ", b.getBalance());
b.withdraw(500);
console.log("Current Balance is: ", b.getBalance());