export function createDemoData() {
  return {
    crops: [
      { id: 'crop-sona', name: 'Arisi (Sona Masoori Rice)', plot: 'Plot A', region: 'Thanjavur Delta', acreage: 8.5, expectedYield: 68, quantity: 45, price: 3120, status: 'Ready for Harvest', moisture: '12.4%', demoCreated: false },
      { id: 'crop-turmeric', name: 'Manjal (Erode Finger Turmeric)', plot: 'Plot B', region: 'Erode', acreage: 4, expectedYield: 26, quantity: 28, price: 13400, status: 'Curing Phase', moisture: '4.2%', demoCreated: false },
      { id: 'crop-wheat', name: 'Godhumai (Wheat)', plot: 'Plot C', region: 'Pollachi', acreage: 6, expectedYield: 60, quantity: 39, price: 2480, status: 'Growing • 65 Days', moisture: 'Harvest ETA: 18 Jan 2027', demoCreated: false },
    ],
    listings: [
      { id: 'KRS-4082', crop: 'Arisi (Sona Masoori Rice)', grade: 'Grade A', quantity: 68, price: 3200, buyerOffers: 4, status: 'Live', demoCreated: false },
      { id: 'KRS-4079', crop: 'Manjal (Erode Finger Turmeric)', grade: 'Export', quantity: 26, price: 13600, buyerOffers: 2, status: 'Negotiating', demoCreated: false },
    ],
    requests: [
      { id: 'RFQ-2041', crop: 'Arisi (Sona Masoori Rice)', quantity: 100, price: 3180, offers: 6, location: 'Coimbatore Mill Hub, Tamil Nadu', status: 'Open', demoCreated: false },
    ],
    negotiations: [
      { id: 'KRS-4082', crop: 'Arisi (Sona Masoori Rice)', buyer: 'Ananya Agro Mills', sellerAsk: 3200, buyerBid: 3180, status: 'Open', demoCreated: false },
    ],
    orders: [
      { id: 'ORD-9012', crop: 'Arisi (Sona Masoori Rice)', quantity: 50, total: 159000, status: 'In Transit', demoCreated: false },
    ],
    users: [
      { id: 'user-rajesh', name: 'Rajesh Kumar', role: 'Farmer', district: 'Thanjavur, TN', status: 'Verified', demoCreated: false },
      { id: 'user-ananya', name: 'Ananya Agro Mills', role: 'Buyer', district: 'Coimbatore, TN', status: 'Verified', demoCreated: false },
      { id: 'user-murugan', name: 'Sri Murugan Rice Millers', role: 'Buyer', district: 'Salem, TN', status: 'Pending', demoCreated: false },
    ],
    grievances: [
      { id: 'GRV-312', orderId: 'ORD-8940', category: 'Moisture assay review', description: 'Awaiting mandi review.', status: 'Under Review', demoCreated: false },
    ],
    notifications: [
      { id: 'notice-1', title: 'New buyer offer', message: 'Ananya Agro Mills submitted a bid for Arisi (Sona Masoori Rice).', read: false },
      { id: 'notice-2', title: 'Price forecast updated', message: 'Thanjavur APMC forecast is available for review.', read: false },
    ],
    contactMessages: [],
    preferences: { language: 'English', mandi: 'Thanjavur' },
    authFlow: { registration: null, role: null, recoveryContact: '', resetComplete: false },
  }
}
