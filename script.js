let cart=[];
let total=0;


function addToCart(name,price){

cart.push({
name:name,
price:price
});

total+=price;

displayCart();

}



function displayCart(){

let data=document.getElementById("cart");

data.innerHTML="";


cart.forEach((item,index)=>{


data.innerHTML+=`

<tr>

<td>${item.name}</td>

<td>₹${item.price}</td>


<td>

<button class="delete"
onclick="removeItem(${index})">

Remove

</button>

</td>

</tr>


`;


});


document.getElementById("total").innerHTML=total;


}



function removeItem(index){

total-=cart[index].price;

cart.splice(index,1);

displayCart();

}



function buyNow(){

if(cart.length==0){

alert("Cart is empty");

}

else{

alert("Order placed successfully!");

cart=[];
total=0;

displayCart();

}

}