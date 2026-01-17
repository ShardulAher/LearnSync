
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Plus, MessageCircle, Phone, Mail, Clock, MapPin, Filter } from 'lucide-react';
import Navigation from '@/components/Navigation';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

const categories = [
'All Items',
'Electronics',
'Books',
'Bicycles',
'Furniture',
'Clothing',
'Sports Equipment',
'Stationery',
'Others'];

const meetingPoints = [
'College',
'Gangangiri Hostel',
'Staff Quarters',
'Y Point'];


const mockItems = [
{
  id: 1,
  title: 'MacBook Pro 13" (M1, 2021)',
  description: 'Excellent condition, barely used. Perfect for programming and design work. Includes original charger and box.',
  price: 85000,
  category: 'Electronics',
  condition: 'Like New',
  seller: {
    name: 'Rahul Sharma',
    prn: 'PRN12345',
    department: 'Computer Engineering',
    year: 'Fourth Year',
    phone: '+91 98765 43210',
    email: 'rahul.sharma@college.edu'
  },
  images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400'],
  postedDate: '2024-01-10',
  views: 45,
  location: 'College'
},
{
  id: 2,
  title: 'Data Structures & Algorithms Textbook',
  description: 'Complete set of CSE textbooks. All books in good condition with minimal highlighting.',
  price: 2500,
  category: 'Books',
  condition: 'Good',
  seller: {
    name: 'Priya Patel',
    prn: 'PRN12346',
    department: 'Computer Engineering',
    year: 'Third Year',
    phone: '+91 98765 43211',
    email: 'priya.patel@college.edu'
  },
  images: ['https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400'],
  postedDate: '2024-01-08',
  views: 23,
  location: 'Gangangiri Hostel'
},
{
  id: 3,
  title: 'Mountain Bike - Hero Sprint',
  description: 'Well-maintained mountain bike, perfect for campus commute. Recently serviced.',
  price: 6000,
  category: 'Bicycles',
  condition: 'Good',
  seller: {
    name: 'Amit Kumar',
    prn: 'PRN12347',
    department: 'Mechanical Engineering',
    year: 'Second Year',
    phone: '+91 98765 43212',
    email: 'amit.kumar@college.edu'
  },
  images: ['https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400'],
  postedDate: '2024-01-05',
  views: 67,
  location: 'Y Point'
},
{
  id: 4,
  title: 'Study Table with Chair',
  description: 'Wooden study table with chair. Perfect for hostel room. Minor scratches but fully functional.',
  price: 3500,
  category: 'Furniture',
  condition: 'Fair',
  seller: {
    name: 'Sneha Joshi',
    prn: 'PRN12348',
    department: 'Information Technology',
    year: 'Fourth Year',
    phone: '+91 98765 43213',
    email: 'sneha.joshi@college.edu'
  },
  images: ['https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400'],
  postedDate: '2024-01-03',
  views: 34,
  location: 'Staff Quarters'
},
{
  id: 5,
  title: 'Scientific Calculator (Casio FX-991ES)',
  description: 'Rarely used scientific calculator. All functions working perfectly. No damage.',
  price: 800,
  category: 'Stationery',
  condition: 'Like New',
  seller: {
    name: 'Arjun Mehta',
    prn: 'PRN12349',
    department: 'Civil Engineering',
    year: 'First Year',
    phone: '+91 98765 43214',
    email: 'arjun.mehta@college.edu'
  },
  images: ['https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400'],
  postedDate: '2024-01-01',
  views: 12,
  location: 'College'
}];


export default function CollegeBazaar() {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('All Items');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [filteredItems, setFilteredItems] = useState(mockItems);
  const [showSellDialog, setShowSellDialog] = useState(false);

  const [newItem, setNewItem] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    condition: '',
    location: ''
  });

  const handleSearch = () => {
    let filtered = mockItems;

    // Filter by category
    if (selectedCategory !== 'All Items') {
      filtered = filtered.filter((item) => item.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter((item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort items
    if (sortBy === 'newest') {
      filtered.sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());
    } else if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    }

    setFilteredItems(filtered);
  };

  const handleSellItem = () => {
    if (!newItem.title || !newItem.description || !newItem.price || !newItem.category || !newItem.condition) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Item Listed Successfully!",
      description: "Your item has been posted to the marketplace"
    });

    setShowSellDialog(false);
    setNewItem({
      title: '',
      description: '',
      price: '',
      category: '',
      condition: '',
      location: ''
    });
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'Like New':return 'bg-green-100 text-green-800';
      case 'Good':return 'bg-blue-100 text-blue-800';
      case 'Fair':return 'bg-yellow-100 text-yellow-800';
      default:return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50" data-id="3ievdsmui" data-path="src/pages/CollegeBazaar.tsx">
      <Navigation data-id="7tkp9azh3" data-path="src/pages/CollegeBazaar.tsx" />
      
      <div className="max-w-7xl mx-auto p-6" data-id="pu290njzi" data-path="src/pages/CollegeBazaar.tsx">
        {/* Header */}
        <div className="mb-8" data-id="5jxerrjnk" data-path="src/pages/CollegeBazaar.tsx">
          <div className="flex items-center justify-between" data-id="mafrcuzu7" data-path="src/pages/CollegeBazaar.tsx">
            <div data-id="yjfmtmfj3" data-path="src/pages/CollegeBazaar.tsx">
              <h1 className="text-3xl font-bold text-gray-900" data-id="c5ponze5r" data-path="src/pages/CollegeBazaar.tsx">College Bazaar</h1>
              <p className="text-gray-600 mt-1" data-id="a2rfmyryj" data-path="src/pages/CollegeBazaar.tsx">Buy and sell items with your fellow students</p>
            </div>
            
            <Dialog open={showSellDialog} onOpenChange={setShowSellDialog} data-id="8a8h688iy" data-path="src/pages/CollegeBazaar.tsx">
              <DialogTrigger asChild data-id="bku4c737v" data-path="src/pages/CollegeBazaar.tsx">
                <Button className="bg-green-600 hover:bg-green-700" data-id="yk3ov1z0b" data-path="src/pages/CollegeBazaar.tsx">
                  <Plus className="w-4 h-4 mr-2" data-id="7qeduvvf6" data-path="src/pages/CollegeBazaar.tsx" />
                  Sell Item
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl" data-id="mg7c1otjd" data-path="src/pages/CollegeBazaar.tsx">
                <DialogHeader data-id="zjzyoeag1" data-path="src/pages/CollegeBazaar.tsx">
                  <DialogTitle data-id="px6hmkzpu" data-path="src/pages/CollegeBazaar.tsx">List Your Item</DialogTitle>
                  <DialogDescription data-id="0arulpuos" data-path="src/pages/CollegeBazaar.tsx">
                    Fill in the details to list your item on College Bazaar
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-4" data-id="o0jucoao3" data-path="src/pages/CollegeBazaar.tsx">
                  <div data-id="6aowv5jzk" data-path="src/pages/CollegeBazaar.tsx">
                    <Label htmlFor="title" data-id="bky20zxtm" data-path="src/pages/CollegeBazaar.tsx">Item Title *</Label>
                    <Input
                      id="title"
                      value={newItem.title}
                      onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                      placeholder="Enter item title" data-id="ujcrosxr8" data-path="src/pages/CollegeBazaar.tsx" />

                  </div>
                  
                  <div data-id="4ydzoqn49" data-path="src/pages/CollegeBazaar.tsx">
                    <Label htmlFor="description" data-id="arjs18vrj" data-path="src/pages/CollegeBazaar.tsx">Description *</Label>
                    <Textarea
                      id="description"
                      value={newItem.description}
                      onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                      placeholder="Describe your item in detail" data-id="j2hv1vu9g" data-path="src/pages/CollegeBazaar.tsx" />

                  </div>
                  
                  <div className="grid grid-cols-2 gap-4" data-id="75k59znei" data-path="src/pages/CollegeBazaar.tsx">
                    <div data-id="6lgnml92c" data-path="src/pages/CollegeBazaar.tsx">
                      <Label htmlFor="price" data-id="lgj4xnpnn" data-path="src/pages/CollegeBazaar.tsx">Price (₹) *</Label>
                      <Input
                        id="price"
                        type="number"
                        value={newItem.price}
                        onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                        placeholder="Enter price" data-id="6p8fxtn82" data-path="src/pages/CollegeBazaar.tsx" />

                    </div>
                    <div data-id="swneudtwr" data-path="src/pages/CollegeBazaar.tsx">
                      <Label htmlFor="category" data-id="3g2wd8rcg" data-path="src/pages/CollegeBazaar.tsx">Category *</Label>
                      <Select value={newItem.category} onValueChange={(value) => setNewItem({ ...newItem, category: value })} data-id="yn05eq4g5" data-path="src/pages/CollegeBazaar.tsx">
                        <SelectTrigger data-id="3lsqbmg10" data-path="src/pages/CollegeBazaar.tsx">
                          <SelectValue placeholder="Select category" data-id="n08iilf3w" data-path="src/pages/CollegeBazaar.tsx" />
                        </SelectTrigger>
                        <SelectContent data-id="u266q8jqp" data-path="src/pages/CollegeBazaar.tsx">
                          {categories.slice(1).map((category) =>
                          <SelectItem key={category} value={category} data-id="n5pptu3wk" data-path="src/pages/CollegeBazaar.tsx">{category}</SelectItem>
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4" data-id="xo2sg97hl" data-path="src/pages/CollegeBazaar.tsx">
                    <div data-id="zpaghkbvd" data-path="src/pages/CollegeBazaar.tsx">
                      <Label htmlFor="condition" data-id="wpi2s7p0l" data-path="src/pages/CollegeBazaar.tsx">Condition *</Label>
                      <Select value={newItem.condition} onValueChange={(value) => setNewItem({ ...newItem, condition: value })} data-id="k0ria6888" data-path="src/pages/CollegeBazaar.tsx">
                        <SelectTrigger data-id="lbgx7yukz" data-path="src/pages/CollegeBazaar.tsx">
                          <SelectValue placeholder="Select condition" data-id="e81w6gidn" data-path="src/pages/CollegeBazaar.tsx" />
                        </SelectTrigger>
                        <SelectContent data-id="ttbyr0uet" data-path="src/pages/CollegeBazaar.tsx">
                          <SelectItem value="Like New" data-id="a0og094re" data-path="src/pages/CollegeBazaar.tsx">Like New</SelectItem>
                          <SelectItem value="Good" data-id="psr8tguty" data-path="src/pages/CollegeBazaar.tsx">Good</SelectItem>
                          <SelectItem value="Fair" data-id="zs9n3wye3" data-path="src/pages/CollegeBazaar.tsx">Fair</SelectItem>
                          <SelectItem value="Poor" data-id="hupbwgtll" data-path="src/pages/CollegeBazaar.tsx">Poor</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div data-id="lmqvjad1y" data-path="src/pages/CollegeBazaar.tsx">
                      <Label htmlFor="location" data-id="0xtw86b2v" data-path="src/pages/CollegeBazaar.tsx">Meeting Location</Label>
                      <Select value={newItem.location} onValueChange={(value) => setNewItem({ ...newItem, location: value })} data-id="slz3lxrfv" data-path="src/pages/CollegeBazaar.tsx">
                        <SelectTrigger data-id="c9gnf3gge" data-path="src/pages/CollegeBazaar.tsx">
                          <SelectValue placeholder="Select meeting point" data-id="669lmxkth" data-path="src/pages/CollegeBazaar.tsx" />
                        </SelectTrigger>
                        <SelectContent data-id="fuxla4t45" data-path="src/pages/CollegeBazaar.tsx">
                          {meetingPoints.map((point) =>
                          <SelectItem key={point} value={point} data-id="yymmtzt6k" data-path="src/pages/CollegeBazaar.tsx">{point}</SelectItem>
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="flex justify-end gap-3 pt-4" data-id="ikukvw0xl" data-path="src/pages/CollegeBazaar.tsx">
                    <Button variant="outline" onClick={() => setShowSellDialog(false)} data-id="ka8066j12" data-path="src/pages/CollegeBazaar.tsx">
                      Cancel
                    </Button>
                    <Button onClick={handleSellItem} className="bg-green-600 hover:bg-green-700" data-id="wuu9sg2k0" data-path="src/pages/CollegeBazaar.tsx">
                      List Item
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Filters and Search */}
        <Card className="mb-8" data-id="guuuo5yft" data-path="src/pages/CollegeBazaar.tsx">
          <CardContent className="p-6" data-id="qqgzp4j93" data-path="src/pages/CollegeBazaar.tsx">
            <div className="flex flex-col md:flex-row gap-4" data-id="sbcilyhfd" data-path="src/pages/CollegeBazaar.tsx">
              <div className="flex-1 relative" data-id="rnjyrr6n8" data-path="src/pages/CollegeBazaar.tsx">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" data-id="brejz4nxk" data-path="src/pages/CollegeBazaar.tsx" />
                <Input
                  placeholder="Search for items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10" data-id="ed12jmwg5" data-path="src/pages/CollegeBazaar.tsx" />

              </div>
              
              <Select value={selectedCategory} onValueChange={setSelectedCategory} data-id="r4rqd4nj5" data-path="src/pages/CollegeBazaar.tsx">
                <SelectTrigger className="w-full md:w-48" data-id="e5ev6b0q5" data-path="src/pages/CollegeBazaar.tsx">
                  <SelectValue data-id="radoni6tb" data-path="src/pages/CollegeBazaar.tsx" />
                </SelectTrigger>
                <SelectContent data-id="ti1a3mmxg" data-path="src/pages/CollegeBazaar.tsx">
                  {categories.map((category) =>
                  <SelectItem key={category} value={category} data-id="t3lg2mw4x" data-path="src/pages/CollegeBazaar.tsx">{category}</SelectItem>
                  )}
                </SelectContent>
              </Select>
              
              <Select value={sortBy} onValueChange={setSortBy} data-id="uezoj9ym0" data-path="src/pages/CollegeBazaar.tsx">
                <SelectTrigger className="w-full md:w-48" data-id="bj5uiat03" data-path="src/pages/CollegeBazaar.tsx">
                  <SelectValue data-id="9uekei6mn" data-path="src/pages/CollegeBazaar.tsx" />
                </SelectTrigger>
                <SelectContent data-id="bw8u11h0n" data-path="src/pages/CollegeBazaar.tsx">
                  <SelectItem value="newest" data-id="d7i8q20zm" data-path="src/pages/CollegeBazaar.tsx">Newest First</SelectItem>
                  <SelectItem value="price-low" data-id="9jscdr0xf" data-path="src/pages/CollegeBazaar.tsx">Price: Low to High</SelectItem>
                  <SelectItem value="price-high" data-id="hlijpd6xj" data-path="src/pages/CollegeBazaar.tsx">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
              
              <Button onClick={handleSearch} data-id="xbyg6cuh9" data-path="src/pages/CollegeBazaar.tsx">
                <Filter className="w-4 h-4 mr-2" data-id="d0dw7nyr0" data-path="src/pages/CollegeBazaar.tsx" />
                Filter
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Items Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" data-id="a9ufeo1io" data-path="src/pages/CollegeBazaar.tsx">
          {filteredItems.map((item) =>
          <Card key={item.id} className="hover:shadow-lg transition-all" data-id="vwe3fgz8c" data-path="src/pages/CollegeBazaar.tsx">
              <div className="aspect-video relative overflow-hidden rounded-t-lg" data-id="x7nkz914a" data-path="src/pages/CollegeBazaar.tsx">
                <img
                src={item.images[0]}
                alt={item.title}
                className="w-full h-full object-cover" data-id="p9k7ogyah" data-path="src/pages/CollegeBazaar.tsx" />

                <Badge className={`absolute top-3 right-3 ${getConditionColor(item.condition)}`} data-id="sigd449n4" data-path="src/pages/CollegeBazaar.tsx">
                  {item.condition}
                </Badge>
              </div>
              
              <CardContent className="p-6" data-id="pgh3lhz7s" data-path="src/pages/CollegeBazaar.tsx">
                <div className="flex justify-between items-start mb-3" data-id="zysgj5msg" data-path="src/pages/CollegeBazaar.tsx">
                  <h3 className="font-bold text-lg leading-tight" data-id="1d9b1zn2i" data-path="src/pages/CollegeBazaar.tsx">{item.title}</h3>
                  <p className="text-2xl font-bold text-green-600" data-id="agcw2w3k5" data-path="src/pages/CollegeBazaar.tsx">₹{item.price.toLocaleString()}</p>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2" data-id="empjxvk4a" data-path="src/pages/CollegeBazaar.tsx">{item.description}</p>
                
                <div className="flex items-center gap-2 mb-4" data-id="aspuvxgxe" data-path="src/pages/CollegeBazaar.tsx">
                  <Badge variant="outline" data-id="noba5s1xs" data-path="src/pages/CollegeBazaar.tsx">{item.category}</Badge>
                  <div className="flex items-center text-xs text-gray-500" data-id="dtr5vxudw" data-path="src/pages/CollegeBazaar.tsx">
                    <Clock className="w-3 h-3 mr-1" data-id="ioxtpsneb" data-path="src/pages/CollegeBazaar.tsx" />
                    {new Date(item.postedDate).toLocaleDateString()}
                  </div>
                </div>
                
                {/* Seller Info */}
                <div className="border-t pt-4" data-id="lqhivopol" data-path="src/pages/CollegeBazaar.tsx">
                  <div className="flex items-center gap-3 mb-3" data-id="oxnxog3rp" data-path="src/pages/CollegeBazaar.tsx">
                    <Avatar className="w-8 h-8" data-id="4rl3tjbnz" data-path="src/pages/CollegeBazaar.tsx">
                      <AvatarFallback className="text-xs" data-id="0xdube243" data-path="src/pages/CollegeBazaar.tsx">{item.seller.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div data-id="agfwjh0lg" data-path="src/pages/CollegeBazaar.tsx">
                      <p className="font-medium text-sm" data-id="z7sobeqar" data-path="src/pages/CollegeBazaar.tsx">{item.seller.name}</p>
                      <p className="text-xs text-gray-500" data-id="i47xt2gyr" data-path="src/pages/CollegeBazaar.tsx">{item.seller.department} - {item.seller.year}</p>
                    </div>
                  </div>
                  
                  {item.location &&
                <div className="flex items-center text-xs text-gray-500 mb-3" data-id="30oqcw7lb" data-path="src/pages/CollegeBazaar.tsx">
                      <MapPin className="w-3 h-3 mr-1" data-id="ke0nqmhei" data-path="src/pages/CollegeBazaar.tsx" />
                      Meeting point: {item.location}
                    </div>
                }
                  
                  <div className="flex gap-2" data-id="rbu5rclvx" data-path="src/pages/CollegeBazaar.tsx">
                    <Button size="sm" variant="outline" className="flex-1" data-id="0drl6o1kc" data-path="src/pages/CollegeBazaar.tsx">
                      <MessageCircle className="w-3 h-3 mr-1" data-id="6utzzo8mb" data-path="src/pages/CollegeBazaar.tsx" />
                      Chat
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1" data-id="4hskj7ye5" data-path="src/pages/CollegeBazaar.tsx">
                      <Phone className="w-3 h-3 mr-1" data-id="4u38okv5g" data-path="src/pages/CollegeBazaar.tsx" />
                      Call
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {filteredItems.length === 0 &&
        <div className="text-center py-12" data-id="v8fwlts2z" data-path="src/pages/CollegeBazaar.tsx">
            <p className="text-gray-500 text-lg" data-id="jbgogx40h" data-path="src/pages/CollegeBazaar.tsx">No items found matching your criteria</p>
            <p className="text-gray-400 mt-2" data-id="zeebcw912" data-path="src/pages/CollegeBazaar.tsx">Try adjusting your search or filters</p>
          </div>
        }
      </div>
    </div>);

}