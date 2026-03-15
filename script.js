const { createApp } = Vue;

createApp({
    data() {
        return {
            books: books,
            cart: []
        }
    },
    computed: {
        cartTotal() {
            return this.cart.reduce((total, item) => total + item.price, 0);
        }
    },
    methods: {
        addToCart(book) {
            this.cart.push(book);
        },
        removeFromCart(index) {
            this.cart.splice(index, 1);
        },
        isBookInCart(isbn) {
            return this.cart.some(item => item.ISBN === isbn);
        }
    }
}).mount("#app-root")