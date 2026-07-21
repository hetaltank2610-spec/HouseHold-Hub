import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent implements OnInit {
  selectedCategory: any = null;
  popularServices: any[] = [];
  serviceCategories: any[] = [];

  constructor(
    private router: Router,
    private categoryService: CategoryService
  ) {}

  ngOnInit() {
    this.categoryService.getAllCategories().subscribe({
      next: (data) => {
        const imageMap: any = {
          'House Cleaning': 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400',
          'Deep Cleaning': 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=400',
          'Kitchen Cleaning': 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400',
          'Bathroom Cleaning': 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400',
          'Carpet Cleaning': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
          'Window Cleaning': 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=400',
          'Sofa Cleaning': 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400',
          'Office Cleaning': 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400',
          'Plumbing': 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400',
          'Electrical Work': 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400',
          'Carpentry': 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400',
          'AC Repair': 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=400',
          'Appliance Repair': 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400',
          'Painting': 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400',
          'Door/Lock Repair': 'https://images.unsplash.com/photo-1519643381401-22c77e60520e?w=400',
          'Furniture Assembly': 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=400',
          'Babysitting': 'https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=400',
          'Elder Care': 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=400',
          'Pet Care': 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400',
          'Pet Grooming': 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400',
          'Dog Walking': 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400',
          'Nursing Care': 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=400',
          'Physiotherapy': 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400',
          'Home Chef': 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400',
          'Catering': 'https://images.unsplash.com/photo-1555244162-803834f70033?w=400',
          'Meal Prep': 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=400',
          'Baking Service': 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400',
          'Party Cooking': 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400',
          'Tiffin Service': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
          'Salon at Home': 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400',
          'Spa at Home': 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400',
          'Massage Therapy': 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=400',
          'Yoga Training': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400',
          'Makeup Artist': 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400',
          'Mehendi Artist': 'https://images.unsplash.com/photo-1610088441520-4352457e7095?w=400',
          'General Pest Control': 'https://images.unsplash.com/photo-1563207153-f403bf289096?w=400',
          'Termite Control': 'https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?w=400',
          'Mosquito Control': 'https://images.unsplash.com/photo-1563207153-f403bf289096?w=400',
          'Rodent Control': 'https://images.unsplash.com/photo-1628863353691-0071c8c1874c?w=400',
          'Cockroach Control': 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400',
          'Lawn Mowing': 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=400',
          'Garden Maintenance': 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400',
          'Plant Care': 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=400',
          'Tree Trimming': 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400',
          'Landscaping': 'https://images.unsplash.com/photo-1592419044706-39796d40f98c?w=400',
          'Math Tutor': 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400',
          'Science Tutor': 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400',
          'English Tutor': 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400',
          'Music Lessons': 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400',
          'Dance Classes': 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400',
          'Art Classes': 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400',
          'Home Shifting': 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=400',
          'Office Relocation': 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400',
          'Packing Services': 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=400',
          'Vehicle Transport': 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400',
          'Laundry Service': 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=400',
          'Dry Cleaning': 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400',
          'Ironing Service': 'https://images.unsplash.com/photo-1489274495757-95c7c837b101?w=400',
          'Shoe Cleaning': 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400',
          'Event Planning': 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400',
          'Decoration': 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400',
          'Photography': 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=400',
          'DJ Services': 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400',
          'Car Washing': 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=400',
          'Car Detailing': 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=400',
          'Car Repair': 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400',
          'Bike Service': 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=400'
        };
        
        // Load all services from database
        this.categoryService.getServicesByCategory('').subscribe({
          next: (allServices) => {
            this.serviceCategories = data.map((cat: any) => ({
              category: cat.name,
              icon: cat.icon,
              color: cat.color,
              description: cat.description,
              services: allServices
                .filter((s: any) => s.category === cat.name)
                .map((s: any) => ({ 
                  name: s.name, 
                  price: s.price, 
                  image: s.image || imageMap[s.name] || 'https://via.placeholder.com/400x300/667eea/ffffff?text=' + encodeURIComponent(s.name)
                }))
            }));
          }
        });
        
        this.popularServices = [
          { name: 'House Cleaning', price: '₹500', icon: '🏠', image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400' },
          { name: 'Plumbing', price: '₹400', icon: '🔧', image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400' },
          { name: 'Electrical Work', price: '₹350', icon: '⚡', image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400' },
          { name: 'Home Chef', price: '₹500', icon: '👨🍳', image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400' },
          { name: 'Salon at Home', price: '₹600', icon: '💇', image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400' },
          { name: 'AC Repair', price: '₹500', icon: '❄️', image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=400' },
          { name: 'General Pest Control', price: '₹800', icon: '🐛', image: 'https://images.unsplash.com/photo-1563207153-f403bf289096?w=400' },
          { name: 'Babysitting', price: '₹200/hr', icon: '👶', image: 'https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=400' }
        ];
      },
      error: (error) => {
        console.error('Error loading categories:', error);
      }
    });
  }

  selectCategory(category: any) {
    this.selectedCategory = category;
  }

  closeModal() {
    this.selectedCategory = null;
  }

  bookService(serviceName: string) {
    this.router.navigate(['/booking'], { queryParams: { service: serviceName } });
  }
}
