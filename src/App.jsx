import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import StarIcon from '@mui/icons-material/Star';
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LanguageIcon from '@mui/icons-material/Language';
const API_URL = 'https://to-dos-api.softclub.tj/api/To-Dos';

const FullFoodDashApp = () => {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentItem, setCurrentItem] = useState({ id: 0, taskName: '', description: '', image: '' });

  const fetchItems = async () => {
    try {
      const response = await axios.get(API_URL);
      setItems(response.data.data.slice(0, 6));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleOpen = (item = null) => {
    if (item) {
      setCurrentItem(item);
      setEditMode(true);
    } else {
      setCurrentItem({ id: 0, taskName: '', description: '', image: '' });
      setEditMode(false);
    }
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleSave = async () => {
    try {
      if (editMode) {
        await axios.put(API_URL, currentItem);
      } else {
        await axios.post(API_URL, currentItem);
      }
      fetchItems();
      handleClose();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}?id=${id}`);
      fetchItems();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF0E5] font-sans text-[#333]">
      <header className="flex items-center justify-between px-10 py-6 max-w-7xl mx-auto">
        <div className="flex flex-col">
          <h1 className="text-2xl font-black italic text-[#FF7A30] leading-none">
            Food Dash<span className="text-black">.</span>
          </h1>
          <div className="flex gap-1 mt-1">
            <div className="h-1 w-4 bg-[#FF7A30]"></div>
            <div className="h-1 w-4 bg-[#FF7A30]"></div>
            <div className="h-1 w-4 bg-[#FF7A30]"></div>
            <div className="h-1 w-4 bg-[#FF7A30]"></div>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
          <a href="#" className="text-black border-b-2 border-[#FF7A30]">Home</a>
          <a href="#" className="hover:text-black">Menu</a>
          <a href="#" className="hover:text-black">Offers</a>
          <a href="#" className="hover:text-black">Service</a>
          <a href="#" className="hover:text-black">About Us</a>
        </nav>
        <div className="flex items-center gap-4">
          <div className="bg-[#FF7A30] p-2 rounded-full text-white cursor-pointer">
            <SearchIcon />
          </div>
          <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="User" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-10 pt-10 pb-20 flex flex-col lg:flex-row items-center justify-between">
        <div className="lg:w-1/2 space-y-8">
          <h2 className="text-6xl font-extrabold leading-tight">
            Quick and <span className="text-[#FF7A30]">Tasty</span> <br />
            Food Delivered with a <br />
            <span className="text-[#FF7A30]">Dash of Speed</span>
          </h2>
          <div className="flex flex-col gap-4 w-fit">
            <button className="bg-[#FF7A30] text-white px-10 py-3 rounded-full font-bold shadow-lg">Order Now</button>
            <button className="border-2 border-[#FF7A30] text-[#FF7A30] px-10 py-3 rounded-full font-bold bg-transparent">Track Order</button>
          </div>
        </div>
        <div className="lg:w-1/2 mt-12 lg:mt-0 relative">
          <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800" alt="Food" className="w-full h-auto drop-shadow-2xl" />
        </div>
      </main>

      <section className="max-w-6xl mx-auto px-6 pb-12">
        <div className="bg-white rounded-3xl p-8 flex flex-col md:flex-row justify-between items-center shadow-sm gap-8">
          <div className="flex items-center gap-4">
            <img src="https://cdn-icons-png.flaticon.com/512/709/709790.png" className="w-16 h-16" alt="Fast" />
            <div><h4 className="font-bold text-xl">Fast Delivery</h4><p className="text-gray-500 text-sm">Within 30 Mins</p></div>
          </div>
          <div className="flex items-center gap-4">
            <img src="https://cdn-icons-png.flaticon.com/512/2917/2917633.png" className="w-16 h-16" alt="Fresh" />
            <div><h4 className="font-bold text-xl">Fresh Food</h4><p className="text-gray-500 text-sm">100% Fresh Home Delivery</p></div>
          </div>
          <div className="flex items-center gap-4">
            <img src="https://cdn-icons-png.flaticon.com/512/679/679821.png" className="w-16 h-16" alt="Free" />
            <div><h4 className="font-bold text-xl">Free Delivery</h4><p className="text-gray-500 text-sm">No Cost Just Order</p></div>
          </div>
        </div>
      </section>

      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-10">
          <div className="flex flex-col md:flex-row justify-between items-start mb-16">
            <h2 className="text-4xl font-bold leading-tight">Our <span className="text-[#FF7A30]">Best Delivered</span> <br /> Indian Dish</h2>
            <p className="text-gray-400 text-sm max-w-xs mt-4">We Deliver You Experience Not Just Food.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
            <div className="flex flex-col items-center">
              <div className="relative mb-8"><div className="absolute inset-0 rounded-full border-2 border-[#FF7A30] border-dashed scale-110"></div>
                <img src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400" className="w-64 h-64 rounded-full object-cover" alt="pulao" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-center">Indian Vegetable Pulao</h3>
              <button className="text-[#FF7A30] font-bold flex items-center gap-2">Order Now <ArrowForwardIosIcon sx={{ fontSize: 12 }} /></button>
            </div>
            <div className="flex flex-col items-center">
              <div className="relative mb-8"><div className="absolute inset-0 rounded-full border-2 border-[#FF7A30] border-dashed scale-110"></div>
                <img src="https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400" className="w-64 h-64 rounded-full object-cover" alt="paneer" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-center">Paneer Bhuna Masala</h3>
              <button className="text-[#FF7A30] font-bold flex items-center gap-2">Order Now <ArrowForwardIosIcon sx={{ fontSize: 12 }} /></button>
            </div>
            <div className="flex flex-col items-center">
              <div className="relative mb-8"><div className="absolute inset-0 rounded-full border-2 border-[#FF7A30] border-dashed scale-110"></div>
                <img src="https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400" className="w-64 h-64 rounded-full object-cover" alt="upma" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-center">Vermicelli Upma</h3>
              <button className="text-[#FF7A30] font-bold flex items-center gap-2">Order Now <ArrowForwardIosIcon sx={{ fontSize: 12 }} /></button>
            </div>
          </div>
        </div>

        <div className="bg-[#FFF0E5] py-6 overflow-hidden border-y border-orange-100 mb-16">
          <div className="flex items-center justify-around whitespace-nowrap px-4">
            <div className="flex items-center gap-3"><AddIcon/><span className="text-xl font-bold">Rajasthan</span></div>
            <div className="flex items-center gap-3"><AddIcon/><span className="text-xl font-bold">South Indian</span></div>
            <div className="flex items-center gap-3"><AddIcon/><span className="text-xl font-bold">Gujarat</span></div>
            <div className="flex items-center gap-3"><AddIcon/><span className="text-xl font-bold">Maharashtra</span></div>
            <div className="flex items-center gap-3"><AddIcon/><span className="text-xl font-bold">West Bengal</span></div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-10">
          <div className="flex justify-between items-end mb-16">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold">Our <span className="text-[#FF7A30]">Regular</span> Menu</h2>
              <p className="text-gray-400 text-sm max-w-xs leading-relaxed">Everything you like, ordered from our regular menu.</p>
            </div>
            <button onClick={() => handleOpen()} className="bg-[#FF7A30] text-white px-8 py-3 rounded-2xl font-bold shadow-lg">Add Product</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-24 pt-20">
            {items.map((item) => (
              <div key={item.id} className="relative bg-[#FFFAF7] rounded-[40px] p-8 pt-24 shadow-sm flex flex-col items-start transition-all hover:shadow-xl">
                <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-48 h-48">
                  <div className="absolute inset-0 rounded-full border-2 border-[#FF7A30] border-dashed scale-110"></div>
                  <img src={item.image || "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400"} className="w-full h-full rounded-full object-cover shadow-lg bg-white" alt={item.taskName} />
                </div>
                <p className="text-[#FF7A30] font-bold text-sm uppercase mb-1">{item.description || 'Indian Special'}</p>
                <h3 className="text-xl font-black mb-3">{item.taskName}</h3>
                <div className="flex items-center gap-1 mb-6">
                  <StarIcon className="text-[#FFB800] text-sm" /><StarIcon className="text-[#FFB800] text-sm" /><StarIcon className="text-[#FFB800] text-sm" /><StarIcon className="text-[#FFB800] text-sm" /><StarIcon className="text-[#FFB800] text-sm" />
                  <span className="text-gray-400 text-xs ml-2">(100+)</span>
                </div>
                <div className="flex items-center justify-between w-full mt-auto">
                  <span className="text-2xl font-black text-gray-800">₹250</span>
                  <div className="flex gap-2">
                    <button onClick={() => handleOpen(item)} className="p-2 text-blue-500 hover:bg-blue-50 rounded-full"><EditIcon fontSize="small" /></button>
                    <button onClick={() => handleDelete(item.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-full"><DeleteIcon fontSize="small" /></button>
                    <button className="bg-[#FF7A30] text-white px-6 py-2 rounded-full font-bold text-sm">Buy Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-white font-sans text-[#333]">
  <div className="max-w-7xl mx-auto px-10 py-20">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      <div className="bg-[#FFCCAD] rounded-[40px] p-10 flex flex-col items-center text-center relative overflow-hidden h-full">
        <div className="absolute top-[-50px] right-[-50px] w-64 h-64 border-2 border-[#FF7A30] border-dashed rounded-full opacity-20"></div>
        <img 
          src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400" 
          alt="Indian Special" 
          className="w-48 h-48 rounded-full object-cover border-4 border-white shadow-lg mb-6"
        />
        <p className="text-[#FF7A30] font-bold italic text-xl mb-2">INDIAN Special</p>
        <h3 className="text-4xl font-black text-white mb-8 tracking-wider">COUPON CODE</h3>
        
        <div className="bg-white/40 backdrop-blur-sm border-2 border-dashed border-white rounded-2xl p-6 w-full max-w-sm relative">
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#FFCCAD] rounded-full"></div>
            <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#FFCCAD] rounded-full"></div>
            <p className="text-sm font-bold text-gray-600 uppercase">Discount</p>
            <div className="text-5xl font-black text-[#FF7A30] my-1">60% OFF</div>
            <p className="text-[10px] font-bold text-gray-500 uppercase">For All Items</p>
        </div>
        
        <div className="mt-8">
            <p className="text-xs font-bold text-gray-500 uppercase mb-2">Use this code :</p>
            <div className="bg-[#FF7A30] text-white font-black px-8 py-2 rounded-lg tracking-widest italic">
                FOODDASH60
            </div>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="bg-[#FF7A30] rounded-[40px] p-8 text-white flex justify-between items-center relative overflow-hidden flex-1">
          <div className="space-y-1 z-10">
            <div className="text-3xl font-black leading-none opacity-40">25% OFF 25% OFF</div>
            <div className="text-3xl font-black leading-none">25% OFF 25% OFF</div>
            <div className="text-3xl font-black leading-none opacity-40">25% OFF 25% OFF</div>
          </div>
          <div className="text-right z-10">
            <p className="text-sm font-bold tracking-widest uppercase mb-1">Special Offer</p>
            <h4 className="text-2xl font-black mb-4">SOUTH INDIAN <br/> FOOD</h4>
            <p className="text-[10px] max-w-[150px] mb-4 ml-auto">GET BEST FOOD ANYWHERE, ANYTIME WITH SPEED OF DASH</p>
            <div className="text-xl font-bold italic">123-456-7890</div>
          </div>
        </div>

        <div className="bg-[#412815] rounded-[40px] p-8 text-white flex items-center relative overflow-hidden flex-1">
            <img 
                src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200" 
                className="w-32 h-32 rounded-full object-cover mr-6 border-4 border-[#5d3a1e]" 
                alt="food"
            />
            <div>
                <h4 className="text-5xl font-serif italic font-bold mb-2">Indian</h4>
                <p className="text-xl font-bold uppercase tracking-widest mb-4">Restaurant</p>
                <button className="bg-[#FF7A30] text-white text-[10px] font-bold px-6 py-2 rounded-full uppercase">
                    Special offer only today
                </button>
            </div>
        </div>
      </div>
    </div>
  </div>

  <footer className="bg-[#FFF0E5] pt-20 pb-10 border-t-2 border-dashed border-[#FF7A30]">
    <div className="max-w-7xl mx-auto px-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        <div className="space-y-8">
          <div>
            <h1 className="text-2xl font-black italic text-[#FF7A30] leading-none">
                Food Dash<span className="text-black">.</span>
            </h1>
            <div className="flex gap-1 mt-1">
                <div className="h-1 w-4 bg-[#FF7A30]"></div>
                <div className="h-1 w-4 bg-[#FF7A30]"></div>
                <div className="h-1 w-4 bg-[#FF7A30]"></div>
            </div>
          </div>
          <p className="text-gray-500 text-sm">Food Dash ©2023 All Rights Reserved</p>
          <p className="text-gray-500 text-sm font-bold">By - Piyush Prajapat</p>
          <div className="space-y-4">
            <h4 className="font-black text-[#FF7A30] text-xl uppercase italic">Follow Us On</h4>
            <div className="flex gap-4 text-gray-400">
                <InstagramIcon className="hover:text-[#FF7A30] cursor-pointer transition-colors" />
                <LinkedInIcon className="hover:text-[#FF7A30] cursor-pointer transition-colors" />
                <FacebookIcon className="hover:text-[#FF7A30] cursor-pointer transition-colors" />
                <TwitterIcon className="hover:text-[#FF7A30] cursor-pointer transition-colors" />
                <LanguageIcon className="hover:text-[#FF7A30] cursor-pointer transition-colors" />
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-black text-[#FF7A30] text-2xl mb-8">Menu</h4>
          <ul className="space-y-4 text-gray-500 font-bold">
            <li className="hover:text-[#FF7A30] cursor-pointer transition-all">Home</li>
            <li className="hover:text-[#FF7A30] cursor-pointer transition-all">Offers</li>
            <li className="hover:text-[#FF7A30] cursor-pointer transition-all">Service</li>
            <li className="hover:text-[#FF7A30] cursor-pointer transition-all">About Us</li>
          </ul>
        </div>

        <div>
          <h4 className="font-black text-[#FF7A30] text-2xl mb-8">Information</h4>
          <ul className="space-y-4 text-gray-500 font-bold">
            <li className="hover:text-[#FF7A30] cursor-pointer transition-all">Menu</li>
            <li className="hover:text-[#FF7A30] cursor-pointer transition-all">Quality</li>
            <li className="hover:text-[#FF7A30] cursor-pointer transition-all">Make A Choice</li>
            <li className="hover:text-[#FF7A30] cursor-pointer transition-all">Fast Delivery</li>
          </ul>
        </div>

        <div>
          <h4 className="font-black text-[#FF7A30] text-2xl mb-8">Contact</h4>
          <ul className="space-y-4 text-gray-500 font-bold">
            <li className="hover:text-[#FF7A30] cursor-pointer transition-all">+123456789</li>
            <li className="hover:text-[#FF7A30] cursor-pointer transition-all">Explore</li>
            <li className="hover:text-[#FF7A30] cursor-pointer transition-all">Info@Fooddash.com</li>
            <li className="hover:text-[#FF7A30] cursor-pointer transition-all">12, Maharashtra, Indian</li>
          </ul>
        </div>

      </div>
    </div>
  </footer>
</div>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>{editMode ? 'Edit Food Item' : 'Add New Food Item'}</DialogTitle>
        <DialogContent className="space-y-4 pt-4">
          <TextField label="Food Name" fullWidth variant="outlined" value={currentItem.taskName} onChange={(e) => setCurrentItem({ ...currentItem, taskName: e.target.value })} margin="dense" />
          <TextField label="Description" fullWidth variant="outlined" value={currentItem.description} onChange={(e) => setCurrentItem({ ...currentItem, description: e.target.value })} margin="dense" />
          <TextField label="Image URL" fullWidth variant="outlined" value={currentItem.image} onChange={(e) => setCurrentItem({ ...currentItem, image: e.target.value })} margin="dense" />
        </DialogContent>
        <DialogActions className="p-4">
          <Button onClick={handleClose} color="inherit">Cancel</Button>
          <Button onClick={handleSave} variant="contained" sx={{ bgcolor: '#FF7A30' }}>{editMode ? 'Update' : 'Save'}</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default FullFoodDashApp;