class Employee {
    constructor(name, age, role) {
        this.name = name;
        this.age = age;
        this.role = role;
    }
    display() {
        console.log("Employee name is: ", this.name);
        console.log("Employee age is: ", this.age);
        console.log("Employee role is: ", this.role);
    }
    designation() {
        console.log("Developer");
    }
}

class Developer extends Employee {
    work() {
        console.log("I do Coding");
    }
}

class Tester extends Employee {
    work() {
        console.log("I do debugging");
    }
}

let d = new Developer("Nithin", 34, "Java Developer");
d.display();
d.designation();
d.work();

let t = new Tester("Nithin", 34, "QA Tester");
t.display();
t.designation();
t.work();

class Parent {
    constructor(name) {
        this.name = name;
    }
    marry() {
        console.log("Marry at 28");
    }
}
class Child extends Parent {
    constructor(name, age) {
        super(name);
        this.age = age;
    }
    marry() {
        super.marry();
        console.log("Marry at 32");
    }
}
let c = new Child("Harry", 23);
console.log(c.name);
console.log(c.age);
c.marry();