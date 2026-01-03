
document.addEventListener("DOMContentLoaded", function () {

    var userName = prompt("Please Enter your Name");

    var messageInp = document.getElementById("messageInp");

    var groupNameInput = document.getElementById("groupNameInp");

    var messageToGroupInput = document.getElementById("messageToGroupInp");

    messageInp.focus();

    // Hub Connection

    var proxyConnection = new signalR.HubConnectionBuilder().withUrl("/chat").build();

    proxyConnection.start().then(function () {

        // Individual

        document.getElementById("sendMessageBtn").addEventListener('click', function (e) {

            e.preventDefault();

            proxyConnection.invoke("SendMessage", userName, messageInp.value);
        })

        // New Member Join

        document.getElementById("joinGroupBtn").addEventListener('click', function (e) {

            e.preventDefault();

            proxyConnection.invoke("JoinGroup", groupNameInput.value, userName);
        })


        // Send Message To Group

        document.getElementById("sendMessageToGroupBtn").addEventListener('click', function (e) {

            e.preventDefault();

            proxyConnection.invoke("SendMessageToGroup",groupNameInput.value, userName, messageToGroupInput.value);
        })
           
  
    }).catch(function (error) {
        console.log(error);
    })


    // Recieve Message

    proxyConnection.on("RecieveMessage", function (userName, message) {

        var listItems = document.createElement('li');

        listItems.innerHTML = `<strong> ${userName}: </strong> ${message}`

        document.getElementById("conversation").appendChild(listItems);
    })


    // New Member Join

    proxyConnection.on("NewMemberJoin", function (userName, groupName) {

        var listItems = document.createElement('li');

        listItems.innerHTML = `<strong> ${userName} has joined ${groupName} </strong >`

        document.getElementById("groupConversationUL").appendChild(listItems);
    })


    // Recieve Message From Group 

    proxyConnection.on("RecieveMessageFromGroup", function (sender, message) {

        var listItems = document.createElement('li');

        listItems.innerHTML = `<strong> ${sender}: </strong> ${message}`

        document.getElementById("groupConversationUL").appendChild(listItems);
    })
})