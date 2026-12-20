
const dishes = [
    {
        id: 1,
        name: 'Herb-Crusted Salmon',
        category: 'FROM THE SEA',
        description: 'Delicately prepared salmon with garden herbs, seasonal vegetables and a refined citrus finish.',
        price: '₹1,250',
        image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=85',
    },
    {
        id: 2,
        name: 'Signature Tenderloin',
        category: 'CHEF’S SPECIAL',
        description: 'Premium tenderloin served with roasted vegetables and our signature reduction.',
        price: '₹1,850',
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85',
    },
    {
        id: 3,
        name: 'Wild Mushroom Risotto',
        category: 'VEGETARIAN',
        description: 'Creamy arborio rice with wild mushrooms, parmesan and aromatic herbs.',
        price: '₹950',
        image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=85',
    },
    {
        id: 4,
        name: 'Chocolate Indulgence',
        category: 'DESSERT',
        description: 'A rich chocolate creation with delicate textures and a smooth, elegant finish.',
        price: '₹750',
        image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85',
    },
]

function RestaurantDishes() {
    return (
        <section className="restaurant-dishes restaurant-section" id="menu">

            <div className="restaurant-container">

                <div className="restaurant-dishes-heading">
                    <span className="restaurant-eyebrow">
                        A TASTE OF EXCELLENCE
                    </span>

                    <h2>
                        Our Signature
                        <span>Creations.</span>
                    </h2>

                    <p>
                        Thoughtfully crafted dishes, inspired by
                        exceptional ingredients and a passion for
                        culinary artistry.
                    </p>
                </div>

                <div className="restaurant-dishes-grid">

                    {dishes.map((dish) => (
                        <article
                            className="restaurant-dish-card"
                            key={dish.id}
                        >

                            <div className="restaurant-dish-image-wrapper">
                                <img
                                    src={dish.image}
                                    alt={dish.name}
                                    className="restaurant-dish-image"
                                    loading="lazy"
                                />

                                <span className="restaurant-dish-category">
                                    {dish.category}
                                </span>
                            </div>

                            <div className="restaurant-dish-details">

                                <div className="restaurant-dish-title-row">
                                    <h3>{dish.name}</h3>
                                    <span>{dish.price}</span>
                                </div>

                                <p>{dish.description}</p>

                            </div>

                        </article>
                    ))}

                </div>

                <div className="restaurant-dishes-footer">
                    <span>
                        A selection of our culinary favourites.
                    </span>

                    <a href="#reservation" className="restaurant-btn">
                        Reserve Your Experience
                    </a>
                </div>

                <p className="restaurant-demo-disclaimer">
                    Sample menu and prices for demonstration purposes.
                </p>

            </div>

        </section>
    )
}

export default RestaurantDishes
