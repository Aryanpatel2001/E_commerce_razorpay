import { useState } from "react";
import { Filter, SlidersHorizontal, Heart, Sparkles, Star, Grid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ProductCard from "@/components/ProductCard";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { getProductsByCategory } from "@/data/products";

const Women = () => {
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [productsRef, productsInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  
  const womenProducts = getProductsByCategory("women");
  const categories = ["All", "Clothing", "Shoes", "Accessories", "Wellness"];

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="flex items-center mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Heart className="h-10 w-10 text-primary mr-4" />
            </motion.div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">
              Women's <span className="text-primary">Collection</span>
            </h1>
          </motion.div>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Discover elegant and sustainable fashion designed for the conscious woman. Beautiful, ethical, and environmentally responsible pieces that make you look and feel amazing.
          </motion.p>
        </motion.div>

        {/* Filters and Controls */}
        <motion.div 
          className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="flex items-center gap-4">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="clothing">Clothing</SelectItem>
                <SelectItem value="shoes">Shoes</SelectItem>
                <SelectItem value="accessories">Accessories</SelectItem>
                <SelectItem value="wellness">Wellness</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('grid')}
                className="rounded-xl"
              >
                <Grid className="h-4 w-4" />
                </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('list')}
                className="rounded-xl"
              >
                <List className="h-4 w-4" />
              </Button>
            </motion.div>
              </div>
        </motion.div>

            {/* Products Grid */}
        <div 
          ref={productsRef}
          className={`grid gap-8 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1'
          }`}
        >
              {womenProducts.map((product, index) => (
            <motion.div 
                  key={product.id} 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: productsInView ? 1 : 0, y: productsInView ? 0 : 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <ProductCard {...product} />
            </motion.div>
              ))}
        </div>

        {/* Stats Section */}
        <motion.div 
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className="text-center p-8 bg-gradient-to-br from-pink-500/5 to-pink-600/10 rounded-2xl"
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <motion.div
              className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Heart className="h-8 w-8 text-white" />
            </motion.div>
            <h3 className="text-2xl font-bold text-foreground mb-2">Elegant Design</h3>
            <p className="text-muted-foreground">Beautiful pieces that celebrate femininity and sustainability</p>
          </motion.div>

          <motion.div 
            className="text-center p-8 bg-gradient-to-br from-purple-500/5 to-purple-600/10 rounded-2xl"
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <motion.div
              className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Sparkles className="h-8 w-8 text-white" />
            </motion.div>
            <h3 className="text-2xl font-bold text-foreground mb-2">Premium Materials</h3>
            <p className="text-muted-foreground">Luxurious sustainable fabrics that feel amazing on your skin</p>
          </motion.div>

          <motion.div 
            className="text-center p-8 bg-gradient-to-br from-rose-500/5 to-rose-600/10 rounded-2xl"
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <motion.div
              className="w-16 h-16 bg-gradient-to-br from-rose-500 to-rose-600 rounded-full flex items-center justify-center mx-auto mb-4"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Star className="h-8 w-8 text-white" />
            </motion.div>
            <h3 className="text-2xl font-bold text-foreground mb-2">4.9/5 Rating</h3>
            <p className="text-muted-foreground">Loved by women who value quality, style, and sustainability</p>
          </motion.div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default Women;