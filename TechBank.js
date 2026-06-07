/**
 * LÕI GIAO DỊCH TECHBANK (LEGACY CODE)
 * LỖI: Objects không tự tương tác. Dữ liệu bị thao tác bạo lực từ bên ngoài.
 */

class bankAccount {
    #balance
    constructor(id, name, balance = 0) {
        this.id = id;
        this.name = name;
        this.#balance = balance;
    }

    get balance(){
        return this.#balance;
    }

    deposit(amount){
        if (amount <= 0 || isNaN(amount)) {
            console.error("Số tiền nạp không hợp lệ");
            return false;
        }
        this.#balance += amount;
        return true;
    }

    withdraw(amount){
        if (amount <= 0 || isNaN(amount)) {
            console.error("Số tiền rút không hợp lệ");
            return false;
        }
        if (amount > this.#balance) {
            console.error("không đủ số dư");
            return false;
        }
        this.#balance -= amount;
        return true;
    }

    transferMoney(targetAccount, amount){
        if (!(targetAccount instanceof bankAccount)) {
            console.log("Tài khoản đích không hợp lệ");
            return false;
        }

        if (this.withdraw(amount)) {
            targetAccount.deposit(amount);
            console.log(`Chuyển ${amount} từ ${this.name} sang ${targetAccount.name}`);
            return true;
        }
        return false;
    }

}

let alice = new bankAccount("A01", "Alice", 5000);
let bob = new bankAccount("A02", "Bob", 1000);
let charlie = new bankAccount("A03", "Charlie", 50000)
alice.transferMoney(bob, 10000);
console.log("Số dư Alice:", alice.balance);
console.log("Số dư Bob:", bob.balance);

console.log("Số dư Charlie:", charlie.balance);
charlie.transferMoney(bob, 10000);
console.log("Số dư Charlie:", charlie.balance);
console.log("Số dư Bob:", bob.balance);

