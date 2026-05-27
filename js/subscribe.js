const in_name = document.querySelector('#form-input-name') 
const in_mail = document.querySelector('#form-input-mail') 
const in_mess = document.querySelector('#form-input-message')
const btn = document.querySelector('.subscribe_form-btn') 

btn.addEventListener('click', function(){
    event.preventDefault()

    if (!in_name.value)
    {
        in_name.classList.add('required')
    }
    else if (!in_mail.value)
    {
        in_name.classList.remove('required')
        in_mail.classList.add('required')
    }
    else if (!in_mess.value)
    {
        in_name.classList.remove('required')
        in_mail.classList.remove('required')
        in_mess.classList.add('required')
    }
    else
    {
        in_name.classList.remove('required')
        in_mail.classList.remove('required')
        in_mess.classList.remove('required')
        console.log(
        `|---[System]---
        Новое сообщение от пользователя ${in_name.value}.
        Почта: ${in_mail.value}
        Текст сообщения: ${in_mess.value} 
        `)
    }
    
})