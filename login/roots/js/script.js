// Grid/List View Toggle Logic
const btnGrid = document.getElementById('btnGrid');
const btnList = document.getElementById('btnList');
const cardContainer = document.getElementById('cardContainer');

btnGrid.addEventListener('click', () => {
    btnGrid.classList.add('active');
    btnList.classList.remove('active');
    cardContainer.classList.remove('list-view');
    cardContainer.classList.add('grid-view');
});

btnList.addEventListener('click', () => {
    btnList.classList.add('active');
    btnGrid.classList.remove('active');
    cardContainer.classList.remove('grid-view');
    cardContainer.classList.add('list-view');
});

// Toggle Switch Logic (Disponível Agora)
const toggleSwitch = document.querySelector('.toggle-bg');
const toggleKnob = document.querySelector('.toggle-knob');
let isToggled = false;
toggleSwitch.addEventListener('click', () => {
    isToggled = !isToggled;
    if (isToggled) {
        toggleSwitch.style.background = 'var(--success)';
        toggleKnob.style.left = '22px';
    } else {
        toggleSwitch.style.background = 'rgba(255,255,255,0.3)';
        toggleKnob.style.left = '3px';
    }
});

// Sidebar logic
const openSidebar = document.getElementById('openSidebar');
const closeSidebar = document.getElementById('closeSidebar');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

function toggleSidebar() {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('show');
    document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : 'auto';
}

openSidebar.addEventListener('click', toggleSidebar);
closeSidebar.addEventListener('click', toggleSidebar);
overlay.addEventListener('click', toggleSidebar);

// Slot Selection logic (Enables 'Agendar' button)
const slots = document.querySelectorAll('.slot:not(.empty)');
slots.forEach(slot => {
    slot.addEventListener('click', function() {
        const parentCal = this.closest('.calendar-section');
        
        // Remove active styling from all slots in this calendar
        parentCal.querySelectorAll('.slot').forEach(s => {
            s.style.background = 'var(--white)';
            s.style.color = 'var(--text-dark)';
        });
        
        // Add active styling to clicked slot
        this.style.background = 'var(--primary)';
        this.style.color = 'var(--white)';
        
        // Enable button
        const btn = parentCal.querySelector('.btn-agendar');
        btn.style.background = 'var(--success)';
        btn.style.cursor = 'pointer';
    });
});