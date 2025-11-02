const panels = document.querySelectorAll('.panel') //Selects all the panels

panels.forEach((panel) => {
    panel.addEventListener('click', () => {
        removeActiveClasses()
        panel.classList.add('active') //Adds 'active' to the 'panel'
    })
})

function removeActiveClasses() {
    panels.forEach(panel => {
        panel.classList.remove('active')
    })
}