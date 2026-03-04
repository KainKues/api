'use strict'

let userCard = document.querySelector('.user');
let userInfo = document.querySelector('.user__info');
let loader = document.querySelector('.loader');
let input = document.querySelector('.find__input');


async function getUser() {
try{
    loader.style.display = "block";
    userCard.style.display = 'none';
    let idInput = input.value;
   
    const response = await fetch('https://json-placeholder.mock.beeceptor.com/users');
    const users = await response.json();
    let user = users.find(user => user.id == idInput);
    userInfo.innerHTML =
            `<li>Name:<span class="user__name">${user.name}</span></li>
            <li>Company:<span class="user__company">${user.company}</span></li>
            <li>Username:<span class="user__username">${user.username}</span></li>
            <li>Email:<span class="user__email">${user.email}</span></li>
    `

    loader.style.display = 'none';
    userCard.style.display = 'flex'
    input.value = '';
    
}
catch (err){
    alert('Пользователь не найден')
}}
