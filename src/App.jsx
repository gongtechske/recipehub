
import React from 'react';
import RecipeList from './components/RecipeList';
import Footer from './components/Footer';
import './App.css';


const recipes = [
  {
    id: 1,
    title: 'Classic Cheeseburger',
    ingredients: ['Ground Beef', 'Cheddar Cheese', 'Burger Buns', 'Lettuce', 'Tomato', 'Onion'],
    instructions: 'Season the beef, shape into patties, and grill until cooked through. Add cheddar cheese, then serve in toasted buns with lettuce, tomato, and onion.'
  },
  {
    id: 2,
    title: 'BBQ Ribs',
    ingredients: ['Pork Ribs', 'BBQ Sauce', 'Brown Sugar', 'Garlic Powder', 'Paprika'],
    instructions: 'Season the ribs with brown sugar, garlic powder, and paprika. Bake until tender, brush generously with BBQ sauce, and finish under the grill.'
  },
  {
    id: 3,
    title: 'Southern Fried Chicken',
    ingredients: ['Chicken Pieces', 'Flour', 'Buttermilk', 'Paprika', 'Black Pepper', 'Salt'],
    instructions: 'Marinate chicken in buttermilk and seasonings. Coat in seasoned flour and fry until golden brown and fully cooked.'
  },
  {
    id: 4,
    title: 'Mac and Cheese',
    ingredients: ['Macaroni', 'Cheddar Cheese', 'Milk', 'Butter', 'Flour', 'Salt'],
    instructions: 'Cook macaroni. Prepare a creamy cheese sauce using butter, flour, milk, and cheddar. Combine with pasta and bake until golden.'
  },
  {
    id: 5,
    title: 'Pepperoni Pizza',
    ingredients: ['Pizza Dough', 'Tomato Sauce', 'Mozzarella Cheese', 'Pepperoni', 'Oregano'],
    instructions: 'Spread tomato sauce over pizza dough. Add mozzarella and pepperoni. Bake in a hot oven until the crust is golden and cheese is melted.'
  },
  {
    id: 6,
    title: 'Classic Meatloaf',
    ingredients: ['Ground Beef', 'Breadcrumbs', 'Egg', 'Onion', 'Ketchup', 'Garlic'],
    instructions: 'Combine beef, breadcrumbs, egg, onion, and garlic. Shape into a loaf, spread ketchup on top, and bake until fully cooked.'
  },
  {
    id: 7,
    title: 'Buffalo Chicken Wings',
    ingredients: ['Chicken Wings', 'Hot Sauce', 'Butter', 'Garlic Powder', 'Black Pepper'],
    instructions: 'Bake or air-fry seasoned chicken wings until crispy and fully cooked. Toss in a mixture of melted butter and hot sauce before serving.'
  },
  {
    id: 8,
    title: 'Buttermilk Pancakes',
    ingredients: ['All-Purpose Flour', 'Buttermilk', 'Eggs', 'Sugar', 'Baking Powder', 'Butter'],
    instructions: 'Mix the dry ingredients separately from the wet ingredients. Combine gently and cook portions on a greased skillet until golden on both sides. Serve with maple syrup.'
  },
  {
    id: 9,
    title: 'American Beef Chili',
    ingredients: ['Ground Beef', 'Kidney Beans', 'Tomatoes', 'Onion', 'Chili Powder', 'Garlic'],
    instructions: 'Brown the beef with onions and garlic. Add tomatoes, kidney beans, and chili powder. Simmer until thick and flavourful.'
  },
  {
    id: 10,
    title: 'Classic Apple Pie',
    ingredients: ['Apples', 'Pie Crust', 'Sugar', 'Cinnamon', 'Butter', 'Lemon Juice'],
    instructions: 'Mix sliced apples with sugar, cinnamon, and lemon juice. Fill the pie crust, add butter, cover with the top crust, and bake until golden.'
  }
];



function App() {
  return (
    <div>
      <h1>RecipeHub</h1>
      <RecipeList recipes={recipes} />
      <Footer />
    </div>
  );
}



export default App;
