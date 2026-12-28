const revealElements = document.querySelectorAll (
    ".reveal, .reveal-left, .reveal-right"
);
const observer = new IntersectionObserver((enteries) => {
    enteries.forEach((entry) => {
       if(entry.isIntersecting) {
        entry.target.classList.add("show");
       }
    });
 }, { 
    threshold: 0.15
});
revealElements.forEach((element) => {
    observer.observe(element);
 });

const loanAmt = document.getElementById('loanAmt');
const term = document.getElementById('term');
const rate = document.getElementById('rate');
const loanAmtVal = document.getElementById("loanAmtVal");
const termVal = document.getElementById("termVal");
const rateVal = document.getElementById("rateVal");
const emiVal = document.getElementById("emiVal");
const interestVal = document.getElementById("interestVal");
class LoanCalculator {
    constructor(loanAmt, term, rate) {
        this.loanAmt = loanAmt;
        this.term = term;
        this.rate = rate;
    }
    calculateEMI() {
        const P = parseFloat(this.loanAmt.value);
        const years = parseFloat(this.term.value);
        const annualRate = parseFloat(this.rate.value);
        const r = annualRate / 100 / 12;
        const n = years * 12;
        let emi;
          if(r === 0) {
            emi = P / n;
          } else {
            emi = (P * r * Math.pow(1 + r, n)) /
            (Math.pow(1 + r, n) - 1);
          }
        const totalInterest = (emi * n) - P;
        loanAmtVal.innerText = "$" + P.toLocaleString();
        termVal.innerText = years;
        rateVal.innerText = annualRate + "%";
        emiVal.innerText = "$" + emi.toFixed(2);
        interestVal.innerText ="$" + Math.round(totalInterest).toLocaleString();
    }
     setLoan(amount, years, interest) {
        this.loanAmt.value = amount;
        this.term.value = years;
        this.rate.value = interest;
        this.calculateEMI();
    }
}
const calculator = new LoanCalculator(loanAmt, term, rate);
[loanAmt, term, rate].forEach((element) => {
    element.addEventListener("input", () => {
        calculator.calculateEMI();
    });
});
calculator.calculateEMI();

const loanTabs = document.querySelectorAll(".loan-tab");
loanTabs.forEach((tab) => {
    tab.addEventListener("click",() => {
            loanTabs.forEach((item) => {
                item.classList.remove("active");
            });
            tab.classList.add("active");
            const loanType = tab.dataset.loan;
            if (loanType === "home") {
                calculator.setLoan(200000, 25, 7.5);
            }
            else if (loanType === "vehicle") {
                calculator.setLoan(50000, 20, 8.5);
            }
            else if (loanType === "personal") {
                 calculator.setLoan(30000, 10, 10);
            }
            else if (loanType === "education") {
                 calculator.setLoan(70000, 15, 6.5);
            }
            else if (loanType === "mortgage") {
                calculator.setLoan(500000, 30, 7);
            }      
        }
    );
});

const applyButton = document.querySelector(".apply-btn");
applyButton.addEventListener("click", () => {
    const amount = loanAmt.value;
    const years = term.value;
    const interest = rate.value;
    const monthlyPayment = emiVal.innerText;
    alert(
        "Loan Application Started!\n\n" +
        "Loan Amount: $" + Number(amount).toLocaleString() +
        "\nLoan Term: " + years + " years" +
        "\nInterest Rate: " + interest + "%" +
        "\nMonthly Payment: " + monthlyPayment
    );
});

class Customer {
     constructor(id, name, email, phone, accountType, role, password) {
         this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.accountType = accountType;
        this.role = role;
        this.password = password;
     }
     updateEmail(newEmail) {
        this.email = newEmail;
     }
     getCustomerInfo() {
        return `${this.name} | ${this.email} | ${this.phone}`;
     }
}
let customers = [
    new Customer(101, "Ali Khan", "ali@gmail.com", "03001234567", "ACC1001", "customer", "12345"),
    new Customer(102, "Sara Ahmed", "sara@gmail.com", "03111234567", "ACC1002", "customer", "12345"),
    new Customer(103,"Ayesha Khan","ayesha@gmail.com", "03111234565","ACC1003", "customer", "12345"),
    new Customer(104,"Hamza Khalid", "hamza@gmail.com","03245643643", "ACC1004", "customer", "12345"),
    new Customer(105, "Hamas Akram", "hamas@gmail.com","03245699322", "ACC1005", "customer", "12345"),
    new Customer(106, "Ammar Yasir", "ammar@gmail.com", "03332845323", "ACC1006", "customer", "12345"),
    new Customer(107, "Bilal Hassan", "bilal@gmail.com", "03061234567", "ACC1007", "customer", "12345"),
    new Customer(108, "Fatima Noor", "fatima@gmail.com", "03171234567", "ACC1008", "customer", "12345"),
    new Customer(109, "Zain Ali", "zain@gmail.com", "03281234567", "ACC1009", "customer", "12345"),
    new Customer(110, "Sana Iqbal", "sana@gmail.com", "03391234567", "ACC1010", "customer", "12345"),
    new Customer(111, "Danish Aslam", "danish@gmail.com", "03401234567", "ACC1011", "customer", "12345"),
    new Customer(112, "Maryam Siddiqui", "maryam@gmail.com", "03511234567", "ACC1012", "customer", "12345"),
    new Customer(113, "Usman Ahmed", "usman@gmail.com", "03001112223", "ACC1013", "customer", "12345"),
    new Customer(114, "Hina Malik", "hina@gmail.com", "03112223334", "ACC1014", "customer", "12345"),
    new Customer(115, "Bilal Khan", "bilalk@gmail.com", "03213334445", "ACC1015", "customer", "12345")
];
let currentCustomer = null;

class Transaction {
    constructor(id, accountNo, type, amount, date) {
        this.id = id;
        this.accountNo = accountNo;
        this.type = type;
        this.amount = amount;
        this.date = date;
        this.status = "pending";
    }
    completeTransaction() {
        this.status = "Completed";
    }
    cancelTransaction() {
        this.status = "Cancelled";
    }
    getTransactionDetails() {
        return `${this.id} | ${this.type} | Rs. ${this.amount}`;
    }
    isDeposit() {
        return this.type === "Deposit";
    }
}
const transactions = [
    new Transaction("TXN001", "ACC1001", "Deposit", 25000, "2026-09-01"),
    new Transaction("TXN002", "ACC1002", "Withdrawal", 15000, "2026-09-02"),
    new Transaction("TXN003", "ACC1003", "Transfer", 30000, "2026-09-03"),
    new Transaction("TXN004", "ACC1004", "Deposit", 45000, "2026-09-04"),
    new Transaction("TXN005", "ACC1005", "Withdrawal", 10000, "2026-09-05"),
    new Transaction("TXN006", "ACC1006", "Deposit", 35000, "2026-09-06"),
    new Transaction("TXN007", "ACC1007", "Transfer", 55000, "2026-09-07"),
    new Transaction("TXN008", "ACC1008", "Withdrawal", 20000, "2026-09-08"),
    new Transaction("TXN009", "ACC1009", "Deposit", 60000, "2026-09-09"),
    new Transaction("TXN010", "ACC1010", "Transfer", 40000, "2026-09-10"),
    new Transaction("TXN011", "ACC1001", "Withdrawal", 5000, "2026-09-11"),
    new Transaction("TXN012", "ACC1001", "Deposit", 12000, "2026-09-12"),
    new Transaction("TXN013", "ACC1001", "Transfer", 7000, "2026-09-13"),
    new Transaction("TXN014", "ACC1002", "Deposit", 8000, "2026-09-14"),
    new Transaction("TXN015", "ACC1003", "Deposit", 12000, "2026-09-15")
]

class Loan {
    constructor(id, customerName, type, amount, duration, status) {
        this.id = id;
        this.customerName = customerName;
        this.type = type;
        this.amount = amount;
        this.duration = duration;
        this.status = status;
        this.remainingAmount = amount;
    }
    calculateMonthlyPayment() {
        return this.amount / (this.duration * 12);
    }
    approve() {
        this.status = "Approved";
    }
    reject() {
        this.status = "Rejected";
    }
    getLoanDetails() {
        return `${this.customerName} | ${this.type} | Rs. ${this.amount}`;
    }
    makePayment(payment) {
        if (payment <= 0) {
            return false;
        }
        this.remainingAmount =
            Math.max(0, this.remainingAmount - payment);
        if (this.remainingAmount === 0) {
            this.status = "Paid";
        }
        return true;
    }
}
const loans = [
    new Loan("LN001", "Ali Raza", "Personal Loan", 250000, 5, "Active"),
    new Loan("LN002", "Ayesha Khan", "Home Loan", 2500000, 15, "Active"),
    new Loan("LN003", "Usman Ahmed", "Car Loan", 1200000, 7, "Active"),
    new Loan("LN004", "Hina Malik", "Education Loan", 500000, 5, "Active"),
    new Loan("LN005", "Hamza Shah", "Personal Loan", 180000, 5, "Pending"),
    new Loan("LN006", "Maham Tariq", "Home Loan", 1800000, 12, "Active"),
    new Loan("LN007", "Hamas Akram", "Business Loan", 3500000, 10, "Active"),
    new Loan("LN008", "Fatima Noor", "Car Loan", 950000, 6, "Pending"),
    new Loan("LN009", "Ali Khan", "Car Loan", 800000, 4, "Active"),
    new Loan("LN010", "Sana Iqbal", "Education Loan", 300000, 3, "Active")
];

class Account {
    constructor(accountNo, holderName, balance, cardStatus) {
        this.accountNo = accountNo;
        this.holderName = holderName;
        this.balance = balance;
        this.cardStatus = cardStatus;
    }
    deposit(amount) {
        this.balance += amount;
        return this.balance;
    }
    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            return true;
        }
        return false;
    }
    getBalance() {
        return this.balance;
    }
}
class SavingAccount extends Account {
    constructor(accountNo, holderName, balance, interestRate, cardStatus) {
        super(accountNo, holderName, balance);
        this.interestRate = interestRate;
        this.type = "Savings";
        this.cardStatus = cardStatus;
    }
    calculateInterest() {
        return this.balance * this.interestRate / 100;
    }
}
class CurrentAccount extends Account {
    constructor(accountNo, holderName, balance, overdraftLimit, cardStatus) {
        super(accountNo, holderName, balance);
        this.overdraftLimit = overdraftLimit;
        this.type = "Current";
        this.cardStatus = cardStatus;
    }
    withdraw(amount) {
        if (amount <= this.balance + this.overdraftLimit) {
            this.balance -= amount;
            return true;
        }
        return false;
    }
}
const accounts = [
    new SavingAccount("ACC1001", "Ali Raza", 125000, 7.5, "Active"),
    new SavingAccount("ACC1002", "Ayesha Khan", 185000, 7.5, "Active"),
    new SavingAccount("ACC1003", "Usman Ahmed", 95000, 7.25, "No Card"),
    new SavingAccount("ACC1004", "Hina Malik", 210000, 7.5, "Pending"),
    new SavingAccount("ACC1005", "Hamza Shah", 76000, 7.25, "Active"),
    new SavingAccount("ACC1006", "Maham Tariq", 145000, 7.5, "No Card"),

    new CurrentAccount("ACC1007", "Bilal Hassan", 320000, 50000, "Active"),
    new CurrentAccount("ACC1008", "Fatima Noor", 275000, 75000, "Pending"),
    new CurrentAccount("ACC1009", "Zain Ali", 185000, 50000, "Pending"),
    new CurrentAccount("ACC1010", "Sana Iqbal", 420000, 100000, "Active"),
    new CurrentAccount("ACC1011", "Danish Aslam", 155000, 50000, "Active"),
    new CurrentAccount("ACC1012", "Maryam Siddiqui", 290000, 75000, "Active"),
    new SavingAccount("ACC1013", "Usman Ahmed", 110000, 7.5, "Active"),
    new SavingAccount("ACC1014", "Hina Malik", 175000, 7.5, "Active"),
    new CurrentAccount("ACC1015", "Bilal Khan", 210000, 60000, "Active")
]

class Security {
    #failedAttempts = 0;
    constructor(userId, username) {
        this.userId = userId;
        this.username = username;
        this.accountLocked = false;
        this.lastLogin = "Today";
    }
    login(success) {
        if (success) {
            this.#failedAttempts = 0;
            return "Login Successful";
        }
        this.#failedAttempts++;
        if (this.#failedAttempts >= 3) {
            this.accountLocked = true;
            return "Account Locked";
        }
        return `Invalid Login. Attempt ${this.#failedAttempts}`;
    }
    getAttempts() {
        return this.#failedAttempts;
    }
     enable2FA() {
        this.twoFAEnabled = true;
    }
    resetSecurity() {
        this.#failedAttempts = 0;
        this.accountLocked = false;
        this.twoFAEnabled = false;
    }
}
const securityUsers = [
    new Security("USR101", "Ali Raza"),
    new Security("USR102", "Ayesha Khan"),
    new Security("USR103", "Usman Ahmed"),
    new Security("USR104", "Hina Malik")
];

class Report {
    constructor(customers, accounts, transactions, loans) {
        this.customers = customers;
        this.accounts = accounts;
        this.transactions = transactions;
        this.loans = loans;
    }
    getTotalCustomers() {
        return this.customers.length;
    }
    getTotalAccounts() {
        return this.accounts.length;
    }
    getTotalBalance() {
        return this.accounts.reduce(
            (total, account) => total + account.balance,
            0
        );
    }
    getTotalTransactions() {
        return this.transactions.length;
    }
    getTotalLoans() {
        return this.loans.length;
    }
    getActiveLoans() {
        return this.loans.filter(
            loan => loan.status === "Active"
        ).length;
    }
    getTotalDeposits() {
        return this.transactions
           .filter(transaction => transaction.type === "Deposit")
           .reduce((total, transaction) =>
            total + transaction.amount, 0);
     }
    getTotalWithdrawals() {
       return this.transactions
           .filter(transaction => transaction.type === "Withdrawal")
           .reduce((total, transaction) =>
            total + transaction.amount, 0);
    }
    generateReport() {
         const deposits = this.getTotalDeposits();
         const withdrawals = this.getTotalWithdrawals();
        return {
            totalCustomers: this.getTotalCustomers(),
            totalAccounts: this.getTotalAccounts(),
            totalBalance: this.getTotalBalance(),
            totalTransactions: this.getTotalTransactions(),
            totalLoans: this.getTotalLoans(),
            activeLoans: this.getActiveLoans(),
            deposits: deposits,
            withdrawals: withdrawals,
            netFlow: deposits - withdrawals
        };
    }
}
const bankReport = new Report(customers,accounts,transactions,loans);

const managementButtons = document.querySelectorAll(".management-btn");
const managementModal = document.querySelector("#managementModal");
const modalTitle = document.querySelector("#modalTitle");
const modalContent = document.querySelector("#modalContent");
const modalClose = document.querySelector("#modalClose");
const modalBox = managementModal.querySelector(".modal-box");
managementButtons.forEach(button => {
    button.addEventListener("click", () => {
        const action = button.dataset.action;
        modalContent.className = `modal-content ${action}-content`;
        modalBox.className = `modal-box ${action}-modal`;
        if (action === "customer") {
            modalTitle.textContent = "Customer Management";
            modalContent.innerHTML = `
               <div class="customer-header">
                   <h3>All Customers</h3>
                   <span>Total: ${customers.length}</span>
               </div>
               <div class="customerContent">
               ${customers.map(customer => `
                   <div class="info-card">
                       <strong>ID:</strong> ${customer.id}<br>
                       <strong>Name:</strong> ${customer.name}<br>
                       <strong>Email:</strong> ${customer.email}<br>
                       <strong>Phone:</strong> ${customer.phone}<br>
                       <strong>Account:</strong> ${customer.accountType}
                   </div>
               `).join("")}
               </div>
            `;}       
        else if (action === "transaction") {
            modalTitle.textContent =
                "Transaction Management";
            modalContent.innerHTML = `
                <div class="customer-header">
                    <strong>All Transaction</strong>
                    Total: ${transactions.length}
                </div>
                <div class="customer-content">
                    ${transactions.map((transaction, index) => `
                        <div class="info-card">
                            <strong>Transaction ID:</strong>
                            ${transaction.id}
                            <br>
                            <strong>Account:</strong>
                            ${transaction.accountNo}
                            <br>
                            <strong>Type:</strong>
                            ${transaction.type}
                            <br>
                            <strong>Amount:</strong>
                            Rs. ${transaction.amount.toLocaleString()}
                            <br>
                            <strong>Date:</strong>
                            ${transaction.date}
                            <br>
                            <strong>Status:</strong>
                            <span id="transactionStatus${index}">
                                ${transaction.status}
                            </span>
                            <br><br>
                            <button class="action-btn" onclick="completeTransaction(${index})">
                                Complete Transaction
                            </button>
                            <button class="action-btn" onclick="cancelTransaction(${index})">
                                Cancel Transaction
                           </button>
                       </div>
                    `).join("")} 
                </div>   
            `;}
        else if (action === "loan") {
           modalTitle.textContent = "Loan Management";
           modalContent.innerHTML = `
               <div class="customer-header">
                  <strong>All Loans</strong>
                    Total: ${loans.length}
               </div>
               <div class="customer-content loan-content">
                  ${loans.map((loan, index) => `    
                   <div class="info-card loan-card">
                       <div class="loan-details">
                           <strong>Loan ID:</strong>
                           ${loan.id}
                           <br>
                           <strong>Customer:</strong>
                           ${loan.customerName}
                           <br>
                           <strong>Loan Type:</strong>
                           ${loan.type}
                           <br>
                           <strong>Loan Amount:</strong>
                           Rs. ${loan.amount.toLocaleString()}
                           <br>
                           <strong>Duration:</strong>
                           ${loan.duration} Years
                           <br>
                           <strong>Monthly Payment:</strong>
                           Rs. ${Math.round(loan.calculateMonthlyPayment()).toLocaleString()}
                           <br>
                           <strong>Status:</strong>
                           <span id="loanStatus${index}">
                            ${loan.status}
                           </span>
                       </div>
                       <div class="loan-buttons">
                          <button class="action-btn"
                            onclick="approveLoan(${index})">
                            Approve Loan
                          </button>
                          <button class="action-btn"
                            onclick="rejectLoan(${index})">
                            Reject Loan
                          </button>
                          <button class="action-btn"
                            onclick="makeLoanPayment(${index})">
                            Make Payment Rs.10,000
                          </button>
                       </div>
                   </div>
               `).join("")}
           </div>
        `;}
         else if (action === "account") {
            modalTitle.textContent ="Account Management";
            modalContent.innerHTML = `
                <div class="customer-header">
                    <h3>All Accounts</h3>
                    <span>
                        Total: ${accounts.length}
                    </span>
                </div>
                <div class="customer-content">
                    ${accounts.map((account, index) => `
                        <div class="info-card">
                            <strong>Account Number:</strong>
                            ${account.accountNo}
                            <br>
                            <strong>Customer:</strong>
                            ${account.holderName}
                            <br>
                            <strong>Account Type:</strong>
                            ${account.type}
                            <br>
                            <strong>Balance:</strong>
                            <span id="accountBalance${index}">
                                Rs. ${account.getBalance().toLocaleString()}
                            </span>
                            <br>
                            ${
                                account instanceof SavingAccount
                                ?`
                                <strong>Interest Rate:</strong>
                                ${account.interestRate}%
                                <br>
                                <strong>Interest:</strong>
                                Rs. ${account.calculateInterest()
                                    .toLocaleString()}`:
                                `<strong>Overdraft Limit:</strong>
                                Rs. ${account.overdraftLimit
                                    .toLocaleString()}`
                            }
                            <br><br>
                            <button class="action-btn" onclick="depositMoney(${index})">
                                Deposit Rs.10,000
                            </button>
                            <button class="action-btn" onclick="withdrawMoney(${index})">
                                Withdraw Rs.5,000
                            </button>
                        </div>
                    `).join("")}
                </div>
            `;}
        else if (action === "security") {
            modalTitle.textContent ="Security Management";
            modalContent.innerHTML = `
               <div class="customer-header">
                    <h3>Security Center</h3>
                    <span>
                        Users: ${securityUsers.length}
                    </span>
                </div>
                <div class="customer-content">
                    ${securityUsers.map((security, index) => `
                        <div class="info-card">
                            <strong>User ID:</strong>
                            ${security.userId}
                            <br>
                            <strong>Username:</strong>
                            ${security.username}
                            <br>
                            <strong>Failed Attempts:</strong>
                            <span id="attempts${index}">
                                ${security.getAttempts()}
                            </span>
                            <br>
                            <strong>2FA:</strong>
                            <span id="twoFA${index}">
                                ${security.twoFAEnabled? "Enabled": "Disabled"}
                            </span>
                            <br>
                            <strong>Account Status:</strong>
                            <span id="securityStatus${index}">
                                ${security.accountLocked? "Locked" : "Active"}
                            </span>
                            <br>
                            <strong>Last Login:</strong>
                            ${security.lastLogin}
                            <br><br>
                            <button onclick="testFailedLogin(${index})">
                                Test Failed Login
                            </button>
                            <button class="action-btn" onclick="enableTwoFA(${index})">
                                Enable 2FA
                            </button>
                            <button class="action-btn" onclick="resetSecurity(${index})">
                                Reset Security
                            </button>
                        </div>
                    `).join("")}
                </div>
            `;}       
        else if (action === "report") {
            modalTitle.textContent ="Reports & Analytics";
            const report = bankReport.generateReport();
            modalContent.innerHTML =`
                <div class="customer-content">
                    <div class="info-card">
                        <h3>Total Customers</h3>
                        <h2>${report.totalCustomers}</h2>
                    </div>
                    <div class="info-card">
                        <h3>Total Accounts</h3>
                        <h2>${report.totalAccounts}</h2>
                    </div>
                    <div class="info-card">
                        <h3>Total Balance</h3></h2>
                    </div>
                    <div class="info-card">
                        <h3>Total Transactions</h3>
                        <h2> ${report.totalTransactions}</h2>
                    </div>
                    <div class="info-card">
                        <h3>Total Loans</h3>
                        <h2> ${report.totalLoans}</h2>
                    </div>
                    <div class="info-card">
                        <h3>Active Loans</h3>
                        <h2> ${report.activeLoans}</h2>
                    </div>
                    <div class="info-card">
                        <h3>Total Deposits</h3>
                        <h2> Rs. ${report.deposits.toLocaleString()}</h2>
                    </div>
                    <div class="info-card">
                        <h3>Total Withdrawals</h3>
                        <h2> Rs. ${report.withdrawals.toLocaleString()}</h2>
                    </div>
                    <div class="info-card">
                        <h3>Net Flow</h3>
                        <h2> Rs. ${report.netFlow.toLocaleString()}</h2>
                    </div>
                </div>
            `;
        }
               
        managementModal.classList.add("show");
        document.body.style.overflow = "hidden";
    });
});
function completeTransaction(index) {
            const transaction = transactions[index];
            transaction.completeTransaction();
            const status =document.querySelector(`#transactionStatus${index}`);
            if (status) {
        status.textContent = transaction.status;
        }
    }
  function cancelTransaction(index) {
    const transaction = transactions[index];
    transaction.cancelTransaction();
    const status =document.querySelector(`#transactionStatus${index}`);
    if (status) {
        status.textContent = transaction.status;
    }
   }


function approveLoan(index) {
    const loan = loans[index];
    loan.approve();
    const status =document.querySelector(`#loanStatus${index}`);
    if (status) {
        status.textContent = loan.status;
         }
   } 
   function rejectLoan(index) {
    const loan = loans[index];
    loan.reject();
    const status = document.querySelector(`#loanStatus${index}`);
    if (status) {
       status.textContent = loan.status;
        }
    }
   function makeLoanPayment(index) {
    const loan = loans[index];
    const success = loan.makePayment(10000);
        if (success) {
        const remaining = document.querySelector(`#remainingLoan${index}`);
        const status =document.querySelector(`#loanStatus${index}`);
        if (remaining) {
            remaining.textContent ="Rs. " +loan.remainingAmount.toLocaleString();
        }
        if (status) {
            status.textContent = loan.status;
        }
        } else {
        alert("Invalid Payment Amount!");
        }
    }

function depositMoney(index) {
               const account = accounts[index];
               account.deposit(10000);
               updateAccountBalance(index);
            }
            function withdrawMoney(index) {
            const account = accounts[index];
            const success = account.withdraw(5000);
        if (success) {
            updateAccountBalance(index);
        } else {
            alert("Insufficient Balance!");
        }
       }
   function updateAccountBalance(index) {
            const account = accounts[index];
            const balance = document.querySelector(`#accountBalance${index}`);
            if (balance) {
               balance.textContent ="Rs. " + account.getBalance().toLocaleString();
             }
        }

 function testFailedLogin(index) {
            const security = securityUsers[index];
            const message = security.login(false);
            alert(message);
            updateSecurity(index);
            }
            function enableTwoFA(index) {
            const security = securityUsers[index];
            security.enable2FA();
            updateSecurity(index);
            }
            function resetSecurity(index) {
            const security = securityUsers[index];
            security.resetSecurity();
            updateSecurity(index);
            }
            function updateSecurity(index) {
            const security = securityUsers[index];
            const attempts =document.querySelector(`#attempts${index}`);
            const twoFA =document.querySelector(`#twoFA${index}`);
            const status =document.querySelector(`#securityStatus${index}` );
            if (attempts) {
               attempts.textContent = security.getAttempts(); 
            }
           if (twoFA) {
              twoFA.textContent = security.twoFAEnabled ? "Enabled": "Disabled";
        }
           if (status) {
              status.textContent = security.accountLocked? "Locked" : "Active";
         }
        }


modalClose.addEventListener("click", () => {
    managementModal.classList.remove("show");
    document.body.style.overflow = "";
});
managementModal.addEventListener("click", (e) => {
    if (e.target === managementModal) {
        managementModal.classList.remove("show");
        document.body.style.overflow = "";
    }
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        managementModal.classList.remove("show");
        document.body.style.overflow = "";
    }
});

const signupModal = document.querySelector("#signupModal");
const loginModal = document.querySelector("#loginModal");
function openSignup() {
    signupModal.classList.add("show");
    document.querySelector("#signupForm").style.display = "flex";
    document.querySelector("#signupSuccessCard").style.display = "none";
}
function closeSignup() {
    signupModal.classList.remove("show");
}
function openLogin() {
    loginModal.classList.add("show");
    document.querySelector("#loginForm").style.display = "flex";
    document.querySelector("#loginSuccessCard").style.display = "none";
}
function closeLogin() {
    loginModal.classList.remove("show");
}
function handleSignup() {
    const name = document.querySelector("#suName").value.trim();
    const cnic = document.querySelector("#suCnic").value.trim();
    const email = document.querySelector("#suEmail").value.trim();
    const phone = document.querySelector("#suPhone").value.trim();
    const accountType = document.querySelector("#suAccountType").value;
    const password = document.querySelector("#suPassword").value;
    const confirmPassword = document.querySelector("#suConfirmPassword").value;

  if ( !name || !cnic || !email || !phone || !accountType ||  !password || !confirmPassword) {
        alert("Please fill in all fields.");
        return;
    }
   if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }
    document.querySelector("#signupForm").style.display = "none";
    const successCard = document.querySelector("#signupSuccessCard");
    const successTitle = document.querySelector("#signupSuccessTitle");
    const successMsg = document.querySelector("#signupSuccessMsg");
    successCard.style.display = "block";
    successTitle.textContent = "Creating Account...";
    successMsg.textContent = "Please wait while we set up your bank account.";
   
    const newId = customers.length > 0 ? Math.max(...customers.map(c => c.id)) + 1 : 101;
    const newAccountNo = "ACC" + (1000 + customers.length + 1);
    const newCustomer = new Customer(newId, name, email, phone, newAccountNo, "customer", password);
    customers.push(newCustomer);
    let newAccount;
    if (accountType === "Savings") {
        newAccount = new SavingAccount(newAccountNo, name, 0, 7.5, "Pending");
    } else {
        newAccount = new CurrentAccount(newAccountNo, name, 0, 50000, "Pending");
    }
    accounts.push(newAccount);
    setTimeout(() => {
        successTitle.textContent = "Account Created!";
        successMsg.textContent =
            "Your bank account has been created successfully. " +
            "A confirmation email has been sent to you.";
    }, 2000);
}
function handleLogin() {
    const email = document.querySelector("#liEmail").value.trim();
    const password = document.querySelector("#liPassword").value;
       if (!email || !password) {
        alert("Please enter your email and password.");
        return;
    }
    const employee = staff.find(function(emp) {
      return emp.email === email && emp.password === password;
    });
    const customer = customers.find(function(user) {
        return user.email === email && user.password === password
    })
    if(employee) {
         if(employee.role == "General Manager" || employee.role == "Branch Manager") {
            document.getElementById("loginForm").style.display = "none";
            const successCard = document.querySelector("#loginSuccessCard");
            successCard.style.display = "block";
            successCard.querySelector("h3").textContent = "Login Successful!";
            successCard.querySelector("p").textContent = "Welcome back to CoreBank.";
            setTimeout(function() {
                document.querySelector("#loginModal").classList.remove("show");
                document.querySelector("#dashboardPage").style.display = "block";
                document.body.classList.add("dashboard-mode");
            }, 1500);
        } else {
            alert("You are not authorized for Admin Dashboard")
         }     
    } else if (customer) {
        currentCustomer = customer;
        document.getElementById("loginForm").style.display = "none";
        const successCard =document.querySelector("#loginSuccessCard");
        successCard.style.display = "block";
        successCard.querySelector("h3").textContent ="Login Successful!";
        successCard.querySelector("p").textContent = "Welcome back to CoreBank.";
        document.querySelector(".customer-topbar h2").textContent = customer.name;
        document.querySelector(".customer-topbar p").textContent = "Welcome Back";
        setTimeout(function() {
            document.querySelector("#loginModal").classList.remove("show");
            document.querySelector("header").style.display = "none";
            document.querySelector("main").style.display = "none";
            document.querySelector("#customerDashboard").style.display = "flex";
            document.body.classList.add("dashboard-mode");
            showCustomerSection("dashboard");
        }, 1500);
    }
     else {
        alert("Inavalid email and password");
    }
}
class Employee {
    constructor(id, name, role, department, branch, salary, experience, accessRole, email, password) {
        this.id = id;
        this.name = name;
        this.role = role;
        this.department = department;
        this.branch = branch;
        this.salary = salary;
        this.experience = experience;
        this.accessRole = accessRole;
        this.email = email;
        this.password = password;
    }
}
let staff = [
    new Employee( "EMP001","Sana Malik","General Manager","Management","Head Office",120000,6, "admin", "sana@corebank.com", "123456"),

    new Employee("EMP002", "Usman Ahmed", "Branch Manager", "Branch Management", "Multan Main Branch", 220000, 9, "admin", "usman@corebank.com", "123456"),
    new Employee("EMP003", "Hina Malik", "Branch Manager", "Branch Management", "Cantt Branch", 215000, 8, "admin", "hina@corebank.com", "123456"),
    new Employee("EMP004", "Bilal Khan", "Branch Manager", "Branch Management", "Bosan Road Branch", 210000, 8, "admin", "bilal@corebank.com", "123456"),
    new Employee("EMP005", "Ayesha Raza", "Branch Manager", "Branch Management", "Gulgasht Branch", 205000, 7, "admin", "ayesha@corebank.com", "123456"),
    new Employee("EMP006", "Hassan Ali", "Branch Manager", "Branch Management", "Shah Rukn-e-Alam Branch", 200000, 7, "admin", "hassan@corebank.com", "123456"),

    new Employee("EMP007", "Maham Tariq", "Banking Officer", "Banking Operations", "Multan Main Branch", 120000, 5, "staff", "maham@corebank.com", "123456"),
    new Employee("EMP008", "Hamza Shah", "Banking Officer", "Banking Operations", "Cantt Branch", 115000, 4, "staff", "hamza@corebank.com", "123456"),
    new Employee("EMP009", "Fatima Noor", "Banking Officer", "Banking Operations", "Bosan Road Branch", 115000, 4, "staff", "fatima@corebank.com", "123456"),
    new Employee("EMP010", "Ahmed Raza", "Banking Officer", "Banking Operations", "Gulgasht Branch", 110000, 3, "staff", "ahmed@corebank.com", "123456"),
    new Employee("EMP011", "Hira Khan", "Banking Officer", "Banking Operations", "Shah Rukn-e-Alam Branch", 110000, 3, "staff", "hira@corebank.com", "123456"),

    new Employee("EMP012", "Ali Raza", "Cashier", "Cash Management", "Multan Main Branch", 85000, 3,"staff", "ali@corebank.com", "123456"),
    new Employee("EMP013", "Sara Ahmed", "Cashier", "Cash Management", "Cantt Branch", 83000, 3, "staff", "sara@corebank.com", "123456"),
    new Employee("EMP014", "Danish Khan", "Cashier", "Cash Management", "Bosan Road Branch", 82000, 2, "staff", "danish@corebank.com", "123456"),
    new Employee("EMP015", "Zainab Malik", "Cashier", "Cash Management", "Gulgasht Branch", 80000, 2, "staff", "zainab@corebank.com", "123456"),
    new Employee("EMP016", "Usman Raza", "Cashier", "Cash Management", "Shah Rukn-e-Alam Branch", 80000, 2, "staff", "usman@corebank.com", "123456"),

    new Employee("EMP017", "Aiman Shah", "Customer Officer", "Customer Relations", "Multan Main Branch", 95000, 4, "staff", "aimen@corebank.com", "123456"),
    new Employee("EMP018", "Noor Fatima", "Customer Officer", "Customer Relations", "Cantt Branch", 92000, 3, "staff", "noor@corebank.com", "123456"),
    new Employee("EMP019", "Saad Ahmed", "Customer Officer", "Customer Relations", "Bosan Road Branch", 90000, 3, "staff", "saad@corebank.com", "123456"),

    new Employee("EMP020", "Hassan Raza", "IT & Security Staff", "IT & Cyber Security", "Head Office", 150000, 6, "staff", "hassan@corebank.com", "123456"),
    new Employee("EMP021", "Mariam Khan", "IT & Security Staff", "IT & Cyber Security", "Head Office", 145000, 5, "staff", "maryam@corebank.com", "123456"),
    new Employee("EMP022", "Omer Ali", "IT & Security Staff", "IT & Cyber Security", "Head Office", 140000, 4, "staff", "omer@corebank.com", "123456"),

    new Employee("EMP023", "Hira Malik", "Customer Service Officer", "Customer Services", "Multan Main Branch", 90000, 4, "staff", "hira@corebank.com", "123456"),
    new Employee("EMP024", "Sara Khan", "Customer Service Officer", "Customer Services", "Cantt Branch", 88000, 3, "staff", "sara@corebank.com", "123456"),
    new Employee("EMP025", "Maha Raza", "Customer Service Officer", "Customer Services", "Bosan Road Branch", 87000, 3, "staff", "maha@corebank.com", "123456"),
    new Employee("EMP026", "Anum Shah", "Customer Service Officer", "Customer Services", "Gulgasht Branch", 85000, 2, "staff", "anum@corebank.com", "123456"),
    new Employee("EMP027", "Hamna Ali", "Customer Service Officer", "Customer Services", "Shah Rukn-e-Alam Branch", 85000, 2, "staff", "hamna@corebank.com", "123456"),

    new Employee("EMP028", "Zainab Ahmed", "HR & Administration Staff", "Human Resources", "Head Office", 100000, 5, "staff", "zainab@corebank.com", "123456"),
    new Employee("EMP029", "Danish Raza", "HR & Administration Staff", "Administration", "Head Office", 95000, 4, "staff", "danish@corebank.com", "123456"),
    new Employee("EMP030", "Areeba Khan", "HR & Administration Staff", "Administration", "Head Office", 90000, 3, "staff ", "areeba@corebank.com", "123456")
]

function showStaff(role) {
    const selectedStaff = staff.filter(
        employee => employee.role === role
    );
    const staffTitle = document.getElementById("staffTitle");
    const staffContent = document.getElementById("staffContent");
    const staffOverlay = document.getElementById("staffOverlay");
    staffTitle.textContent = role;
    staffContent.innerHTML = `
        <div class="staff-total">
            Total Employees:
            <strong>${selectedStaff.length}</strong>
        </div>
        ${selectedStaff.map(employee => `
            <div class="employee">
                <h3>${employee.name}</h3>
                <p>
                    <strong>ID:</strong>
                    ${employee.id}
                </p>
                <p>
                    <strong>Department:</strong>
                    ${employee.department}
                </p>
                <p>
                    <strong>Branch:</strong>
                    ${employee.branch}
                </p>
                <p>
                    <strong>Salary:</strong>
                    Rs. ${employee.salary.toLocaleString()}
                </p>
                <p>
                    <strong>Experience:</strong>
                    ${employee.experience} Years
                </p>
            </div>
        `).join("")}
    `;
    staffOverlay.classList.add("show");
}
function closeStaff() {
    const staffOverlay = document.getElementById("staffOverlay");
    staffOverlay.classList.remove("show");
}

const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    if (themeToggle) themeToggle.querySelector("i").className = "fa-solid fa-sun";
}
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    themeToggle.querySelector("i").className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
    localStorage.setItem("theme", isDark ? "dark" : "light");
});

function startCounter(counter) {
    let number = 0;
    const target = Number(counter.dataset.target);
    const isDecimal = !Number.isInteger(target);
    const interval = setInterval(() => {
        number += target / 100;
        if (number >= target) {
            number = target;
            clearInterval(interval);
        }
        if (target === 8500) {
            counter.textContent = (number / 1000).toFixed(1) + "k";
        } else if (target === 500000) {
            counter.textContent = (number / 1000000).toFixed(1) + "m";
        } else if (target === 10.2) {
            counter.textContent = number.toFixed(1);
        } else if (isDecimal) {
            counter.textContent = number.toFixed(1);
        } else {
            counter.textContent = Math.floor(number).toLocaleString();
        }
    }, 20);
}
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.4 });
document.querySelectorAll(".counter").forEach(counter => {
    counterObserver.observe(counter);
});

function openCardModal() {
    document.getElementById("cardModal").classList.add("active");
}
function closeCardModal() {
    document.getElementById("cardModal").classList.remove("active");
}
function submitCardForm(e) {
    e.preventDefault();
    const email = document.getElementById("email").value;
    document.getElementById("userEmailShow").textContent = email;
    document.getElementById("formView").style.display = "none";
    document.getElementById("successView").style.display = "block";
}
function closeCardModalAndReset() {
    document.getElementById("cardModal").classList.remove("active");
    document.getElementById("cardForm").reset();
    document.getElementById("formView").style.display = "block";
    document.getElementById("successView").style.display = "none";
}

class Card {
    constructor(number, holder, type, status) {
        this.number = number;
        this.holder = holder;
        this.type = type;
        this.status = status;
    }
}
const cardList = document.getElementById("dashboardCardList");
cardList.innerHTML = accounts.map(account => `
    <div class="dashboard-bank-card">
        <h3>${account.type}</h3>
        <p>**** **** **** ${account.accountNo.slice(-4)}</p>
        <strong>${account.holderName}</strong>
        <p>${account.cardStatus}</p>
    </div>
`).join("");
const activeCards = accounts.filter(account => account.cardStatus === "Active").length;
const pendingCards = accounts.filter(account => account.cardStatus === "Pending").length;
const noCards = accounts.filter(account => account.cardStatus === "No Card").length;
document.getElementById("activeCardCount").textContent = activeCards;
document.getElementById("pendingCardCount").textContent = pendingCards;
document.getElementById("noCardCount").textContent = noCards;

function showDashboardSection(id, button) {
    document.querySelectorAll(".dashboard-content").forEach(section => {
        section.classList.remove("active-dashboard");
    });
    document.getElementById(id).classList.add("active-dashboard");
    document.querySelectorAll(".dashboard-link").forEach(btn => {
        btn.classList.remove("active");
    });
    button.classList.add("active");
}
function logoutDashboard() {
    document.getElementById("dashboardPage").style.display = "none";
    document.body.classList.remove("dashboard-mode");
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

document.getElementById("dashboardCustomers").textContent = customers.length;
document.getElementById("dashboardAccounts").textContent = accounts.length;
document.getElementById("dashboardTransactions").textContent = transactions.length;
document.getElementById("dashboardLoans").textContent = loans.length;
document.getElementById("dashboardBalance").textContent =
    "Rs. " + bankReport.getTotalBalance().toLocaleString();
document.getElementById("dashboardDeposits").textContent =
    "Rs. " + bankReport.getTotalDeposits().toLocaleString();
document.getElementById("dashboardWithdrawals").textContent =
    "Rs. " + bankReport.getTotalWithdrawals().toLocaleString();
document.getElementById("dashboardNetFlow").textContent =
    "Rs. " + (bankReport.getTotalDeposits() -
    bankReport.getTotalWithdrawals()).toLocaleString();
document.getElementById("dashboardLoanTotal").textContent =
    loans.length;
document.getElementById("dashboardActiveLoans").textContent =
    loans.filter(loan => loan.status === "Active").length;
document.getElementById("dashboardPendingLoans").textContent =
    loans.filter(loan => loan.status === "Pending").length;
document.getElementById("customerTotal").textContent = customers.length;
document.getElementById("accountTotal").textContent = accounts.length;
document.getElementById("transactionTotal").textContent = transactions.length;
document.getElementById("loanTotal").textContent = loans.length;
document.getElementById("staffTotal").textContent = staff.length;
document.getElementById("dashboardCustomerList").innerHTML =
    customers.map(customer => `
        <div class="info-card">
            <h3>${customer.name}</h3>
            <p>ID: ${customer.id}</p>
            <p>Email: ${customer.email}</p>
            <p>Phone: ${customer.phone}</p>
            <p>Account: ${customer.accountType}</p>
        </div>
    `).join("");
document.getElementById("dashboardAccountList").innerHTML =
    accounts.map(account => `
        <div class="info-card">
            <h3>${account.holderName}</h3>
            <p>Account: ${account.accountNo}</p>
            <p>Type: ${account.type}</p>
            <p>Balance: Rs. ${account.balance.toLocaleString()}</p>
        </div>
    `).join("");
document.getElementById("dashboardTransactionList").innerHTML =
    transactions.map(transaction => `
        <div class="info-card">
            <h3>${transaction.id}</h3>
            <p>Account: ${transaction.accountNo}</p>
            <p>Type: ${transaction.type}</p>
            <p>Amount: Rs. ${transaction.amount.toLocaleString()}</p>
            <p>Date: ${transaction.date}</p>
            <p>Status: ${transaction.status}</p>
        </div>
    `).join("");
document.getElementById("dashboardLoanList").innerHTML =
    loans.map(loan => `
        <div class="info-card">
            <h3>${loan.customerName}</h3>
            <p>ID: ${loan.id}</p>
            <p>Type: ${loan.type}</p>
            <p>Amount: Rs. ${loan.amount.toLocaleString()}</p>
            <p>Duration: ${loan.duration} Years</p>
            <p>Status: ${loan.status}</p>
        </div>
    `).join("");
const report = bankReport.generateReport();
document.getElementById("dashboardReportList").innerHTML = `
    <div class="info-card">
        <h3>Total Customers</h3>
        <h2>${report.totalCustomers}</h2>
    </div>
    <div class="info-card">
        <h3>Total Accounts</h3>
        <h2>${report.totalAccounts}</h2>
    </div>
    <div class="info-card">
        <h3>Total Balance</h3>
        <h2>Rs. ${report.totalBalance.toLocaleString()}</h2>
    </div>
    <div class="info-card">
        <h3>Total Transactions</h3>
        <h2>${report.totalTransactions}</h2>
    </div>
    <div class="info-card">
        <h3>Total Loans</h3>
        <h2>${report.totalLoans}</h2>
    </div>
    <div class="info-card">
        <h3>Active Loans</h3>
        <h2>${report.activeLoans}</h2>
    </div>
    <div class="info-card">
        <h3>Total Deposits</h3>
        <h2>Rs. ${report.deposits.toLocaleString()}</h2>
    </div>
    <div class="info-card">
        <h3>Total Withdrawals</h3>
        <h2>Rs. ${report.withdrawals.toLocaleString()}</h2>
    </div>
    <div class="info-card">
        <h3>Net Flow</h3>
        <h2>Rs. ${report.netFlow.toLocaleString()}</h2>
    </div>
`;
document.getElementById("dashboardSecurityList").innerHTML =
    securityUsers.map(security => `
        <div class="info-card">
            <h3>${security.username}</h3>
            <p>User ID: ${security.userId}</p>
            <p>Failed Attempts: ${security.getAttempts()}</p>
            <p>2FA: ${security.twoFAEnabled ? "Enabled" : "Disabled"}</p>
            <p>Status: ${security.accountLocked ? "Locked" : "Active"}</p>
            <p>Last Login: ${security.lastLogin}</p>
        </div>
    `).join("");
function openSetting(type) {
    const title = document.getElementById("dashboardSettingTitle");
    const body = document.getElementById("dashboardSettingBody");
    const box = document.getElementById("dashboardSettingDetails");
    const settings = {
        profile: "Update your name, email and phone number.",
        security: "Change password and manage two-factor authentication.",
        notifications: "Enable transaction and card notifications.",
        preferences: "Manage language, currency and display preferences."
    };
    title.textContent = type.charAt(0).toUpperCase() + type.slice(1);
    body.textContent = settings[type];
    box.style.display = "block";
}

function openCustomerDashboard() {
    document.getElementById("customerDashboard").style.display = "flex";
    document.body.classList.add("dashboard-mode");
}

function closeCustomerDashboard() {
    document.getElementById("customerDashboard").style.display = "none";
    document.querySelector("header").style.display = "";
    document.querySelector("main").style.display = "";
    document.body.classList.remove("dashboard-mode");
    window.scrollTo({ top: 0, behavior: "smooth" });
}
document.getElementById("customerLogout").onclick = function () {
    closeCustomerDashboard();
};
function renderCustomerDashboard(content) {
    const account = accounts.find(
        a => a.accountNo === currentCustomer.accountType
    );
    const myTransactions = transactions.filter(
        t => t.accountNo === account.accountNo
    );
    content.innerHTML = `
        <h1>Dashboard</h1>
        <p>Welcome back, ${currentCustomer.name}. Here's your banking overview.</p>
        <div class="customer-stats">
            <div class="customer-stat">
                <div class="customer-stat-icon">
                    <i class="fa-solid fa-wallet"></i>
                </div>
                <p>Available Balance</p>
                <h2>Rs. ${account.balance.toLocaleString()}</h2>
            </div>
            <div class="customer-stat">
                <div class="customer-stat-icon">
                    <i class="fa-solid fa-building-columns"></i>
                </div>
                <p>Account Type</p>
                <h2>${account.type}</h2>
            </div>
            <div class="customer-stat">
                <div class="customer-stat-icon">
                    <i class="fa-solid fa-arrow-right-arrow-left"></i>
                </div>
                <p>Transactions</p>
                <h2>${myTransactions.length}</h2>
            </div>
            <div class="customer-stat">
                <div class="customer-stat-icon">
                    <i class="fa-solid fa-credit-card"></i>
                </div>
                <p>Card Status</p>
                <h2>${account.cardStatus}</h2>
            </div>
        </div>
        <div class="customer-dashboard-grid">
            <div class="customer-bank-card">
                <h3>CoreBank</h3>
                <p class="card-number">
                    •••• •••• •••• ${account.accountNo.slice(-4)}
                </p>
                <div class="card-bottom">
                    <span>${currentCustomer.name}</span>
                    <span>DEBIT</span>
                </div>
            </div>
            <div class="customer-quick-actions">
                <h3>Quick Actions</h3>
                <div class="quick-action-buttons">
                    <button onclick="showCustomerSection('transfer')">
                        <i class="fa-solid fa-paper-plane"></i>
                        <br>Transfer
                    </button>
                    <button onclick="showCustomerSection('accounts')">
                        <i class="fa-solid fa-wallet"></i>
                        <br>Accounts
                    </button>
                    <button onclick="showCustomerSection('cards')">
                        <i class="fa-solid fa-credit-card"></i>
                        <br>My Cards
                    </button>
                    <button onclick="showCustomerSection('transactions')">
                        <i class="fa-solid fa-clock-rotate-left"></i>
                        <br>History
                    </button>
                </div>
            </div>
        </div>
        <div class="customer-transactions">
            <h3>Recent Transactions</h3>
            ${
                myTransactions.slice(0, 3).map(t => `
                    <div class="customer-transaction">
                        <div class="transaction-info">
                            <div class="transaction-icon">
                                <i class="fa-solid fa-money-bill-transfer"></i>
                            </div>
                            <div>
                                <p>${t.type}</p>
                                <small>${t.date}</small>
                            </div>
                        </div>
                        <strong>
                            Rs. ${t.amount.toLocaleString()}
                        </strong>
                    </div>
                `).join("")
            }
        </div>
    `;
}
function showCustomerSection(section, button) {
    document.querySelectorAll(".customer-nav-link").forEach(btn => btn.classList.remove("active"));
    if (button) button.classList.add("active");
    const content = document.getElementById("customerContent");
    const sections = {
        dashboard: renderCustomerDashboard,
        accounts: renderCustomerAccounts,
        transactions: renderCustomerTransactions,
        transfer: renderCustomerTransfer,
        cards: renderCustomerCards,
        loans: renderCustomerLoans,
        settings: renderCustomerSettings
    };
    sections[section](content);
}
function renderCustomerAccounts(content) {
    const account = accounts.find(
        a => a.accountNo === currentCustomer.accountType
    );
    content.innerHTML = `
        <h1>My Account</h1>
        <p>View your account details and balance.</p>
        <div class="customer-info-card">
            <h3>
                <i class="fa-solid fa-wallet"></i>
                ${account.type} Account
            </h3>
            <div class="customer-info-row">
                <span>Account Number</span>
                <strong>${account.accountNo}</strong>
            </div>
            <div class="customer-info-row">
                <span>Account Holder</span>
                <strong>${currentCustomer.name}</strong>
            </div>
            <div class="customer-info-row">
                <span>Available Balance</span>
                <strong>Rs. ${account.balance.toLocaleString()}</strong>
            </div>
            <div class="customer-info-row">
                <span>Card Status</span>
                <strong>${account.cardStatus}</strong>
            </div>
        </div>
    `;
}
function renderCustomerTransactions(content) {
    const account = accounts.find(
        a => a.accountNo === currentCustomer.accountType
    );
    const data = transactions.filter(
        t => t.accountNo === account.accountNo
    );
    content.innerHTML = `
        <h1>My Transactions</h1>
        <p>Track your recent banking activity.</p>
        <div class="customer-transactions">
            ${
                data.length
                ? data.map(t => `
                    <div class="customer-transaction">
                        <div class="transaction-info">
                            <div class="transaction-icon">
                                <i class="fa-solid fa-money-bill-transfer"></i>
                            </div>
                            <div>
                                <p><strong>${t.type}</strong></p>
                                <small>${t.id} • ${t.date}</small>
                            </div>
                        </div>
                        <div>
                            <strong>Rs. ${t.amount.toLocaleString()}</strong>
                            <br>
                            <small>${t.status}</small>
                        </div>
                    </div>
                `).join("")
                : "<p>No transactions found.</p>"
            }
        </div>
    `;
}
function renderCustomerTransfer(content) {
    const account = accounts.find(
        a => a.accountNo === currentCustomer.accountType
    );
    content.innerHTML = `
        <h1>Transfer Money</h1>
        <p>Send money securely to another account.</p>
        <div class="customer-form">
            <div class="customer-stat">
                <p>Available Balance</p>
                <h2>Rs. ${account.balance.toLocaleString()}</h2>
            </div>
            <label>Recipient Account</label>
            <input
                id="recipientAccount"
                placeholder="Enter account number"
            >
            <label>Amount</label>
            <input
                id="transferAmount"
                type="number"
                placeholder="Enter amount"
            >
            <button
                class="customer-primary-btn"
                onclick="makeCustomerTransfer()">
                <i class="fa-solid fa-paper-plane"></i>
                Transfer Money
            </button>
        </div>
    `;
}
function makeCustomerTransfer() {
    const account = accounts.find(a => a.accountNo === currentCustomer.accountType);
    const receiver = accounts.find(a =>
        a.accountNo === document.getElementById("recipientAccount").value
    );
    const amount = Number(document.getElementById("transferAmount").value);
    if (!receiver || amount <= 0 || !account.withdraw(amount)) {
        alert("Invalid transfer");
        return;
    }
    receiver.deposit(amount);
    alert("Transfer Successful!");
    renderCustomerTransfer(document.getElementById("customerContent"));
}
function renderCustomerCards(content) {
    const account = accounts.find(
        a => a.accountNo === currentCustomer.accountType
    );
    content.innerHTML = `
        <h1>My Cards</h1>
        <p>Manage your CoreBank debit card.</p>
        <div class="customer-bank-card">
            <h3>CoreBank</h3>
            <p class="card-number">
                •••• •••• •••• ${account.accountNo.slice(-4)}
            </p>
            <div class="card-bottom">
                <span>${currentCustomer.name}</span>
                <span>
                    ${account.cardStatus}
                </span>
            </div>
        </div>
    `;
}
function renderCustomerLoans(content) {
    const data = loans.filter(l => l.customerName === currentCustomer.name);
    content.innerHTML = `
        <h1>My Loans</h1>
        ${data.length ? data.map(l => `
            <div class="info-card">
                <p>${l.type}</p>
                <p>Amount: Rs. ${l.amount.toLocaleString()}</p>
                <p>Duration: ${l.duration} Years</p>
                <p>Status: ${l.status}</p>
                <p>Remaining: Rs. ${l.remainingAmount.toLocaleString()}</p>
            </div>
        `).join("") : "<p>No loans found.</p>"}
    `;
}
function renderCustomerSettings(content) {
    content.innerHTML = `
        <h1>Settings</h1>
        <p>Manage your account preferences and security.</p>
        <div class="customer-settings">
            <div class="customer-setting-card">
                <i class="fa-solid fa-user"></i>
                <h3>Profile</h3>
                <p>Update your personal information.</p>
            </div>
            <div class="customer-setting-card">
                <i class="fa-solid fa-shield-halved"></i>
                <h3>Security</h3>
                <p>Manage password and account security.</p>
            </div>
            <div class="customer-setting-card">
                <i class="fa-solid fa-bell"></i>
                <h3>Notifications</h3>
                <p>Manage your banking notifications.</p>
            </div>
            <div class="customer-setting-card">
                <i class="fa-solid fa-sliders"></i>
                <h3>Preferences</h3>
                <p>Manage your account preferences.</p>
            </div>
        </div>
    `;
}