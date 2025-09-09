import { Sparkles, Filter, Grid, List, Star, Heart, ShoppingBag, Eye, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ProductCard from "@/components/ProductCard";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import { getNewArrivals } from "@/data/products";
import { fetchProducts } from "@/lib/api";

const NewArrivals = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('newest');
  const [filterCategory, setFilterCategory] = useState('all');
  const [productsRef, productsInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const [newProducts, setNewProducts] = useState(getNewArrivals());

  useEffect(() => {
    fetchProducts()
      .then((list) => {
        const arrivals = list.filter((p: any) => p.isNew);
        if (arrivals.length) setNewProducts(arrivals);
      })
      .catch(() => {
        // fallback to local
      });
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="flex items-center justify-center mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles className="h-10 w-10 text-accent mr-4" />
            </motion.div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">
              New <span className="text-primary">Arrivals</span>
            </h1>
          </motion.div>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Fresh sustainable fashion pieces that just landed. Be the first to discover our latest eco-friendly designs crafted with love for the planet.
          </motion.p>
        </motion.div>

        {/* Featured New Product Banner */}
        <motion.div 
          className="bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 rounded-2xl p-8 mb-12 text-center relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5"
            animate={{
              background: [
                "linear-gradient(45deg, hsl(var(--primary) / 0.05), hsl(var(--accent) / 0.05))",
                "linear-gradient(225deg, hsl(var(--primary) / 0.05), hsl(var(--accent) / 0.05))",
                "linear-gradient(45deg, hsl(var(--primary) / 0.05), hsl(var(--accent) / 0.05))",
              ],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <div className="relative z-10">
            <motion.h2 
              className="text-3xl font-bold text-foreground mb-4"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
            🌱 Just Dropped: Organic Cotton Collection
            </motion.h2>
            <motion.p 
              className="text-muted-foreground mb-6 text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
            Our softest and most sustainable pieces yet, made from 100% certified organic cotton
            </motion.p>
            <motion.div 
              className="flex justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <motion.span 
                className="bg-gradient-to-r from-accent to-accent/80 text-accent-foreground px-6 py-3 rounded-full text-sm font-semibold shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
              Limited Edition
              </motion.span>
            </motion.div>
          </div>
        </motion.div>

        {/* Filters and Controls */}
        <motion.div 
          className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="flex items-center gap-4">
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="mens">Men's Clothing</SelectItem>
                <SelectItem value="womens">Women's Clothing</SelectItem>
                <SelectItem value="accessories">Accessories</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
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
          {newProducts.map((product, index) => (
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

        {/* Newsletter Signup */}
        <motion.div 
          className="mt-20 text-center bg-gradient-to-br from-muted/50 to-muted rounded-2xl p-10 relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5"
            animate={{
              background: [
                "linear-gradient(45deg, hsl(var(--primary) / 0.05), hsl(var(--accent) / 0.05))",
                "linear-gradient(225deg, hsl(var(--primary) / 0.05), hsl(var(--accent) / 0.05))",
                "linear-gradient(45deg, hsl(var(--primary) / 0.05), hsl(var(--accent) / 0.05))",
              ],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <div className="relative z-10">
            <motion.h3 
              className="text-3xl font-bold text-foreground mb-4"
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
            Never Miss New Arrivals
            </motion.h3>
            <motion.p 
              className="text-muted-foreground mb-8 text-lg"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
            Be the first to know when we drop new sustainable fashion pieces
            </motion.p>
            <motion.div 
              className="max-w-md mx-auto flex gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Input
              type="email"
              placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-xl border-2 border-border bg-background/90 backdrop-blur-sm text-foreground focus:ring-2 focus:ring-primary shadow-lg"
              />
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="btn-primary px-8 py-4 shadow-xl">
              Notify Me
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default NewArrivals;