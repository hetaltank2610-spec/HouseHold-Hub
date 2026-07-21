import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-house-care-tips',
  templateUrl: './house-care-tips.component.html',
  styleUrls: ['./house-care-tips.component.css']
})
export class HouseCareTipsComponent implements OnInit, OnDestroy {
  selectedTip: number | null = null;
  currentService: string = '';
  private typingInterval: any;
  private serviceIndex: number = 0;
  private services = [
    { name: 'Cleaning Services', icon: '🧹' },
    { name: 'Plumbing Services', icon: '🔧' },
    { name: 'Electrical Services', icon: '⚡' },
    { name: 'AC Repair Services', icon: '❄️' },
    { name: 'Pest Control', icon: '🐛' },
    { name: 'Gardening Services', icon: '🌿' }
  ];

  ngOnInit() {
    this.startServiceSwitcher();
  }

  ngOnDestroy() {
    if (this.typingInterval) {
      clearInterval(this.typingInterval);
    }
  }

  startServiceSwitcher() {
    this.currentService = this.services[0].name;
    
    this.typingInterval = setInterval(() => {
      this.serviceIndex = (this.serviceIndex + 1) % this.services.length;
      this.currentService = this.services[this.serviceIndex].name;
    }, 2500);
  }

  getServiceIcon(): string {
    return this.services[this.serviceIndex]?.icon || '🏠';
  }

  tipsData: any = {
    1: { icon: '🧹', title: 'Daily Cleaning Routine', description: 'Maintain kitchen hygiene by wiping counters daily with disinfectant to prevent bacterial growth', extraTips: ['Use separate cloths for different surfaces', 'Clean spills immediately to prevent stains', 'Sanitize cutting boards after each use', 'Empty trash bins daily to avoid odors', 'Disinfect door handles and light switches', 'Clean sink drains weekly'] },
    2: { icon: '🏠', title: 'Regular Vacuuming', description: 'Vacuum carpets twice weekly to eliminate dust, allergens, and maintain indoor air quality', extraTips: ['Vacuum in different directions for deep cleaning', 'Clean vacuum filters monthly', 'Pay extra attention to high-traffic areas', 'Use attachments for corners and upholstery', 'Replace vacuum bags when 3/4 full', 'Vacuum under furniture regularly'] },
    3: { icon: '🔧', title: 'Plumbing Inspection', description: 'Check pipes and faucets monthly for leaks to prevent water damage and reduce utility costs', extraTips: ['Check under sinks for moisture or mold', 'Test water pressure regularly', 'Inspect toilet tanks for leaks', 'Clean drain stoppers weekly', 'Look for water stains on ceilings', 'Check washing machine hoses'] },
    4: { icon: '❄️', title: 'AC Maintenance', description: 'Service air conditioning units bi-annually to ensure optimal performance and energy efficiency', extraTips: ['Clean or replace filters every month', 'Keep outdoor unit clear of debris', 'Set temperature to 24°C for efficiency', 'Check for unusual noises or smells', 'Clean condensate drain lines', 'Inspect insulation on refrigerant lines'] },
    5: { icon: '⚡', title: 'Electrical Safety', description: 'Avoid overloading outlets and replace damaged cords immediately to prevent fire hazards', extraTips: ['Use surge protectors for electronics', 'Never use damaged extension cords', 'Keep electrical devices away from water', 'Schedule professional inspection annually', 'Test GFCI outlets monthly', 'Label circuit breakers clearly'] },
    6: { icon: '🚨', title: 'Smoke Detector Testing', description: 'Test smoke alarms monthly and replace batteries twice yearly for continuous home safety', extraTips: ['Install detectors on every floor', 'Replace units every 10 years', 'Keep detectors dust-free', 'Never disable alarms while cooking', 'Install carbon monoxide detectors', 'Keep fire extinguishers accessible'] },
    7: { icon: '💡', title: 'Energy Efficiency', description: 'Switch to LED lighting to reduce electricity consumption by up to 75% and lower bills', extraTips: ['Unplug devices when not in use', 'Use smart power strips', 'Install programmable thermostats', 'Seal windows and doors for insulation', 'Use energy-efficient appliances', 'Install ceiling fans for air circulation'] },
    8: { icon: '📦', title: 'Home Organization', description: 'Declutter systematically using labeled storage solutions to maximize space efficiency', extraTips: ['Follow the one-in-one-out rule', 'Use vertical storage solutions', 'Organize by category, not location', 'Donate unused items quarterly', 'Create designated spaces for everything', 'Use clear containers for visibility'] },
    9: { icon: '🌿', title: 'Indoor Plant Care', description: 'Water plants according to species requirements and ensure proper drainage systems', extraTips: ['Rotate plants weekly for even growth', 'Clean leaves with damp cloth monthly', 'Use appropriate pot sizes', 'Fertilize during growing season', 'Check for pests regularly', 'Ensure adequate sunlight exposure'] },
    10: { icon: '🛡️', title: 'Pest Prevention', description: 'Seal entry points and maintain cleanliness to prevent pest infestations naturally', extraTips: ['Store food in airtight containers', 'Fix leaky pipes to remove water sources', 'Keep garbage bins sealed tightly', 'Trim vegetation away from house', 'Clean up pet food immediately', 'Seal cracks and crevices'] }
  };

  openModal(tipNumber: number) {
    this.selectedTip = tipNumber;
  }

  closeModal() {
    this.selectedTip = null;
  }

  getTipData(tipNumber: number) {
    return this.tipsData[tipNumber];
  }
}