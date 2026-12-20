
import { useState } from 'react'

const menuCategories = ['Starters', 'Main Course', 'Desserts', 'Beverages']

const menuItems = [
    {
        id: 1,
        category: 'Starters',
        name: 'Wild Mushroom Soup',
        description: 'Creamy seasonal mushrooms with aromatic herbs and toasted bread.',
        price: '₹450',
        tag: 'CHEF’S SPECIAL',
    },
    {
        id: 2,
        category: 'Starters',
        name: 'Crispy Vegetable Tart',
        description: 'Delicate pastry filled with fresh seasonal vegetables.',
        price: '₹520',
        tag: 'VEGETARIAN',
    },
    {
        id: 3,
        category: 'Starters',
        name: 'Herb Garlic Prawns',
        description: 'Pan-seared prawns with garlic butter and fresh herbs.',
        price: '₹680',
        tag: 'SIGNATURE',
    },
    {
        id: 4,
        category: 'Main Course',
        name: 'Signature Tenderloin',
        description: 'Premium tenderloin with roasted vegetables and a rich reduction.',
        price: '₹1,850',
        tag: 'CHEF’S SPECIAL',
    },
    {
        id: 5,
        category: 'Main Course',
        name: 'Wild Mushroom Risotto',
        description: 'Creamy arborio rice, wild mushrooms and parmesan.',
        price: '₹950',
        tag: 'VEGETARIAN',
    },
    {
        id: 6,
        category: 'Main Course',
        name: 'Herb-Crusted Salmon',
        description: 'Fresh salmon with garden herbs and seasonal vegetables.',
        price: '₹1,250',
        tag: 'SIGNATURE',
    },
    {
        id: 7,
        category: 'Desserts',
        name: 'Chocolate Indulgence',
        description: 'Rich chocolate dessert with delicate textures and a smooth finish.',
        price: '₹750',
        tag: 'BEST SELLER',
    },
    {
        id: 8,
        category: 'Desserts',
        name: 'Classic Crème Brûlée',
        description: 'Silky vanilla custard beneath a crisp caramelised sugar layer.',
        price: '₹620',
        tag: 'CLASSIC',
    },
    {
        id: 9,
        category: 'Desserts',
        name: 'Seasonal Fruit Tart',
        description: 'Buttery pastry, delicate cream and fresh seasonal fruits.',
        price: '₹580',
        tag: 'FRESHLY MADE',
    },
    {
        id: 10,
        category: 'Beverages',
        name: 'Classic Cappuccino',
        description: 'Rich espresso finished with silky steamed milk.',
        price: '₹320',
        tag: 'COFFEE',
    },
    {
        id: 11,
        category: 'Beverages',
        name: 'Fresh Citrus Cooler',
        description: 'A refreshing blend of fresh citrus and mint.',
        price: '₹280',
        tag: 'REFRESHING',
    },
    {
        id: 12,
        category: 'Beverages',
        name: 'Signature Mocktail',
        description: 'A handcrafted blend of fruit, herbs and sparkling notes.',
        price: '₹380',
        tag: 'SIGNATURE',
    },
]

function RestaurantDigitalMenu() {
    const [activeCategory, setActiveCategory] = useState('Starters')

    const filteredItems = menuItems.filter(
        (item) => item.category === activeCategory
    )

    return (
        <section className="restaurant-digital-menu restaurant-section" id="digital-menu">

            <div className="restaurant-container">

                <div className="restaurant-digital-menu-heading">

                    <span className="restaurant-eyebrow">
                        EXPLORE OUR MENU
                    </span>

                    <h2>
                        A Menu Worth
                        <span>Savouring.</span>
                    </h2>

                    <p>
                        Discover thoughtfully prepared creations,
                        where every ingredient has a purpose and
                        every plate tells a story.
                    </p>

                </div>

                <div
                    className="restaurant-menu-tabs"
                    role="group"
                    aria-label="Menu categories"
                >
                    {menuCategories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            className={`restaurant-menu-tab ${
                                activeCategory === category ? 'active' : ''
                            }`}
                            onClick={() => setActiveCategory(category)}
                            aria-pressed={activeCategory === category}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="restaurant-menu-list" aria-live="polite">

                    {filteredItems.map((item, index) => (
                        <article
                            className="restaurant-menu-item"
                            key={item.id}
                        >

                            <div className="restaurant-menu-item-number">
                                {String(index + 1).padStart(2, '0')}
                            </div>

                            <div className="restaurant-menu-item-content">

                                <div className="restaurant-menu-item-title">
                                    <h3>{item.name}</h3>
                                    <span>{item.price}</span>
                                </div>

                                <p>{item.description}</p>

                                <span className="restaurant-menu-item-tag">
                                    {item.tag}
                                </span>

                            </div>

                        </article>
                    ))}

                </div>

                <div className="restaurant-digital-menu-footer">
                    <p>
                        All prices are in Indian Rupees. Menu items and
                        prices are illustrative demo content.
                    </p>

                    <a href="#reservation" className="restaurant-btn">
                        Reserve a Table
                    </a>
                </div>

            </div>

        </section>
    )
}

export default RestaurantDigitalMenu
