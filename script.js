// Sample dog data
const dogs = [
    {
        id: 1,
        name: "Bella",
        breed: "Golden Retriever",
        age: "2 years",
        size: "Medium",
        description: "Bella is a sweet and playful pup who loves cuddles and fetch! She's great with kids and other dogs.",
        image: "https://source.unsplash.com/800x800/?golden-retriever-dog",
        tags: ["friendly", "playful"],
        category: "adult"
    },
    {
        id: 2,
        name: "Max",
        breed: "Beagle",
        age: "1 year",
        size: "Small",
        description: "Max is an energetic and curious little guy who loves exploring. Perfect for active families!",
        image: "https://source.unsplash.com/800x800/?beagle-dog",
        tags: ["energetic", "playful"],
        category: "puppy"
    },
    {
        id: 3,
        name: "Luna",
        breed: "Border Collie",
        age: "3 years",
        size: "Medium",
        description: "Luna is super smart and loves learning new tricks. She's looking for an active owner!",
        image: "https://source.unsplash.com/800x800/?border-collie-dog",
        tags: ["energetic", "friendly"],
        category: "adult"
    },
    {
        id: 4,
        name: "Charlie",
        breed: "French Bulldog",
        age: "4 months",
        size: "Small",
        description: "Charlie is an adorable puppy who loves attention and naps. He's perfect for apartment living!",
        image: "https://source.unsplash.com/800x800/?french-bulldog-dog",
        tags: ["friendly", "calm"],
        category: "puppy"
    },
    {
        id: 5,
        name: "Daisy",
        breed: "Dachshund",
        age: "5 years",
        size: "Small",
        description: "Daisy is a gentle and loving senior dog who enjoys quiet walks and cozy naps.",
        image: "https://source.unsplash.com/800x800/?dachshund-dog",
        tags: ["calm", "friendly"],
        category: "senior"
    },
    {
        id: 6,
        name: "Rocky",
        breed: "German Shepherd",
        age: "3 years",
        size: "Large",
        description: "Rocky is a loyal and protective companion. He's well-trained and great with families.",
        image: "https://source.unsplash.com/800x800/?german-shepherd-dog",
        tags: ["friendly", "energetic"],
        category: "adult"
    },
    {
        id: 7,
        name: "Milo",
        breed: "Shih Tzu",
        age: "6 months",
        size: "Small",
        description: "Milo is a fluffy little bundle of joy who loves to play and cuddle. He's full of personality!",
        image: "https://source.unsplash.com/800x800/?shih-tzu-dog",
        tags: ["playful", "friendly"],
        category: "puppy"
    },
    {
        id: 8,
        name: "Sophie",
        breed: "Labrador Retriever",
        age: "7 years",
        size: "Large",
        description: "Sophie is a calm and gentle senior who loves leisurely walks and belly rubs.",
        image: "https://source.unsplash.com/800x800/?labrador-retriever-dog",
        tags: ["calm", "friendly"],
        category: "senior"
    },
    {
        id: 9,
        name: "Buddy",
        breed: "Corgi",
        age: "2 years",
        size: "Small",
        description: "Buddy is a happy-go-lucky pup with a big personality. He loves treats and adventures!",
        image: "https://source.unsplash.com/800x800/?corgi-dog",
        tags: ["playful", "energetic"],
        category: "adult"
    }
];

// DOM Elements
const dogsContainer = document.getElementById('dogsContainer');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('dogModal');
const closeModal = document.querySelector('.close-modal');

let currentFilter = 'all';

// Mapping of human-readable breeds to Dog CEO API breed paths
const breedToDogCeoPath = {
    'Golden Retriever': 'retriever/golden',
    'Beagle': 'beagle',
    'Border Collie': 'collie/border',
    'French Bulldog': 'bulldog/french',
    'Dachshund': 'dachshund',
    'German Shepherd': 'germanshepherd',
    'Shih Tzu': 'shihtzu',
    'Labrador Retriever': 'labrador',
    'Corgi': 'corgi/cardigan'
};

// Fallback static images by breed (direct Unsplash image URLs)
const fallbackImagesByBreed = {
    'Golden Retriever': 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=1200&h=800&fit=crop&auto=format',
    'Beagle': 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=1200&h=800&fit=crop&auto=format',
    'Border Collie': 'https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=1200&h=800&fit=crop&auto=format',
    'French Bulldog': 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=1200&h=800&fit=crop&auto=format',
    'Dachshund': 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1200&h=800&fit=crop&auto=format',
    'German Shepherd': 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=1200&h=800&fit=crop&auto=format',
    'Shih Tzu': 'https://images.unsplash.com/photo-1551717743-49959800b1f6?w=1200&h=800&fit=crop&auto=format',
    'Labrador Retriever': 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1200&h=800&fit=crop&auto=format',
    'Corgi': 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=1200&h=800&fit=crop&auto=format'
};

function getFallbackImageForBreed(breed) {
    return fallbackImagesByBreed[breed] || 'https://placehold.co/1200x800?text=Adopt+Me+%F0%9F%90%BE';
}

async function fetchBreedImageFor(breed) {
    const path = breedToDogCeoPath[breed];
    if (!path) {
        return getFallbackImageForBreed(breed);
    }
    const apiUrl = `https://dog.ceo/api/breed/${path}/images/random`;
    try {
        const res = await fetch(apiUrl, { cache: 'no-store' });
        if (!res.ok) {
            return getFallbackImageForBreed(breed);
        }
        const data = await res.json();
        if (data && data.status === 'success' && data.message) {
            return data.message;
        }
        return getFallbackImageForBreed(breed);
    } catch (e) {
        return getFallbackImageForBreed(breed);
    }
}

async function loadDogImages() {
    const loaders = dogs.map(async (dog) => {
        const url = await fetchBreedImageFor(dog.breed);
        dog.image = url;
    });
    await Promise.allSettled(loaders);
}

async function initImagesAndRender() {
    dogsContainer.innerHTML = '<div class="loading">Loading adorable pups… 🐾</div>';
    await loadDogImages();
    renderDogs(dogs);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initImagesAndRender();
    setupEventListeners();
});

// Render dogs
function renderDogs(dogsToRender) {
    dogsContainer.innerHTML = '';
    
    dogsToRender.forEach((dog, index) => {
        const dogCard = createDogCard(dog, index);
        dogsContainer.appendChild(dogCard);
    });
}

// Create dog card
function createDogCard(dog, index) {
    const card = document.createElement('div');
    card.className = 'dog-card';
    card.style.animationDelay = `${index * 0.1}s`;
    
    const tagsHTML = dog.tags.map(tag => 
        `<span class="tag ${tag}">${tag.charAt(0).toUpperCase() + tag.slice(1)}</span>`
    ).join('');
    
    card.innerHTML = `
        <img src="${dog.image}" alt="${dog.name}" class="dog-image">
        <div class="dog-info">
            <h3 class="dog-name">${dog.name}</h3>
            <p class="dog-breed">${dog.breed}</p>
            <div class="dog-details">
                <span class="dog-detail">🎂 ${dog.age}</span>
                <span class="dog-detail">📏 ${dog.size}</span>
            </div>
            <p class="dog-description">${dog.description}</p>
            <div class="dog-tags">
                ${tagsHTML}
            </div>
        </div>
    `;
    
    const imgEl = card.querySelector('.dog-image');
    imgEl.loading = 'lazy';
    imgEl.onerror = () => {
        imgEl.src = getFallbackImageForBreed(dog.breed);
    };

    card.addEventListener('click', () => openModal(dog));
    return card;
}

// Open modal
function openModal(dog) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    const modalImage = document.getElementById('modalImage');
    const modalName = document.getElementById('modalName');
    const modalBreed = document.getElementById('modalBreed');
    const modalAge = document.getElementById('modalAge');
    const modalSize = document.getElementById('modalSize');
    const modalDescription = document.getElementById('modalDescription');
    const modalTags = document.querySelector('.modal-tags');
    
    modalImage.src = dog.image;
    modalImage.onerror = () => {
        modalImage.src = getFallbackImageForBreed(dog.breed);
    };
    modalName.textContent = dog.name;
    modalBreed.textContent = dog.breed;
    modalAge.textContent = `Age: ${dog.age}`;
    modalSize.textContent = `Size: ${dog.size}`;
    modalDescription.textContent = dog.description;
    
    modalTags.innerHTML = dog.tags.map(tag => 
        `<span class="tag ${tag}">${tag.charAt(0).toUpperCase() + tag.slice(1)}</span>`
    ).join('');
}

// Close modal
function closeModalFunc() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        filterDogs();
    });
    
    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            filterDogs();
        });
    });
    
    // Close modal
    closeModal.addEventListener('click', closeModalFunc);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunc();
        }
    });
    
    // Adopt button
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('adopt-btn')) {
            const dogName = document.getElementById('modalName').textContent;
            alert(`🐾 Thank you for your interest in adopting ${dogName}! Please contact us at adopt@pawsome.com to complete the adoption process. 🐕`);
            closeModalFunc();
        }
    });
    
    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModalFunc();
        }
    });
}

// Filter dogs
function filterDogs() {
    const searchTerm = searchInput.value.toLowerCase();
    
    let filteredDogs = dogs.filter(dog => {
        const matchesSearch = 
            dog.name.toLowerCase().includes(searchTerm) ||
            dog.breed.toLowerCase().includes(searchTerm) ||
            dog.age.toLowerCase().includes(searchTerm);
        
        const matchesFilter = currentFilter === 'all' || dog.category === currentFilter;
        
        return matchesSearch && matchesFilter;
    });
    
    renderDogs(filteredDogs);
}

// Add some interactive hover effects
document.addEventListener('DOMContentLoaded', () => {
    // Add subtle animations to cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    setTimeout(() => {
        document.querySelectorAll('.dog-card').forEach(card => {
            observer.observe(card);
        });
    }, 100);
});

