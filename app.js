//console.log("Hello");
// class Custommer {
//     name;
//     age;

//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }
// }

// let customer = new Custommer("John Doe", 30);
// console.log(customer);

//Because of JS variables data type dynamic we can create class without class name

/*let curstomer2 = {
    name:"Jane Doe",
     age:25,
     item : [{id : 1, name : "apple", varient : [{id : 1, name : "Red Apple"},{id : 2, name : "Green Apple"}]}, "banana"],
     father : {namne:"devid", age: 50}
    
};


console.log(curstomer2.age);
console.log(curstomer2.item[0].varient[1].name);
console.log(curstomer2.father.age);*/

//console.log(document);

let heading = document.getElementById("main");

//heading.innerText="W W N";

/*let number = 0;

        function plusHeading(){
            heading.innerText="W W N"+(++number); 
        }

         function minezHeading(){
            heading.innerText="W W N"+(--number);
        }*/
// function resetHeading(){
//     let txtInput=document.getElementById("inputText");
//     heading.innerText=inputText.value;
// }


/*let NUm1=document.getElementById("inputNum1");
let NUm2=document.getElementById("inputNum2");


function btnAddonAction(){
heading.innerText=(+NUm1.value)+(+NUm2.value);
}

function btnSubtractonAction(){
heading.innerText=(+NUm1.value)-(+NUm2.value);
}
function btnDevidonAction(){
heading.innerText=(+NUm1.value)/(+NUm2.value);
}
function btnMultionAction(){
heading.innerText=(+NUm1.value)*(+NUm2.value);
}


console.log(heading);
console.log(heading.textContent);*/
/*let customerList = [];

function btnAddCustomerOnAction() {
    let txtId = document.getElementById("txtId").value;
    let txtName = document.getElementById("txtName").value;
    let txtAddress = document.getElementById("txtAddress").value;
    let txtNumber = document.getElementById("txtNumber").value;
    let txtEmail = document.getElementById("txtEmail").value;


    let customer = {
        name: txtName,
        id: txtId,
        address: txtAddress,
        phone: txtNumber,
        email: txtEmail
    }
    customerList.push(customer);
    console.log(customerList);

    btnShowCustomerOnAction();
}




function btnShowCustomerOnAction() {
    let tblCustomers = document.getElementById("tblCustomers");
    let body = "";

    for (let index = 0; index < customerList.length; index++) {
        const customer = customerList[index];
        body += `<tr>
                <td>${customerList[index].id}</td>
                <td>${customerList[index].name}</td>
                <td>${customerList[index].phone}</td>
                <td>${customerList[index].address}</td>
                <td>${customerList[index].email}</td>
            </tr>`;
    }

    tblCustomers.innerHTML = body;
}*/

let orders =[];

function btnAddOnAction() {
    let txtOrderId = document.getElementById("inputOrderId").value;
    let txtCustomerId = document.getElementById("inputCustomerId").value;
    let txtCustomerName = document.getElementById("inputCustomerName").value;
    let txtOrderDate = document.getElementById("inputDate").value;
    let txtTotal = document.getElementById("inputTotal").value;


    let order = {
        orderId : txtOrderId,
        customerId : txtCustomerId,
        customerName : txtCustomerName,
        orderDate : txtOrderDate,
        Total : txtTotal
    }

    orders.push(order);
    console.log(orders);

    let tblOrders = document.getElementById("tblOrders")
    let body = ""

    for (let index = 0; index < orders.length; index++) {
        const order = orders[index];
        body += `<tr>
            <td>${orders[index].orderId}</td>
            <td>${orders[index].customerId}</td>
            <td>${orders[index].customerName}</td>
            <td>${orders[index].orderDate}</td>
            <td>${orders[index].Total}</td>
        </tr>`
        
    }

    tblOrders.innerHTML = body;
}



// let order2 = {
//     orderId : "o0002",
//     customerId : "c0002",
//     orderDate : "2024-06-11",
//     Total : 30000.0
// }











