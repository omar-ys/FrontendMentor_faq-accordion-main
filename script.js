const question = document.querySelectorAll('.question')

question.forEach(q => {
    q.addEventListener('click', () => {
        const icon = q.querySelector('img')
        const answer = q.nextElementSibling

        const isOpen = answer.classList.toggle('display-block')

        icon.src = isOpen 
            ? 'assets/images/icon-minus.svg' 
            : 'assets/images/icon-plus.svg'
    })
})

