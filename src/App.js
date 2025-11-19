import React from "react";
// import {CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Home, Coffee,CupSoda, GlassWater,Pizza, Salad, Candy, Sandwich,Utensils  } from "lucide-react";
import cn from 'classnames';

const categories = [
  { label: "Hot Coffees", icon: Coffee,selected : false },
  { label: "Cold Coffees", icon:   GlassWater,selected : false},
  { label: "Cold Drink", icon: CupSoda,selected : false },
  { label: "Break Fast", icon: Utensils,selected : true },
  { label: "Sweets", icon: Candy,selected : false },
  { label: "Salad", icon: Salad,selected : false },
  { label: "Burger", icon: Sandwich,selected : false }
];



const items = [
  { title: "Cypriot Breakfast", category: "Breakfast", img: "/img/cy-breakfast.jpeg", desc : "Toasted brioche bun, grilled lountza (smoked pork), Cyprus sausage (Loukaniko), fried eggs, grilled tomatoes & halloumi with a green Cypriot dressing" },
  { title: "Full English Breakfast", category: "Breakfast", img: "/img/eng-breakfast.jpeg", desc : "Homemade English sausage patties, back bacon, fried eggs, grilled tomatoes, grilled mushrooms & baked beans served with toast" },
  { title: "The Healthy Breakfast", category: "Breakfast", img: "/img/h-breakfast.jpeg", desc : "Grilled halloumi, avocado dip, grilled mushrooms, grilled tomatoes, poached eggs and wilted spinach, all served with a multigrain roll" },
  { title: "Brunch Lovers", category: "Breakfast", img: "/img/brunch-lovers.jpeg", desc : "Toasted bagel, avocado cream cheese, streaky bacon, poached eggs, grilled halloumi, pomegranate & a salad garnish" },
  { title: "Hello New York", category: "Breakfast", img: "/img/hello.jpeg", desc : "Toasted Focaccia bread topped with our homemade tomato marinara, melted mozzarella cheese, homemade sausage patties, crispy bacon & mushrooms, topped with green garnish" },
  { title: "Benedict Vouge", category: "Breakfast", img: "/img/benedict.jpeg", desc : "Toasted brioche bun, spinach, smoked salmon or bacon & poached eggs, topped with our homemade hollandaise sauce" },
  { title: "Pastrami Bagel", category: "Breakfast", img: "/img/pastrami.jpeg", desc : "Premium quality pastrami in a freshly baked bagel with cream cheese, lettuce, tomato, gherkins & mustard on the side" },
  { title: "Quiche Lorraine", category: "Breakfast", img: "/img/loraine.jpeg", desc : "Homemade pastry base filled with egg, bacon, cheese & onions, served with coleslaw" },
  { title: "Mam's Homemade Chicken Livers Pate", category: "Breakfast", img: "/img/liver.jpeg", desc : "Toasted focaccia bread, chicken liver paté, served with jam" },
  { title: "Chrysanthis Vegan Brunch - Two Way (V) ", category: "Breakfast", img: "/img/vegan.jpeg", desc : "Freshly baked multigrain roll, spread with our homemade beetroot hummus dip and avocado spread topped with grilled mushrooms, cherry tomatoes, pomegranate and rocket" },
  { title: "Omelette With 4 Fillings ", category: "Breakfast", img: "/img/omelette.jpeg", desc : "Choose your favourite fillings: Bacon, lountza (smoked pork), halloumi, cheddar cheese, sweet corn, mushrooms, tomato, spinach,caramelized onions, sundried tomatoes, parsley, olives served with toast & a salad garnish Smoked Salmon (+ €3.50) – Chorizo (+€1.50)" },
  { title: "Banoffee Pancakes ", category: "Breakfast", img: "/img/banoffee.jpeg", desc : "Toasted bagel, avocado cream cheese, streaky bacon, poached eggs, grilled halloumi, pomegranate & a salad garnish" },
  { title: "Cookie Crumble Pancakes ", category: "Breakfast", img: "/img/cookie.jpeg", desc : "Toasted bagel, avocado cream cheese, streaky bacon, poached eggs, grilled halloumi, pomegranate & a salad garnish" },
  { title: "Lotus Crunch Pancakes ", category: "Breakfast", img: "/img/lotus.jpeg", desc : "Toasted bagel, avocado cream cheese, streaky bacon, poached eggs, grilled halloumi, pomegranate & a salad garnish" },
  { title: "Crispy Bacon Classic Pancakes ", category: "Breakfast", img: "/img/crispy.jpeg", desc : "Toasted bagel, avocado cream cheese, streaky bacon, poached eggs, grilled halloumi, pomegranate & a salad garnish" },
  { title: "Pistachio Net Pancakes ", category: "Breakfast", img: "/img/pistachio.jpeg", desc : "Toasted bagel, avocado cream cheese, streaky bacon, poached eggs, grilled halloumi, pomegranate & a salad garnish" },
];

export default function App() {
  return (
    <div className="w-full min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-[url('https://scontent.fpfo2-1.fna.fbcdn.net/v/t39.30808-6/487128042_1268183508425424_3775270905796256718_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_ohc=XaU4ngAHggYQ7kNvwEzFzO3&_nc_oc=Adnv1KQ-v3PKdsf0rYbBlbkEz_koKfqSt7G1d0Ih5lM_PQCQWCtKhi0B4lcXLSXZCxE&_nc_zt=23&_nc_ht=scontent.fpfo2-1.fna&_nc_gid=QPgrErb1CEtE4Vwww_e4oA&oh=00_AfiUVYzvFb_u-4wElrdJhkgSLkG3L54BaRJZ5hcDfDgkEA&oe=69229273')] bg-cover bg-center py-20 text-center text-white">
        <p className="mt-4 inline-block bg-pink-600 px-4 py-2 rounded-lg text-sm font-bold">To Kafe Tis Chrysanthis</p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-6 py-10">
        {categories.map((cat, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.1 }}
            className={`flex flex-col items-center cursor-pointer`}
          >
            <cat.icon className={`w-8 h-8 text-pink-600 `} />
            <span className={`mt-2 text-sm font-medium ${(cat.selected) ? "text-pink-600 border-b-2 border-pink-600": ""}`}>{cat.label}</span>
          </motion.div>
        ))}
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 pb-20 max-w-7xl mx-auto">
        {items.map((item, i) => (
          <Card key={i} className="rounded-2xl shadow-md overflow-hidden">
            <img src={item.img} alt={item.title} className="w-full h-56 object-cover" />
            <CardContent className="p-4">
              <h3 className="text-lg font-semibold flex justify-between">{item.title}  <span className="text-pink-600">9.50€</span></h3>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Card({ className, ...props }) {
return <div className={cn("rounded-2xl border shadow-sm bg-white", className)} {...props} />;
}
function CardContent({ className, ...props }) {
return <div className={cn("p-4", className)} {...props} />;
}
