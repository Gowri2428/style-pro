const form = document.getElementById("fashionForm");
const resultBox = document.getElementById("resultBox");
const resultPre = document.getElementById("result");
const imageGallery = document.getElementById("imageGallery");
const spinner = document.getElementById("spinner");
const generateBtn = document.getElementById("generateBtn");
let lastPreferences = null;

// Product data for AI shopping suggestions
const productDatabase = {
    Men: {
        Party: {
            red: [
                { title: 'Red Velvet Blazer', price: '$89.99', desc: 'Elegant formal wear', emoji: '🧥', tag: 'Premium' },
                { title: 'Crimson Dress Shirt', price: '$49.99', desc: 'Cotton blend comfort', emoji: '👔', tag: 'Classic' },
                { title: 'Black & Red Tie', price: '$24.99', desc: 'Silk finish', emoji: '🎀', tag: 'Accessory' },
                { title: 'Red Pocket Square', price: '$15.99', desc: 'Style accent', emoji: '✨', tag: 'Detail' }
            ],
            navy: [
                { title: 'Navy Formal Suit', price: '$199.99', desc: 'Perfect fit ensemble', emoji: '🤵', tag: 'Luxury' },
                { title: 'White Dress Shirt', price: '$59.99', desc: 'Premium cotton', emoji: '👕', tag: 'Classic' },
                { title: 'Navy Pocket Watch', price: '$79.99', desc: 'Elegant accessory', emoji: '⌚', tag: 'Premium' },
                { title: 'Black Patent Shoes', price: '$129.99', desc: 'Formal footwear', emoji: '👞', tag: 'Luxury' }
            ]
        },
        Office: {
            navy: [
                { title: 'Navy Business Suit', price: '$179.99', desc: 'Professional look', emoji: '🤵', tag: 'Premium' },
                { title: 'Light Blue Shirt', price: '$44.99', desc: 'Day-wear essential', emoji: '👔', tag: 'Casual' },
                { title: 'Navy Blazer', price: '$119.99', desc: 'Versatile piece', emoji: '🧥', tag: 'Staple' },
                { title: 'Brown Leather Belt', price: '$49.99', desc: 'Professional accent', emoji: '⭐', tag: 'Classic' }
            ],
            white: [
                { title: 'White Formal Shirt', price: '$54.99', desc: 'Crisp & clean', emoji: '👕', tag: 'Essential' },
                { title: 'Light Grey Blazer', price: '$139.99', desc: 'Modern professional', emoji: '🧥', tag: 'Premium' },
                { title: 'White Pocket Square', price: '$18.99', desc: 'Polish your look', emoji: '✨', tag: 'Accessory' },
                { title: 'Oxford Shoes', price: '$99.99', desc: 'Timeless classic', emoji: '👞', tag: 'Premium' }
            ]
        }
    },
    Female: {
        Party: {
            red: [
                { title: 'Red Sequin Dress', price: '$129.99', desc: 'Show-stopping gown', emoji: '👗', tag: 'Glamour' },
                { title: 'Crimson Heels', price: '$99.99', desc: 'Elegant footwear', emoji: '👠', tag: 'Premium' },
                { title: 'Red Clutch Bag', price: '$79.99', desc: 'Perfect companion', emoji: '👜', tag: 'Accessory' },
                { title: 'Diamond Earrings', price: '$149.99', desc: 'Sparkling jewelry', emoji: '✨', tag: 'Luxury' }
            ],
            pink: [
                { title: 'Pink Evening Gown', price: '$159.99', desc: 'Sophisticated style', emoji: '👗', tag: 'Luxury' },
                { title: 'Blush Pink Heels', price: '$89.99', desc: 'Comfortable elegance', emoji: '👠', tag: 'Premium' },
                { title: 'Pearl Necklace', price: '$99.99', desc: 'Classic jewelry', emoji: '💎', tag: 'Premium' },
                { title: 'Pink Silk Shawl', price: '$59.99', desc: 'Luxurious wrap', emoji: '✨', tag: 'Elegant' }
            ]
        },
        Casual: {
            pink: [
                { title: 'Pink Denim Jacket', price: '$69.99', desc: 'Casual chic', emoji: '🧥', tag: 'Trendy' },
                { title: 'White Sneakers', price: '$79.99', desc: 'Comfortable style', emoji: '👟', tag: 'Classic' },
                { title: 'Pink Baseball Cap', price: '$34.99', desc: 'Fun accessory', emoji: '🧢', tag: 'Casual' },
                { title: 'Crossbody Bag', price: '$64.99', desc: 'On-the-go ready', emoji: '👝', tag: 'Practical' }
            ]
        }
    }
};

// Generate AI product images
function generateProductImage(emoji) {
    const colors = ['#ff1744', '#ff5e78', '#ff9a9e', '#ff69b4', '#ff105e'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cdefs%3E%3ClinearGradient id='grad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:${encodeURIComponent(randomColor)};stop-opacity:0.8'/%3E%3Cstop offset='100%25' style='stop-color:%23ff105e;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='200' height='200' fill='url(%23grad)'/%3E%3Ctext x='50%25' y='50%25' font-size='80' text-anchor='middle' dominant-baseline='central'%3E${emoji}%3C/text%3E%3C/svg%3E`;
}

// Create product image card
function createProductImageCard(product, index) {
    const card = document.createElement('div');
    card.className = 'product-image-card';
    card.style.animationDelay = `${index * 0.08}s`;
    
    const imageContainer = document.createElement('div');
    imageContainer.className = 'product-image-container';
    
    const img = document.createElement('img');
    img.className = 'product-image';
    img.src = generateProductImage(product.emoji);
    img.alt = product.title;
    
    imageContainer.appendChild(img);
    
    const info = document.createElement('div');
    info.className = 'product-info';
    
    const title = document.createElement('div');
    title.className = 'product-title';
    title.textContent = product.title;
    
    const price = document.createElement('div');
    price.className = 'product-price';
    price.textContent = product.price;
    
    const desc = document.createElement('div');
    desc.className = 'product-desc';
    desc.textContent = product.desc;
    
    const tag = document.createElement('span');
    tag.className = 'product-tag';
    tag.textContent = product.tag;
    
    info.appendChild(title);
    info.appendChild(price);
    info.appendChild(desc);
    info.appendChild(tag);
    
    card.appendChild(imageContainer);
    card.appendChild(info);
    
    return card;
}

// Display AI shopping suggestions with images
function collectPreferences() {
    const gender = document.getElementById("gender").value.trim();
    const occasion = document.getElementById("occasion").value.trim();
    const color = document.getElementById("color").value.trim();
    const budget = document.getElementById("budget").value.trim();
    const size = document.getElementById("size") ? document.getElementById("size").value : '';
    const material = document.getElementById("material") ? document.getElementById("material").value : '';
    const style = document.getElementById("style") ? document.getElementById("style").value : '';
    const sustainableOnly = !!document.getElementById("sustainableOnly") && document.getElementById("sustainableOnly").checked;
    const discountItems = !!document.getElementById("discountItems") && document.getElementById("discountItems").checked;
    const newArrivals = !!document.getElementById("newArrivals") && document.getElementById("newArrivals").checked;

    return { gender, occasion, color, budget, size, material, style, sustainableOnly, discountItems, newArrivals };
}

function showPreferenceSummary(pref) {
    const container = document.getElementById('preferenceSummary');
    if (!container) return;
    container.innerHTML = '';
    const entries = [
        ['Gender', pref.gender],
        ['Occasion', pref.occasion],
        ['Color', pref.color],
        ['Budget', pref.budget],
        ['Size', pref.size || 'Any'],
        ['Material', pref.material || 'Any'],
        ['Style', pref.style || 'Any'],
        ['Sustainable', pref.sustainableOnly ? 'Yes' : 'No'],
        ['Discounts', pref.discountItems ? 'Yes' : 'No'],
        ['New', pref.newArrivals ? 'Yes' : 'No']
    ];

    entries.forEach(([k, v]) => {
        const pill = document.createElement('div');
        pill.className = 'preference-pill';
        pill.textContent = `${k}: ${v}`;
        container.appendChild(pill);
    });
}

function downloadPreferences(pref) {
    if (!pref) return;
    const blob = new Blob([JSON.stringify(pref, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'style-preferences.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
}

function displayAIShoppingResults(pref) {
    // Accepts preference object
    lastPreferences = pref;
    imageGallery.innerHTML = '';
    resultPre.innerHTML = '';
    showPreferenceSummary(pref);

    const genderKey = pref.gender ? pref.gender.charAt(0).toUpperCase() + pref.gender.slice(1) : '';
    const occasionKey = pref.occasion ? pref.occasion.charAt(0).toUpperCase() + pref.occasion.slice(1) : '';
    const colorKey = pref.color ? pref.color.toLowerCase() : '';

    // Get products from database
    let products = [];
    if (productDatabase[genderKey] && productDatabase[genderKey][occasionKey]) {
        const options = productDatabase[genderKey][occasionKey];
        if (colorKey && options[colorKey]) products = options[colorKey];
        else {
            const firstColor = Object.keys(options)[0];
            products = options[firstColor] || [];
        }
    }

    // Display product images
    if (products.length > 0) {
        products.forEach((product, idx) => {
            const card = createProductImageCard(product, idx);
            imageGallery.appendChild(card);
        });
    }

    // Display text recommendations
    const recommendation = document.createElement('div');
    recommendation.className = 'ai-recommendation';
    recommendation.innerHTML = `
        <h3 style="color: #ff1744; text-align: center; margin: 20px 0;">Your Personal AI Styling Guide</h3>
        <p style="text-align: center; color: #666; line-height: 1.8;">
            Based on your preferences for <strong>${pref.gender}</strong> for <strong>${pref.occasion}</strong> in <strong>${pref.color}</strong>,
            here are curated options matching your style and budget.
        </p>
    `;
    resultPre.appendChild(recommendation);

    resultBox.classList.remove('hidden');
    spinner.classList.add('hidden');
    generateBtn.disabled = false;
}

function renderOptionsArray(options) {
    // options: array of strings (each string may contain \n-separated lines)
    resultPre.innerHTML = '';
    imageGallery.innerHTML = '';
    options.forEach((opt, idx) => {
        const card = document.createElement('div');
        card.className = 'option-card';
        const title = document.createElement('h5');
        // opt may be object {title, bullets, meta} or a plain string
        if (typeof opt === 'object') {
            title.innerText = opt.title || `Option ${idx+1}`;
            const ul = document.createElement('ul');
            (opt.bullets || []).forEach(b => { const li = document.createElement('li'); li.innerText = b; ul.appendChild(li); });
            const meta = document.createElement('div'); meta.className = 'option-meta'; meta.innerText = opt.meta || '';
            card.appendChild(title);
            card.appendChild(ul);
            card.appendChild(meta);
        } else {
            title.innerText = `Option ${idx+1}`;
            const content = document.createElement('div');
            // convert lines into <ul>/<li> where possible
            const lines = opt.split('\n').map(l => l.trim()).filter(l => l.length);
            if (lines.length) {
                const first = lines[0];
                if (!first.startsWith('-')) {
                    const h = document.createElement('strong');
                    h.innerText = first;
                    content.appendChild(h);
                }
            }
            const ul = document.createElement('ul');
            lines.forEach((ln) => { if (ln === lines[0] && !ln.startsWith('-')) return; const li = document.createElement('li'); li.innerText = ln.replace(/^[-–]\s*/, ''); ul.appendChild(li); });
            card.appendChild(title);
            card.appendChild(content);
            card.appendChild(ul);
        }
        resultPre.appendChild(card);
    });
    resultBox.classList.remove('hidden');
    spinner.classList.add('hidden');
    generateBtn.disabled = false;
}

function showResult(text) {
    // fallback for plain text
    resultPre.innerText = text;
    resultBox.classList.remove("hidden");
    spinner.classList.add("hidden");
    generateBtn.disabled = false;
}

function showError(text) {
    showResult(text);
}

function showSpinner(on) {
    spinner.classList.toggle("hidden", !on);
    resultBox.classList.toggle("hidden", on);
    generateBtn.disabled = on;
}

form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const gender = document.getElementById("gender").value.trim();
    const occasion = document.getElementById("occasion").value.trim();
    const color = document.getElementById("color").value.trim();
    const budget = document.getElementById("budget").value.trim();

    // Simple client-side validation
    if (!gender || !occasion || !color || !budget) {
        showError("Please fill out all fields before generating a suggestion.");
        return;
    }

    showSpinner(true);

    try {
        // Try to connect to server first, fallback to client-side AI suggestions
        try {
            // First, collect all preferences into an object
            const preferences = collectPreferences();

            // Try contacting server; if available the server may return enriched suggestions
            try {
                const response = await fetch("http://localhost:3000/generate", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(preferences)
                });

                let data;
                const ct = response.headers.get("content-type") || "";
                if (ct.includes("application/json")) data = await response.json();
                else data = await response.text();

                if (data == null) {
                    showResult("No response from server.");
                } else if (typeof data === "string") {
                    showResult(data);
                } else if (Array.isArray(data.options)) {
                    renderOptionsArray(data.options);
                } else if (Array.isArray(data)) {
                    renderOptionsArray(data);
                } else {
                    // If server returned structured suggestion, show it; else fallback
                    if (data.suggestions) renderOptionsArray(data.suggestions);
                    else showResult(data.result ?? data.text ?? JSON.stringify(data));
                }
            } catch (serverErr) {
                // Server unavailable, use client-side AI suggestions using preferences
                console.log("Server unavailable, using client-side AI shopping suggestions...");
                displayAIShoppingResults(preferences);
            }
        } catch (err) {
            console.error(err);
            showError("Error processing your request. Please try again.");
        }
    } catch (err) {
        console.error(err);
        showError("Error processing your request. Please try again.");
    }
});

// Quick presets
document.getElementById("presetFemale").addEventListener("click", () => {
    document.getElementById("gender").value = "Female";
    document.getElementById("occasion").value = "Party";
    document.getElementById("color").value = "red";
    document.getElementById("budget").value = "High";
});
document.getElementById("presetMale").addEventListener("click", () => {
    document.getElementById("gender").value = "Male";
    document.getElementById("occasion").value = "Office";
    document.getElementById("color").value = "navy";
    document.getElementById("budget").value = "Medium";
});

// Download preferences button
const downloadPrefsBtn = document.getElementById('downloadPrefsBtn');
if (downloadPrefsBtn) {
    downloadPrefsBtn.addEventListener('click', () => {
        if (!lastPreferences) {
            alert('No preferences to download yet. Generate suggestions first.');
            return;
        }
        downloadPreferences(lastPreferences);
    });
}

// Copy/Save/Clear actions
document.getElementById("copyBtn").addEventListener("click", async () => {
    const text = resultPre.innerText;
    if (!text) return;
    try { await navigator.clipboard.writeText(text); alert('Copied to clipboard'); } catch (e) { alert('Copy failed'); }
});

document.getElementById("saveBtn").addEventListener("click", () => {
    const text = resultPre.innerText;
    if (!text) return;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'outfit-suggestion.txt'; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
});

document.getElementById("clearBtn").addEventListener("click", () => {
    resultPre.innerHTML = '';
    imageGallery.innerHTML = '';
    resultBox.classList.add('hidden');
});

// Initialize hidden state
spinner.classList.add('hidden');

// ============================================
// AI BACKGROUND ANIMATIONS
// ============================================

// Create floating particles - Enhanced version
function createParticles() {
    const container = document.getElementById('particlesContainer');
    const particleCount = 80;
    const colors = [
        'rgba(255,20,147,0.7)',      // Deep Pink
        'rgba(255,105,180,0.7)',     // Hot Pink
        'rgba(255,182,193,0.6)',     // Light Pink
        'rgba(255,255,255,0.8)',     // White
        'rgba(255,51,102,0.7)',      // Crimson
        'rgba(255,192,203,0.6)',     // Pink Light
    ];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 6 + 1.5;
        const left = Math.random() * 100;
        const duration = Math.random() * 10 + 8;
        const delay = Math.random() * 6;
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = left + '%';
        particle.style.background = `radial-gradient(circle, ${color}, transparent)`;
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = delay + 's';
        particle.style.boxShadow = `0 0 ${size * 3}px ${color}`;
        
        // Add glow effect
        particle.style.filter = `drop-shadow(0 0 ${size * 2}px ${color})`;
        
        container.appendChild(particle);
    }
    
    // Create sparkles
    for (let i = 0; i < 30; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        
        const size = Math.random() * 3 + 0.5;
        const left = Math.random() * 100;
        const duration = Math.random() * 8 + 10;
        const delay = Math.random() * 8;
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        sparkle.style.width = size + 'px';
        sparkle.style.height = size + 'px';
        sparkle.style.left = left + '%';
        sparkle.style.background = color;
        sparkle.style.borderRadius = '50%';
        sparkle.style.animationDuration = duration + 's';
        sparkle.style.animationDelay = delay + 's';
        sparkle.style.boxShadow = `0 0 ${size * 4}px ${color}, 0 0 ${size * 8}px ${color}`;
        
        container.appendChild(sparkle);
    }
}

// Create neural network visualization - Enhanced
function createNeuralNetwork() {
    const svg = document.querySelector('.neural-network svg');
    const group = svg.querySelector('.neural-lines');
    
    const nodeCount = 16;
    const nodes = [];
    
    // Create random node positions
    for (let i = 0; i < nodeCount; i++) {
        nodes.push({
            x: Math.random() * 1200,
            y: Math.random() * 800,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            pulse: Math.random() * Math.PI * 2
        });
    }
    
    // Enhanced animation
    function updateNetwork() {
        group.innerHTML = '';
        
        // Update node positions with faster movement
        nodes.forEach(node => {
            node.x += node.vx;
            node.y += node.vy;
            node.pulse += 0.03;
            
            // Bounce off walls
            if (node.x < 0 || node.x > 1200) node.vx *= -1;
            if (node.y < 0 || node.y > 800) node.vy *= -1;
            node.x = Math.max(0, Math.min(1200, node.x));
            node.y = Math.max(0, Math.min(800, node.y));
        });
        
        // Draw lines between nearby nodes with gradient
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[j].x - nodes[i].x;
                const dy = nodes[j].y - nodes[i].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const maxDist = 500;
                
                if (dist < maxDist) {
                    const opacity = (1 - dist / maxDist) * 0.7;
                    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                    line.setAttribute('x1', nodes[i].x);
                    line.setAttribute('y1', nodes[i].y);
                    line.setAttribute('x2', nodes[j].x);
                    line.setAttribute('y2', nodes[j].y);
                    line.setAttribute('stroke', `rgba(255,105,180,${opacity})`);
                    line.setAttribute('stroke-width', '2');
                    line.setAttribute('stroke-linecap', 'round');
                    group.appendChild(line);
                }
            }
        }
        
        // Draw node circles with pulse effect
        nodes.forEach((node, idx) => {
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            const baseRadius = 4;
            const pulseRadius = baseRadius + Math.sin(node.pulse) * 2;
            
            circle.setAttribute('cx', node.x);
            circle.setAttribute('cy', node.y);
            circle.setAttribute('r', pulseRadius);
            
            // Alternate colors for nodes
            const colors = ['rgba(255,20,147,0.8)', 'rgba(255,105,180,0.8)', 'rgba(255,182,193,0.8)'];
            const color = colors[idx % colors.length];
            circle.setAttribute('fill', color);
            circle.setAttribute('filter', `drop-shadow(0 0 ${pulseRadius * 1.5}px ${color})`);
            
            group.appendChild(circle);
        });
        
        requestAnimationFrame(updateNetwork);
    }
    
    updateNetwork();
}

// Initialize animations on page load
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    createNeuralNetwork();
    
    // Recreate particles periodically for continuous effect
    setInterval(() => {
        const container = document.getElementById('particlesContainer');
        container.innerHTML = '';
        createParticles();
    }, 12000);
});

