document.addEventListener('DOMContentLoaded', () => {
    const cartCountElement = document.querySelector('.cart-count');
    const addButtons = document.querySelectorAll('.btn-burger');
    let cartCount = 0;

    addButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 1. Update Cart Count
            cartCount++;
            cartCountElement.textContent = cartCount;

            // 2. Change button style
            const originalText = this.innerHTML; // Keeps the icon
            this.textContent = "Added";
            this.style.backgroundColor = "green";
            this.style.color = "white";
            this.disabled = true; // Prevents double-clicking the same item

            // 3. Revert after 2 seconds
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.backgroundColor = ""; // Reverts to CSS default
                this.style.color = "";
                this.disabled = false;
            }, 2000);
        });
    });
    
});