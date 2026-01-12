// ÉTAPE 1: Sélectionner tous les éléments du DOM

// Sélectionner tous les boutons plus
const btnPlus = document.querySelectorAll('.fa-plus-circle');
console
// Sélectionner tous les boutons moins
const btnMinus = document.querySelectorAll('.fa-minus-circle');

// Sélectionner tous les boutons trash (supprimer)
const btnTrash = document.querySelectorAll('.fa-trash-alt');

// Sélectionner tous les boutons heart (favori)
const btnHeart = document.querySelectorAll('.fa-heart');

// Sélectionner tous les spans de quantité
const quantities = document.querySelectorAll('.quantity');

// Sélectionner le span du total
const totalPrice = document.querySelector('.total');

// Sélectionner toutes les cartes produits
const cards = document.querySelectorAll('.card');

// Sélectionner tous les prix unitaires
const unitPrices = document.querySelectorAll('.unit-price');

// ========================================
// ÉTAPE 3: Calculer le prix total
// ========================================


function calculateTotal() {
  let total = 0;
   
 
  quantities.forEach((qty, i) => {
    
    let price = parseInt(unitPrices[i].textContent);
    console.log('Price:', price);
    
    total += price * parseInt(qty.textContent);
  });
  
  
  totalPrice.textContent = total + ' $';
  console.log('Total:', total);
}


calculateTotal();

// ========================================
// ÉTAPE 2: Augmenter/Diminuer la quantité
// ========================================

// Boutons PLUS
btnPlus.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    quantities[i].textContent++;
    calculateTotal();
  });
});

// Boutons MOINS
btnMinus.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    if (quantities[i].textContent > 0) {
      quantities[i].textContent--;
      calculateTotal();
    }
  });
});

// ========================================
// ÉTAPE 4: Supprimer un produit
// ========================================


btnTrash.forEach((btn, i) => {
  btn.addEventListener('click', () => {
   
    let card = cards[i];
    card.remove();
    console.log(`Produit ${i + 1} supprimé`);
    calculateTotal();
  });
});


// ========================================
// ÉTAPE 5: Ajouter/Retirer des favoris
// ========================================

btnHeart.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('liked');
    console.log(`Favoris togglé pour produit ${i + 1}`);
  });
});