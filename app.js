// Examine the document object//

// console.dir(document);

// console.log(document.domain);
//console.log(document.URL);
//console.log(document.title);
//console.log(document.doctype);
//console.log(document.head);
//console.log(document.body);
//console.log(document.all);
//console.log(document.forms);
//console.log(document.links);
//console.log(document.images);

//Get element by ID//
// var headerTitle = document.getElementById("header-title");
// var header = document.getElementById("main-header");

// console.log(document.getElementById("header-title"));
// console.log(headerTitle);
// headerTitle.textContent = "Hello";
// headerTitle.innerText = "Goodbye";
// header.style.borderBottom = "solid 3px #000";

//Get element by class name//
// var items = document.getElementsByClassName("list-group-item");
// console.log(items);
// console.log(items[1]);
// items[1].textContent = "Hello 2";
// items[1].style.fontWeight = "bold";
// items[1].style.backgroundColor = "yellow";

// //Get element by tag name//
// var li = document.getElementsByTagName("li");
// console.log(li);
// console.log(li[1]);

// Query selector//
// var header = document.querySelector("#main-header");
// header.style.borderBottom = "solid 4px #ccc";

// var input = document.querySelector("input");
// input.value = "Hello World";

// var submit = document.querySelector('input[type="submit"]');
// submit.value = "SEND";

// var item = document.querySelector(".list-group-item");
// item.style.color = "red";

// var lastItem = document.querySelector(".list-group-item:last-child");
// lastItem.style.color = "blue";

// var secondItem = document.querySelector(".list-group-item:nth-child(2)");
// secondItem.style.color = "coral";

// Query selector all//
// var titles = document.querySelectorAll(".title");

// console.log(titles);
// titles[0].textContent = "Hello";

// var odd = document.querySelectorAll("li:nth-child(odd)");
// var even = document.querySelectorAll("li:nth-child(even)");

// for (var i = 0; i < odd.length; i++) {
// 	odd[i].style.backgroundColor = "#f4f4f4";
// 	even[i].style.backgroundColor = "#ccc";
// }

// Traversing the DOM//
//var itemList = document.querySelector("#items");

// parentNode
// console.log(itemList.parentNode);
// itemList.parentNode.style.backgroundColor = "#f4f4f4";
// console.log(itemList.parentNode.parentNode);

// childNodes
//console.log(itemList.childNodes);

// console.log(itemList.children);
// console.log(itemList.children[1]);
// itemList.children[1].style.backgroundColor = "yellow";

// firstChild
// console.log(itemList.firstChild);
// console.log(itemList.firstElementChild);
// itemList.firstElementChild.textContent = "Hello 4";

//nextSibling

// console.log(itemList.nextSibling);
// console.log(itemList.nextElementSibling);

// previousSibling
// console.log(itemList.previousSibling);
// console.log(itemList.previousElementSibling);
// itemList.previousElementSibling.style.color = "green";

// createElement
// var newDiv = document.createElement("div");

// console.log(newDiv);

// // Add class
// newDiv.className = "hello";

// // Add id
// newDiv.id = "hello1";

// // Add attr
// newDiv.setAttribute("title", "Hello Div");

// // Create text node
// var newDivText = document.createTextNode("Hello World");

// // Add text to div
// newDiv.appendChild(newDivText);

// var container = document.querySelector("header .container");
// var h1 = document.querySelector("header h1");

// container.insertBefore(newDiv, h1);

// newDiv.style.fontSize = "30px";

// function buttonClick(message) {
// 	//console.log(message);
// 	// console.log(message.target);
// 	// console.log(message.target.id);
// 	// console.log(message.target.className);
// 	// console.log(message.target.classList);
// 	// var output = document.getElementById("output");
// 	// output.innerHTML = "<h3>" + message.target.id + "</h3>";

// 	// console.log(message.type)
// 	//(console.log(message.clientX), console.log(message.clientY));
// 	// console.log(message.offsetX);
// 	console.log(message.shiftKey);
// }

// var button = document
// 	.getElementById("button")
// 	.addEventListener("click", buttonClick);

// var button = document.getElementById("button");
// var box = document.getElementById("box");
// //button.addEventListener("click", runEvent);
// // button.addEventListener("mousedown", runEvent);

// // box.addEventListener("mouseenter", runEvent);
// // //box.addEventListener("mouseleave", runEvent);
// // box.addEventListener("mouseover", runEvent);
// // //box.addEventListener("mouseout", runEvent);
// // box.addEventListener("mousemove", runEvent);

// var itemInput = document.querySelector('input[type="text"]');
// var form = document.querySelector("form");
// var select = document.querySelector("select");

// // itemInput.addEventListener("focus", runEvent);
// // itemInput.addEventListener("blur", runEvent);

// // itemInput.addEventListener("cut", runEvent);
// // itemInput.addEventListener("paste", runEvent);
// // itemInput.addEventListener("input", runEvent);
// // select.addEventListener("change", runEvent);

// form.addEventListener("submit", runEvent);

// function runEvent(e) {
// 	e.preventDefault();
// 	console.log("EVENT TYPE: " + e.type);

// 	// console.log(e.target.value);
// 	//document.getElementById("output").innerHTML ="<h3>" + e.target.value + "</h3>";
// 	//document.body.style.backgroundColor ="rgb(" + e.offsetX + ", " + e.offsetY + ", 40)";
// }
var form = document.getElementById("addForm");
var itemList = document.getElementById("items");
var filter = document.getElementById("filter");

// Form submit event
form.addEventListener("submit", addItem);
// Delete event
itemList.addEventListener("click", removeItem);
// Filter event
filter.addEventListener("keyup", filterItems);

// Add item
function addItem(e) {
	e.preventDefault();

	// Get input value
	var newItem = document.getElementById("item").value;

	// Create new li element
	var li = document.createElement("li");
	// Add class
	li.className = "list-group-item";
	// Add text node with input value
	li.appendChild(document.createTextNode(newItem));

	// Create del button element
	var deleteBtn = document.createElement("button");

	// Add classes to del button
	deleteBtn.className = "btn btn-danger btn-sm float-right delete";

	// Append text node
	deleteBtn.appendChild(document.createTextNode("X"));

	// Append button to li
	li.appendChild(deleteBtn);

	// Append li to list
	itemList.appendChild(li);
}

// Remove item
function removeItem(e) {
	if (e.target.classList.contains("delete")) {
		if (confirm("Are You Sure?")) {
			var li = e.target.parentElement;
			itemList.removeChild(li);
		}
	}
}

// Filter Items
function filterItems(e) {
	// convert text to lowercase
	var text = e.target.value.toLowerCase();
	// Get lis
	var items = itemList.getElementsByTagName("li");
	// Convert to an array
	Array.from(items).forEach(function (item) {
		var itemName = item.firstChild.textContent;
		if (itemName.toLowerCase().indexOf(text) != -1) {
			item.style.display = "block";
		} else {
			item.style.display = "none";
		}
	});
}
