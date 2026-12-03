const menuButton = document.querySelector('.menu-button')
const navigation = document.querySelector('.nav')
const navigationLinks = navigation.querySelectorAll('a')
const favoriteCounter = document.querySelector('.favorite-count')
const favoriteCount = favoriteCounter.querySelector('span')
const favoriteButtons = document.querySelectorAll('.product-favorite')
const newsletterForm = document.querySelector('#newsletter-form')
const newsletterSuccess = document.querySelector('.success-message')
document.querySelector('#year').textContent = new Date().getFullYear()

menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('nav-open')
    menuButton.classList.toggle('active', isOpen)
    menuButton.setAttribute('aria-expanded', String(isOpen))
})

navigationLinks.forEach((link) => {
    link.addEventListener('click', () =>{
        navigation.classList.remove('nav-open')
        menuButton.classList.remove('active')
        menuButton.setAttribute('aria-expanded', false)
    })
})

favoriteButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const productName = button.closest('.product-card').dataset.product
        const isSelected = button.classList.toggle('selected')
        const icon = button.querySelector('svg')

        icon.setAttribute('fill', isSelected ? 'currentColor' : 'none')
        button.setAttribute('aria-label', `${isSelected ? 'Remove' : 'Add'} ${productName} ${isSelected ? 'from' : 'to'} favorites`)
        
        const total = document.querySelectorAll('.product-favorite.selected').length
        favoriteCount.textContent = total
        favoriteCount.hidden = total === 0
        favoriteCounter.setAttribute('aria-label', `${total} favorite${total === 1 ? '' : 's'}`)
    })
})

document.querySelectorAll('.quick-add').forEach((button) => {
    button.addEventListener('click', () => {
        button.textContent = 'Added'
        button.classList.add('added')
        window.setTimeout(() => {
            button.textContent = 'Quick add'
            button.classList.remove('added')
        }, 1600)
    })
})

newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault()
    newsletterForm.hidden = true
    newsletterSuccess.hidden = false
})
