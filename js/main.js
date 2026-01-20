document.addEventListener('DOMContentLoaded', () => {
  

  const menuList = document.getElementById('menu-list');
  
  const API_URL = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood';

  async function fetchMenu() {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      
      
      const meals = data.meals.slice(0, 8); 

      
      menuList.innerHTML = '';

      meals.forEach(meal => {
        
        const card = document.createElement('div');
        card.classList.add('menu-card');

        card.innerHTML = `
          <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
          <h3>${meal.strMeal}</h3>
          <p>Delicious seafood dish prepared with premium ingredients.</p>
        `;
        
        
        menuList.appendChild(card);
      });

    } catch (error) {
      console.error('Error fetching menu:', error);
      menuList.innerHTML = '<p style="color:red;">Failed to load menu data.</p>';
    }
  }

  
  fetchMenu();

  const form = document.getElementById('reservation-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const passInput = document.getElementById('password');
  const togglePass = document.getElementById('togglePassword');
  const formError = document.getElementById('form-error');

  
  togglePass.addEventListener('click', () => {
    
    const type = passInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passInput.setAttribute('type', type);
    
    togglePass.textContent = type === 'password' ? 'Show' : 'Hide';
  });

  
  form.addEventListener('submit', (e) => {
    e.preventDefault(); 
    let messages = [];

    
    if (nameInput.value.trim() === '') {
      messages.push('Name is required');
    }

    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value)) {
      messages.push('Enter a valid email');
    }

    
    if (passInput.value.length < 6) {
      messages.push('Password must be 6+ chars');
    }

    
    if (messages.length > 0) {
      formError.innerText = messages.join(', ');
      formError.style.color = '#ff6b6b'; 
    } else {
      formError.innerText = 'Reservation Sent Successfully!';
      formError.style.color = '#4caf50'; 
      form.reset();
    }
  });

 
  const cookieBanner = document.getElementById('cookie-banner');
  const acceptBtn = document.getElementById('accept-cookies');

  
  if (!localStorage.getItem('cookiesAccepted')) {
    
    setTimeout(() => {
      cookieBanner.classList.add('show');
    }, 2000);
  }

  acceptBtn.addEventListener('click', () => {
    
    localStorage.setItem('cookiesAccepted', 'true');
    
    cookieBanner.classList.remove('show');
  });


  
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.backgroundColor = '#000'; 
    } else {
      header.style.backgroundColor = '#1a1a1a'; 
    }
  });

  
  const burger = document.querySelector('.burger');
  const navLinks = document.querySelector('.nav-links');

  burger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
    burger.classList.toggle('toggle');
  });

});